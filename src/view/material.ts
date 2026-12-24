// One physical material for everything in the scene: baked surface + inlay + picture + glow.
import * as THREE from 'three';
import { Maps } from './bake';

export interface MatOpts {
  maps: Maps; scale: number;
  metal?: number; tint?: THREE.ColorRepresentation; rough?: number; bump?: number;
  clearcoat?: number; clearRough?: number; env?: number;
  inlay?: THREE.Texture | null;      // R = inlaid metal, G = dark paint, B = light
  inlayColor?: THREE.ColorRepresentation; inlayRough?: number; inlayMetal?: number;
  pic?: THREE.Texture | null;
  clip?: boolean; twoTone?: boolean; floor?: boolean; table?: boolean;
}
export type SurfMat = THREE.MeshPhysicalMaterial & { u: Record<string, THREE.IUniform> };

export function surfaceMaterial(o: MatOpts): SurfMat {
  const m = new THREE.MeshPhysicalMaterial({
    color: 0xffffff, metalness: o.metal ?? 0, roughness: 1,
    clearcoat: o.clearcoat ?? 0, clearcoatRoughness: o.clearRough ?? 0.12, envMapIntensity: o.env ?? 1,
  }) as SurfMat;
  const u: Record<string, THREE.IUniform> = m.u = {
    mapA: { value: o.maps.a }, mapB: { value: o.maps.b },
    uScale: { value: 1 / o.scale }, uOff: { value: new THREE.Vector2() },
    uTint: { value: new THREE.Color(o.tint ?? 0xffffff) }, uRough: { value: o.rough ?? 1 }, uBump: { value: o.bump ?? 1 },
    tInlay: { value: o.inlay ?? null }, uRect: { value: new THREE.Vector4(0, 0, 0, 0) }, uRect2: { value: new THREE.Vector4(0, 0, 0, 0) },
    uInlayCol: { value: new THREE.Color(o.inlayColor ?? 0xd9a55a) }, uInlay: { value: new THREE.Vector2(o.inlayRough ?? 0.26, o.inlayMetal ?? 1) },
    tPic: { value: o.pic ?? null }, uPicRect: { value: new THREE.Vector4(0, 0, 1, 1) },
    uGlow: { value: new THREE.Color(0, 0, 0) }, uRim: { value: new THREE.Color(0, 0, 0) }, uEmber: { value: 0 }, uDim: { value: 1 },
    uClip: { value: new THREE.Vector4(-99, -99, 99, 99) },
    uMir: { value: new THREE.Vector2(1, 0) }, uDark: { value: 1 },
    uTiles: { value: Array.from({ length: 24 }, () => new THREE.Vector2(99, 99)) }, uIn: { value: new THREE.Vector2(1, 1) }, uPos: { value: new THREE.Vector2() }, uWipe: { value: -99 },
  };
  const defs = [o.inlay ? '#define INLAY' : '', o.pic ? '#define PIC' : '', o.clip ? '#define CLIP' : '', o.twoTone ? '#define TWOTONE' : '', o.floor ? '#define FLOOR' : '', o.table ? '#define TABLE' : ''].join('\n');
  m.customProgramCacheKey = () => 'surf' + defs;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = `${defs}
attribute vec2 at; attribute vec2 slab; attribute float side;
varying vec2 vAt; varying vec2 vSlab; varying float vSide; varying vec3 vTx; varying vec3 vTz; varying vec3 vW; varying float vUp; varying float vLy;
` + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
vAt=at; vSlab=slab; vSide=side; vTx=normalMatrix*vec3(1.,0.,0.); vTz=normalMatrix*vec3(0.,0.,1.); vUp=normal.y; vLy=position.y; vW=(modelMatrix*vec4(position,1.)).xyz;`);
    s.fragmentShader = `${defs}
varying vec2 vAt; varying vec2 vSlab; varying float vSide; varying vec3 vTx; varying vec3 vTz; varying vec3 vW; varying float vUp; varying float vLy;
uniform sampler2D mapA; uniform sampler2D mapB; uniform sampler2D tInlay; uniform sampler2D tPic;
uniform float uScale,uRough,uBump,uEmber,uDim; uniform vec2 uOff,uInlay,uIn; uniform vec3 uTint,uInlayCol,uGlow,uRim; uniform vec4 uRect,uRect2,uPicRect,uClip; uniform vec2 uTiles[24]; uniform vec2 uMir; uniform float uDark,uWipe; uniform vec2 uPos;
float gDk=0.; float gInl; float gPaint; float gLight; vec2 gSlope; float gAO; vec4 gA;
` + s.fragmentShader
      .replace('#include <map_fragment>', `
#ifdef TABLE
 /* a new cloth is drawn over the old one, with a soft edge */ if(uWipe>-90.&&(vW.x-uWipe)/2.6<fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)) discard;
#endif
#ifdef CLIP
 if(vW.x-uPos.x<uClip.x||vW.z-uPos.y<uClip.y||vW.x-uPos.x>uClip.z||vW.z-uPos.y>uClip.w) discard;
#endif
 vec2 suv=(vSlab+uOff)*uScale+.5; gA=texture2D(mapA,suv); vec4 gB=texture2D(mapB,suv);
 // the maps repeat as mirrors: slopes turn with them, and on the wide table the fold is hidden under a second, shifted sample
 gSlope=(gB.xy-.5)*2.*(1.-2.*mod(floor(suv),2.));
#ifdef TABLE
 { vec2 fo=abs(suv-floor(suv+.5)); vec2 su2=suv+vec2(.5,.43); vec4 A2=texture2D(mapA,su2),B2=texture2D(mapB,su2); vec2 wb=.011*sin(suv.yx*61.+4.*sin(suv.yx*23.))+.006*sin(suv.yx*173.+suv*90.); float k=1.-smoothstep(.077,.083,min(fo.x+wb.x,fo.y+wb.y)); gA=mix(gA,A2,1.-smoothstep(.045,.125,min(fo.x,fo.y))); gSlope=mix(gSlope,(B2.xy-.5)*2.*(1.-2.*mod(floor(su2),2.)),k); }
