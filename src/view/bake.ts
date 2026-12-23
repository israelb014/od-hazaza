// Procedural materials, painted by the GPU once per theme.
// Each surface gives two maps:  A = sqrt(albedo).rgb + roughness   B = height slope xy + height + spare
import * as THREE from 'three';

export const SURF = {
  walnut: 0, ebony: 1, brass: 2, felt: 3, leather: 4, ceramic: 5, linen: 6, ice: 7, slate: 8, steel: 9,
  copper: 10, bronze: 11, marble: 12, basalt: 13, lapis: 14, oak: 15, stone: 16, velvet: 17,
} as const;
export type Surf = keyof typeof SURF;

const NOISE = /* glsl */ `
// whole-number hash: the same corner gives the same value from every cell and on every graphics chip, so no lines show between cells
float h21(vec2 p){ uvec2 v=uvec2(ivec2(floor(p*512.+.5)))+uint(int(seed*64.)); v=v*1664525u+1013904223u; v.x+=v.y*1664525u; v.y+=v.x*1664525u; v^=v>>16u; v.x+=v.y*1664525u; v.y+=v.x*1664525u; v^=v>>16u; return float(v.x>>8u)/16777216.; }
vec2 h22(vec2 p){ float n=h21(p); return vec2(n,h21(p+n+3.7)); }
vec2 g2(vec2 p){ float a=h21(p)*6.2831853; return vec2(cos(a),sin(a)); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); vec2 u=f*f*f*(f*(f*6.-15.)+10.);
  float n=mix(mix(dot(g2(i),f),dot(g2(i+vec2(1,0)),f-vec2(1,0)),u.x),mix(dot(g2(i+vec2(0,1)),f-vec2(0,1)),dot(g2(i+vec2(1,1)),f-vec2(1,1)),u.x),u.y);
  return clamp(.5+n*.85,0.,1.); }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<6;i++){ s+=a*vn(p); p=mat2(1.6,1.2,-1.2,1.6)*p+7.1; a*=.5; } return s; }
float ridge(vec2 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*(1.-abs(vn(p)*2.-1.)); p=mat2(1.6,1.2,-1.2,1.6)*p+3.3; a*=.5; } return s; }
vec3 worley(vec2 p){ vec2 i=floor(p),f=fract(p); float a=9.,b=9.,id=0.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); vec2 o=h22(i+g); float d=length(g+o-f); if(d<a){b=a;a=d;id=h21(i+g+9.);} else if(d<b)b=d; } return vec3(a,b,id); }
`;