#endif
 vec3 alb=gA.rgb*gA.rgb*uTint; gSlope*=uBump; gInl=0.; gPaint=0.; gLight=0.; gAO=1.;
#ifdef TWOTONE
 { float L=dot(alb,vec3(.33)); float dk=smoothstep(.004,-.004,vLy*uDark); gDk=dk; vec3 onyx=mix(vec3(.016,.017,.020),vec3(.42,.27,.10),pow(clamp(1.-L*1.32,0.,1.),2.2)*.9); alb=mix(alb,onyx,dk);
   float seam=1.-smoothstep(.006,.014,abs(vLy)); gInl=max(gInl,seam); }
#endif
#ifdef PIC
 { vec2 puv=(vSlab+uOff-uPicRect.xy)/uPicRect.zw; vec4 pc=texture2D(tPic,puv); float top=smoothstep(.75,.3,vSide)*step(0.,vUp*uDark); alb=mix(alb,pc.rgb*pc.rgb,pc.a*top); gA.a=mix(gA.a,.16,pc.a*top); }
#endif
#ifdef INLAY
 { vec4 R=vUp>=0.?uRect:uRect2; float face=step(abs(vSide),.5);
   if(R.z>0.&&face>.5){ vec2 a=vAt; if(vUp<0.) a=mix(a,1.-a,uMir); vec2 iu=R.xy+a*R.zw; vec4 t=texture2D(tInlay,iu); vec2 e=vec2(1./1400.);
     float w=max(fwidth(t.r)*.9,.06); float mk=smoothstep(.5-w,.5+w,t.r); 
     vec2 gr=vec2(texture2D(tInlay,iu+vec2(e.x,0.)).r-texture2D(tInlay,iu-vec2(e.x,0.)).r, texture2D(tInlay,iu+vec2(0.,e.y)).r-texture2D(tInlay,iu-vec2(0.,e.y)).r);
     if(vUp<0.) gr*=1.-2.*uMir;
     float edge=4.*t.r*(1.-t.r); gInl=max(gInl,mk); gSlope*=1.-mk*.9; gSlope+=gr*edge*1.5*(mk>.5?-1.:1.2); gAO*=1.-.8*edge*(1.-mk); alb*=1.-.75*smoothstep(.02,.5,t.r)*(1.-mk);
     gPaint=t.g; gLight=t.b; } }
#endif
 alb=mix(alb,alb*.10,gPaint*.85);
 alb=mix(alb,uInlayCol*(.9+.2*gA.g)*(1.+1.1*gDk),gInl);
#ifdef FLOOR
 { vec2 wp=vW.xz-uPos; float ao=1.; for(int i=0;i<24;i++){ vec2 d=abs(wp-uTiles[i])-.40; float q=length(max(d,0.))+min(max(d.x,d.y),0.)-.08; ao*=1.-.60*exp(-max(q,0.)*7.); }
   vec2 wd=uIn-abs(wp); float wl=min(wd.x,wd.y); ao*=1.-.55*exp(-max(wl,0.)*6.); gAO*=ao; alb*=mix(.35,1.,ao); }
#endif
#ifdef TABLE
 { float r=length((vW.xz-vec2(-.6,-.8))/(uIn+2.6)); float fall=exp(-r*r*.95); alb*=mix(.10,1.25,fall); gSlope*=.5+.5*fall; gAO*=mix(.25,1.,fall); vec2 fd=abs(vW.xz-uPos)-uIn+.25; /* the shadow of the tray goes where the tray goes */ float od=length(max(fd,0.))+min(max(fd.x,fd.y),0.)-.25; gAO*=1.-.75*exp(-max(od,0.)*2.6); alb*=mix(.45,1.,1.-exp(-max(od,0.)*3.2)); }
#endif
 diffuseColor.rgb=alb*uDim;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(clamp(gA.a*uRough,.05,1.),uInlay.x,gInl);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=mix(metalness,uInlay.y,gInl); metalnessFactor*=1.-gPaint;')
      .replace('#include <normal_fragment_maps>', `
 { vec3 nn=normal-(vTx*gSlope.x+vTz*gSlope.y)*(1.-vSide*.6); normal=normalize(nn); }`)
      .replace('#include <emissivemap_fragment>', `
 { vec3 V=normalize(vViewPosition); float fr=pow(1.-clamp(abs(dot(normal,V)),0.,1.),2.2);
   totalEmissiveRadiance+=uInlayCol*gInl*.085*(1.-vSide)+uGlow*(gInl+gLight*1.6)+uRim*(vSide*.9+fr*.5+.05);
   if(uEmber>0.){ float cr=texture2D(mapB,(vSlab+uOff)*uScale+.5).w; float k=smoothstep(.95-uEmber*.75,1.,cr); float edge=max(abs(vAt.x-.5),abs(vAt.y-.5))*2.;
     vec3 hot=mix(vec3(1.3,.16,.02),vec3(3.2,1.25,.30),k*k); totalEmissiveRadiance+=(hot*k*(.4+.8*uEmber)+vec3(.30,.045,.008)*cr*uEmber)*(.10+1.1*edge*edge)*(1.-gInl); } }`)
      .replace('#include <aomap_fragment>', `
 reflectedLight.indirectDiffuse*=gAO; reflectedLight.indirectSpecular*=mix(1.,gAO,.8); reflectedLight.directDiffuse*=mix(1.,gAO,.5);`);
  };
  return m;
}