const FRAG = /* glsl */ `precision highp float; precision highp int;
varying vec2 vUv; uniform int kind; uniform int pass_; uniform float seed; uniform float scale; uniform float texel;
${NOISE}
// returns albedo, writes roughness and height
vec3 surf(vec2 p, out float ro, out float h){
  ro=.5; h=0.; vec3 c=vec3(.5);
  if(kind==0||kind==1||kind==15){ // wood, grain along x
    vec2 q=vec2(p.x*.36,p.y);
    float warp=fbm(q*vec2(.8,1.2)+3.)*2.2+fbm(q*vec2(1.6,4.)+11.)*.35;
    float rings=q.y*2.1+warp*2.6;
    float r=fract(rings); r=smoothstep(0.,.8,r)*(1.-smoothstep(.88,1.,r));
    float fine=fbm(vec2(p.x*1.3,p.y*34.+warp*9.));
    float fibre=vn(vec2(p.x*5.,p.y*130.+warp*20.));
    float pl=vn(vec2(p.x*3.1+7.,p.y*74.+warp*18.)); float pore=smoothstep(.66,.86,pl)*smoothstep(.42,.62,vn(p*vec2(1.3,5.)+4.)+.12*fine);
    float chat=fbm(p*vec2(3.2,.7)+20.);
    float t=clamp(r*.30+(fine-.5)*.55+(chat-.5)*.75+.30,0.,1.);
    if(kind==0){ c=mix(vec3(.030,.0095,.0045),vec3(.120,.041,.0155),smoothstep(0.,.62,t)); c=mix(c,vec3(.27,.105,.038),smoothstep(.5,1.,t)*.85); }
    else if(kind==1){ c=mix(vec3(.010,.006,.005),vec3(.060,.030,.019),t); }
    else { c=mix(vec3(.30,.155,.065),vec3(.60,.38,.19),t); }
    c*=1.-.6*pore; c*=.9+.2*fibre;
    ro=.34+.14*(1.-t)+.3*pore; h=-.40*pore+.08*fibre+.08*r;
  } else if(kind==2||kind==9||kind==10){ // brushed metal
    float b=vn(vec2(p.x*3.,p.y*420.))*.6+vn(vec2(p.x*9.,p.y*190.))*.4; float s=fbm(p*1.7);
    c= kind==2?vec3(.80,.55,.24): kind==9?vec3(.50,.52,.55): vec3(.78,.38,.22);
    c*=.86+.2*s; ro=.24+.16*b+.10*s; h=.16*b;
    float sc=smoothstep(.985,1.,vn(p*vec2(3.,60.)+s*4.)); ro+=.2*sc; 
  } else if(kind==3||kind==17){ // felt / velvet
    float f=vn(p*180.)*.5+vn(p*90.+vec2(vn(p*30.)*6.))*.5; float s=fbm(p*2.4);
    c= kind==3?vec3(.020,.052,.040):vec3(.075,.012,.020); c*=.6+.7*f+.35*s; ro=.96; h=.7*f;
  } else if(kind==4){ // leather
    vec3 w=worley(p*30.+fbm(p*9.)*1.6); float cr=smoothstep(.0,.42,w.y-w.x); float s=fbm(p*.9);
    c=mix(vec3(.010,.0055,.004),vec3(.038,.019,.0125),cr*.45+.55*s)*(.7+.6*s); ro=.60-.10*cr; h=.34*cr+.08*vn(p*70.);
  } else if(kind==5){ // glazed ceramic
    float s=fbm(p*1.2); vec3 w=worley(p*4.6+fbm(p*3.)*1.1); float cr=1.-smoothstep(.0,.018,w.y-w.x);
    c=vec3(.80,.77,.70)*(.93+.10*s); c=mix(c,vec3(.52,.46,.36),cr*.22); float sp=smoothstep(.93,.97,vn(p*38.)); c=mix(c,vec3(.42,.33,.22),sp*.25);
    ro=.13+.05*s+.12*cr; h=.40*fbm(p*2.6)-.05*cr;
  } else if(kind==6){ // linen
    float a=sin(p.x*330.+vn(p*vec2(3.,60.))*5.),b=sin(p.y*330.+vn(p*vec2(60.,3.))*5.); float wv=max(a*.5+.5,0.)*step(0.,a*b)+max(b*.5+.5,0.)*step(a*b,0.);
    float s=fbm(p*3.); c=vec3(.16,.20,.25)*(.65+.35*wv)*(.8+.4*s); ro=.93; h=.6*wv;
  } else if(kind==7){ // ice
    float s=fbm(p*1.4+fbm(p*2.)*1.2); float k=pow(ridge(p*1.15+fbm(p*1.7)*.9),7.); float k2=pow(ridge(p*2.8+9.),11.);
    float bub=smoothstep(.10,.03,worley(p*9.).x)*step(.62,worley(p*9.).z); float fr=fbm(p*9.)*fbm(p*31.);
    c=mix(vec3(.13,.33,.46),vec3(.46,.69,.79),s); c=mix(c,vec3(.93,.98,1.),clamp(k*1.7+k2*1.3+bub*.55,0.,1.)); c=mix(c,vec3(.86,.94,.97),smoothstep(.22,.42,fr)*.5);
    ro=.07+.5*smoothstep(.2,.42,fr)+.10*k; h=.35*s-.5*k+.18*fr;
  } else if(kind==8||kind==13||kind==16){ // slate / basalt / sandstone
    float s=fbm(p*2.+fbm(p*1.3)); float g=vn(p*120.)*.5+vn(p*55.)*.5; float l=fbm(vec2(p.x*1.2,p.y*7.)); float pit=smoothstep(.13,.04,worley(p*11.).x);
    if(kind==8){ c=mix(vec3(.040,.050,.060),vec3(.118,.135,.150),l*.6+s*.4)*(.82+.3*g); ro=.62-.12*l+.1*g; h=.5*l+.22*g; }
    else if(kind==13){ c=mix(vec3(.018,.016,.016),vec3(.082,.074,.070),s)*(.65+.6*g); c*=1.-.7*pit; ro=.80-.1*s; h=.4*s+.3*g-.8*pit; }
    else { c=mix(vec3(.38,.29,.19),vec3(.62,.51,.37),s*.6+l*.4)*(.85+.25*g); c*=1.-.35*pit; ro=.86; h=.3*l+.3*g-.5*pit; }
  } else if(kind==11){ // aged bronze
    float s=fbm(p*1.8+fbm(p*3.1)*1.3); float g=fbm(p*14.); float pat=smoothstep(.52,.74,s*.72+g*.36);
    c=mix(vec3(.105,.060,.030),vec3(.235,.135,.062),g); c=mix(c,vec3(.040,.125,.105)*(.7+.7*g),pat*.8); ro=.36+.42*pat+.12*g; h=.16*g+.14*pat;
  } else if(kind==12){ // marble
    float w=fbm(p*1.1)*2.2; float v=pow(1.-abs(sin((p.x*.9+p.y*1.7+w*1.9)*2.1)),14.); float v2=pow(ridge(p*1.5+w*.5),9.); float s=fbm(p*2.+4.);
    float veins=clamp(v*.75+v2*1.3,0.,1.); c=mix(vec3(.80,.765,.70),vec3(.70,.65,.575),s); c=mix(c,vec3(.29,.225,.165),veins*.72); ro=.16+.08*s; h=.04*s;
  } else if(kind==14){ // lapis lazuli
    float s=fbm(p*2.2+fbm(p*1.6)*1.7); float cl=smoothstep(.62,.80,fbm(p*2.6+31.)); float gold=smoothstep(.72,.80,vn(p*30.+s*5.))*smoothstep(.50,.66,fbm(p*3.+8.))*.8;
    float gv=pow(ridge(p*1.05+s*.8),16.)*1.4; gold=clamp(gold+gv,0.,1.);
    c=mix(vec3(.004,.010,.060),vec3(.014,.050,.225),clamp(s*s*1.9,0.,1.)); c=mix(c,vec3(.16,.22,.40),cl*.22); c=mix(c,vec3(.80,.55,.20),gold*.85); ro=.17+.12*cl+.14*gold; h=.10*gold;
  }
  return c;
}
void main(){
  vec2 p=vUv*scale; float ro,h; vec3 c=surf(p,ro,h);
  if(pass_==0){ gl_FragColor=vec4(sqrt(clamp(c,0.,1.)),clamp(ro,.04,1.)); }
  else { float e=texel*scale; float r1,hx,hy; surf(p+vec2(e,0.),r1,hx); surf(p+vec2(0.,e),r1,hy);
    vec2 g=vec2(hx-h,hy-h)/e*.010; float cr=0.; if(kind==13){ vec2 wp=p+vec2(fbm(p*3.),fbm(p*3.+5.))*.5; vec3 w=worley(wp*2.6); vec3 w2=worley(wp*6.+3.); cr=max(1.-smoothstep(0.,.11,w.y-w.x),(1.-smoothstep(0.,.09,w2.y-w2.x))*.55); }
    gl_FragColor=vec4(clamp(g*.5+.5,0.,1.),h*.5+.5,cr); }
}`;

export interface Maps { a: THREE.Texture; b: THREE.Texture; dispose(): void }

export class Baker {
  private cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private scene = new THREE.Scene();
  private mat = new THREE.ShaderMaterial({
    uniforms: { kind: { value: 0 }, pass_: { value: 0 }, seed: { value: 1 }, scale: { value: 5 }, texel: { value: 1 / 1024 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader: FRAG, depthTest: false, depthWrite: false, toneMapped: false,
  });
  private cache = new Map<string, Maps>();
  constructor(private r: THREE.WebGLRenderer) { this.scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mat)); }
  /** `scale` = how many world units the map covers. */
  get(kind: Surf, scale: number, size: number, seed = 1): Maps {
    const k = `${kind}/${scale}/${size}/${seed}`;
    const hit = this.cache.get(k);
    if (hit) { this.cache.delete(k); this.cache.set(k, hit); return hit; }
    const u = this.mat.uniforms;
    u.kind.value = SURF[kind]; u.seed.value = seed; u.scale.value = scale; u.texel.value = 1 / size;
    const prev = this.r.getRenderTarget();
    const rts = [0, 1].map((p) => {
      const rt = new THREE.WebGLRenderTarget(size, size, { depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.MirroredRepeatWrapping, wrapT: THREE.MirroredRepeatWrapping });
      rt.texture.anisotropy = Math.min(4, this.r.capabilities.getMaxAnisotropy());
      u.pass_.value = p;
      this.r.setRenderTarget(rt); this.r.render(this.scene, this.cam);
      return rt;
    });
    this.r.setRenderTarget(prev);
    const m: Maps = { a: rts[0].texture, b: rts[1].texture, dispose: () => rts.forEach((x) => x.dispose()) };
    this.cache.set(k, m);
    return m;
  }
  /** Milliseconds one small surface takes on this device. The first draw only warms the shader up. */
  probe(): number {
    const u = this.mat.uniforms, rt = new THREE.WebGLRenderTarget(256, 256, { depthBuffer: false }), px = new Uint8Array(4); u.kind.value = SURF.walnut; u.scale.value = 5; u.texel.value = 1 / 256; u.pass_.value = 0; let ms = 0;
    for (let i = 0; i < 2; i++) { u.seed.value = 90 + i; const t = performance.now(); this.r.setRenderTarget(rt); this.r.render(this.scene, this.cam); this.r.readRenderTargetPixels(rt, 0, 0, 1, 1, px); ms = performance.now() - t; }
    this.r.setRenderTarget(null); rt.dispose(); return ms;
  }
  /** Drops the least recently used maps. */
  /** A board with every rule on it holds ten surfaces, so eleven never touches one in use. Large ones cost 45 MB each. */
  trim(keep = [...this.cache.keys()].some((k) => k.includes('/2048/')) ? 11 : 14) { for (const [k, m] of this.cache) { if (this.cache.size <= keep) break; m.dispose(); this.cache.delete(k); } }
}
