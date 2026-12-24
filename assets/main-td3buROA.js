const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./worker-BnavziSl.js","./600-iCrNDi5A.js","./600-BXHmzsLw.css"])))=>i.map(i=>d[i]);
import"./600-iCrNDi5A.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wl="188",xd=0,Ec=1,Md=2,va=1,_d=2,ua=3,ds=0,pi=1,on=2,zs=0,ba=1,Xo=2,Ac=3,Rc=4,yd=5,Ns=100,Sd=101,wd=102,Td=103,Ed=104,Ad=200,Rd=201,Cd=202,Ld=203,ru=204,ou=205,Pd=206,Id=207,Nd=208,Dd=209,kd=210,Ud=211,Fd=212,Od=213,zd=214,Zo=0,$o=1,Yo=2,Ta=3,Ko=4,qo=5,Jo=6,Qo=7,lu=0,Bd=1,Gd=2,wn=0,cu=1,hu=2,uu=3,Xl=4,du=5,fu=6,pu=7,mu=300,Wn=301,fs=302,Sr=303,wr=304,jo=1e3,yn=1001,Ea=1002,Nt=1003,io=1004,Cc=1005,di=1006,Hd=1007,Xn=1008,Ei=1009,gu=1010,vu=1011,Aa=1012,Zl=1013,cn=1014,$i=1015,hn=1016,$l=1017,Yl=1018,Gs=1020,bu=35902,xu=35899,Mu=1021,_u=1022,ln=1023,An=1026,_n=1027,yu=1028,Kl=1029,ps=1030,ql=1031,Jl=1033,Tr=33776,Er=33777,Ar=33778,Rr=33779,el=35840,tl=35841,il=35842,nl=35843,sl=36196,al=37492,rl=37496,ol=37488,ll=37489,Ir=37490,cl=37491,hl=37808,ul=37809,dl=37810,fl=37811,pl=37812,ml=37813,gl=37814,vl=37815,bl=37816,xl=37817,Ml=37818,_l=37819,yl=37820,Sl=37821,wl=36492,Tl=36494,El=36495,Al=36283,Rl=36284,Nr=36285,Cl=36286,Vd=3200,Ll=0,Wd=1,On="",Jt="srgb",Dr="srgb-linear",kr="linear",pt="srgb",no=7680,Xd=519,Zd=512,$d=513,Yd=514,Su=515,Kd=516,qd=517,wu=518,Tu=519,Jd=35044,Lc="300 es",Ki=2e3,Ra=2001;function Qd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ur(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jd(){const n=Ur("canvas");return n.style.display="block",n}const Pc={};function Ic(...n){const e="THREE."+n.shift();console.log(e,...n)}function Eu(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Be(...n){n=Eu(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function lt(...n){n=Eu(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function qi(...n){const e=n.join(" ");e in Pc||(Pc[e]=!0,Be(...n))}function ef(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const tf={[Zo]:Zo,[Yo]:Jo,[Ko]:Ko,[Ta]:qo,[$o]:$o,[Jo]:Yo,[Qo]:Qo,[qo]:Ta};class vs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],so=Math.PI/180,Pl=180/Math.PI;function Xs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ei[n&255]+ei[n>>8&255]+ei[n>>16&255]+ei[n>>24&255]+"-"+ei[e&255]+ei[e>>8&255]+"-"+ei[e>>16&15|64]+ei[e>>24&255]+"-"+ei[t&63|128]+ei[t>>8&255]+"-"+ei[t>>16&255]+ei[t>>24&255]+ei[i&255]+ei[i>>8&255]+ei[i>>16&255]+ei[i>>24&255]).toLowerCase()}function Ke(n,e,t){return Math.max(e,Math.min(t,n))}function nf(n,e){return(n%e+e)%e}function ao(n,e,t){return(1-t)*n+t*e}function Il(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Ql(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sf(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function af(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=Ql(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const uc=class uc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};uc.prototype.isVector2=!0;let xe=uc;class Zs{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=a[r+0],f=a[r+1],p=a[r+2],x=a[r+3];if(u!==x||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){const b=Math.acos(g),y=Math.sin(b);m=Math.sin(m*b)/y,o=Math.sin(o*b)/y,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+x*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+x*o;const b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,a,r){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=a[r],d=a[r+1],f=a[r+2],p=a[r+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(a/2),d=l(i/2),f=l(s/2),p=l(a/2);switch(r){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(r-s)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(a-c)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(r-s)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+r*o+s*c-a*l,this._y=s*h+r*l+a*o-i*c,this._z=a*h+r*c+i*l-s*o,this._w=r*h-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const dc=class dc{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*i),h=2*(o*t-a*s),u=2*(a*i-r*t);return this.x=t+l*c+r*u-o*h,this.y=i+l*h+o*c-a*u,this.z=s+l*u+a*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ro.copy(this).projectOnVector(e),this.sub(ro)}reflect(e){return this.sub(ro.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};dc.prototype.isVector3=!0;let B=dc;const ro=new B,Nc=new Zs,fc=class fc{constructor(e,t,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c)}set(e,t,i,s,a,r,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=s[0],g=s[3],m=s[6],b=s[1],y=s[4],_=s[7],R=s[2],w=s[5],v=s[8];return a[0]=r*x+o*b+l*R,a[3]=r*g+o*y+l*w,a[6]=r*m+o*_+l*v,a[1]=c*x+h*b+u*R,a[4]=c*g+h*y+u*w,a[7]=c*m+h*_+u*v,a[2]=d*x+f*b+p*R,a[5]=d*g+f*y+p*w,a[8]=d*m+f*_+p*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*o*c-i*a*h+i*o*l+s*a*c-s*r*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*r-o*c,d=o*l-h*a,f=c*a-r*l,p=t*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(o*i-s*r)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*a-o*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(r*t-i*a)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oo.makeScale(e,t)),this}rotate(e){return qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oo.makeRotation(-e)),this}translate(e,t){return qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};fc.prototype.isMatrix3=!0;let He=fc;const oo=new He,Dc=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kc=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rf(){const n={enabled:!0,workingColorSpace:Dr,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===pt&&(s.r=Tn(s.r),s.g=Tn(s.g),s.b=Tn(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===pt&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===On?kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Dr]:{primaries:e,whitePoint:i,transfer:kr,toXYZ:Dc,fromXYZ:kc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:Dc,fromXYZ:kc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),n}const nt=rf();function Tn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Bs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let bs;class of{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{bs===void 0&&(bs=Ur("canvas")),bs.width=e.width,bs.height=e.height;const s=bs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=bs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ur("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Tn(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Tn(t[i]/255)*255):t[i]=Tn(t[i]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let lf=0;class jl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Xs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(lo(s[r].image)):a.push(lo(s[r]))}else a=lo(s);i.url=a}return t||(e.images[this.uuid]=i),i}}function lo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?of.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}let cf=0;const co=new B;class ai extends vs{constructor(e=ai.DEFAULT_IMAGE,t=ai.DEFAULT_MAPPING,i=yn,s=yn,a=di,r=Xn,o=ln,l=Ei,c=ai.DEFAULT_ANISOTROPY,h=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Xs(),this.name="",this.source=new jl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(co).x}get height(){return this.source.getSize(co).y}get depth(){return this.source.getSize(co).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jo:e.x=e.x-Math.floor(e.x);break;case yn:e.x=e.x<0?0:1;break;case Ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jo:e.y=e.y-Math.floor(e.y);break;case yn:e.y=e.y<0?0:1;break;case Ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=mu;ai.DEFAULT_ANISOTROPY=1;const pc=class pc{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=Ke(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,_=(f+1)/2,R=(m+1)/2,w=(h+d)/4,v=(u+x)/4,M=(p+g)/4;return y>_&&y>R?y<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(y),s=w/i,a=v/i):_>R?_<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(_),i=w/s,a=M/s):R<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(R),i=v/a,s=M/a),this.set(i,s,a,t),this}let b=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pc.prototype.isVector4=!0;let dt=pc;class hf extends vs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];const s=i.count;for(let a=0;a<s;a++)this.textures[a]=new ai({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:di,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++){const o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new jl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ai extends hf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Au extends ai{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class uf extends ai{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const $r=class $r{constructor(e,t,i,s,a,r,o,l,c,h,u,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c,h,u,d,f,p,x,g)}set(e,t,i,s,a,r,o,l,c,h,u,d,f,p,x,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=a,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $r().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/xs.setFromMatrixColumn(e,0).length(),a=1/xs.setFromMatrixColumn(e,1).length(),r=1/xs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){const d=r*h,f=r*u,p=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=r*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d+x*o,t[4]=p*o-f,t[8]=r*c,t[1]=r*u,t[5]=r*h,t[9]=-o,t[2]=f*o-p,t[6]=x+d*o,t[10]=r*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d-x*o,t[4]=-r*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=r*h,t[9]=x-d*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const d=r*h,f=r*u,p=o*h,x=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const d=r*l,f=r*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=r*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){const d=r*l,f=r*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=r*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(df,e,ff)}lookAt(e,t,i){const s=this.elements;return Mi.subVectors(e,t),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),Ln.crossVectors(i,Mi),Ln.lengthSq()===0&&(Math.abs(i.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),Ln.crossVectors(i,Mi)),Ln.normalize(),Ba.crossVectors(Mi,Ln),s[0]=Ln.x,s[4]=Ba.x,s[8]=Mi.x,s[1]=Ln.y,s[5]=Ba.y,s[9]=Mi.y,s[2]=Ln.z,s[6]=Ba.z,s[10]=Mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],g=i[10],m=i[14],b=i[3],y=i[7],_=i[11],R=i[15],w=s[0],v=s[4],M=s[8],A=s[12],E=s[1],L=s[5],F=s[9],N=s[13],I=s[2],U=s[6],G=s[10],O=s[14],$=s[3],X=s[7],q=s[11],oe=s[15];return a[0]=r*w+o*E+l*I+c*$,a[4]=r*v+o*L+l*U+c*X,a[8]=r*M+o*F+l*G+c*q,a[12]=r*A+o*N+l*O+c*oe,a[1]=h*w+u*E+d*I+f*$,a[5]=h*v+u*L+d*U+f*X,a[9]=h*M+u*F+d*G+f*q,a[13]=h*A+u*N+d*O+f*oe,a[2]=p*w+x*E+g*I+m*$,a[6]=p*v+x*L+g*U+m*X,a[10]=p*M+x*F+g*G+m*q,a[14]=p*A+x*N+g*O+m*oe,a[3]=b*w+y*E+_*I+R*$,a[7]=b*v+y*L+_*U+R*X,a[11]=b*M+y*F+_*G+R*q,a[15]=b*A+y*N+_*O+R*oe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15],b=l*f-c*d,y=o*f-c*u,_=o*d-l*u,R=r*f-c*h,w=r*d-l*h,v=r*u-o*h;return t*(x*b-g*y+m*_)-i*(p*b-g*R+m*w)+s*(p*y-x*R+m*v)-a*(p*_-x*w+g*v)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(r*h-o*c)-i*(a*h-o*l)+s*(a*c-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],b=t*o-i*r,y=t*l-s*r,_=t*c-a*r,R=i*l-s*o,w=i*c-a*o,v=s*c-a*l,M=h*x-u*p,A=h*g-d*p,E=h*m-f*p,L=u*g-d*x,F=u*m-f*x,N=d*m-f*g,I=b*N-y*F+_*L+R*E-w*A+v*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/I;return e[0]=(o*N-l*F+c*L)*U,e[1]=(s*F-i*N-a*L)*U,e[2]=(x*v-g*w+m*R)*U,e[3]=(d*w-u*v-f*R)*U,e[4]=(l*E-r*N-c*A)*U,e[5]=(t*N-s*E+a*A)*U,e[6]=(g*_-p*v-m*y)*U,e[7]=(h*v-d*_+f*y)*U,e[8]=(r*F-o*E+c*M)*U,e[9]=(i*E-t*F-a*M)*U,e[10]=(p*w-x*_+m*b)*U,e[11]=(u*_-h*w-f*b)*U,e[12]=(o*A-r*L-l*M)*U,e[13]=(t*L-i*A+s*M)*U,e[14]=(x*y-p*R-g*b)*U,e[15]=(h*R-u*y+d*b)*U,this}scale(e){const t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,o=e.y,l=e.z,c=a*r,h=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*r,0,c*l-s*o,h*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,h=r+r,u=o+o,d=a*c,f=a*h,p=a*u,x=r*h,g=r*u,m=o*u,b=l*c,y=l*h,_=l*u,R=i.x,w=i.y,v=i.z;return s[0]=(1-(x+m))*R,s[1]=(f+_)*R,s[2]=(p-y)*R,s[3]=0,s[4]=(f-_)*w,s[5]=(1-(d+m))*w,s[6]=(g+b)*w,s[7]=0,s[8]=(p+y)*v,s[9]=(g-b)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let r=xs.set(s[0],s[1],s[2]).length();const o=xs.set(s[4],s[5],s[6]).length(),l=xs.set(s[8],s[9],s[10]).length();a<0&&(r=-r),zi.copy(this);const c=1/r,h=1/o,u=1/l;return zi.elements[0]*=c,zi.elements[1]*=c,zi.elements[2]*=c,zi.elements[4]*=h,zi.elements[5]*=h,zi.elements[6]*=h,zi.elements[8]*=u,zi.elements[9]*=u,zi.elements[10]*=u,t.setFromRotationMatrix(zi),i.x=r,i.y=o,i.z=l,this}makePerspective(e,t,i,s,a,r,o=Ki,l=!1){const c=this.elements,h=2*a/(t-e),u=2*a/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s);let p,x;if(l)p=a/(r-a),x=r*a/(r-a);else if(o===Ki)p=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(o===Ra)p=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,a,r,o=Ki,l=!1){const c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s);let p,x;if(l)p=1/(r-a),x=r/(r-a);else if(o===Ki)p=-2/(r-a),x=-(r+a)/(r-a);else if(o===Ra)p=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};$r.prototype.isMatrix4=!0;let Mt=$r;const xs=new B,zi=new Mt,df=new B(0,0,0),ff=new B(1,1,1),Ln=new B,Ba=new B,Mi=new B,Uc=new Mt,Fc=new Zs;class Zn{constructor(e=0,t=0,i=0,s=Zn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ke(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Uc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fc.setFromEuler(this),this.setFromQuaternion(Fc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zn.DEFAULT_ORDER="XYZ";class ec{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let pf=0;const Oc=new B,Ms=new Zs,dn=new Mt,Ga=new B,Js=new B,mf=new B,gf=new Zs,zc=new B(1,0,0),Bc=new B(0,1,0),Gc=new B(0,0,1),Hc={type:"added"},vf={type:"removed"},_s={type:"childadded",child:null},ho={type:"childremoved",child:null};let uo=!0,fo=!0;class Ri extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ri.DEFAULT_UP.clone();const e=new B,t=new Zn,i=new Zs,s=new B(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new He}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=uo,this.matrixWorldAutoUpdate=fo,this.matrixWorldNeedsUpdate=!1,this.layers=new ec,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.premultiply(Ms),this}rotateX(e){return this.rotateOnAxis(zc,e)}rotateY(e){return this.rotateOnAxis(Bc,e)}rotateZ(e){return this.rotateOnAxis(Gc,e)}translateOnAxis(e,t){return Oc.copy(e).applyQuaternion(this.quaternion),this.position.add(Oc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zc,e)}translateY(e){return this.translateOnAxis(Bc,e)}translateZ(e){return this.translateOnAxis(Gc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(dn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ga.copy(e):Ga.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dn.lookAt(Js,Ga,this.up):dn.lookAt(Ga,Js,this.up),this.quaternion.setFromRotationMatrix(dn),s&&(dn.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(dn),this.quaternion.premultiply(Ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hc),_s.child=e,this.dispatchEvent(_s),_s.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vf),ho.child=e,this.dispatchEvent(ho),ho.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hc),_s.child=e,this.dispatchEvent(_s),_s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,e,mf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,gf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*s,a[13]+=i-a[1]*t-a[5]*i-a[9]*s,a[14]+=s-a[2]*t-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),u=r(e.shapes),d=r(e.skeletons),f=r(e.animations),p=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fo=e}}Ri.DEFAULT_UP=new B(0,1,0);class os extends Ri{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bf={type:"move"};class po{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new os,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new os,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new os,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new os;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},qn={h:0,s:0,l:0};function mo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Re{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=nt.workingColorSpace){if(e=nf(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=mo(r,a,e+1/3),this.g=mo(r,a,e),this.b=mo(r,a,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=Jt){function i(a){a!==void 0&&parseFloat(a)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){const i=Ru[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}copyLinearToSRGB(e){return this.r=Bs(e.r),this.g=Bs(e.g),this.b=Bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return nt.workingToColorSpace(ti.copy(this),e),Math.round(Ke(ti.r*255,0,255))*65536+Math.round(Ke(ti.g*255,0,255))*256+Math.round(Ke(ti.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(ti.copy(this),t);const i=ti.r,s=ti.g,a=ti.b,r=Math.max(i,s,a),o=Math.min(i,s,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case i:l=(s-a)/u+(s<a?6:0);break;case s:l=(a-i)/u+2;break;case a:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(ti.copy(this),t),e.r=ti.r,e.g=ti.g,e.b=ti.b,e}getStyle(e=Jt){nt.workingToColorSpace(ti.copy(this),e);const t=ti.r,i=ti.g,s=ti.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(qn),Bi.s===0&&(Bi.h=qn.h),qn.s===0&&(qn.h=Bi.h);const i=ao(Bi.h,qn.h,t),s=ao(Bi.s,qn.s,t),a=ao(Bi.l,qn.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ti=new Re;Re.NAMES=Ru;class Cr extends Ri{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Gi=new B,fn=new B,go=new B,pn=new B,ys=new B,Ss=new B,Vc=new B,vo=new B,bo=new B,xo=new B,Mo=new dt,_o=new dt,yo=new dt;class zn{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Gi.subVectors(e,t),s.cross(Gi);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){Gi.subVectors(s,t),fn.subVectors(i,t),go.subVectors(e,t);const r=Gi.dot(Gi),o=Gi.dot(fn),l=Gi.dot(go),c=fn.dot(fn),h=fn.dot(go),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,p=(r*h-o*l)*d;return a.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,pn)===null?!1:pn.x>=0&&pn.y>=0&&pn.x+pn.y<=1}static getInterpolation(e,t,i,s,a,r,o,l){return this.getBarycoord(e,t,i,s,pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,pn.x),l.addScaledVector(r,pn.y),l.addScaledVector(o,pn.z),l)}static getInterpolatedAttribute(e,t,i,s,a,r){return Mo.setScalar(0),_o.setScalar(0),yo.setScalar(0),Mo.fromBufferAttribute(e,t),_o.fromBufferAttribute(e,i),yo.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Mo,a.x),r.addScaledVector(_o,a.y),r.addScaledVector(yo,a.z),r}static isFrontFacing(e,t,i,s){return Gi.subVectors(i,t),fn.subVectors(e,t),Gi.cross(fn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gi.subVectors(this.c,this.b),fn.subVectors(this.a,this.b),Gi.cross(fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return zn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return zn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return zn.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return zn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return zn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,a=this.c;let r,o;ys.subVectors(s,i),Ss.subVectors(a,i),vo.subVectors(e,i);const l=ys.dot(vo),c=Ss.dot(vo);if(l<=0&&c<=0)return t.copy(i);bo.subVectors(e,s);const h=ys.dot(bo),u=Ss.dot(bo);if(h>=0&&u<=h)return t.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),t.copy(i).addScaledVector(ys,r);xo.subVectors(e,a);const f=ys.dot(xo),p=Ss.dot(xo);if(p>=0&&f<=p)return t.copy(a);const x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(Ss,o);const g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Vc.subVectors(a,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Vc,o);const m=1/(g+x+d);return r=x*m,o=d*m,t.copy(i).addScaledVector(ys,r).addScaledVector(Ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ka{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Hi):Hi.fromBufferAttribute(a,r),Hi.applyMatrix4(e.matrixWorld),this.expandByPoint(Hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ha.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ha.copy(i.boundingBox)),Ha.applyMatrix4(e.matrixWorld),this.union(Ha)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Hi),Hi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Qs),Va.subVectors(this.max,Qs),ws.subVectors(e.a,Qs),Ts.subVectors(e.b,Qs),Es.subVectors(e.c,Qs),!So(xf,ws,Ts,Es,Va)))return!1;Pn.subVectors(Ts,ws),In.subVectors(Es,Ts),Jn.subVectors(ws,Es);let t=[0,-Pn.z,Pn.y,0,-In.z,In.y,0,-Jn.z,Jn.y,Pn.z,0,-Pn.x,In.z,0,-In.x,Jn.z,0,-Jn.x,-Pn.y,Pn.x,0,-In.y,In.x,0,-Jn.y,Jn.x,0];return So(t,ws,Ts,Es,Va)?(Wa.crossVectors(Pn,In),t=[Wa.x,Wa.y,Wa.z],So(t,ws,Ts,Es,Va)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const mn=[new B,new B,new B,new B,new B,new B,new B,new B],Hi=new B,Ha=new ka,ws=new B,Ts=new B,Es=new B,Pn=new B,In=new B,Jn=new B,Qs=new B,Va=new B,Wa=new B,Qn=new B,xf=[1,0,0,0,1,0,0,0,1];function So(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){Qn.fromArray(n,a);const o=s.x*Math.abs(Qn.x)+s.y*Math.abs(Qn.y)+s.z*Math.abs(Qn.z),l=e.dot(Qn),c=t.dot(Qn),h=i.dot(Qn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const zt=new B,Xa=new xe;let Mf=0;class Hn extends vs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Jd,this.updateRanges=[],this.gpuType=$i,this.version=0,this._normalizationScale=e!==void 0?Ql(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Xa.fromBufferAttribute(this,t),Xa.applyMatrix3(e),this.setXY(t,Xa.x,Xa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sf(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):af(e,this.array)}}class Cu extends Hn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Lu extends Hn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class et extends Hn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const _f=new ka,js=new B,wo=new B;class Yr{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):_f.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;js.subVectors(e,this.center);const t=js.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(js,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(js.copy(e.center).add(wo)),this.expandByPoint(js.copy(e.center).sub(wo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let yf=0;const Ni=new Mt,To=new Ri,As=new B,_i=new ka,ea=new ka,ji=new B,Za=new B,$a=new B;class ri extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qd(e)?Lu:Cu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new He().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ni.makeRotationFromQuaternion(e),this.applyMatrix4(Ni),this}rotateX(e){return Ni.makeRotationX(e),this.applyMatrix4(Ni),this}rotateY(e){return Ni.makeRotationY(e),this.applyMatrix4(Ni),this}rotateZ(e){return Ni.makeRotationZ(e),this.applyMatrix4(Ni),this}translate(e,t,i){return Ni.makeTranslation(e,t,i),this.applyMatrix4(Ni),this}scale(e,t,i){return Ni.makeScale(e,t,i),this.applyMatrix4(Ni),this}lookAt(e){return To.lookAt(e),To.updateMatrix(),this.applyMatrix4(To.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new et(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ka);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const a=t[i];_i.setFromBufferAttribute(a),this.morphTargetsRelative?(Za.addVectors(this.boundingBox.min,_i.min),$a.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(Za),this.boundingBox.expandByPoint($a)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const i=this.boundingSphere.center;if(_i.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];ea.setFromBufferAttribute(o),this.morphTargetsRelative?(Za.addVectors(_i.min,ea.min),$a.addVectors(_i.max,ea.max),_i.expandByPoint(Za),_i.expandByPoint($a)):(_i.expandByPoint(ea.min),_i.expandByPoint(ea.max))}_i.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)ji.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(ji));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ji.fromBufferAttribute(o,c),l&&(As.fromBufferAttribute(e,c),ji.add(As)),s=Math.max(s,i.distanceToSquared(ji))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,a=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Hn(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)o[A]=new B,l[A]=new B;const h=new B,u=new B,d=new B,f=new xe,p=new xe,x=new xe,g=new B,m=new B;function b(A,E,L){c[A]=c[E]=c[L]=1,h.fromBufferAttribute(i,A),u.fromBufferAttribute(i,E),d.fromBufferAttribute(i,L),f.fromBufferAttribute(a,A),p.fromBufferAttribute(a,E),x.fromBufferAttribute(a,L),u.sub(h),d.sub(h),p.sub(f),x.sub(f);const F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(F),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(F),o[A].add(g),o[E].add(g),o[L].add(g),l[A].add(m),l[E].add(m),l[L].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let A=0,E=y.length;A<E;++A){const L=y[A],F=L.start,N=L.count;for(let I=F,U=Math.min(e.count,F+N);I<U;I+=3)b(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const _=new B,R=new B,w=new B,v=new B;function M(A){w.fromBufferAttribute(s,A),v.copy(w);const E=o[A];_.copy(E),_.sub(w.multiplyScalar(w.dot(E))).normalize(),_.lengthSq()===0&&(Math.abs(v.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(v,_).normalize()),R.crossVectors(v,E);const F=R.dot(l[A])<0?-1:1;r.setXYZW(A,_.x,_.y,_.z,F)}for(let A=0,E=i.count;A<E;++A)c[A]&&M(A);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Hn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new B,a=new B,r=new B,o=new B,l=new B,c=new B,h=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){const p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),a.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),h.subVectors(r,a),u.subVectors(s,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ji.fromBufferAttribute(e,t),ji.normalize(),e.setXYZ(t,ji.x,ji.y,ji.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Hn(d,h,u)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ri,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const a=e.morphAttributes;for(const c in a){const h=[],u=a[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Eo=new B,Sf=new B,wf=new He;class xn{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Eo.subVectors(i,t).cross(Sf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Eo),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||wf.getNormalMatrix(e),s=this.coplanarPoint(Eo).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Tf=0;class $s extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=Xs(),this.name="",this.type="Material",this.blending=ba,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ru,this.blendDst=ou,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=Ta,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=no,this.stencilZFail=no,this.stencilZPass=no,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new xn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const gn=new B,Ao=new B,Ya=new B,Ka=new B;class tc{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gn.copy(this.origin).addScaledVector(this.direction,t),gn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ao.copy(e).add(t).multiplyScalar(.5),Ya.copy(t).sub(e).normalize(),Ka.copy(this.origin).sub(Ao);const a=e.distanceTo(t)*.5,r=-this.direction.dot(Ya),o=Ka.dot(this.direction),l=-Ka.dot(Ya),c=Ka.lengthSq(),h=Math.abs(1-r*r);let u,d,f,p;if(h>0)if(u=r*l-o,d=r*o-l,p=a*h,u>=0)if(d>=-p)if(d<=p){const x=1/h;u*=x,d*=x,f=u*(u+r*d+2*o)+d*(r*u+d+2*l)+c}else d=a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-r*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-a,-l),a),f=d*(d+2*l)+c):(u=Math.max(0,-(r*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c);else d=r>0?-a:a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ao).addScaledVector(Ya,d),f}intersectSphere(e,t){if(e.radius<0)return null;gn.subVectors(e.center,this.origin);const i=gn.dot(this.direction),s=gn.dot(gn)-i*i,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(a=(e.min.y-d.y)*h,r=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,r=(e.min.y-d.y)*h),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,gn)!==null}intersectTriangle(e,t,i,s,a){const r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-r.x,d=e.y-r.y,f=e.z-r.z,p=t.x-r.x,x=t.y-r.y,g=t.z-r.z,m=i.x-r.x,b=i.y-r.y,y=i.z-r.z,_=Math.abs(l),R=Math.abs(c),w=Math.abs(h);let v,M,A,E,L,F,N,I,U,G,O,$;if(_>=R&&_>=w?(A=l,F=u,U=p,$=m,l>=0?(v=c,M=h,E=d,L=f,N=x,I=g,G=b,O=y):(v=h,M=c,E=f,L=d,N=g,I=x,G=y,O=b)):R>=w?(A=c,F=d,U=x,$=b,c>=0?(v=h,M=l,E=f,L=u,N=g,I=p,G=y,O=m):(v=l,M=h,E=u,L=f,N=p,I=g,G=m,O=y)):(A=h,F=f,U=g,$=y,h>=0?(v=l,M=c,E=u,L=d,N=p,I=x,G=m,O=b):(v=c,M=l,E=d,L=u,N=x,I=p,G=b,O=m)),A===0)return null;const X=v/A,q=M/A,oe=1/A,Se=E-X*F,je=L-q*F,j=N-X*U,Me=I-q*U,Te=G-X*$,De=O-q*$,_e=Te*Me-De*j,Ve=Se*De-je*Te,Ft=j*je-Me*Se;if(s){if(_e<0||Ve<0||Ft<0)return null}else if((_e<0||Ve<0||Ft<0)&&(_e>0||Ve>0||Ft>0))return null;const ke=_e+Ve+Ft;if(ke===0)return null;const ft=oe*(_e*F+Ve*U+Ft*$);return(ke>0?ft<0:ft>0)?null:this.at(ft/ke,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xi extends $s{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Wc=new Mt,jn=new tc,qa=new Yr,Xc=new B,Ja=new B,Qa=new B,ja=new B,Zc=new B,$c=new B,Yc=new B,er=new xe,tr=new xe,ir=new xe,Ro=new dt,nr=new dt,Kc=new B,sr=new B;class Qe extends Ri{constructor(e=new ri,t=new Xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const s=this.geometry,a=s.attributes[e],r=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(a,t);const l=this.morphTargetInfluences;if(r&&l){nr.setScalar(0);for(let c=0,h=r.length;c<h;c++){const u=l[c];u!==0&&(Ro.fromBufferAttribute(r[c],t),o?nr.addScaledVector(Ro,u):nr.addScaledVector(Ro.sub(i),u))}i.add(nr)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qa.copy(i.boundingSphere),qa.applyMatrix4(a),jn.copy(e.ray).recast(e.near),!(qa.containsPoint(jn.origin)===!1&&(jn.intersectSphere(qa,Xc)===null||jn.origin.distanceToSquared(Xc)>(e.far-e.near)**2))&&(Wc.copy(a).invert(),jn.copy(e.ray).applyMatrix4(Wc),!(i.boundingBox!==null&&jn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,jn)))}_computeIntersections(e,t,i){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){const g=d[p],m=r[g.materialIndex],b=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=b,R=y;_<R;_+=3){const w=o.getX(_),v=o.getX(_+1),M=o.getX(_+2);s=ar(this,m,e,i,c,h,u,w,v,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){const b=o.getX(g),y=o.getX(g+1),_=o.getX(g+2);s=ar(this,r,e,i,c,h,u,b,y,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){const g=d[p],m=r[g.materialIndex],b=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=b,R=y;_<R;_+=3){const w=_,v=_+1,M=_+2;s=ar(this,m,e,i,c,h,u,w,v,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){const b=g,y=g+1,_=g+2;s=ar(this,r,e,i,c,h,u,b,y,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Ef(n,e,t,i,s,a,r,o){let l;if(e.side===pi?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,e.side===ds,o),l===null)return null;sr.copy(o),sr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(sr);return c<t.near||c>t.far?null:{distance:c,point:sr.clone(),object:n}}function ar(n,e,t,i,s,a,r,o,l,c){n.getVertexAttribute("position",o,Ja),n.getVertexAttribute("position",l,Qa),n.getVertexAttribute("position",c,ja);const h=Ef(n,e,t,i,Ja,Qa,ja,Kc);if(h){const u=new B;zn.getBarycoord(Kc,Ja,Qa,ja,u),s&&(n.getVertexAttribute("uv",o,er),n.getVertexAttribute("uv",l,tr),n.getVertexAttribute("uv",c,ir),h.uv=new xe().addScaledVector(er,u.x).addScaledVector(tr,u.y).addScaledVector(ir,u.z)),a&&(n.getVertexAttribute("uv1",o,er),n.getVertexAttribute("uv1",l,tr),n.getVertexAttribute("uv1",c,ir),h.uv1=new xe().addScaledVector(er,u.x).addScaledVector(tr,u.y).addScaledVector(ir,u.z)),r&&(n.getVertexAttribute("normal",o,Zc),n.getVertexAttribute("normal",l,$c),n.getVertexAttribute("normal",c,Yc),h.normal=new B().addScaledVector(Zc,u.x).addScaledVector($c,u.y).addScaledVector(Yc,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new B,materialIndex:0};zn.getNormal(Ja,Qa,ja,d.normal),h.face=d,h.barycoord=u}return h}class Af extends ai{constructor(e=null,t=1,i=1,s,a,r,o,l,c=Nt,h=Nt,u,d){super(null,r,o,l,c,h,s,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const es=new Yr,Rf=new xe(.5,.5),rr=new B;class Ca{constructor(e=new xn,t=new xn,i=new xn,s=new xn,a=new xn,r=new xn){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ki,i=!1){const s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],h=a[4],u=a[5],d=a[6],f=a[7],p=a[8],x=a[9],g=a[10],m=a[11],b=a[12],y=a[13],_=a[14],R=a[15];if(s[0].setComponents(c-r,f-h,m-p,R-b).normalize(),s[1].setComponents(c+r,f+h,m+p,R+b).normalize(),s[2].setComponents(c+o,f+u,m+x,R+y).normalize(),s[3].setComponents(c-o,f-u,m-x,R-y).normalize(),i)s[4].setComponents(l,d,g,_).normalize(),s[5].setComponents(c-l,f-d,m-g,R-_).normalize();else if(s[4].setComponents(c-l,f-d,m-g,R-_).normalize(),t===Ki)s[5].setComponents(c+l,f+d,m+g,R+_).normalize();else if(t===Ra)s[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);const t=Rf.distanceTo(e.center);return es.radius=.7071067811865476+t,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(rr.x=s.normal.x>0?e.max.x:e.min.x,rr.y=s.normal.y>0?e.max.y:e.min.y,rr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(rr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const qc=new Mt;class ic{constructor(){this.coordinateSystem=Ki,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const a=t[s];qc.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ca),i[s].setFromProjectionMatrix(qc,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ca),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new ic().copy(this)}}class Pu extends $s{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Jc=new Mt,Nl=new tc,or=new Yr,lr=new B;class Cf extends Ri{constructor(e=new ri,t=new Pu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),or.copy(i.boundingSphere),or.applyMatrix4(s),or.radius+=a,e.ray.intersectsSphere(or)===!1)return;Jc.copy(s).invert(),Nl.copy(e.ray).applyMatrix4(Jc);const o=a/s.getMaxScaleOnAxis(),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let p=d,x=f;p<x;p++){const g=c.getX(p);lr.fromBufferAttribute(u,g),Qc(lr,g,l,s,e,t,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let p=d,x=f;p<x;p++)lr.fromBufferAttribute(u,p),Qc(lr,p,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Qc(n,e,t,i,s,a,r){const o=Nl.distanceSqToPoint(n);if(o<t){const l=new B;Nl.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class Iu extends ai{constructor(e=[],t=Wn,i,s,a,r,o,l,c,h){super(e,t,i,s,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class an extends ai{constructor(e,t,i,s,a,r,o,l,c){super(e,t,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hs extends ai{constructor(e,t,i=cn,s,a,r,o=Nt,l=Nt,c,h=An,u=1){if(h!==An&&h!==_n)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,a,r,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Nu extends Hs{constructor(e,t=cn,i=Wn,s,a,r=Nt,o=Nt,l,c=An){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,a,r,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Du extends ai{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ua extends ri{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,i,t,e,r,a,0),p("z","y","x",1,-1,i,t,-e,r,a,1),p("x","z","y",1,1,e,i,t,s,r,2),p("x","z","y",1,-1,e,i,-t,s,r,3),p("x","y","z",1,-1,e,t,i,s,a,4),p("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(u,2));function p(x,g,m,b,y,_,R,w,v,M,A){const E=_/v,L=R/M,F=_/2,N=R/2,I=w/2,U=v+1,G=M+1;let O=0,$=0;const X=new B;for(let q=0;q<G;q++){const oe=q*L-N;for(let Se=0;Se<U;Se++){const je=Se*E-F;X[x]=je*b,X[g]=oe*y,X[m]=I,c.push(X.x,X.y,X.z),X[x]=0,X[g]=0,X[m]=w>0?1:-1,h.push(X.x,X.y,X.z),u.push(Se/v),u.push(1-q/M),O+=1}}for(let q=0;q<M;q++)for(let oe=0;oe<v;oe++){const Se=d+oe+U*q,je=d+oe+U*(q+1),j=d+(oe+1)+U*(q+1),Me=d+(oe+1)+U*q;l.push(Se,je,Me),l.push(je,j,Me),$+=6}o.addGroup(f,$,A),f+=$,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ua(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class xa extends ri{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const a=[],r=[],o=[],l=[],c=new B,h=new xe;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[d]/e+1)/2,h.y=(r[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(o,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xa(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class nc extends ri{constructor(e=1,t=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const h=[],u=[],d=[],f=[];let p=0;const x=[],g=i/2;let m=0;b(),r===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(f,2));function b(){const _=new B,R=new B;let w=0;const v=(t-e)/i;for(let M=0;M<=a;M++){const A=[],E=M/a,L=E*(t-e)+e;for(let F=0;F<=s;F++){const N=F/s,I=N*l+o,U=Math.sin(I),G=Math.cos(I);R.x=L*U,R.y=-E*i+g,R.z=L*G,u.push(R.x,R.y,R.z),_.set(U,v,G).normalize(),d.push(_.x,_.y,_.z),f.push(N,1-E),A.push(p++)}x.push(A)}for(let M=0;M<s;M++)for(let A=0;A<a;A++){const E=x[A][M],L=x[A+1][M],F=x[A+1][M+1],N=x[A][M+1];(e>0||A!==0)&&(h.push(E,L,N),w+=3),(t>0||A!==a-1)&&(h.push(L,F,N),w+=3)}c.addGroup(m,w,0),m+=w}function y(_){const R=p,w=new xe,v=new B;let M=0;const A=_===!0?e:t,E=_===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,g*E,0),d.push(0,E,0),f.push(.5,.5),p++;const L=p;for(let F=0;F<=s;F++){const I=F/s*l+o,U=Math.cos(I),G=Math.sin(I);v.x=A*G,v.y=g*E,v.z=A*U,u.push(v.x,v.y,v.z),d.push(0,E,0),w.x=U*.5+.5,w.y=G*.5*E+.5,f.push(w.x,w.y),p++}for(let F=0;F<s;F++){const N=R+F,I=L+F;_===!0?h.push(I,I+1,N):h.push(I+1,I,N),M+=3}c.addGroup(m,M,_===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class un{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Be("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),a+=i.distanceTo(s),t.push(a),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const a=i.length;let r;t?r=t:r=e*i[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(a-1);const h=i[s],d=i[s+1]-h,f=(r-h)/d;return(s+f)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);const r=this.getPoint(s),o=this.getPoint(a),l=t||(r.isVector2?new xe:new B);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new B,s=[],a=[],r=[],o=new B,l=new Mt;for(let f=0;f<=e;f++){const p=f/e;s[f]=this.getTangentAt(p,new B)}a[0]=new B,r[0]=new B;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(Ke(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(o,p))}r[f].crossVectors(s[f],a[f])}if(t===!0){let f=Math.acos(Ke(a[0].dot(a[e]),-1,1));f/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let p=1;p<=e;p++)a[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),r[p].crossVectors(s[p],a[p])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class sc extends un{constructor(e=0,t=0,i=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new xe){const i=t,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);const o=this.aStartAngle+e*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Lf extends sc{constructor(e,t,i,s,a,r){super(e,t,i,i,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function ac(){let n=0,e=0,t=0,i=0;function s(a,r,o,l){n=a,e=o,t=-3*a+3*r-2*o-l,i=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,h,u){let d=(r-a)/c-(o-a)/(c+h)+(o-r)/h,f=(o-r)/h-(l-r)/(h+u)+(l-o)/u;d*=h,f*=h,s(r,o,d,f)},calc:function(a){const r=a*a,o=r*a;return n+e*a+t*r+i*o}}}const jc=new B,eh=new B,Co=new ac,Lo=new ac,Po=new ac;class ku extends un{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new B){const i=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%a]:(eh.subVectors(s[0],s[1]).add(s[0]),c=eh);const u=s[o%a],d=s[(o+1)%a];if(this.closed||o+2<a?h=s[(o+2)%a]:(jc.subVectors(s[a-1],s[a-2]).add(s[a-1]),h=jc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Co.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,g),Lo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,g),Po.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Co.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Lo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Po.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Co.calc(l),Lo.calc(l),Po.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function th(n,e,t,i,s){const a=(i-e)*.5,r=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+a+r)*l+(-3*t+3*i-2*a-r)*o+a*n+t}function Pf(n,e){const t=1-n;return t*t*e}function If(n,e){return 2*(1-n)*n*e}function Nf(n,e){return n*n*e}function Ma(n,e,t,i){return Pf(n,e)+If(n,t)+Nf(n,i)}function Df(n,e){const t=1-n;return t*t*t*e}function kf(n,e){const t=1-n;return 3*t*t*n*e}function Uf(n,e){return 3*(1-n)*n*n*e}function Ff(n,e){return n*n*n*e}function _a(n,e,t,i,s){return Df(n,e)+kf(n,t)+Uf(n,i)+Ff(n,s)}class Uu extends un{constructor(e=new xe,t=new xe,i=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new xe){const i=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(_a(e,s.x,a.x,r.x,o.x),_a(e,s.y,a.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Of extends un{constructor(e=new B,t=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new B){const i=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(_a(e,s.x,a.x,r.x,o.x),_a(e,s.y,a.y,r.y,o.y),_a(e,s.z,a.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Fu extends un{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zf extends un{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ou extends un{constructor(e=new xe,t=new xe,i=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new xe){const i=t,s=this.v0,a=this.v1,r=this.v2;return i.set(Ma(e,s.x,a.x,r.x),Ma(e,s.y,a.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Bf extends un{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){const i=t,s=this.v0,a=this.v1,r=this.v2;return i.set(Ma(e,s.x,a.x,r.x),Ma(e,s.y,a.y,r.y),Ma(e,s.z,a.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zu extends un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){const i=t,s=this.points,a=(s.length-1)*e,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return i.set(th(o,l.x,c.x,h.x,u.x),th(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new xe().fromArray(s))}return this}}var ih=Object.freeze({__proto__:null,ArcCurve:Lf,CatmullRomCurve3:ku,CubicBezierCurve:Uu,CubicBezierCurve3:Of,EllipseCurve:sc,LineCurve:Fu,LineCurve3:zf,QuadraticBezierCurve:Ou,QuadraticBezierCurve3:Bf,SplineCurve:zu});class Gf extends un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ih[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let a=0;for(;a<s.length;){if(s[a]>=i){const r=s[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,t)}a++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,a=this.curves;s<a.length;s++){const r=a[s],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new ih[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class nh extends Gf{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Fu(this.currentPoint.clone(),new xe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const a=new Ou(this.currentPoint.clone(),new xe(e,t),new xe(i,s));return this.curves.push(a),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,a,r){const o=new Uu(this.currentPoint.clone(),new xe(e,t),new xe(i,s),new xe(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new zu(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,a,r){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,a,r),this}absarc(e,t,i,s,a,r){return this.absellipse(e,t,i,i,s,a,r),this}ellipse(e,t,i,s,a,r,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,a,r,o,l),this}absellipse(e,t,i,s,a,r,o,l){const c=new sc(e,t,i,s,a,r,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Bu extends nh{constructor(e){super(e),this.uuid=Xs(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new nh().fromJSON(s))}return this}}function Hf(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let a=Gu(n,0,s,t,!0);const r=[];if(!a||a.next===a.prev)return r;let o,l,c;if(i&&(a=$f(n,e,a,t)),n.length>80*t){o=n[0],l=n[1];let h=o,u=l;for(let d=t;d<s;d+=t){const f=n[d],p=n[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return La(a,r,t,o,l,c,0),r}function Gu(n,e,t,i,s){let a;if(s===sp(n,e,t,i)>0)for(let r=e;r<t;r+=i)a=sh(r/i|0,n[r],n[r+1],a);else for(let r=t-i;r>=e;r-=i)a=sh(r/i|0,n[r],n[r+1],a);return a&&Vs(a,a.next)&&(Ia(a),a=a.next),a}function ms(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Vs(t,t.next)||Ct(t.prev,t,t.next)===0)){if(Ia(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function La(n,e,t,i,s,a,r){if(!n)return;!r&&a&&Qf(n,i,s,a);let o=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(a?Wf(n,i,s,a):Vf(n)){e.push(l.i,n.i,c.i),Ia(n),n=c.next,o=c.next;continue}if(n=c,n===o){r?r===1?(n=Xf(ms(n),e),La(n,e,t,i,s,a,2)):r===2&&Zf(n,e,t,i,s,a):La(ms(n),e,t,i,s,a,1);break}}}function Vf(n){const e=n.prev,t=n,i=n.next;if(Ct(e,t,i)>=0)return!1;const s=e.x,a=t.x,r=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,a,r),u=Math.min(o,l,c),d=Math.max(s,a,r),f=Math.max(o,l,c);let p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&da(s,o,a,l,r,c,p.x,p.y)&&Ct(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Wf(n,e,t,i){const s=n.prev,a=n,r=n.next;if(Ct(s,a,r)>=0)return!1;const o=s.x,l=a.x,c=r.x,h=s.y,u=a.y,d=r.y,f=Math.min(o,l,c),p=Math.min(h,u,d),x=Math.max(o,l,c),g=Math.max(h,u,d),m=Dl(f,p,e,t,i),b=Dl(x,g,e,t,i);let y=n.prevZ,_=n.nextZ;for(;y&&y.z>=m&&_&&_.z<=b;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==r&&da(o,h,l,u,c,d,y.x,y.y)&&Ct(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==r&&da(o,h,l,u,c,d,_.x,_.y)&&Ct(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==r&&da(o,h,l,u,c,d,y.x,y.y)&&Ct(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=b;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==r&&da(o,h,l,u,c,d,_.x,_.y)&&Ct(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Xf(n,e){let t=n;do{const i=t.prev,s=t.next.next;!Vs(i,s)&&Vu(i,t,t.next,s)&&Pa(i,s)&&Pa(s,i)&&(e.push(i.i,t.i,s.i),Ia(t),Ia(t.next),t=n=s),t=t.next}while(t!==n);return ms(t)}function Zf(n,e,t,i,s,a){let r=n;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&tp(r,o)){let l=Wu(r,o);r=ms(r,r.next),l=ms(l,l.next),La(r,e,t,i,s,a,0),La(l,e,t,i,s,a,0);return}o=o.next}r=r.next}while(r!==n)}function $f(n,e,t,i){const s=[];for(let a=0,r=e.length;a<r;a++){const o=e[a]*i,l=a<r-1?e[a+1]*i:n.length,c=Gu(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(ep(c))}s.sort(Yf);for(let a=0;a<s.length;a++)t=Kf(s[a],t);return t}function Yf(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Kf(n,e){const t=qf(n,e);if(!t)return e;const i=Wu(t,n);return ms(i,i.next),ms(t,t.next)}function qf(n,e){let t=e;const i=n.x,s=n.y;let a=-1/0,r;if(Vs(n,t))return t;do{if(Vs(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>a&&(a=u,r=t.x<t.next.x?t:t.next,u===i))return r}t=t.next}while(t!==e);if(!r)return null;const o=r,l=r.x,c=r.y;let h=1/0;t=r;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Hu(s<c?i:a,s,l,c,s<c?a:i,s,t.x,t.y)){const u=Math.abs(s-t.y)/(i-t.x);Pa(t,n)&&(u<h||u===h&&(t.x>r.x||t.x===r.x&&Jf(r,t)))&&(r=t,h=u)}t=t.next}while(t!==o);return r}function Jf(n,e){return Ct(n.prev,n,e.prev)<0&&Ct(e.next,n,n.next)<0}function Qf(n,e,t,i){let s=n;do s.z===0&&(s.z=Dl(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,jf(s)}function jf(n){let e,t=1;do{let i=n,s;n=null;let a=null;for(e=0;i;){e++;let r=i,o=0;for(let c=0;c<t&&(o++,r=r.nextZ,!!r);c++);let l=t;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||i.z<=r.z)?(s=i,i=i.nextZ,o--):(s=r,r=r.nextZ,l--),a?a.nextZ=s:n=s,s.prevZ=a,a=s;i=r}a.nextZ=null,t*=2}while(e>1);return n}function Dl(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function ep(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Hu(n,e,t,i,s,a,r,o){return(s-r)*(e-o)>=(n-r)*(a-o)&&(n-r)*(i-o)>=(t-r)*(e-o)&&(t-r)*(a-o)>=(s-r)*(i-o)}function da(n,e,t,i,s,a,r,o){return!(n===r&&e===o)&&Hu(n,e,t,i,s,a,r,o)}function tp(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!ip(n,e)&&(Pa(n,e)&&Pa(e,n)&&np(n,e)&&(Ct(n.prev,n,e.prev)||Ct(n,e.prev,e))||Vs(n,e)&&Ct(n.prev,n,n.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Vs(n,e){return n.x===e.x&&n.y===e.y}function Vu(n,e,t,i){const s=hr(Ct(n,e,t)),a=hr(Ct(n,e,i)),r=hr(Ct(t,i,n)),o=hr(Ct(t,i,e));return!!(s!==a&&r!==o||s===0&&cr(n,t,e)||a===0&&cr(n,i,e)||r===0&&cr(t,n,i)||o===0&&cr(t,e,i))}function cr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function hr(n){return n>0?1:n<0?-1:0}function ip(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Vu(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Pa(n,e){return Ct(n.prev,n,n.next)<0?Ct(n,e,n.next)>=0&&Ct(n,n.prev,e)>=0:Ct(n,e,n.prev)<0||Ct(n,n.next,e)<0}function np(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,a=(n.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&s<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Wu(n,e){const t=kl(n.i,n.x,n.y),i=kl(e.i,e.x,e.y),s=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function sh(n,e,t,i){const s=kl(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ia(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function kl(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sp(n,e,t,i){let s=0;for(let a=e,r=t-i;a<t;a+=i)s+=(n[r]-n[a])*(n[a+1]+n[r+1]),r=a;return s}class ap{static triangulate(e,t,i=2){return Hf(e,t,i)}}class ya{static area(e){const t=e.length;let i=0;for(let s=t-1,a=0;a<t;s=a++)i+=e[s].x*e[a].y-e[a].x*e[s].y;return i*.5}static isClockWise(e){return ya.area(e)<0}static triangulateShape(e,t){const i=[],s=[],a=[];ah(e),rh(i,e);let r=e.length;t.forEach(ah);for(let l=0;l<t.length;l++)s.push(r),r+=t[l].length,rh(i,t[l]);const o=ap.triangulate(i,s);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}}function ah(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function rh(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class ui extends ri{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){const b=m*d-r;for(let y=0;y<c;y++){const _=y*u-a;p.push(_,-b,0),x.push(0,0,1),g.push(y/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){const y=b+c*m,_=b+c*(m+1),R=b+1+c*(m+1),w=b+1+c*m;f.push(y,_,w),f.push(_,R,w)}this.setIndex(f),this.setAttribute("position",new et(p,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ui(e.width,e.height,e.widthSegments,e.heightSegments)}}class rc extends ri{constructor(e=new Bu([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],s=[],a=[],r=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new et(s,3)),this.setAttribute("normal",new et(a,3)),this.setAttribute("uv",new et(r,2));function c(h){const u=s.length/3,d=h.extractPoints(t);let f=d.shape;const p=d.holes;ya.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){const b=p[g];ya.isClockWise(b)===!0&&(p[g]=b.reverse())}const x=ya.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){const b=p[g];f=f.concat(b)}for(let g=0,m=f.length;g<m;g++){const b=f[g];s.push(b.x,b.y,0),a.push(0,0,1),r.push(b.x,b.y)}for(let g=0,m=x.length;g<m;g++){const b=x[g],y=b[0]+u,_=b[1]+u,R=b[2]+u;i.push(y,_,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return rp(t,e)}static fromJSON(e,t){const i=[];for(let s=0,a=e.shapes.length;s<a;s++){const r=t[e.shapes[s]];i.push(r)}return new rc(i,e.curveSegments)}}function rp(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}class Na extends ri{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const h=[],u=new B,d=new B,f=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){const b=[],y=m/i,_=r+y*o,R=e*Math.cos(_),w=Math.sqrt(e*e-R*R);let v=0;m===0&&r===0?v=.5/t:m===i&&l===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){const A=M/t,E=s+A*a;u.x=-w*Math.cos(E),u.y=R,u.z=w*Math.sin(E),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(A+v,1-y),b.push(c++)}h.push(b)}for(let m=0;m<i;m++)for(let b=0;b<t;b++){const y=h[m][b+1],_=h[m][b],R=h[m+1][b],w=h[m+1][b+1];(m!==0||r>0)&&f.push(y,_,w),(m!==i-1||l<Math.PI)&&f.push(_,R,w)}this.setIndex(f),this.setAttribute("position",new et(p,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Na(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Fr extends ri{constructor(e=1,t=.4,i=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],h=[],u=[],d=new B,f=new B,p=new B;for(let x=0;x<=i;x++){const g=r+x/i*o;for(let m=0;m<=s;m++){const b=m/s*a;f.x=(e+t*Math.cos(g))*Math.cos(b),f.y=(e+t*Math.cos(g))*Math.sin(b),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(b),d.y=e*Math.sin(b),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=s;g++){const m=(s+1)*x+g-1,b=(s+1)*(x-1)+g-1,y=(s+1)*(x-1)+g,_=(s+1)*x+g;l.push(m,b,_),l.push(b,y,_)}this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ws(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(oh(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(oh(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][i]=a}else e[t][i]=s.slice();else e[t][i]=s}}return e}function li(n){const e={};for(let t=0;t<n.length;t++){const i=Ws(n[t]);for(const s in i)e[s]=i[s]}return e}function oh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function op(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Xu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const lp={clone:Ws,merge:li};var cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rn extends $s{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cp,this.fragmentShader=hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=op(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Re().setHex(s.value);break;case"v2":this.uniforms[i].value=new xe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new dt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new He().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Mt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class up extends Rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class dp extends $s{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ll,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Lr extends dp{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class fp extends $s{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class pp extends $s{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class mp extends Ri{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Io=new Mt,lh=new B,ch=new B;class gp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=Ei,this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ca,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;lh.setFromMatrixPosition(e.matrixWorld),t.position.copy(lh),ch.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ch),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Io.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Io,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;e.coordinateSystem===Ra||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Io)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ur=new B,dr=new Zs,en=new B;class Zu extends Ri{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=Ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ur,dr,en),en.x===1&&en.y===1&&en.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ur,dr,en.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ur,dr,en),en.x===1&&en.y===1&&en.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ur,dr,en.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Nn=new B,hh=new xe,uh=new xe;class Di extends Zu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Pl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pl*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Nn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Nn.x,Nn.y).multiplyScalar(-e/Nn.z),Nn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Nn.x,Nn.y).multiplyScalar(-e/Nn.z)}getViewSize(e,t){return this.getViewBounds(e,hh,uh),t.subVectors(uh,hh)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(so*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class oc extends Zu{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-e,r=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class vp extends gp{constructor(){super(new oc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class No extends mp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ri.DEFAULT_UP),this.updateMatrix(),this.target=new Ri,this.shadow=new vp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Rs=-90,Cs=1;class lc extends Ri{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Di(Rs,Cs,e,t);s.layers=this.layers,this.add(s);const a=new Di(Rs,Cs,e,t);a.layers=this.layers,this.add(a);const r=new Di(Rs,Cs,e,t);r.layers=this.layers,this.add(r);const o=new Di(Rs,Cs,e,t);o.layers=this.layers,this.add(o);const l=new Di(Rs,Cs,e,t);l.layers=this.layers,this.add(l);const c=new Di(Rs,Cs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,o,l]=t;for(const c of t)this.remove(c);if(e===Ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class bp extends Di{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const dh=new Mt;class xp{constructor(e,t,i=0,s=1/0){this.ray=new tc(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ec,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):lt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return dh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dh),this}intersectObject(e,t=!0,i=[]){return Ul(e,this,i,t),i.sort(fh),i}intersectObjects(e,t=!0,i=[]){for(let s=0,a=e.length;s<a;s++)Ul(e[s],this,i,t);return i.sort(fh),i}}function fh(n,e){return n.distance-e.distance}function Ul(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const a=n.children;for(let r=0,o=a.length;r<o;r++)Ul(a[r],e,t,!0)}}function ph(n,e,t,i){const s=Mp(i);switch(t){case Mu:return n*e;case yu:return n*e/s.components*s.byteLength;case Kl:return n*e/s.components*s.byteLength;case ps:return n*e*2/s.components*s.byteLength;case ql:return n*e*2/s.components*s.byteLength;case _u:return n*e*3/s.components*s.byteLength;case ln:return n*e*4/s.components*s.byteLength;case Jl:return n*e*4/s.components*s.byteLength;case Tr:case Er:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ar:case Rr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tl:case nl:return Math.max(n,16)*Math.max(e,8)/4;case el:case il:return Math.max(n,8)*Math.max(e,8)/2;case sl:case al:case ol:case ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case rl:case Ir:case cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ul:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case dl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case fl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case pl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ml:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case gl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case vl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case bl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case xl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case _l:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case yl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Sl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case wl:case Tl:case El:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Al:case Rl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Nr:case Cl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mp(n){switch(n){case Ei:case gu:return{byteLength:1,components:1};case Aa:case vu:case hn:return{byteLength:2,components:1};case $l:case Yl:return{byteLength:2,components:4};case cn:case Zl:case $i:return{byteLength:4,components:1};case bu:case xu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wl}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function $u(){let n=null,e=!1,t=null,i=null;function s(a,r){i=n.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function _p(n){const e=new WeakMap;function t(l,c){const h=l.array,u=l.usage,d=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){const u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){const x=d[f],g=d[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){const g=d[p];n.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:a,remove:r,update:o}}var yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ep=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Cp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ip=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,kp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Up=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Xp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Zp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,om=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,fm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,xm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Mm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_m=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ym=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Pm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Im=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,km=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Om=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Xm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ym=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,a0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,r0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,o0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,c0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,u0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,m0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,g0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,M0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,R0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,C0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,L0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,D0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,k0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,U0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,F0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,O0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,z0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,B0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,H0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,V0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,W0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Z0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Y0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,q0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,J0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Q0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,j0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,e1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ze={alphahash_fragment:yp,alphahash_pars_fragment:Sp,alphamap_fragment:wp,alphamap_pars_fragment:Tp,alphatest_fragment:Ep,alphatest_pars_fragment:Ap,aomap_fragment:Rp,aomap_pars_fragment:Cp,batching_pars_vertex:Lp,batching_vertex:Pp,begin_vertex:Ip,beginnormal_vertex:Np,bsdfs:Dp,iridescence_fragment:kp,bumpmap_pars_fragment:Up,clipping_planes_fragment:Fp,clipping_planes_pars_fragment:Op,clipping_planes_pars_vertex:zp,clipping_planes_vertex:Bp,color_fragment:Gp,color_pars_fragment:Hp,color_pars_vertex:Vp,color_vertex:Wp,common:Xp,defaultnormal_vertex:Zp,displacementmap_pars_vertex:$p,displacementmap_vertex:Yp,emissivemap_fragment:Kp,emissivemap_pars_fragment:qp,colorspace_fragment:Jp,colorspace_pars_fragment:Qp,envmap_fragment:jp,envmap_common_pars_fragment:em,envmap_pars_fragment:tm,envmap_pars_vertex:im,envmap_physical_pars_fragment:fm,envmap_vertex:nm,fog_vertex:sm,fog_pars_vertex:am,fog_fragment:rm,fog_pars_fragment:om,gradientmap_pars_fragment:lm,lightmap_pars_fragment:cm,lights_lambert_fragment:hm,lights_lambert_pars_fragment:um,lights_pars_begin:dm,lights_toon_fragment:pm,lights_toon_pars_fragment:mm,lights_phong_fragment:gm,lights_phong_pars_fragment:vm,lights_physical_fragment:bm,lights_physical_pars_fragment:xm,lights_fragment_begin:Mm,lights_fragment_maps:_m,lights_fragment_end:ym,lightprobes_pars_fragment:Sm,logdepthbuf_fragment:wm,logdepthbuf_pars_fragment:Tm,logdepthbuf_pars_vertex:Em,logdepthbuf_vertex:Am,map_fragment:Rm,map_pars_fragment:Cm,map_particle_fragment:Lm,map_particle_pars_fragment:Pm,metalnessmap_fragment:Im,metalnessmap_pars_fragment:Nm,morphinstance_vertex:Dm,morphcolor_vertex:km,morphnormal_vertex:Um,morphtarget_pars_vertex:Fm,morphtarget_vertex:Om,normal_fragment_begin:zm,normal_fragment_maps:Bm,normal_pars_fragment:Gm,normal_pars_vertex:Hm,normal_vertex:Vm,normalmap_pars_fragment:Wm,clearcoat_normal_fragment_begin:Xm,clearcoat_normal_fragment_maps:Zm,clearcoat_pars_fragment:$m,iridescence_pars_fragment:Ym,opaque_fragment:Km,packing:qm,premultiplied_alpha_fragment:Jm,project_vertex:Qm,dithering_fragment:jm,dithering_pars_fragment:e0,roughnessmap_fragment:t0,roughnessmap_pars_fragment:i0,shadowmap_pars_fragment:n0,shadowmap_pars_vertex:s0,shadowmap_vertex:a0,shadowmask_pars_fragment:r0,skinbase_vertex:o0,skinning_pars_vertex:l0,skinning_vertex:c0,skinnormal_vertex:h0,specularmap_fragment:u0,specularmap_pars_fragment:d0,tonemapping_fragment:f0,tonemapping_pars_fragment:p0,transmission_fragment:m0,transmission_pars_fragment:g0,uv_pars_fragment:v0,uv_pars_vertex:b0,uv_vertex:x0,worldpos_vertex:M0,background_vert:_0,background_frag:y0,backgroundCube_vert:S0,backgroundCube_frag:w0,cube_vert:T0,cube_frag:E0,depth_vert:A0,depth_frag:R0,distance_vert:C0,distance_frag:L0,equirect_vert:P0,equirect_frag:I0,linedashed_vert:N0,linedashed_frag:D0,meshbasic_vert:k0,meshbasic_frag:U0,meshlambert_vert:F0,meshlambert_frag:O0,meshmatcap_vert:z0,meshmatcap_frag:B0,meshnormal_vert:G0,meshnormal_frag:H0,meshphong_vert:V0,meshphong_frag:W0,meshphysical_vert:X0,meshphysical_frag:Z0,meshtoon_vert:$0,meshtoon_frag:Y0,points_vert:K0,points_frag:q0,shadow_vert:J0,shadow_frag:Q0,sprite_vert:j0,sprite_frag:e1};class cc extends Ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Iu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ua(5,5,5),a=new Rn({name:"CubemapFromEquirect",uniforms:Ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pi,blending:zs});a.uniforms.tEquirect.value=t;const r=new Qe(s,a),o=t.minFilter;return t.minFilter===Xn&&(t.minFilter=di),new lc(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}}class Yu{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new lc(1,10,null),this._boxMesh=new Qe(new Ua(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Wn||e.mapping===fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=gh(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mh(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=e,a.activeMipmapLevel=t;const r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Or(n,e,t){return new cc(n,{minFilter:Xn,generateMipmaps:e,type:hn,colorSpace:Dr,depthBuffer:t})}function Ys(n,e,t){return new Rn({name:n,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:pi,blending:zs,depthTest:!1,depthWrite:!1})}function mh(n){return Ys(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function gh(n){return Ys(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const t1=256,vh=256,i1=512;class n1{constructor(e){this._cubeMapGenerator=new Yu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const s=t*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(Il(6/a),16),t1),o=Math.min(2*r,vh),l=2/o,c=2/r,h=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==r&&(i.dispose(),i=null),i===null&&(i=Or(r,!1,!1),i.texture.minFilter=di);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=s1());const d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=r>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===Wn||e.mapping===fs?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(Il(s),vh),i1);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Or(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function s1(){return Ys("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const be={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},rn={basic:{uniforms:li([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:li([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:li([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:li([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:li([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Re(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:li([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:li([be.points,be.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:li([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:li([be.common,be.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:li([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:li([be.sprite,be.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:li([be.common,be.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:li([be.lights,be.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};rn.physical={uniforms:li([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const fr={r:0,b:0,g:0},a1=new Mt,Ku=new He;Ku.set(-1,0,0,0,1,0,0,0,1);function r1(n,e,t,i,s,a){const r=new Re(0);let o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function x(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){const v=w.mapping;(v===Wn||v===fs||v===Sr||v===wr)&&R.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(R):w=e.get(w)}return w}function g(R){const w=R.background;let v=f.get(R);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(R,v));const M=R.backgroundBlurriness;if(v.texture!==w||v.version!==w.pmremVersion||v.blurriness!==M){const A=w.image;if(!(A&&(w.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new n1(n)),v.renderTarget=p.fromTexture(w,M,v.renderTarget),v.texture!==w&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),w.addEventListener("dispose",v.onTextureDispose),v.texture=w),v.version=w.pmremVersion,v.blurriness=M}return v.renderTarget.texture}function m(R){let w=!1;const v=x(R);v===null?y(r,o):v&&v.isColor&&(y(v,1),w=!0);const M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(R,w){const v=x(w);v&&v.isCubeTexture?(c===void 0&&(c=new Qe(new Ua(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:Ws(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(a1.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ku),c.material.toneMapped=nt.getTransfer(v.colorSpace)!==pt,(h!==v||u!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Qe(new ui(2,2),new Rn({name:"BackgroundMaterial",uniforms:Ws(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=nt.getTransfer(v.colorSpace)!==pt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=n.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function y(R,w){R.getRGB(fr,Xu(n)),t.buffers.color.setClear(fr.r,fr.g,fr.b,w,a)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return r},setClearColor:function(R,w=1){r.set(R),o=w,y(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,y(r,o)},render:m,addToRenderList:b,dispose:_}}function o1(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let a=s,r=!1;function o(L,F,N,I,U){let G=!1;const O=u(L,I,N,F);a!==O&&(a=O,c(a.object)),G=f(L,I,N,U),G&&p(L,I,N,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(G||r)&&(r=!1,_(L,F,N,I),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function u(L,F,N,I){const U=I.wireframe===!0;let G=i[F.id];G===void 0&&(G={},i[F.id]=G);const O=L.isInstancedMesh===!0?L.id:0;let $=G[O];$===void 0&&($={},G[O]=$);let X=$[N.id];X===void 0&&(X={},$[N.id]=X);let q=X[U];return q===void 0&&(q=d(l()),X[U]=q),q}function d(L){const F=[],N=[],I=[];for(let U=0;U<t;U++)F[U]=0,N[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:N,attributeDivisors:I,object:L,attributes:{},index:null}}function f(L,F,N,I){const U=a.attributes,G=F.attributes;let O=0;const $=N.getAttributes();for(const X in $)if($[X].location>=0){const oe=U[X];let Se=G[X];if(Se===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(Se=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(Se=L.instanceColor)),oe===void 0||oe.attribute!==Se||Se&&oe.data!==Se.data)return!0;O++}return a.attributesNum!==O||a.index!==I}function p(L,F,N,I){const U={},G=F.attributes;let O=0;const $=N.getAttributes();for(const X in $)if($[X].location>=0){let oe=G[X];oe===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(oe=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(oe=L.instanceColor));const Se={};Se.attribute=oe,oe&&oe.data&&(Se.data=oe.data),U[X]=Se,O++}a.attributes=U,a.attributesNum=O,a.index=I}function x(){const L=a.newAttributes;for(let F=0,N=L.length;F<N;F++)L[F]=0}function g(L){m(L,0)}function m(L,F){const N=a.newAttributes,I=a.enabledAttributes,U=a.attributeDivisors;N[L]=1,I[L]===0&&(n.enableVertexAttribArray(L),I[L]=1),U[L]!==F&&(n.vertexAttribDivisor(L,F),U[L]=F)}function b(){const L=a.newAttributes,F=a.enabledAttributes;for(let N=0,I=F.length;N<I;N++)F[N]!==L[N]&&(n.disableVertexAttribArray(N),F[N]=0)}function y(L,F,N,I,U,G,O){O===!0?n.vertexAttribIPointer(L,F,N,U,G):n.vertexAttribPointer(L,F,N,I,U,G)}function _(L,F,N,I){x();const U=I.attributes,G=N.getAttributes(),O=F.defaultAttributeValues;for(const $ in G){const X=G[$];if(X.location>=0){let q=U[$];if(q===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(q=L.instanceColor)),q!==void 0){const oe=q.normalized,Se=q.itemSize,je=e.get(q);if(je===void 0)continue;const j=je.buffer,Me=je.type,Te=je.bytesPerElement,De=Me===n.INT||Me===n.UNSIGNED_INT||q.gpuType===Zl;if(q.isInterleavedBufferAttribute){const _e=q.data,Ve=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,Ft=q.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let ke=0;ke<X.locationSize;ke++)m(X.location+ke,_e.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let ke=0;ke<X.locationSize;ke++)g(X.location+ke);n.bindBuffer(n.ARRAY_BUFFER,j);for(let ke=0;ke<X.locationSize;ke++)y(X.location+ke,Se/X.locationSize,Me,oe,Ve*Te,(Ft+Se/X.locationSize*ke)*Te,De)}else{if(q.isInstancedBufferAttribute){for(let _e=0;_e<X.locationSize;_e++)m(X.location+_e,q.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let _e=0;_e<X.locationSize;_e++)g(X.location+_e);n.bindBuffer(n.ARRAY_BUFFER,j);for(let _e=0;_e<X.locationSize;_e++)y(X.location+_e,Se/X.locationSize,Me,oe,Se*Te,Se/X.locationSize*_e*Te,De)}}else if(O!==void 0){const oe=O[$];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(X.location,oe);break;case 3:n.vertexAttrib3fv(X.location,oe);break;case 4:n.vertexAttrib4fv(X.location,oe);break;default:n.vertexAttrib1fv(X.location,oe)}}}}b()}function R(){A();for(const L in i){const F=i[L];for(const N in F){const I=F[N];for(const U in I){const G=I[U];for(const O in G)h(G[O].object),delete G[O];delete I[U]}}delete i[L]}}function w(L){if(i[L.id]===void 0)return;const F=i[L.id];for(const N in F){const I=F[N];for(const U in I){const G=I[U];for(const O in G)h(G[O].object),delete G[O];delete I[U]}}delete i[L.id]}function v(L){for(const F in i){const N=i[F];for(const I in N){const U=N[I];if(U[L.id]===void 0)continue;const G=U[L.id];for(const O in G)h(G[O].object),delete G[O];delete U[L.id]}}}function M(L){for(const F in i){const N=i[F],I=L.isInstancedMesh===!0?L.id:0,U=N[I];if(U!==void 0){for(const G in U){const O=U[G];for(const $ in O)h(O[$].object),delete O[$];delete U[G]}delete N[I],Object.keys(N).length===0&&delete i[F]}}}function A(){E(),r=!0,a!==s&&(a=s,c(a.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function l1(n,e,t){let i;function s(l){i=l}function a(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function r(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function c1(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(v){return!(v!==ln&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const M=v===hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Ei&&v!==$i&&!M&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Be("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:_,maxSamples:R,samples:w}}function h1(n){const e=this;let t=null,i=0,s=!1,a=!1;const r=new xn,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||a&&!g)a?h(null):c();else{const b=a?0:i,y=b*4;let _=m.clippingState||null;l.value=_,_=h(p,d,y,f);for(let R=0;R!==y;++R)_[R]=t[R];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,p){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,p!==!0||g===null){const m=f+x*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,_=f;y!==x;++y,_+=4)r.copy(u[y]).applyMatrix4(b,o),r.normal.toArray(g,_),g[_+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}const bh=256,u1=3,d1=20,qu=256,Ju=16,f1=3,p1=new B,m1=new Re;class Da{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){const{size:r=256,position:o=p1}=a,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(m1));const g=new lc(i,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bh,Il(e))}_fromTexture(e,t){e.mapping===Wn||e.mapping===fs?this._setSize(e.image.length===0?bh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Or(e,!1,!1),i=Math.log2(e)-u1;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Or(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=g1(),this._integrationMaterial=v1());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Ju);for(let r=0;r<=i;r++){const o=Da.lodToRoughness(r,i);if(r>i-f1)a.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(qu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=b1());const i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,i)}}function g1(){return Ys("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function v1(){return Ys("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ju}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function b1(){return Ys("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function x1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?r(d):a(d)}function a(d){if(d&&d.isTexture){const f=d.mapping;if(f===Sr||f===wr)if(e.has(d)){const p=e.get(d).texture;return o(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const x=new cc(p.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,p=f===Sr||f===wr,x=f===Wn||f===fs;if(p||x){let g=t.get(d);const m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Da(n)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{const b=d.image;return p&&b&&b.height>0||x&&b&&l(b)?(i===null&&(i=new Da(n)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Sr?d.mapping=Wn:f===wr&&(d.mapping=fs),d}function l(d){let f=0;const p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){const f=d.target;f.removeEventListener("dispose",c);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function M1(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&qi("WebGLRenderer: "+i+" extension not supported."),s}}}function _1(n,e,t,i){const s={},a=new WeakMap,r=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],r.unregister(p);const x=a.get(p);x&&(e.remove(x),a.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),r.register(x,x.id,x),t.memory.geometries++),x}function h(p){const x=p.attributes;for(const g in x)e.update(x[g],n.ARRAY_BUFFER)}function u(p){const x=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const b=x!==null?x.count:g.count-1,y=g.count>=65535?Lu:Cu,_=new y(Math.ceil(b/3)*6,1),R=_.array;if(x!==null){const v=x.array;m=x.version;for(let M=0,A=0;M<b;M+=3){const E=v[M+0],L=v[M+1],F=v[M+2];R[A++]=E,R[A++]=L,R[A++]=L,R[A++]=F,R[A++]=F,R[A++]=E}}else{m=g.version;for(let v=0,M=0;v<b;v+=3){const A=v+0,E=v+1,L=v+2;R[M++]=A,R[M++]=E,R[M++]=E,R[M++]=L,R[M++]=L,R[M++]=A}}_.version=m;const w=a.get(p);w&&e.remove(w),a.set(p,_)}function d(p){const x=a.get(p);if(x){const g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return a.get(p)}function f(){for(const p in s){const x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function y1(n,e,t){let i;function s(u){i=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,d){n.drawElements(i,d,a,u*r),t.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,a,u*r,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,a,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function S1(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:lt("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function w1(n,e,t){const i=new WeakMap,s=new dt;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let A=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let y=0;f===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,R=1;_>e.maxTextureSize&&(R=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const w=new Float32Array(_*R*4*u),v=new Au(w,_,R,u);v.type=$i,v.needsUpdate=!0;const M=y*4;for(let E=0;E<u;E++){const L=g[E],F=m[E],N=b[E],I=_*R*4*E;for(let U=0;U<L.count;U++){const G=U*M;f===!0&&(s.fromBufferAttribute(L,U),w[I+G+0]=s.x,w[I+G+1]=s.y,w[I+G+2]=s.z,w[I+G+3]=0),p===!0&&(s.fromBufferAttribute(F,U),w[I+G+4]=s.x,w[I+G+5]=s.y,w[I+G+6]=s.z,w[I+G+7]=0),x===!0&&(s.fromBufferAttribute(N,U),w[I+G+8]=s.x,w[I+G+9]=s.y,w[I+G+10]=s.z,w[I+G+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:v,size:new xe(_,R)},i.set(o,d),o.addEventListener("dispose",A)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:a}}function T1(n,e,t,i,s){let a=new WeakMap;function r(c){const h=s.render.frame,u=c.geometry,d=e.get(c,u);if(a.get(d)!==h&&(e.update(d),a.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;a.get(f)!==h&&(f.update(),a.set(f,h))}return d}function o(){a=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}const E1={[cu]:"LINEAR_TONE_MAPPING",[hu]:"REINHARD_TONE_MAPPING",[uu]:"CINEON_TONE_MAPPING",[Xl]:"ACES_FILMIC_TONE_MAPPING",[fu]:"AGX_TONE_MAPPING",[pu]:"NEUTRAL_TONE_MAPPING",[du]:"CUSTOM_TONE_MAPPING"};function A1(n,e,t,i,s,a){const r=new Ai(e,t,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new ri;h.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new et([0,2,0,0,2,0],2));const u=new up({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Qe(h,u),f=new oc(-1,1,1,-1,0,1);let p=null,x=null,g=!1,m,b=null,y=[],_=!1,R=performance.now();this.setSize=function(w,v){r.setSize(w,v),o!==null&&o.setSize(w,v),l!==null&&l.setSize(w,v);for(let M=0;M<y.length;M++){const A=y[M];A.setSize&&A.setSize(w,v)}},this.setEffects=function(w){y=w,_=y.length>0&&y[0].isRenderPass===!0;const v=r.width,M=r.height;y.length>0&&o===null&&(o=new Ai(v,M,{type:hn,depthBuffer:!1,stencilBuffer:!1}),l=new Ai(v,M,{type:hn,depthBuffer:!1,stencilBuffer:!1}));const A=s===!0&&y.some(E=>E.needsDepthTexture===!0);A!==(r.depthTexture!==null)&&(A===!0&&c===null&&(c=new Hs(v,M),a===!0&&(c.format=_n,c.type=Gs)),r.dispose(),r.depthTexture=A?c:null,r.resolveDepthBuffer=A,r.storeMultisampledDepthBuffer=A);for(let E=0;E<y.length;E++){const L=y[E];L.setSize&&L.setSize(v,M),A&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(w,v){if(g||w.toneMapping===wn&&y.length===0)return!1;if(b=v,v!==null){const M=v.width,A=v.height;(r.width!==M||r.height!==A)&&this.setSize(M,A)}return _===!1&&w.setRenderTarget(r),m=w.toneMapping,w.toneMapping=wn,!0},this.hasRenderPass=function(){return _},this.end=function(w){w.toneMapping=m,g=!0;const v=performance.now(),M=(v-R)/1e3;R=v;let A=r,E=o;for(let L=0;L<y.length;L++){const F=y[L];F.enabled!==!1&&(F.render(w,E,A,M),F.needsSwap!==!1&&(A=E,E=E===o?l:o))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,u.defines={},nt.getTransfer(p)===pt&&(u.defines.SRGB_TRANSFER="");const L=E1[x];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,w.setRenderTarget(b),w.render(d,f),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const Qu=new ai,ju=new Hs(1,1),ed=new Nu(1),td=new Au,id=new uf,nd=new Iu,xh=[],Mh=[],_h=new Float32Array(16),yh=new Float32Array(9),Sh=new Float32Array(4);function Ks(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let a=xh[s];if(a===void 0&&(a=new Float32Array(s),xh[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function Zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function $t(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Kr(n,e){let t=Mh[e];t===void 0&&(t=new Int32Array(e),Mh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function R1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function C1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2fv(this.addr,e),$t(t,e)}}function L1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;n.uniform3fv(this.addr,e),$t(t,e)}}function P1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4fv(this.addr,e),$t(t,e)}}function I1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Zt(t,i))return;Sh.set(i),n.uniformMatrix2fv(this.addr,!1,Sh),$t(t,i)}}function N1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Zt(t,i))return;yh.set(i),n.uniformMatrix3fv(this.addr,!1,yh),$t(t,i)}}function D1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Zt(t,i))return;_h.set(i),n.uniformMatrix4fv(this.addr,!1,_h),$t(t,i)}}function k1(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function U1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2iv(this.addr,e),$t(t,e)}}function F1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3iv(this.addr,e),$t(t,e)}}function O1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4iv(this.addr,e),$t(t,e)}}function z1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function B1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2uiv(this.addr,e),$t(t,e)}}function G1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3uiv(this.addr,e),$t(t,e)}}function H1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4uiv(this.addr,e),$t(t,e)}}function qr(n){return n.version===0&&(n.compareFunction=Tu,n.needsUpdate=!0),n}function V1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?a=qr(ju):a=Qu,t.setTexture2D(e||a,s)}function W1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||id,s)}function X1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=qr(ed):a=nd,t.setTextureCube(e||a,s)}function Z1(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||td,s)}function $1(n){switch(n){case 5126:return R1;case 35664:return C1;case 35665:return L1;case 35666:return P1;case 35674:return I1;case 35675:return N1;case 35676:return D1;case 5124:case 35670:return k1;case 35667:case 35671:return U1;case 35668:case 35672:return F1;case 35669:case 35673:return O1;case 5125:return z1;case 36294:return B1;case 36295:return G1;case 36296:return H1;case 35678:case 36198:case 36298:case 36306:case 35682:return V1;case 35679:case 36299:case 36307:return W1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return Z1}}function Y1(n,e){n.uniform1fv(this.addr,e)}function K1(n,e){const t=Ks(e,this.size,2);n.uniform2fv(this.addr,t)}function q1(n,e){const t=Ks(e,this.size,3);n.uniform3fv(this.addr,t)}function J1(n,e){const t=Ks(e,this.size,4);n.uniform4fv(this.addr,t)}function Q1(n,e){const t=Ks(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function j1(n,e){const t=Ks(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function eg(n,e){const t=Ks(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function tg(n,e){n.uniform1iv(this.addr,e)}function ig(n,e){n.uniform2iv(this.addr,e)}function ng(n,e){n.uniform3iv(this.addr,e)}function sg(n,e){n.uniform4iv(this.addr,e)}function ag(n,e){n.uniform1uiv(this.addr,e)}function rg(n,e){n.uniform2uiv(this.addr,e)}function og(n,e){n.uniform3uiv(this.addr,e)}function lg(n,e){n.uniform4uiv(this.addr,e)}function cg(n,e,t){const i=this.cache,s=e.length,a=Kr(t,s);Zt(i,a)||(n.uniform1iv(this.addr,a),$t(i,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=qr(ju):r=Qu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function hg(n,e,t){const i=this.cache,s=e.length,a=Kr(t,s);Zt(i,a)||(n.uniform1iv(this.addr,a),$t(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||id,a[r])}function ug(n,e,t){const i=this.cache,s=e.length,a=Kr(t,s);Zt(i,a)||(n.uniform1iv(this.addr,a),$t(i,a));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=qr(ed):r=nd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function dg(n,e,t){const i=this.cache,s=e.length,a=Kr(t,s);Zt(i,a)||(n.uniform1iv(this.addr,a),$t(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||td,a[r])}function fg(n){switch(n){case 5126:return Y1;case 35664:return K1;case 35665:return q1;case 35666:return J1;case 35674:return Q1;case 35675:return j1;case 35676:return eg;case 5124:case 35670:return tg;case 35667:case 35671:return ig;case 35668:case 35672:return ng;case 35669:case 35673:return sg;case 5125:return ag;case 36294:return rg;case 36295:return og;case 36296:return lg;case 35678:case 36198:case 36298:case 36306:case 35682:return cg;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return ug;case 36289:case 36303:case 36311:case 36292:return dg}}class pg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=$1(t.type)}}class mg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fg(t.type)}}class gg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],i)}}}const Do=/(\w+)(\])?(\[|\.)?/g;function wh(n,e){n.seq.push(e),n.map[e.id]=e}function vg(n,e,t){const i=n.name,s=i.length;for(Do.lastIndex=0;;){const a=Do.exec(i),r=Do.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){wh(t,c===void 0?new pg(o,n,e):new mg(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new gg(o),wh(t,u)),t=u}}}class Pr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);vg(o,l,this)}const s=[],a=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){const a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&i.push(r)}return i}}function Th(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const bg=37297;let xg=0;function Mg(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}const Eh=new He;function _g(n){nt._getMatrix(Eh,nt.workingColorSpace,n);const e=`mat3( ${Eh.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(n)){case kr:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ah(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+Mg(n.getShaderSource(e),o)}else return a}function yg(n,e){const t=_g(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Sg={[cu]:"Linear",[hu]:"Reinhard",[uu]:"Cineon",[Xl]:"ACESFilmic",[fu]:"AgX",[pu]:"Neutral",[du]:"Custom"};function wg(n,e){const t=Sg[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const pr=new B;function Tg(){nt.getLuminanceCoefficients(pr);const n=pr.x.toFixed(4),e=pr.y.toFixed(4),t=pr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Eg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function Ag(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Rg(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(e,s),r=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function fa(n){return n!==""}function Rh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ch(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Cg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fl(n){return n.replace(Cg,Lg)}function Lg(n,e){const t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Fl(t)}const Pg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lh(n){return n.replace(Pg,Ig)}function Ig(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Ph(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Ng={[va]:"SHADOWMAP_TYPE_PCF",[ua]:"SHADOWMAP_TYPE_VSM"};function Dg(n){return Ng[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const kg={[fs]:"ENVMAP_MODE_REFRACTION"};function Ug(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":kg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Fg={[lu]:"ENVMAP_BLENDING_MULTIPLY",[Bd]:"ENVMAP_BLENDING_MIX",[Gd]:"ENVMAP_BLENDING_ADD"};function Og(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Fg[n.combine]||"ENVMAP_BLENDING_NONE"}function zg(n,e,t,i){const s=n.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=Dg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ug(t),u=Og(t),d=Eg(t),f=Ag(a),p=s.createProgram();let x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(fa).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(fa).join(`
`),g.length>0&&(g+=`
`)):(x=[Ph(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),g=[Ph(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wn?"#define TONE_MAPPING":"",t.toneMapping!==wn?Ze.tonemapping_pars_fragment:"",t.toneMapping!==wn?wg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,yg("linearToOutputTexel",t.outputColorSpace),Tg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fa).join(`
`)),r=Fl(r),r=Rh(r,t),r=Ch(r,t),o=Fl(o),o=Rh(o,t),o=Ch(o,t),r=Lh(r),o=Lh(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const b=m+x+r,y=m+g+o,_=Th(s,s.VERTEX_SHADER,b),R=Th(s,s.FRAGMENT_SHADER,y);s.attachShader(p,_),s.attachShader(p,R),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(E){if(n.debug.checkShaderErrors){const L=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(_)||"",N=s.getShaderInfoLog(R)||"",I=L.trim(),U=F.trim(),G=N.trim();let O=!0,$=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,_,R);else{const X=Ah(s,_,"vertex"),q=Ah(s,R,"fragment");lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+I+`
`+X+`
`+q)}else I!==""?Be("WebGLProgram: Program Info Log:",I):(U===""||G==="")&&($=!1);$&&(E.diagnostics={runnable:O,programLog:I,vertexShader:{log:U,prefix:x},fragmentShader:{log:G,prefix:g}})}s.deleteShader(_),s.deleteShader(R),v=new Pr(s,p),M=Rg(s,p)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,bg)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xg++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=R,this}let Bg=0;class Gg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Hg(e),t.set(e,i)),i}}class Hg{constructor(e){this.id=Bg++,this.code=e,this.usedTimes=0}}function Vg(n){return n===ps||n===Ir||n===Nr}function Wg(n,e,t,i,s,a){const r=new ec,o=new Gg,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,M,A,E,L,F){const N=E.fog,I=L.geometry,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=e.get(v.envMap||U,G),$=d[v.type];let X=i.precision;v.precision!==null&&(X=i.getMaxPrecision(v.precision),X!==v.precision&&Be("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));const q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,oe=q!==void 0?q.length:0;let Se=0;I.morphAttributes.position!==void 0&&(Se=1),I.morphAttributes.normal!==void 0&&(Se=2),I.morphAttributes.color!==void 0&&(Se=3);let je,j,Me,Te;if($){const ve=rn[$];je=ve.vertexShader,j=ve.fragmentShader}else{je=v.vertexShader,j=v.fragmentShader;const ve=o.getVertexShaderStage(v),Xe=o.getFragmentShaderStage(v);o.update(v,ve,Xe),Me=ve.id,Te=Xe.id}const De=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),Ve=L.isInstancedMesh===!0,Ft=L.isBatchedMesh===!0,ke=!!v.map,ft=!!v.matcap,wt=!!O,tt=wt&&O.isPMREMTexture===!0,Kt=!!v.aoMap,Lt=!!v.lightMap,Ci=!!v.bumpMap&&v.wireframe===!1,Tt=!!v.normalMap,Ui=!!v.displacementMap,qt=!!v.emissiveMap,xi=!!v.metalnessMap,Li=!!v.roughnessMap,Pi=v.anisotropy>0,z=v.clearcoat>0,Ii=v.diffuseRoughness>0,Et=v.dispersion>0,At=v.retroreflectivity>0,ue=v.iridescence>0,Wt=v.sheen>0,Ue=v.transmission>0,Ge=Pi&&!!v.anisotropyMap,C=z&&!!v.clearcoatMap,S=z&&!!v.clearcoatNormalMap,H=z&&!!v.clearcoatRoughnessMap,ie=Ii&&!!v.diffuseRoughnessMap,ee=ue&&!!v.iridescenceMap,le=ue&&!!v.iridescenceThicknessMap,de=Wt&&!!v.sheenColorMap,K=Wt&&!!v.sheenRoughnessMap,J=!!v.specularMap,ce=!!v.specularColorMap,we=!!v.specularIntensityMap,P=Ue&&!!v.transmissionMap,Y=Ue&&!!v.thicknessMap,ne=!!v.gradientMap,re=!!v.alphaMap,me=v.alphaTest>0,ge=!!v.alphaHash,Fe=!!v.extensions;let se=wn;v.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(se=n.toneMapping);const We=tt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Le={shaderID:$,shaderType:v.type,shaderName:v.name,vertexShader:je,fragmentShader:j,defines:v.defines,customVertexShaderID:Me,customFragmentShaderID:Te,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:Ft,batchingColor:Ft&&L._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&L.instanceColor!==null,instancingMorph:Ve&&L.morphTexture!==null,outputColorSpace:De===null?n.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ke,matcap:ft,envMap:wt,envMapMode:wt&&O.mapping,envMapPMREM:tt,envMapMaxLod:tt?We.length-1:null,envMapSize:tt?We[0].width:null,aoMap:Kt,lightMap:Lt,bumpMap:Ci,normalMap:Tt,displacementMap:Ui,emissiveMap:qt,normalMapObjectSpace:Tt&&v.normalMapType===Wd,normalMapTangentSpace:Tt&&v.normalMapType===Ll,packedNormalMap:Tt&&v.normalMapType===Ll&&Vg(v.normalMap.format),metalnessMap:xi,roughnessMap:Li,anisotropy:Pi,anisotropyMap:Ge,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:H,diffuseRoughness:Ii,diffuseRoughnessMap:ie,dispersion:Et,retroreflection:At,iridescence:ue,iridescenceMap:ee,iridescenceThicknessMap:le,sheen:Wt,sheenColorMap:de,sheenRoughnessMap:K,specularMap:J,specularColorMap:ce,specularIntensityMap:we,transmission:Ue,transmissionMap:P,thicknessMap:Y,gradientMap:ne,opaque:v.transparent===!1&&v.blending===ba&&v.alphaToCoverage===!1,alphaMap:re,alphaTest:me,alphaHash:ge,combine:v.combine,mapUv:ke&&f(v.map.channel),aoMapUv:Kt&&f(v.aoMap.channel),lightMapUv:Lt&&f(v.lightMap.channel),bumpMapUv:Ci&&f(v.bumpMap.channel),normalMapUv:Tt&&f(v.normalMap.channel),displacementMapUv:Ui&&f(v.displacementMap.channel),emissiveMapUv:qt&&f(v.emissiveMap.channel),metalnessMapUv:xi&&f(v.metalnessMap.channel),roughnessMapUv:Li&&f(v.roughnessMap.channel),anisotropyMapUv:Ge&&f(v.anisotropyMap.channel),clearcoatMapUv:C&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:de&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(v.sheenRoughnessMap.channel),specularMapUv:J&&f(v.specularMap.channel),specularColorMapUv:ce&&f(v.specularColorMap.channel),specularIntensityMapUv:we&&f(v.specularIntensityMap.channel),transmissionMapUv:P&&f(v.transmissionMap.channel),thicknessMapUv:Y&&f(v.thicknessMap.channel),alphaMapUv:re&&f(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Tt||Pi),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(ke||re),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&Tt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_e,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:Se,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(ve=>ve.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:se,decodeVideoTexture:ke&&v.map.isVideoTexture===!0&&nt.getTransfer(v.map.colorSpace)===pt,decodeVideoTextureEmissive:qt&&v.emissiveMap.isVideoTexture===!0&&nt.getTransfer(v.emissiveMap.colorSpace)===pt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===on,flipSided:v.side===pi,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Fe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&v.extensions.multiDraw===!0||Ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function x(v){const M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(const A in v.defines)M.push(A),M.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(g(M,v),m(M,v)),M.push(v.customProgramCacheKey),M.join()}function g(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function m(v,M){r.disableAll(),M.instancing&&r.enable(0),M.instancingColor&&r.enable(1),M.instancingMorph&&r.enable(2),M.matcap&&r.enable(3),M.envMap&&r.enable(4),M.normalMapObjectSpace&&r.enable(5),M.normalMapTangentSpace&&r.enable(6),M.clearcoat&&r.enable(7),M.iridescence&&r.enable(8),M.alphaTest&&r.enable(9),M.vertexColors&&r.enable(10),M.vertexAlphas&&r.enable(11),M.vertexUv1s&&r.enable(12),M.vertexUv2s&&r.enable(13),M.vertexUv3s&&r.enable(14),M.vertexTangents&&r.enable(15),M.anisotropy&&r.enable(16),M.alphaHash&&r.enable(17),M.batching&&r.enable(18),M.dispersion&&r.enable(19),M.retroreflection&&r.enable(24),M.diffuseRoughness&&r.enable(25),M.batchingColor&&r.enable(20),M.gradientMap&&r.enable(21),M.packedNormalMap&&r.enable(22),M.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reversedDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),M.numLightProbeGrids>0&&r.enable(22),M.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function b(v){const M=d[v.type];let A;if(M){const E=rn[M];A=lp.clone(E.uniforms)}else A=v.uniforms;return A}function y(v,M){let A=h.get(M);return A!==void 0?++A.usedTimes:(A=new zg(n,M,v,s),c.push(A),h.set(M,A)),A}function _(v){if(--v.usedTimes===0){const M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function R(v){o.remove(v)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:b,acquireProgram:y,releaseProgram:_,releaseShaderCache:R,programs:c,dispose:w}}function Xg(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,l){n.get(r)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function Zg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ih(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Nh(){const n=[];let e=0;const t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,g,m){let b=n[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:p,materialVariant:r(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},n[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=p,b.materialVariant=r(d),b.groupOrder=x,b.renderOrder=d.renderOrder,b.z=g,b.group=m),e++,b}function l(d,f,p,x,g,m,b){b.reversedDepth===!0&&(g=-g);const y=o(d,f,p,x,g,m);p.transmission>0?i.push(y):p.transparent===!0?s.push(y):t.push(y)}function c(d,f,p,x,g,m){const b=o(d,f,p,x,g,m);p.transmission>0?i.unshift(b):p.transparent===!0?s.unshift(b):t.unshift(b)}function h(d,f){t.length>1&&t.sort(d||Zg),i.length>1&&i.sort(f||Ih),s.length>1&&s.sort(f||Ih)}function u(){for(let d=e,f=n.length;d<f;d++){const p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:u,sort:h}}function $g(){let n=new WeakMap;function e(i,s){const a=n.get(i);let r;return a===void 0?(r=new Nh,n.set(i,[r])):s>=a.length?(r=new Nh,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function Yg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Re};break;case"SpotLight":t={position:new B,direction:new B,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function Kg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let qg=0;function Jg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Qg(n){const e=new Yg,t=Kg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,a=new Mt,r=new Mt;function o(c){let h=0,u=0,d=0,f=0,p=0,x=0,g=0,m=0,b=0,y=0,_=0,R=0,w=0,v=0,M=0,A=0;c.sort(Jg);for(let L=0,F=c.length;L<F;L++){const N=c[L],I=N.color,U=N.intensity,G=N.distance;let O=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ps?O=N.shadow.map.texture:O=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=I.r*U,u+=I.g*U,d+=I.b*U;else if(N.isSunLight){const $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const X=N.shadow,q=t.get(N);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[p]=q,i.sunShadowMap[p]=O;const oe=X.getViewportCount();for(let Se=0;Se<oe;Se++)i.sunShadowMatrix[x+Se]=X.getMatrix(Se),i.sunShadowCascade[x+Se]=X._cascadeData[Se];x+=oe,p++}i.sun[f]=$,f++}else if(N.isDirectionalLight){const $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const X=N.shadow,q=t.get(N);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,i.directionalShadow[g]=q,i.directionalShadowMap[g]=O,i.directionalShadowMatrix[g]=N.shadow.matrix,R++}i.directional[g]=$,g++}else if(N.isSpotLight){const $=e.get(N);$.position.setFromMatrixPosition(N.matrixWorld),$.color.copy(I).multiplyScalar(U),$.distance=G,$.coneCos=Math.cos(N.angle),$.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),$.decay=N.decay,i.spot[b]=$;const X=N.shadow;if(N.map&&(i.spotLightMap[M]=N.map,M++,X.updateMatrices(N),N.castShadow&&A++),i.spotLightMatrix[b]=X.matrix,N.castShadow){const q=t.get(N);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,i.spotShadow[b]=q,i.spotShadowMap[b]=O,v++}b++}else if(N.isRectAreaLight){const $=e.get(N);$.color.copy(I).multiplyScalar(U),$.halfWidth.set(N.width*.5,0,0),$.halfHeight.set(0,N.height*.5,0),i.rectArea[y]=$,y++}else if(N.isPointLight){const $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),$.distance=N.distance,$.decay=N.decay,N.castShadow){const X=N.shadow,q=t.get(N);q.shadowIntensity=X.intensity,q.shadowBias=X.bias,q.shadowNormalBias=X.normalBias,q.shadowRadius=X.radius,q.shadowMapSize=X.mapSize,q.shadowCameraNear=X.camera.near,q.shadowCameraFar=X.camera.far,i.pointShadow[m]=q,i.pointShadowMap[m]=O,i.pointShadowMatrix[m]=N.shadow.matrix,w++}i.point[m]=$,m++}else if(N.isHemisphereLight){const $=e.get(N);$.skyColor.copy(N.color).multiplyScalar(U),$.groundColor.copy(N.groundColor).multiplyScalar(U),i.hemi[_]=$,_++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const E=i.hash;(E.sunLength!==f||E.directionalLength!==g||E.pointLength!==m||E.spotLength!==b||E.rectAreaLength!==y||E.hemiLength!==_||E.numSunShadows!==p||E.numDirectionalShadows!==R||E.numPointShadows!==w||E.numSpotShadows!==v||E.numSpotMaps!==M)&&(i.sun.length=f,i.directional.length=g,i.spot.length=b,i.rectArea.length=y,i.point.length=m,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-A,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=A,E.sunLength=f,E.directionalLength=g,E.pointLength=m,E.spotLength=b,E.rectAreaLength=y,E.hemiLength=_,E.numSunShadows=p,E.numDirectionalShadows=R,E.numPointShadows=w,E.numSpotShadows=v,E.numSpotMaps=M,i.version=qg++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,g=0;const m=h.matrixWorldInverse;for(let b=0,y=c.length;b<y;b++){const _=c[b];if(_.isSunLight){const R=i.sun[u];R.direction.setFromMatrixPosition(_.matrixWorld),R.direction.transformDirection(m),u++}else if(_.isDirectionalLight){const R=i.directional[d];R.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),d++}else if(_.isSpotLight){const R=i.spot[p];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),p++}else if(_.isRectAreaLight){const R=i.rectArea[x];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(m),r.identity(),a.copy(_.matrixWorld),a.premultiply(m),r.extractRotation(a),R.halfWidth.set(_.width*.5,0,0),R.halfHeight.set(0,_.height*.5,0),R.halfWidth.applyMatrix4(r),R.halfHeight.applyMatrix4(r),x++}else if(_.isPointLight){const R=i.point[f];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){const R=i.hemi[g];R.direction.setFromMatrixPosition(_.matrixWorld),R.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Dh(n){const e=new Qg(n),t=[],i=[],s=[];function a(u){h.camera=u,t.length=0,i.length=0,s.length=0}function r(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function jg(n){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new Dh(n),e.set(s,[o])):a>=r.length?(o=new Dh(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const ev=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,iv=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],nv=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],kh=new Mt,ta=new B,ko=new B;function sv(n,e,t){let i=new Ca;const s=new xe,a=new xe,r=new dt,o=new fp,l=new pp,c={},h=t.maxTextureSize,u={[ds]:pi,[pi]:ds,[on]:on},d=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:ev,fragmentShader:tv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new ri;p.setAttribute("position",new Hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Qe(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=va;let m=this.type;this.render=function(w,v,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===_d&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=va);const A=n.getRenderTarget(),E=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),F=n.state;F.setBlending(zs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const N=m!==this.type;N&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(U=>U.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,U=w.length;I<U;I++){const G=w[I],O=G.shadow;if(O===void 0){Be("WebGLShadowMap:",G,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const $=O.getFrameExtents();s.multiply($),a.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/$.x),s.x=a.x*$.x,O.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/$.y),s.y=a.y*$.y,O.mapSize.y=a.y));const X=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=X,O.map===null||N===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ua){if(G.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Ai(s.x,s.y,{format:ps,type:hn,minFilter:di,magFilter:di,generateMipmaps:!1}),O.map.texture.name=G.name+".shadowMap",O.map.depthTexture=new Hs(s.x,s.y,$i),O.map.depthTexture.name=G.name+".shadowMapDepth",O.map.depthTexture.format=An,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Nt,O.map.depthTexture.magFilter=Nt}else G.isPointLight?(O.map=new cc(s.x),O.map.depthTexture=new Nu(s.x,cn)):(O.map=new Ai(s.x,s.y),O.map.depthTexture=new Hs(s.x,s.y,cn)),O.map.depthTexture.name=G.name+".shadowMap",O.map.depthTexture.format=An,this.type===va?(O.map.depthTexture.compareFunction=X?wu:Su,O.map.depthTexture.minFilter=di,O.map.depthTexture.magFilter=di):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Nt,O.map.depthTexture.magFilter=Nt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);const q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();G.isPointLight!==!0&&O.updateMatrices(G,M);const oe=O.camera.layers.mask&4294967294?O.camera.layers:M.layers;for(let Se=0;Se<q;Se++){const je=O.getCamera(Se);if(G.isPointLight){const j=O.camera,Me=O.matrix,Te=G.distance||j.far;Te!==j.far&&(j.far=Te,j.updateProjectionMatrix()),ta.setFromMatrixPosition(G.matrixWorld),j.position.copy(ta),ko.copy(j.position),ko.add(iv[Se]),j.up.copy(nv[Se]),j.lookAt(ko),j.updateMatrixWorld(),Me.makeTranslation(-ta.x,-ta.y,-ta.z),kh.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),O._frustum.setFromProjectionMatrix(kh,j.coordinateSystem,j.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,Se),n.clear();else{Se===0&&(n.setRenderTarget(O.map),n.clear());const j=O.getViewport(Se);r.set(a.x*j.x,a.y*j.y,a.x*j.z,a.y*j.w),F.viewport(r)}i=O.getFrustum(Se),_(v,M,je,G,oe,this.type)}O.isPointLightShadow!==!0&&this.type===ua&&b(O,M),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(A,E,L)};function b(w,v){const M=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ai(s.x,s.y,{format:ps,type:hn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(v,null,M,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(v,null,M,f,x,null)}function y(w,v,M,A){let E=null;const L=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)E=L;else if(E=M.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const F=E.uuid,N=v.uuid;let I=c[F];I===void 0&&(I={},c[F]=I);let U=I[N];U===void 0&&(U=E.clone(),I[N]=U,v.addEventListener("dispose",R)),E=U}if(E.visible=v.visible,E.wireframe=v.wireframe,A===ua?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:u[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const F=n.properties.get(E);F.light=M}return E}function _(w,v,M,A,E,L){if(w.visible===!1)return;if(w.layers.test(E)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===ua)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);const I=e.update(w),U=w.material;if(Array.isArray(U)){const G=I.groups;for(let O=0,$=G.length;O<$;O++){const X=G[O],q=U[X.materialIndex];if(q&&q.visible){const oe=y(w,q,A,L);w.onBeforeShadow(n,w,v,M,I,oe,X),n.renderBufferDirect(M,null,I,oe,w,X),w.onAfterShadow(n,w,v,M,I,oe,X)}}}else if(U.visible){const G=y(w,U,A,L);w.onBeforeShadow(n,w,v,M,I,G,null),n.renderBufferDirect(M,null,I,G,w,null),w.onAfterShadow(n,w,v,M,I,G,null)}}const N=w.children;for(let I=0,U=N.length;I<U;I++)_(N[I],v,M,A,E,L)}function R(w){w.target.removeEventListener("dispose",R);for(const M in c){const A=c[M],E=w.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function av(n,e){function t(){let P=!1;const Y=new dt;let ne=null;const re=new dt(0,0,0,0);return{setMask:function(me){ne!==me&&!P&&(n.colorMask(me,me,me,me),ne=me)},setLocked:function(me){P=me},setClear:function(me,ge,Fe,se,We){We===!0&&(me*=se,ge*=se,Fe*=se),Y.set(me,ge,Fe,se),re.equals(Y)===!1&&(n.clearColor(me,ge,Fe,se),re.copy(Y))},reset:function(){P=!1,ne=null,re.set(-1,0,0,0)}}}function i(){let P=!1,Y=!1,ne=null,re=null,me=null;return{setReversed:function(ge){if(Y!==ge){const Fe=e.get("EXT_clip_control");ge?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),Y=ge;const se=me;me=null,this.setClear(se)}},getReversed:function(){return Y},setTest:function(ge){ge?_e(n.DEPTH_TEST):Ve(n.DEPTH_TEST)},setMask:function(ge){ne!==ge&&!P&&(n.depthMask(ge),ne=ge)},setFunc:function(ge){if(Y&&(ge=tf[ge]),re!==ge){switch(ge){case Zo:n.depthFunc(n.NEVER);break;case $o:n.depthFunc(n.ALWAYS);break;case Yo:n.depthFunc(n.LESS);break;case Ta:n.depthFunc(n.LEQUAL);break;case Ko:n.depthFunc(n.EQUAL);break;case qo:n.depthFunc(n.GEQUAL);break;case Jo:n.depthFunc(n.GREATER);break;case Qo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}re=ge}},setLocked:function(ge){P=ge},setClear:function(ge){me!==ge&&(me=ge,Y&&(ge=1-ge),n.clearDepth(ge))},reset:function(){P=!1,ne=null,re=null,me=null,Y=!1}}}function s(){let P=!1,Y=null,ne=null,re=null,me=null,ge=null,Fe=null,se=null,We=null;return{setTest:function(Le){P||(Le?_e(n.STENCIL_TEST):Ve(n.STENCIL_TEST))},setMask:function(Le){Y!==Le&&!P&&(n.stencilMask(Le),Y=Le)},setFunc:function(Le,ve,Xe){(ne!==Le||re!==ve||me!==Xe)&&(n.stencilFunc(Le,ve,Xe),ne=Le,re=ve,me=Xe)},setOp:function(Le,ve,Xe){(ge!==Le||Fe!==ve||se!==Xe)&&(n.stencilOp(Le,ve,Xe),ge=Le,Fe=ve,se=Xe)},setLocked:function(Le){P=Le},setClear:function(Le){We!==Le&&(n.clearStencil(Le),We=Le)},reset:function(){P=!1,Y=null,ne=null,re=null,me=null,ge=null,Fe=null,se=null,We=null}}}const a=new t,r=new i,o=new s;let l={};const c=new WeakMap;let h={},u={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,b=null,y=null,_=null,R=null,w=null,v=null,M=new Re(0,0,0),A=0,E=!1,L=null,F=null,N=null,I=null,U=null;const G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,$=0;const X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(X)[1]),O=$>=1):X.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),O=$>=2);let q=null,oe={};const Se=n.getParameter(n.SCISSOR_BOX),je=n.getParameter(n.VIEWPORT),j=new dt().fromArray(Se),Me=new dt().fromArray(je);function Te(P,Y,ne,re){const me=new Uint8Array(4),ge=n.createTexture();n.bindTexture(P,ge),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<ne;Fe++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(Y,0,n.RGBA,1,1,re,0,n.RGBA,n.UNSIGNED_BYTE,me):n.texImage2D(Y+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,me);return ge}const De={};De[n.TEXTURE_2D]=Te(n.TEXTURE_2D,n.TEXTURE_2D,1),De[n.TEXTURE_CUBE_MAP]=Te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[n.TEXTURE_2D_ARRAY]=Te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),De[n.TEXTURE_3D]=Te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),_e(n.DEPTH_TEST),r.setFunc(Ta),Tt(!1),Ui(Ec),_e(n.CULL_FACE),Lt(zs);function _e(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function Ve(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function Ft(P,Y){return P===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===Y&&d[n.READ_FRAMEBUFFER]===Y?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Y),d[n.DRAW_FRAMEBUFFER]=Y,d[n.READ_FRAMEBUFFER]=Y,!0):d[P]===Y?!1:(n.bindFramebuffer(P,Y),d[P]=Y,!0)}function ke(P){return P===n.FRAMEBUFFER&&(P=n.DRAW_FRAMEBUFFER),d[P]||null}function ft(P,Y){let ne=p,re=!1;if(P){ne=f.get(Y),ne===void 0&&(ne=[],f.set(Y,ne));const me=P.textures;if(ne.length!==me.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,Fe=me.length;ge<Fe;ge++)ne[ge]=n.COLOR_ATTACHMENT0+ge;ne.length=me.length,re=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,re=!0);re&&n.drawBuffers(ne)}function wt(P){return x!==P?(n.useProgram(P),x=P,!0):!1}const tt={[Ns]:n.FUNC_ADD,[Sd]:n.FUNC_SUBTRACT,[wd]:n.FUNC_REVERSE_SUBTRACT};tt[Td]=n.MIN,tt[Ed]=n.MAX;const Kt={[Ad]:n.ZERO,[Rd]:n.ONE,[Cd]:n.SRC_COLOR,[ru]:n.SRC_ALPHA,[kd]:n.SRC_ALPHA_SATURATE,[Nd]:n.DST_COLOR,[Pd]:n.DST_ALPHA,[Ld]:n.ONE_MINUS_SRC_COLOR,[ou]:n.ONE_MINUS_SRC_ALPHA,[Dd]:n.ONE_MINUS_DST_COLOR,[Id]:n.ONE_MINUS_DST_ALPHA,[Ud]:n.CONSTANT_COLOR,[Fd]:n.ONE_MINUS_CONSTANT_COLOR,[Od]:n.CONSTANT_ALPHA,[zd]:n.ONE_MINUS_CONSTANT_ALPHA};function Lt(P,Y,ne,re,me,ge,Fe,se,We,Le){if(P===zs){g===!0&&(Ve(n.BLEND),g=!1);return}if(g===!1&&(_e(n.BLEND),g=!0),P!==yd){if(P!==m||Le!==E){if((b!==Ns||R!==Ns)&&(n.blendEquation(n.FUNC_ADD),b=Ns,R=Ns),Le)switch(P){case ba:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xo:n.blendFunc(n.ONE,n.ONE);break;case Ac:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:lt("WebGLState: Invalid blending: ",P);break}else switch(P){case ba:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ac:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rc:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",P);break}y=null,_=null,w=null,v=null,M.set(0,0,0),A=0,m=P,E=Le}return}me=me||Y,ge=ge||ne,Fe=Fe||re,(Y!==b||me!==R)&&(n.blendEquationSeparate(tt[Y],tt[me]),b=Y,R=me),(ne!==y||re!==_||ge!==w||Fe!==v)&&(n.blendFuncSeparate(Kt[ne],Kt[re],Kt[ge],Kt[Fe]),y=ne,_=re,w=ge,v=Fe),(se.equals(M)===!1||We!==A)&&(n.blendColor(se.r,se.g,se.b,We),M.copy(se),A=We),m=P,E=!1}function Ci(P,Y){P.side===on?Ve(n.CULL_FACE):_e(n.CULL_FACE);let ne=P.side===pi;Y&&(ne=!ne),Tt(ne),P.blending===ba&&P.transparent===!1?Lt(zs):Lt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),r.setFunc(P.depthFunc),r.setTest(P.depthTest),r.setMask(P.depthWrite),a.setMask(P.colorWrite);const re=P.stencilWrite;o.setTest(re),re&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),xi(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):Ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(P){L!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),L=P)}function Ui(P){P!==xd?(_e(n.CULL_FACE),P!==F&&(P===Ec?n.cullFace(n.BACK):P===Md?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ve(n.CULL_FACE),F=P}function qt(P){P!==N&&(O&&n.lineWidth(P),N=P)}function xi(P,Y,ne){P?(_e(n.POLYGON_OFFSET_FILL),(I!==Y||U!==ne)&&(I=Y,U=ne,r.getReversed()&&(Y=-Y,ne=-ne),n.polygonOffset(Y,ne))):Ve(n.POLYGON_OFFSET_FILL)}function Li(P){P?_e(n.SCISSOR_TEST):Ve(n.SCISSOR_TEST)}function Pi(P){P===void 0&&(P=n.TEXTURE0+G-1),q!==P&&(n.activeTexture(P),q=P)}function z(P,Y,ne){ne===void 0&&(q===null?ne=n.TEXTURE0+G-1:ne=q);let re=oe[ne];re===void 0&&(re={type:void 0,texture:void 0},oe[ne]=re),(re.type!==P||re.texture!==Y)&&(q!==ne&&(n.activeTexture(ne),q=ne),n.bindTexture(P,Y||De[P]),re.type=P,re.texture=Y)}function Ii(){const P=oe[q];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Et(){try{n.compressedTexImage2D(...arguments)}catch(P){lt("WebGLState:",P)}}function At(){try{n.compressedTexImage3D(...arguments)}catch(P){lt("WebGLState:",P)}}function ue(){try{n.texSubImage2D(...arguments)}catch(P){lt("WebGLState:",P)}}function Wt(){try{n.texSubImage3D(...arguments)}catch(P){lt("WebGLState:",P)}}function Ue(){try{n.compressedTexSubImage2D(...arguments)}catch(P){lt("WebGLState:",P)}}function Ge(){try{n.compressedTexSubImage3D(...arguments)}catch(P){lt("WebGLState:",P)}}function C(){try{n.texStorage2D(...arguments)}catch(P){lt("WebGLState:",P)}}function S(){try{n.texStorage3D(...arguments)}catch(P){lt("WebGLState:",P)}}function H(){try{n.texImage2D(...arguments)}catch(P){lt("WebGLState:",P)}}function ie(){try{n.texImage3D(...arguments)}catch(P){lt("WebGLState:",P)}}function ee(P){return u[P]!==void 0?u[P]:n.getParameter(P)}function le(P,Y){u[P]!==Y&&(n.pixelStorei(P,Y),u[P]=Y)}function de(P){j.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),j.copy(P))}function K(P){Me.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),Me.copy(P))}function J(P,Y){let ne=c.get(Y);ne===void 0&&(ne=new WeakMap,c.set(Y,ne));let re=ne.get(P);re===void 0&&(re=n.getUniformBlockIndex(Y,P.name),n.uniformBlockBinding(Y,re,re),ne.set(P,re))}function ce(P,Y,ne){const me=c.get(Y).get(P);l[me]!==ne&&(n.bindBufferBase(n.UNIFORM_BUFFER,me,ne),l[me]=ne)}function we(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,oe={},d={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,b=null,y=null,_=null,R=null,w=null,v=null,M=new Re(0,0,0),A=0,E=!1,L=null,F=null,N=null,I=null,U=null,j.set(0,0,n.canvas.width,n.canvas.height),Me.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:_e,disable:Ve,bindFramebuffer:Ft,getBoundFramebuffer:ke,drawBuffers:ft,useProgram:wt,setBlending:Lt,setMaterial:Ci,setFlipSided:Tt,setCullFace:Ui,setLineWidth:qt,setPolygonOffset:xi,setScissorTest:Li,activeTexture:Pi,bindTexture:z,unbindTexture:Ii,compressedTexImage2D:Et,compressedTexImage3D:At,texImage2D:H,texImage3D:ie,pixelStorei:le,getParameter:ee,updateUBOMapping:J,uniformBlockBinding:ce,texStorage2D:C,texStorage3D:S,texSubImage2D:ue,texSubImage3D:Wt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Ge,scissor:de,viewport:K,reset:we}}function rv(n,e,t,i,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,h=new WeakMap,u=new Set;let d;const f=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,S){return g?new OffscreenCanvas(C,S):Ur("canvas")}function b(C,S,H){let ie=1;const ee=Ge(C);if((ee.width>H||ee.height>H)&&(ie=H/Math.max(ee.width,ee.height)),ie<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const le=Math.floor(ie*ee.width),de=Math.floor(ie*ee.height);d===void 0&&(d=m(le,de));const K=S?m(le,de):d;return K.width=le,K.height=de,K.getContext("2d").drawImage(C,0,0,le,de),Be("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+le+"x"+de+")."),K}else return"data"in C&&Be("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),C;return C}function y(C){return C.type===$i&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function _(C){n.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(C,S,H,ie,ee,le=!1){if(C!==null){if(n[C]!==void 0)return n[C];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let de;ie&&(de=e.get("EXT_texture_norm16"),de||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=S;if(S===n.RED&&(H===n.FLOAT&&(K=n.R32F),H===n.HALF_FLOAT&&(K=n.R16F),H===n.UNSIGNED_BYTE&&(K=n.R8),H===n.UNSIGNED_SHORT&&de&&(K=de.R16_EXT),H===n.SHORT&&de&&(K=de.R16_SNORM_EXT)),S===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.R8UI),H===n.UNSIGNED_SHORT&&(K=n.R16UI),H===n.UNSIGNED_INT&&(K=n.R32UI),H===n.BYTE&&(K=n.R8I),H===n.SHORT&&(K=n.R16I),H===n.INT&&(K=n.R32I)),S===n.RG&&(H===n.FLOAT&&(K=n.RG32F),H===n.HALF_FLOAT&&(K=n.RG16F),H===n.UNSIGNED_BYTE&&(K=n.RG8),H===n.UNSIGNED_SHORT&&de&&(K=de.RG16_EXT),H===n.SHORT&&de&&(K=de.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RG8UI),H===n.UNSIGNED_SHORT&&(K=n.RG16UI),H===n.UNSIGNED_INT&&(K=n.RG32UI),H===n.BYTE&&(K=n.RG8I),H===n.SHORT&&(K=n.RG16I),H===n.INT&&(K=n.RG32I)),S===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RGB8UI),H===n.UNSIGNED_SHORT&&(K=n.RGB16UI),H===n.UNSIGNED_INT&&(K=n.RGB32UI),H===n.BYTE&&(K=n.RGB8I),H===n.SHORT&&(K=n.RGB16I),H===n.INT&&(K=n.RGB32I)),S===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),H===n.UNSIGNED_INT&&(K=n.RGBA32UI),H===n.BYTE&&(K=n.RGBA8I),H===n.SHORT&&(K=n.RGBA16I),H===n.INT&&(K=n.RGBA32I)),S===n.RGB&&(H===n.UNSIGNED_SHORT&&de&&(K=de.RGB16_EXT),H===n.SHORT&&de&&(K=de.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),S===n.RGBA){const J=le?kr:nt.getTransfer(ee);H===n.FLOAT&&(K=n.RGBA32F),H===n.HALF_FLOAT&&(K=n.RGBA16F),H===n.UNSIGNED_BYTE&&(K=J===pt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&de&&(K=de.RGBA16_EXT),H===n.SHORT&&de&&(K=de.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function v(C,S){let H;return C?S===null||S===cn||S===Gs?H=n.DEPTH24_STENCIL8:S===$i?H=n.DEPTH32F_STENCIL8:S===Aa&&(H=n.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===cn||S===Gs?H=n.DEPTH_COMPONENT24:S===$i?H=n.DEPTH_COMPONENT32F:S===Aa&&(H=n.DEPTH_COMPONENT16),H}function M(C,S){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==Nt&&C.minFilter!==di?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function A(C){const S=new WeakRef(C);i.get(C).__ref=S,p.add(S),x.register(C,S,S)}function E(C){const S=i.get(C).__ref;S!==void 0&&(p.delete(S),x.unregister(S))}function L(C){N(C.target)}function F(C){I(C.target)}function N(C){C.removeEventListener("dispose",L),E(C),G(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function I(C){C.removeEventListener("dispose",F),E(C),$(C)}function U(){for(const C of p){const S=C.deref();S!==void 0&&(S.isRenderTarget===!0?I(S):N(S))}p.clear(),u.clear()}function G(C){const S=i.get(C);if(S.__webglInit===void 0)return;const H=C.source,ie=f.get(H);if(ie){const ee=ie[S.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&O(C),Object.keys(ie).length===0&&f.delete(H)}i.remove(C)}function O(C){const S=i.get(C);n.deleteTexture(S.__webglTexture);const H=C.source,ie=f.get(H);delete ie[S.__cacheKey],r.memory.textures--}function $(C){const S=i.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();const H=C.depthTexture;if(H&&H.renderTarget===C&&N(H),C.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let le=0;le<S.__webglFramebuffer[ee].length;le++)n.deleteFramebuffer(S.__webglFramebuffer[ee][le]);else n.deleteFramebuffer(S.__webglFramebuffer[ee]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)n.deleteFramebuffer(S.__webglFramebuffer[ee]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)S.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[ee]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const ie=C.textures;for(let ee=0,le=ie.length;ee<le;ee++){const de=i.get(ie[ee]);de.__webglTexture&&(n.deleteTexture(de.__webglTexture),r.memory.textures--),i.remove(ie[ee])}i.remove(C)}let X=0;function q(){X=0}function oe(){return X}function Se(C){X=C}function je(){const C=X;return C>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,C}function j(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function Me(C,S){const H=i.get(C);if(C.isVideoTexture&&Wt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){const ie=C.image;if(ie===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(H,C,S);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+S)}function Te(C,S){const H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Lt(H,C,S);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+S)}function De(C,S){const H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Lt(H,C,S);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+S)}function _e(C,S){const H=i.get(C);if(C.version>0&&H.__version!==C.version){Ci(H,C,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+S)}const Ve={[jo]:n.REPEAT,[yn]:n.CLAMP_TO_EDGE,[Ea]:n.MIRRORED_REPEAT},Ft={[Nt]:n.NEAREST,[io]:n.NEAREST_MIPMAP_NEAREST,[Cc]:n.NEAREST_MIPMAP_LINEAR,[di]:n.LINEAR,[Hd]:n.LINEAR_MIPMAP_NEAREST,[Xn]:n.LINEAR_MIPMAP_LINEAR},ke={[Zd]:n.NEVER,[Tu]:n.ALWAYS,[$d]:n.LESS,[Su]:n.LEQUAL,[Yd]:n.EQUAL,[wu]:n.GEQUAL,[Kd]:n.GREATER,[qd]:n.NOTEQUAL};function ft(C,S){let H=S.magFilter,ie=S.minFilter;if(S.type===$i&&S.format!==An&&S.format!==_n&&e.has("OES_texture_float_linear")===!1&&((H!==Nt||ie!==Nt&&ie!==io)&&qi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Nt,ie=ie!==Nt&&ie!==di&&S.mipmaps.length>0?io:Nt),n.texParameteri(C,n.TEXTURE_WRAP_S,Ve[S.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Ve[S.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Ve[S.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Ft[H]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Ft[ie]),S.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ke[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Nt||S.minFilter!==Cc&&S.minFilter!==Xn||S.type===$i&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function wt(C,S){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",L),A(S));const ie=S.source;let ee=f.get(ie);ee===void 0&&(ee={},f.set(ie,ee));const le=j(S);if(le!==C.__cacheKey){ee[le]===void 0&&(ee[le]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,H=!0),ee[le].usedTimes++;const de=ee[C.__cacheKey];de!==void 0&&(ee[C.__cacheKey].usedTimes--,de.usedTimes===0&&O(S)),C.__cacheKey=le,C.__webglTexture=ee[le].texture}return H}function tt(C,S,H){return Math.floor(Math.floor(C/H)/S)}function Kt(C,S,H,ie){const le=C.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,H,ie,S.data);else{le.sort((we,P)=>we.start-P.start);let de=0;for(let we=1;we<le.length;we++){const P=le[de],Y=le[we],ne=P.start+P.count,re=tt(Y.start,S.width,4),me=tt(P.start,S.width,4);Y.start<=ne+1&&re===me&&tt(Y.start+Y.count-1,S.width,4)===re?P.count=Math.max(P.count,Y.start+Y.count-P.start):(++de,le[de]=Y)}le.length=de+1;const K=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let we=0,P=le.length;we<P;we++){const Y=le[we],ne=Math.floor(Y.start/4),re=Math.ceil(Y.count/4),me=ne%S.width,ge=Math.floor(ne/S.width),Fe=re,se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,me),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(n.TEXTURE_2D,0,me,ge,Fe,se,H,ie,S.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,ce)}}function Lt(C,S,H){let ie=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ie=n.TEXTURE_3D);const ee=wt(C,S),le=S.source;t.bindTexture(ie,C.__webglTexture,n.TEXTURE0+H);const de=i.get(le);if(le.version!==de.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const se=nt.getPrimaries(nt.workingColorSpace),We=S.colorSpace===On?null:nt.getPrimaries(S.colorSpace),Le=S.colorSpace===On||se===We?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let J=b(S.image,!1,s.maxTextureSize);J=Ue(S,J);const ce=a.convert(S.format,S.colorSpace),we=a.convert(S.type);let P=w(S.internalFormat,ce,we,S.normalized,S.colorSpace,S.isVideoTexture);ft(ie,S);let Y;const ne=S.mipmaps,re=S.isVideoTexture!==!0,me=de.__version===void 0||ee===!0,ge=le.dataReady,Fe=M(S,J);if(S.isDepthTexture)P=v(S.format===_n,S.type),me&&(re?t.texStorage2D(n.TEXTURE_2D,1,P,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,P,J.width,J.height,0,ce,we,null));else if(S.isDataTexture)if(ne.length>0){re&&me&&t.texStorage2D(n.TEXTURE_2D,Fe,P,ne[0].width,ne[0].height);for(let se=0,We=ne.length;se<We;se++)Y=ne[se],re?ge&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Y.width,Y.height,ce,we,Y.data):t.texImage2D(n.TEXTURE_2D,se,P,Y.width,Y.height,0,ce,we,Y.data);S.generateMipmaps=!1}else re?(me&&t.texStorage2D(n.TEXTURE_2D,Fe,P,J.width,J.height),ge&&Kt(S,J,ce,we)):t.texImage2D(n.TEXTURE_2D,0,P,J.width,J.height,0,ce,we,J.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){re&&me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Fe,P,ne[0].width,ne[0].height,J.depth);for(let se=0,We=ne.length;se<We;se++)if(Y=ne[se],S.format!==ln)if(ce!==null)if(re){if(ge)if(S.layerUpdates.size>0){const Le=ph(Y.width,Y.height,S.format,S.type);for(const ve of S.layerUpdates){const Xe=Y.data.subarray(ve*Le/Y.data.BYTES_PER_ELEMENT,(ve+1)*Le/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,ve,Y.width,Y.height,1,ce,Xe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Y.width,Y.height,J.depth,ce,Y.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,se,P,Y.width,Y.height,J.depth,0,Y.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,se,0,0,0,Y.width,Y.height,J.depth,ce,we,Y.data):t.texImage3D(n.TEXTURE_2D_ARRAY,se,P,Y.width,Y.height,J.depth,0,ce,we,Y.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{re&&me&&t.texStorage2D(n.TEXTURE_2D,Fe,P,ne[0].width,ne[0].height);for(let se=0,We=ne.length;se<We;se++)Y=ne[se],S.format!==ln?ce!==null?re?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,se,0,0,Y.width,Y.height,ce,Y.data):t.compressedTexImage2D(n.TEXTURE_2D,se,P,Y.width,Y.height,0,Y.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?ge&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,Y.width,Y.height,ce,we,Y.data):t.texImage2D(n.TEXTURE_2D,se,P,Y.width,Y.height,0,ce,we,Y.data)}else if(S.isDataArrayTexture)if(re){if(me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Fe,P,J.width,J.height,J.depth),ge)if(S.layerUpdates.size>0){const se=ph(J.width,J.height,S.format,S.type);for(const We of S.layerUpdates){const Le=J.data.subarray(We*se/J.data.BYTES_PER_ELEMENT,(We+1)*se/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,We,J.width,J.height,1,ce,we,Le)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ce,we,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,P,J.width,J.height,J.depth,0,ce,we,J.data);else if(S.isData3DTexture)re?(me&&t.texStorage3D(n.TEXTURE_3D,Fe,P,J.width,J.height,J.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ce,we,J.data)):t.texImage3D(n.TEXTURE_3D,0,P,J.width,J.height,J.depth,0,ce,we,J.data);else if(S.isFramebufferTexture){if(me)if(re)t.texStorage2D(n.TEXTURE_2D,Fe,P,J.width,J.height);else{let se=J.width,We=J.height;for(let Le=0;Le<Fe;Le++)t.texImage2D(n.TEXTURE_2D,Le,P,se,We,0,ce,we,null),se>>=1,We>>=1}}else if(S.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const se=n.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==se){se.appendChild(J),u.add(S),se.onpaint=Xe=>{const Ot=Xe.changedElements;for(const Fi of u)Ot.includes(Fi.image)&&(Fi.needsUpdate=!0)},se.requestPaint();return}let We;try{We=se.getElementImageDefaultSize(J)}catch(Xe){if(Xe.name!=="InvalidStateError")throw Xe;se.requestPaint();return}const Le=Math.ceil(We.width),ve=Math.ceil(We.height);if(Le===0||ve===0)return;(me||C.__width!==Le||C.__height!==ve)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Le,ve,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Le,C.__height=ve),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,J,{width:Le,height:ve}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ne.length>0){if(re&&me){const se=Ge(ne[0]);t.texStorage2D(n.TEXTURE_2D,Fe,P,se.width,se.height)}for(let se=0,We=ne.length;se<We;se++)Y=ne[se],re?ge&&t.texSubImage2D(n.TEXTURE_2D,se,0,0,ce,we,Y):t.texImage2D(n.TEXTURE_2D,se,P,ce,we,Y);S.generateMipmaps=!1}else if(re){if(me){const se=Ge(J);t.texStorage2D(n.TEXTURE_2D,Fe,P,se.width,se.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce,we,J)}else t.texImage2D(n.TEXTURE_2D,0,P,ce,we,J);y(S)&&S.mipmapsAutoUpdate===!0&&_(ie),de.__version=le.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Ci(C,S,H){if(S.image.length!==6)return;const ie=wt(C,S),ee=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+H);const le=i.get(ee);if(ee.version!==le.__version||ie===!0){t.activeTexture(n.TEXTURE0+H);const de=nt.getPrimaries(nt.workingColorSpace),K=S.colorSpace===On?null:nt.getPrimaries(S.colorSpace),J=S.colorSpace===On||de===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const ce=S.isCompressedTexture||S.image[0].isCompressedTexture,we=S.image[0]&&S.image[0].isDataTexture,P=[];for(let ve=0;ve<6;ve++)!ce&&!we?P[ve]=b(S.image[ve],!0,s.maxCubemapSize):P[ve]=we?S.image[ve].image:S.image[ve],P[ve]=Ue(S,P[ve]);const Y=P[0],ne=a.convert(S.format,S.colorSpace),re=a.convert(S.type);let me=w(S.internalFormat,ne,re,S.normalized,S.colorSpace);const ge=S.isVideoTexture!==!0,Fe=le.__version===void 0||ie===!0,se=ee.dataReady;let We=M(S,Y);ft(n.TEXTURE_CUBE_MAP,S);let Le;if(S.isDepthTexture){if(me=v(S.format===_n,S.type),Fe)if(ge)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,me,Y.width,Y.height);else for(let ve=0;ve<6;ve++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,me,Y.width,Y.height,0,ne,re,null)}else if(ce){ge&&Fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,We,me,Y.width,Y.height);for(let ve=0;ve<6;ve++){Le=P[ve].mipmaps;for(let Xe=0;Xe<Le.length;Xe++){const Ot=Le[Xe];S.format!==ln?ne!==null?ge?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe,0,0,Ot.width,Ot.height,ne,Ot.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe,me,Ot.width,Ot.height,0,Ot.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe,0,0,Ot.width,Ot.height,ne,re,Ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe,me,Ot.width,Ot.height,0,ne,re,Ot.data)}}}else{if(Le=S.mipmaps,ge&&Fe){Le.length>0&&We++;const ve=Ge(P[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,We,me,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(we){ge?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,P[ve].width,P[ve].height,ne,re,P[ve].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,me,P[ve].width,P[ve].height,0,ne,re,P[ve].data);for(let Xe=0;Xe<Le.length;Xe++){const Fi=Le[Xe].image[ve].image;ge?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe+1,0,0,Fi.width,Fi.height,ne,re,Fi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe+1,me,Fi.width,Fi.height,0,ne,re,Fi.data)}}else{ge?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ne,re,P[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,me,ne,re,P[ve]);for(let Xe=0;Xe<Le.length;Xe++){const Ot=Le[Xe];ge?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe+1,0,0,ne,re,Ot.image[ve]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Xe+1,me,ne,re,Ot.image[ve])}}}y(S)&&S.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),le.__version=ee.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Tt(C,S,H,ie,ee,le){const de=a.convert(H.format,H.colorSpace),K=a.convert(H.type),J=w(H.internalFormat,de,K,H.normalized,H.colorSpace),ce=i.get(S),we=i.get(H);if(we.__renderTarget=S,!ce.__hasExternalTextures){const P=Math.max(1,S.width>>le),Y=Math.max(1,S.height>>le);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,le,J,P,Y,S.depth,0,de,K,null):t.texImage2D(ee,le,J,P,Y,0,de,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),ue(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,ee,we.__webglTexture,0,At(S)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,ee,we.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ui(C,S,H){if(n.bindRenderbuffer(n.RENDERBUFFER,C),S.depthBuffer){const ie=S.depthTexture,ee=ie&&ie.isDepthTexture?ie.type:null,le=v(S.stencilBuffer,ee),de=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ue(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(S),le,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(S),le,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,le,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,C)}else{const ie=S.textures;for(let ee=0;ee<ie.length;ee++){const le=ie[ee],de=a.convert(le.format,le.colorSpace),K=a.convert(le.type),J=w(le.internalFormat,de,K,le.normalized,le.colorSpace);ue(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(S),J,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(S),J,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,J,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function qt(C,S,H){const ie=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=i.get(S.depthTexture);ee.__renderTarget=S;const le=ie?S.depthTexture.image[0]:S.depthTexture.image;(!ee.__webglTexture||le.width!==S.width||le.height!==S.height)&&(le.width=S.width,le.height=S.height,S.depthTexture.needsUpdate=!0),ie?_e(S.depthTexture,0):Me(S.depthTexture,0);const de=ee.__webglTexture,K=At(S),J=ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,ce=S.depthTexture.format===_n?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===An)ue(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,J,de,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,ce,J,de,0);else if(S.depthTexture.format===_n)ue(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,J,de,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,ce,J,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xi(C){const S=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const ie=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ie){const ee=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ie.removeEventListener("dispose",ee)};ie.addEventListener("dispose",ee),S.__depthDisposeCallback=ee}S.__boundDepthTexture=ie}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(H)for(let ie=0;ie<6;ie++)qt(S.__webglFramebuffer[ie],C,ie);else C.texture.mipmaps.length>0?qt(S.__webglFramebuffer[0],C,0):qt(S.__webglFramebuffer,C,0);else if(H){S.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[ie]),S.__webglDepthbuffer[ie]===void 0)S.__webglDepthbuffer[ie]=n.createRenderbuffer(),Ui(S.__webglDepthbuffer[ie],C,!1);else{const ee=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=S.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,le)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Ui(S.__webglDepthbuffer,C,!1);else{const ee=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Li(C,S,H){const ie=i.get(C);S!==void 0&&Tt(ie.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&xi(C)}function Pi(C){const S=C.texture,H=i.get(C),ie=i.get(S);C.addEventListener("dispose",F),A(C);const ee=C.textures,le=C.isWebGLCubeRenderTarget===!0,de=ee.length>1;if(de||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=S.version,r.memory.textures++),le){H.__webglFramebuffer=[];for(let K=0;K<6;K++)if(S.mipmaps.length>0){H.__webglFramebuffer[K]=[];for(let J=0;J<S.mipmaps.length;J++)H.__webglFramebuffer[K][J]=n.createFramebuffer()}else H.__webglFramebuffer[K]=n.createFramebuffer()}else{if(S.mipmaps.length>0){H.__webglFramebuffer=[];for(let K=0;K<S.mipmaps.length;K++)H.__webglFramebuffer[K]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(de)for(let K=0,J=ee.length;K<J;K++){const ce=i.get(ee[K]);ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture(),r.memory.textures++)}if(C.samples>0&&ue(C)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let K=0;K<ee.length;K++){const J=ee[K];H.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[K]);const ce=a.convert(J.format,J.colorSpace),we=a.convert(J.type),P=w(J.internalFormat,ce,we,J.normalized,J.colorSpace,C.isXRRenderTarget===!0),Y=At(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,P,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,H.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Ui(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),ft(n.TEXTURE_CUBE_MAP,S);for(let K=0;K<6;K++)if(S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)Tt(H.__webglFramebuffer[K][J],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else Tt(H.__webglFramebuffer[K],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);y(S)?_(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(de){for(let K=0,J=ee.length;K<J;K++){const ce=ee[K],we=i.get(ce);let P=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(P=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(P,we.__webglTexture),ft(P,ce),Tt(H.__webglFramebuffer,C,ce,n.COLOR_ATTACHMENT0+K,P,0),y(ce)&&_(P)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,ie.__webglTexture),ft(K,S),S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)Tt(H.__webglFramebuffer[J],C,S,n.COLOR_ATTACHMENT0,K,J);else Tt(H.__webglFramebuffer,C,S,n.COLOR_ATTACHMENT0,K,0);y(S)?_(K):S.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&xi(C)}function z(C){const S=C.textures;for(let H=0,ie=S.length;H<ie;H++){const ee=S[H];if(y(ee)&&ee.mipmapsAutoUpdate===!0){const le=R(C),de=i.get(ee).__webglTexture;t.bindTexture(le,de),_(le),t.unbindTexture()}}}const Ii=[];function Et(C){if(C.samples>0){if(ue(C)===!1){const S=C.textures,H=C.width,ie=C.height;let ee=n.COLOR_BUFFER_BIT;const le=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=i.get(C),K=S.length>1;if(K)for(let ce=0;ce<S.length;ce++)t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ce=0;ce<S.length;ce++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,de.__webglColorRenderbuffer[ce]);const we=i.get(S[ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,we,0)}n.blitFramebuffer(0,0,H,ie,0,0,H,ie,ee,n.NEAREST),l===!0&&(Ii.length=0,Ii.push(n.COLOR_ATTACHMENT0+ce),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ii.push(le),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ii))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let ce=0;ce<S.length;ce++){t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,de.__webglColorRenderbuffer[ce]);const we=i.get(S[ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,we,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function At(C){return Math.min(s.maxSamples,C.samples)}function ue(C){const S=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Wt(C){const S=r.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Ue(C,S){const H=C.colorSpace,ie=C.format,ee=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Dr&&H!==On&&(nt.getTransfer(H)===pt?(ie!==ln||ee!==Ei)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",H)),S}function Ge(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=je,this.resetTextureUnits=q,this.getTextureUnits=oe,this.setTextureUnits=Se,this.setTexture2D=Me,this.setTexture2DArray=Te,this.setTexture3D=De,this.setTextureCube=_e,this.rebindTextures=Li,this.setupRenderTarget=Pi,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=xi,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=ue,this.dispose=U}function ov(n,e){function t(i,s=On){let a;const r=nt.getTransfer(s);if(i===Ei)return n.UNSIGNED_BYTE;if(i===$l)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Yl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===gu)return n.BYTE;if(i===vu)return n.SHORT;if(i===Aa)return n.UNSIGNED_SHORT;if(i===Zl)return n.INT;if(i===cn)return n.UNSIGNED_INT;if(i===$i)return n.FLOAT;if(i===hn)return n.HALF_FLOAT;if(i===Mu)return n.ALPHA;if(i===_u)return n.RGB;if(i===ln)return n.RGBA;if(i===An)return n.DEPTH_COMPONENT;if(i===_n)return n.DEPTH_STENCIL;if(i===yu)return n.RED;if(i===Kl)return n.RED_INTEGER;if(i===ps)return n.RG;if(i===ql)return n.RG_INTEGER;if(i===Jl)return n.RGBA_INTEGER;if(i===Tr||i===Er||i===Ar||i===Rr)if(r===pt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Tr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Er)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ar)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Rr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Tr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Er)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ar)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Rr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===el||i===tl||i===il||i===nl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===el)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===il)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sl||i===al||i===rl||i===ol||i===ll||i===Ir||i===cl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===sl||i===al)return r===pt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===rl)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===ol)return a.COMPRESSED_R11_EAC;if(i===ll)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Ir)return a.COMPRESSED_RG11_EAC;if(i===cl)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===vl||i===bl||i===xl||i===Ml||i===_l||i===yl||i===Sl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===hl)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ul)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dl)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fl)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pl)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ml)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gl)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vl)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bl)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xl)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ml)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_l)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yl)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sl)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wl||i===Tl||i===El)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===wl)return r===pt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Tl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===El)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Al||i===Rl||i===Nr||i===Cl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Al)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Rl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class hv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Du(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Rn({vertexShader:lv,fragmentShader:cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new ui(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class uv extends vs{constructor(e,t){super();const i=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null;const x=typeof XRWebGLBinding<"u",g=new hv,m={},b=t.getContextAttributes();let y=null,_=null;const R=[],w=[],v=new xe;let M=null,A=null;const E=new Di;E.viewport=new dt;const L=new Di;L.viewport=new dt;const F=[E,L],N=new bp;let I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Me=R[j];return Me===void 0&&(Me=new po,R[j]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(j){let Me=R[j];return Me===void 0&&(Me=new po,R[j]=Me),Me.getGripSpace()},this.getHand=function(j){let Me=R[j];return Me===void 0&&(Me=new po,R[j]=Me),Me.getHandSpace()};function G(j){const Me=w.indexOf(j.inputSource);if(Me===-1)return;const Te=R[Me];Te!==void 0&&(Te.update(j.inputSource,j.frame,c||r),Te.dispatchEvent({type:j.type,data:j.inputSource}))}function O(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",$);for(let j=0;j<R.length;j++){const Me=w[j];Me!==null&&(w[j]=null,R[j].disconnect(Me))}I=null,U=null,g.reset();for(const j in m)delete m[j];if(e.setRenderTarget(y),f=null,d=null,u=null,s=null,_=null,je.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(v.width,v.height,!1),A!==null){const j=A.camera;j.fov=A.fov,j.zoom=A.zoom,j.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,i.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",O),s.addEventListener("inputsourceschange",$),b.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,De=null,_e=null;b.depth&&(_e=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=b.stencil?_n:An,De=b.stencil?Gs:cn);const Ve={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(Ve),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Ai(d.textureWidth,d.textureHeight,{format:ln,type:Ei,depthTexture:new Hs(d.textureWidth,d.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Te={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Ai(f.framebufferWidth,f.framebufferHeight,{format:ln,type:Ei,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),je.setContext(s),je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(j){for(let Me=0;Me<j.removed.length;Me++){const Te=j.removed[Me],De=w.indexOf(Te);De>=0&&(w[De]=null,R[De].disconnect(Te))}for(let Me=0;Me<j.added.length;Me++){const Te=j.added[Me];let De=w.indexOf(Te);if(De===-1){for(let Ve=0;Ve<R.length;Ve++)if(Ve>=w.length){w.push(Te),De=Ve;break}else if(w[Ve]===null){w[Ve]=Te,De=Ve;break}if(De===-1)break}const _e=R[De];_e&&_e.connect(Te)}}function X(j,Me){Me===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Me.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let Me=j.near,Te=j.far;g.texture!==null&&(g.depthNear>0&&(Me=g.depthNear),g.depthFar>0&&(Te=g.depthFar)),N.near=L.near=E.near=Me,N.far=L.far=E.far=Te,(I!==N.near||U!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),I=N.near,U=N.far),N.layers.mask=j.layers.mask|6,E.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;const De=j.parent,_e=N.cameras;X(N,De);for(let Ve=0;Ve<_e.length;Ve++)X(_e[Ve],De);N.projectionMatrix.copy(E.projectionMatrix),N.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&j.isPerspectiveCamera&&(A={camera:j,fov:j.fov,zoom:j.zoom}),q(j,N,De)};function q(j,Me,Te){Te===null?j.matrix.copy(Me.matrixWorld):(j.matrix.copy(Te.matrixWorld),j.matrix.invert(),j.matrix.multiply(Me.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Me.projectionMatrix),j.projectionMatrixInverse.copy(Me.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Pl*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(j){return m[j]};let oe=null;function Se(j,Me){if(h=Me.getViewerPose(c||r),p=Me,h!==null){const Te=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let De=!1;Te.length!==N.cameras.length&&(N.cameras.length=0,De=!0);for(let ke=0;ke<Te.length;ke++){const ft=Te[ke];let wt=null;if(f!==null)wt=f.getViewport(ft);else{const Kt=u.getViewSubImage(d,ft);wt=Kt.viewport,ke===0&&(e.setRenderTargetTextures(_,Kt.colorTexture,Kt.depthStencilTexture),e.setRenderTarget(_))}let tt=F[ke];tt===void 0&&(tt=new Di,tt.layers.enable(ke),tt.viewport=new dt,F[ke]=tt),tt.matrix.fromArray(ft.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(ft.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(wt.x,wt.y,wt.width,wt.height),ke===0&&(N.matrix.copy(tt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),De===!0&&N.cameras.push(tt)}const _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();const ke=u.getDepthInformation(Te[0]);ke&&ke.isValid&&ke.texture&&g.init(ke,s.renderState)}if(_e&&_e.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let ke=0;ke<Te.length;ke++){const ft=Te[ke].camera;if(ft){let wt=m[ft];wt||(wt=new Du,m[ft]=wt);const tt=u.getCameraImage(ft);wt.sourceTexture=tt}}}}for(let Te=0;Te<R.length;Te++){const De=w[Te],_e=R[Te];De!==null&&_e!==void 0&&_e.update(De,Me,c||r)}oe&&oe(j,Me),Me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Me}),p=null}const je=new $u;je.setAnimationLoop(Se),this.setAnimationLoop=function(j){oe=j},this.dispose=function(){}}}const dv=new Mt,sd=new He;sd.set(-1,0,0,0,1,0,0,0,1);function fv(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Xu(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,y,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(g,m):m.isMeshLambertMaterial?(a(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(g,m),u(g,m)):m.isMeshPhongMaterial?(a(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,_)):m.isMeshMatcapMaterial?(a(g,m),p(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),x(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(r(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,b,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===pi&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===pi&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const b=e.get(m),y=b.envMap,_=b.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(dv.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(sd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function r(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=y*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,b){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===pi&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const b=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function pv(n,e,t,i){let s={},a={};function r(b,y){const _=y.program;i.uniformBlockBinding(b,_,s[b.id])}function o(b,y){let _=s[b.id];_===void 0&&(p(b),_=l(b),s[b.id]=_,b.addEventListener("dispose",g));const R=y.program;i.updateUBOMapping(b,R);const w=e.render.frame;a[b.id]!==w&&(c(b),a[b.id]=w)}function l(b){const y=n.createBuffer(),_=b.__size,R=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,_,R),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(b){const y=s[b.id],_=b.uniforms,R=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let w=0,v=_.length;w<v;w++){const M=_[w];if(Array.isArray(M))for(let A=0,E=M.length;A<E;A++)h(M[A],w,A,R);else h(M,w,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,y,_,R){if(d(b,y,_,R)===!0){const w=b.__offset,v=b.value;if(Array.isArray(v)){let M=0;for(let A=0;A<v.length;A++){const E=v[A],L=x(E,!0);u(E,b.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,b.__data)}}function u(b,y,_){typeof b=="number"||typeof b=="boolean"?y[_]=b:b.isMatrix3?(y[_]=b.elements[0],y[_+1]=b.elements[1],y[_+2]=b.elements[2],y[_+3]=0,y[_+4]=b.elements[3],y[_+5]=b.elements[4],y[_+6]=b.elements[5],y[_+7]=0,y[_+8]=b.elements[6],y[_+9]=b.elements[7],y[_+10]=b.elements[8],y[_+11]=0):ArrayBuffer.isView(b)?y.set(b.subarray(0,y.length-_),_):b.toArray(y,_)}function d(b,y,_,R){const w=b.value,v=y+"_"+_;if(Array.isArray(w)){R[v]===void 0&&(R[v]=[]);const M=R[v];let A=!1;for(let E=0;E<w.length;E++)f(w[E],M,E)===!0&&(A=!0);return A}return f(w,R,v)}function f(b,y,_){if(y[_]===void 0)return typeof b=="number"||typeof b=="boolean"?y[_]=b:ArrayBuffer.isView(b)?y[_]=b.slice():y[_]=b.clone(),!0;{const R=y[_];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return y[_]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(R.equals(b)===!1)return R.copy(b),!0}}return!1}function p(b){const y=b.uniforms;let _=0;const R=16;for(let v=0,M=y.length;v<M;v++){const A=Array.isArray(y[v])?y[v]:[y[v]];for(let E=0,L=A.length;E<L;E++){const F=A[E],N=Array.isArray(F.value)?F.value:[F.value],I=Array.isArray(y[v])||Array.isArray(F.value);let U=_;for(let O=0,$=N.length;O<$;O++){const X=N[O],q=x(X,I),oe=_%R,Se=oe%q.boundary,je=oe+Se;_+=Se,je!==0&&R-je<q.storage&&(_+=R-je),O===0&&(U=_),_+=q.storage}const G=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new G((_-U)/Float32Array.BYTES_PER_ELEMENT),F.__offset=U}}const w=_%R;return w>0&&(_+=R-w),b.__size=_,b.__cache={},this}function x(b,y){const _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=16,_.storage=48):b.isMatrix4?(_.boundary=16,_.storage=64):b.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(_.boundary=16,_.storage=b.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",b),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(b){const y=b.target;y.removeEventListener("dispose",g),n.deleteBuffer(s[y.id]),delete s[y.id],delete a[y.id]}function m(){for(const b in s)n.deleteBuffer(s[b]);s={},a={}}return{bind:r,update:o,dispose:m}}const mv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let tn=null;function gv(){return tn===null&&(tn=new Af(mv,16,16,ps,hn),tn.name="DFG_LUT",tn.minFilter=di,tn.magFilter=di,tn.wrapS=yn,tn.wrapT=yn,tn.generateMipmaps=!1,tn.needsUpdate=!0),tn}class vv{constructor(e={}){const{canvas:t=jd(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ei}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;const x=f,g=new Set([Jl,ql,Kl]),m=new Set([Ei,cn,Aa,Gs,$l,Yl]),b=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]};let R=null,w=null;const v=[],M=[];let A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let L=!1,F=null,N=null,I=null,U=null;this._outputColorSpace=Jt;let G=0,O=0,$=null,X=-1,q=null;const oe=new dt,Se=new dt;let je=null;const j=new Re(0);let Me=0,Te=t.width,De=t.height,_e=1,Ve=null,Ft=null;const ke=new dt(0,0,Te,De),ft=new dt(0,0,Te,De);let wt=!1;const tt=new Ca,Kt=new ic;let Lt=!1,Ci=!1;const Tt=new Mt,Ui=new B,qt=new dt,xi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Li=!1;function Pi(){return $===null?_e:1}let z=i;function Ii(T,k){return t.getContext(T,k)}let Et,At,ue,Wt,Ue,Ge,C,S,H,ie,ee,le,de,K,J,ce,we,P,Y,ne,re,me,ge;try{const T={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Wl}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",ve,!1),z===null){const k="webgl2";if(z=Ii(k,T),z===null)throw Ii(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(T){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),lt("WebGLRenderer: "+T.message),T}function Fe(){Et=new M1(z),Et.init(),re=new ov(z,Et),At=new c1(z,Et,e,re),ue=new av(z,Et),At.reversedDepthBuffer&&d&&ue.buffers.depth.setReversed(!0),N=z.createFramebuffer(),I=z.createFramebuffer(),U=z.createFramebuffer(),Wt=new S1(z),Ue=new Xg,Ge=new rv(z,Et,ue,Ue,At,re,Wt),C=new x1(E),S=new _p(z),me=new o1(z,S),H=new _1(z,S,Wt,me),ie=new T1(z,H,S,me,Wt),P=new w1(z,At,Ge),J=new h1(Ue),ee=new Wg(E,C,Et,At,me,J),le=new fv(E,Ue),de=new $g,K=new jg(Et),we=new r1(E,C,ue,ie,p,l),ce=new sv(E,ie,At),ge=new pv(z,Wt,At,ue),Y=new l1(z,Et,Wt),ne=new y1(z,Et,Wt),Wt.programs=ee.programs,E.capabilities=At,E.extensions=Et,E.properties=Ue,E.renderLists=de,E.shadowMap=ce,E.state=ue,E.info=Wt}x!==Ei&&(A=new A1(x,t.width,t.height,o,s,a));const se=new uv(E,z);this.xr=se,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const T=Et.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Et.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(T){T===void 0||T===_e||(_e=T,this.setSize(Te,De,!1))},this.getSize=function(T){return T.set(Te,De)},this.setSize=function(T,k,Z=!0){if(se.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=T,De=k,t.width=Math.floor(T*_e),t.height=Math.floor(k*_e),Z===!0&&(t.style.width=T+"px",t.style.height=k+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(Te*_e,De*_e).floor()},this.setDrawingBufferSize=function(T,k,Z){Te=T,De=k,_e=Z,t.width=Math.floor(T*Z),t.height=Math.floor(k*Z),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(x===Ei){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(oe)},this.getViewport=function(T){return T.copy(ke)},this.setViewport=function(T,k,Z,V){T.isVector4?ke.set(T.x,T.y,T.z,T.w):ke.set(T,k,Z,V),ue.viewport(oe.copy(ke).multiplyScalar(Pi()).round())},this.getScissor=function(T){return T.copy(ft)},this.setScissor=function(T,k,Z,V){T.isVector4?ft.set(T.x,T.y,T.z,T.w):ft.set(T,k,Z,V),ue.scissor(Se.copy(ft).multiplyScalar(Pi()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(T){ue.setScissorTest(wt=T)},this.setOpaqueSort=function(T){Ve=T},this.setTransparentSort=function(T){Ft=T},this.getClearColor=function(T){return T.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,Z=!0){let V=0;if(T){let W=!1;if($!==null){const fe=$.texture.format;W=g.has(fe)}if(W){const fe=$.texture.type,Ee=m.has(fe),pe=we.getClearColor(),ye=we.getClearAlpha(),Ie=pe.r,ze=pe.g,it=pe.b;Ee?(b[0]=Ie,b[1]=ze,b[2]=it,b[3]=ye,z.clearBufferuiv(z.COLOR,0,b)):(y[0]=Ie,y[1]=ze,y[2]=it,y[3]=ye,z.clearBufferiv(z.COLOR,0,y))}else V|=z.COLOR_BUFFER_BIT}k&&(V|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(V|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&z.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),F=T},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),A!==null&&A.dispose(),we.dispose(),de.dispose(),K.dispose(),Ge.dispose(),Ue.dispose(),C.dispose(),ie.dispose(),H.dispose(),me.dispose(),ge.dispose(),ee.dispose(),se.dispose(),se.removeEventListener("sessionstart",gc),se.removeEventListener("sessionend",vc),$n.stop()};function We(T){T.preventDefault(),Ic("WebGLRenderer: Context Lost."),L=!0}function Le(){Ic("WebGLRenderer: Context Restored."),L=!1;const T=Wt.autoReset,k=ce.enabled,Z=ce.autoUpdate,V=ce.needsUpdate,W=ce.type;Fe(),Wt.autoReset=T,ce.enabled=k,ce.autoUpdate=Z,ce.needsUpdate=V,ce.type=W}function ve(T){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Xe(T){const k=T.target;k.removeEventListener("dispose",Xe),Ot(k)}function Ot(T){Fi(T),Ue.remove(T)}function Fi(T){const k=Ue.get(T).programs;k!==void 0&&(k.forEach(function(Z){ee.releaseProgram(Z)}),(T.isShaderMaterial||T.isNodeMaterial)&&ee.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,Z,V,W,fe){k===null&&(k=xi);const Ee=W.isMesh&&W.matrixWorld.determinantAffine()<0,pe=gd(T,k,Z,V,W);ue.setMaterial(V,Ee);let ye=Z.index,Ie=1;if(V.wireframe===!0){if(ye=H.getWireframeAttribute(Z),ye===void 0)return;Ie=2}const ze=Z.drawRange,it=Z.attributes.position;let Ce=ze.start*Ie,qe=(ze.start+ze.count)*Ie;fe!==null&&(Ce=Math.max(Ce,fe.start*Ie),qe=Math.min(qe,(fe.start+fe.count)*Ie)),ye!==null?(Ce=Math.max(Ce,0),qe=Math.min(qe,ye.count)):it!=null&&(Ce=Math.max(Ce,0),qe=Math.min(qe,it.count));const Pt=qe-Ce;if(Pt<0||Pt===1/0)return;me.setup(W,V,pe,Z,ye);let vt,mt=Y;if(ye!==null&&(vt=S.get(ye),mt=ne,mt.setIndex(vt)),W.isMesh)V.wireframe===!0?(ue.setLineWidth(V.wireframeLinewidth*Pi()),mt.setMode(z.LINES)):mt.setMode(z.TRIANGLES);else if(W.isLine){let Qt=V.linewidth;Qt===void 0&&(Qt=1),ue.setLineWidth(Qt*Pi()),W.isLineSegments?mt.setMode(z.LINES):W.isLineLoop?mt.setMode(z.LINE_LOOP):mt.setMode(z.LINE_STRIP)}else W.isPoints?mt.setMode(z.POINTS):W.isSprite&&mt.setMode(z.TRIANGLES);if(W.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))mt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Qt=W._multiDrawStarts,Ae=W._multiDrawCounts,oi=W._multiDrawCount,ct=ye?S.get(ye).bytesPerElement:1,Yn=Ue.get(V).currentProgram.getUniforms();for(let jt=0;jt<oi;jt++)Yn.setValue(z,"_gl_DrawID",jt),mt.render(Qt[jt]/ct,Ae[jt])}else if(W.isInstancedMesh)mt.renderInstances(Ce,Pt,W.count);else if(Z.isInstancedBufferGeometry){const Qt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ae=Math.min(Z.instanceCount,Qt);mt.renderInstances(Ce,Pt,Ae)}else mt.render(Ce,Pt)};function mc(T,k,Z,V){F!==null&&T.isNodeMaterial&&F.setObject(V,T),Lt===!0&&J.setState(T,Z,!1),T.transparent===!0&&T.side===on&&T.forceSinglePass===!1?(T.side=pi,T.needsUpdate=!0,qs(T,k,V),T.side=ds,T.needsUpdate=!0,qs(T,k,V),T.side=on):qs(T,k,V)}this.compile=function(T,k,Z=null){Z===null&&(Z=T),F!==null&&F.renderStart(T,k,Z),w=K.get(Z),w.init(k),M.push(w),Z.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),T!==Z&&T.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),Ci=this.localClippingEnabled,Lt=J.init(this.clippingPlanes,Ci),Lt===!0&&J.setGlobalState(this.clippingPlanes,k),F!==null&&ce.render(w.state.shadowsArray,Z,k);const V=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const fe=W.material;if(fe)if(Array.isArray(fe))for(let Ee=0;Ee<fe.length;Ee++){const pe=fe[Ee];mc(pe,Z,k,W),V.add(pe)}else mc(fe,Z,k,W),V.add(fe)}),w=M.pop(),F!==null&&F.renderEnd(),V},this.compileAsync=function(T,k,Z=null){const V=this.compile(T,k,Z);return new Promise(W=>{function fe(){if(V.forEach(function(Ee){const ye=Ue.get(Ee).currentProgram;(ye===void 0||ye.isReady())&&V.delete(Ee)}),V.size===0){W(T);return}setTimeout(fe,10)}Et.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let eo=null;function pd(T){eo&&eo(T)}function gc(){$n.stop()}function vc(){$n.start()}const $n=new $u;$n.setAnimationLoop(pd),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(T){eo=T,se.setAnimationLoop(T),T===null?$n.stop():$n.start()},se.addEventListener("sessionstart",gc),se.addEventListener("sessionend",vc),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(T,k);const Z=se.enabled===!0&&se.isPresenting===!0,V=A!==null&&($===null||Z)&&A.begin(E,$);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(k),k=se.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,k,$),w=K.get(T,M.length),w.init(k),w.state.textureUnits=Ge.getTextureUnits(),M.push(w),Tt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Kt.setFromArrayCamera(k):tt.setFromProjectionMatrix(Tt,Ki,k.reversedDepth),Ci=this.localClippingEnabled,Lt=J.init(this.clippingPlanes,Ci),R=de.get(T,v.length),R.init(),v.push(R),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const Ee=E.xr.getDepthSensingMesh();Ee!==null&&to(Ee,k,-1/0,E.sortObjects)}to(T,k,0,E.sortObjects),R.finish(),F!==null&&F.updateLights(w.state.lightsArray),E.sortObjects===!0&&R.sort(Ve,Ft),Li=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Li&&we.addToRenderList(R,T),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&J.beginShadows();const W=w.state.shadowsArray;if(ce.render(W,T,k),Lt===!0&&J.endShadows(),(V&&A.hasRenderPass())===!1){const Ee=R.opaque,pe=R.transmissive;if(w.setupLights(),k.isArrayCamera){const ye=k.cameras;if(pe.length>0)for(let Ie=0,ze=ye.length;Ie<ze;Ie++){const it=ye[Ie];xc(Ee,pe,T,it)}Li&&we.render(T);for(let Ie=0,ze=ye.length;Ie<ze;Ie++){const it=ye[Ie];bc(R,T,it,it.viewport)}}else pe.length>0&&xc(Ee,pe,T,k),Li&&we.render(T),bc(R,T,k)}$!==null&&O===0&&(Ge.updateMultisampleRenderTarget($),Ge.updateRenderTargetMipmap($)),V&&A.end(E),T.isScene===!0&&T.onAfterRender(E,T,k),me.resetDefaultState(),X=-1,q=null,M.pop(),M.length>0?(w=M[M.length-1],Ge.setTextureUnits(w.state.textureUnits),Lt===!0&&J.setGlobalState(E.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?R=v[v.length-1]:R=null,F!==null&&F.renderEnd()};function to(T,k,Z,V){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){const Ee=k.isArrayCamera?Kt:tt;if(!T.frustumCulled||T.intersectsFrustum(Ee)){V&&qt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Tt);const pe=ie.update(T),ye=T.material;ye.visible&&R.push(T,pe,ye,Z,qt.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){const Ee=k.isArrayCamera?Kt:tt;if(!T.frustumCulled||T.intersectsFrustum(Ee)){const pe=ie.update(T),ye=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),qt.copy(T.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),qt.copy(pe.boundingSphere.center)),qt.applyMatrix4(T.matrixWorld).applyMatrix4(Tt)),Array.isArray(ye)){const Ie=pe.groups;for(let ze=0,it=Ie.length;ze<it;ze++){const Ce=Ie[ze],qe=ye[Ce.materialIndex];qe&&qe.visible&&R.push(T,pe,qe,Z,qt.z,Ce,k)}}else ye.visible&&R.push(T,pe,ye,Z,qt.z,null,k)}}}const fe=T.children;for(let Ee=0,pe=fe.length;Ee<pe;Ee++)to(fe[Ee],k,Z,V)}function bc(T,k,Z,V){const{opaque:W,transmissive:fe,transparent:Ee}=T;w.setupLightsView(Z),Lt===!0&&J.setGlobalState(E.clippingPlanes,Z),V&&ue.viewport(oe.copy(V)),W.length>0&&Oa(W,k,Z),fe.length>0&&Oa(fe,k,Z),Ee.length>0&&Oa(Ee,k,Z),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function xc(T,k,Z,V){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){const Ce=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new Ai(1,1,{generateMipmaps:!0,type:Ce?hn:Ei,minFilter:Xn,samples:Math.max(4,At.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}const fe=w.state.transmissionRenderTarget[V.id],Ee=V.viewport||oe;fe.setSize(Ee.z*E.transmissionResolutionScale,Ee.w*E.transmissionResolutionScale);const pe=E.getRenderTarget(),ye=E.getActiveCubeFace(),Ie=E.getActiveMipmapLevel();E.setRenderTarget(fe),E.getClearColor(j),Me=E.getClearAlpha(),Me<1&&E.setClearColor(16777215,.5),E.clear(),Li&&we.render(Z);const ze=E.toneMapping;E.toneMapping=wn;const it=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),Lt===!0&&J.setGlobalState(E.clippingPlanes,V),Oa(T,Z,V),Ge.updateMultisampleRenderTarget(fe),Ge.updateRenderTargetMipmap(fe),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let qe=0,Pt=k.length;qe<Pt;qe++){const vt=k[qe],{object:mt,geometry:Qt,material:Ae,group:oi}=vt;if(Ae.side===on&&mt.layers.test(V.layers)){const ct=Ae.side;Ae.side=pi,Ae.needsUpdate=!0,Mc(mt,Z,V,Qt,Ae,oi),Ae.side=ct,Ae.needsUpdate=!0,Ce=!0}}Ce===!0&&(Ge.updateMultisampleRenderTarget(fe),Ge.updateRenderTargetMipmap(fe))}E.setRenderTarget(pe,ye,Ie),E.setClearColor(j,Me),it!==void 0&&(V.viewport=it),E.toneMapping=ze}function Oa(T,k,Z){const V=k.isScene===!0?k.overrideMaterial:null;for(let W=0,fe=T.length;W<fe;W++){const Ee=T[W],{object:pe,geometry:ye,group:Ie}=Ee;let ze=Ee.material;ze.allowOverride===!0&&V!==null&&(ze=V),pe.layers.test(Z.layers)&&Mc(pe,k,Z,ye,ze,Ie)}}function Mc(T,k,Z,V,W,fe){F!==null&&W.isNodeMaterial&&F.setObject(T,W),T.onBeforeRender(E,k,Z,V,W,fe),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(E,k,Z,V,T,fe),W.transparent===!0&&W.side===on&&W.forceSinglePass===!1?(W.side=pi,W.needsUpdate=!0,E.renderBufferDirect(Z,k,V,W,T,fe),W.side=ds,W.needsUpdate=!0,E.renderBufferDirect(Z,k,V,W,T,fe),W.side=on):E.renderBufferDirect(Z,k,V,W,T,fe),T.onAfterRender(E,k,Z,V,W,fe)}function _c(T){let k=0;for(const Z of T)Z.texture!==null&&k++;return k}function qs(T,k,Z){k.isScene!==!0&&(k=xi);const V=Ue.get(T),W=w.state.lights,fe=w.state.shadowsArray,Ee=W.state.version,pe=ee.getParameters(T,W.state,fe,k,Z,w.state.lightProbeGridArray),ye=ee.getProgramCacheKey(pe);let Ie=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,V.fog=k.fog;const ze=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=C.get(T.envMap||V.environment,ze),V.envMapRotation=V.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Ie===void 0&&(T.addEventListener("dispose",Xe),Ie=new Map,V.programs=Ie,V.programVariants=new Map);let it=Ie.get(ye);if(it!==void 0){if(V.currentProgram===it&&V.lightsStateVersion===Ee)return Sc(T,pe),it}else pe.uniforms=ee.getUniforms(T),F!==null&&T.isNodeMaterial&&F.build(T,Z,pe),T.onBeforeCompile(pe,E),it=ee.acquireProgram(pe,ye),Ie.set(ye,it),V.uniforms=pe.uniforms;const Ce=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ce.clippingPlanes=J.uniform),Sc(T,pe),V.needsLights=bd(T),V.lightsStateVersion=Ee,V.needsLights&&(Ce.ambientLightColor.value=W.state.ambient,Ce.sunLights.value=W.state.sun,Ce.sunLightShadows.value=W.state.sunShadow,Ce.directionalLights.value=W.state.directional,Ce.directionalLightShadows.value=W.state.directionalShadow,Ce.spotLights.value=W.state.spot,Ce.spotLightShadows.value=W.state.spotShadow,Ce.rectAreaLights.value=W.state.rectArea,Ce.ltc_1.value=W.state.rectAreaLTC1,Ce.ltc_2.value=W.state.rectAreaLTC2,Ce.pointLights.value=W.state.point,Ce.pointLightShadows.value=W.state.pointShadow,Ce.hemisphereLights.value=W.state.hemi,Ce.sunShadowMatrix.value=W.state.sunShadowMatrix,Ce.sunShadowCascade.value=W.state.sunShadowCascade,Ce.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ce.spotLightMatrix.value=W.state.spotLightMatrix,Ce.spotLightMap.value=W.state.spotLightMap,Ce.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=_c(w.state.lightProbeGridArray),V.currentProgram=it,V.uniformsList=null,it}function md(T,k,Z,V,W){const fe=Ue.get(T),Ee=fe.currentProgram.id+","+V+","+W;let pe=fe.programVariants.get(Ee);return pe===void 0?(pe=qs(T,k,Z),fe.programVariants.set(Ee,pe)):(fe.currentProgram=pe,fe.uniformsList=null,fe.outputColorSpace=V,fe.toneMapping=W),pe}function yc(T){if(T.uniformsList===null){const k=T.currentProgram.getUniforms();T.uniformsList=Pr.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Sc(T,k){const Z=Ue.get(T);Z.outputColorSpace=k.outputColorSpace,Z.batching=k.batching,Z.batchingColor=k.batchingColor,Z.instancing=k.instancing,Z.instancingColor=k.instancingColor,Z.instancingMorph=k.instancingMorph,Z.skinning=k.skinning,Z.morphTargets=k.morphTargets,Z.morphNormals=k.morphNormals,Z.morphColors=k.morphColors,Z.morphTargetsCount=k.morphTargetsCount,Z.numClippingPlanes=k.numClippingPlanes,Z.numIntersection=k.numClipIntersection,Z.vertexAlphas=k.vertexAlphas,Z.vertexTangents=k.vertexTangents,Z.toneMapping=k.toneMapping}function gd(T,k,Z,V,W){k.isScene!==!0&&(k=xi),Ge.resetTextureUnits();const fe=k.fog,Ee=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?k.environment:null,pe=$===null?E.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:nt.workingColorSpace,ye=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ie=C.get(V.envMap||Ee,ye),ze=V.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,it=!!Z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ce=!!Z.morphAttributes.position,qe=!!Z.morphAttributes.normal,Pt=!!Z.morphAttributes.color;let vt=wn;V.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(vt=E.toneMapping);const mt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Qt=mt!==void 0?mt.length:0,Ae=Ue.get(V),oi=w.state.lights;if(Lt===!0&&(Ci===!0||T!==q)){const _t=T===q&&V.id===X;J.setState(V,T,_t)}let ct=!1,Yn=!1;V.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==oi.state.version||W.isBatchedMesh&&Ae.batching===!1||!W.isBatchedMesh&&Ae.batching===!0||W.isBatchedMesh&&Ae.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ae.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ae.instancing===!1||!W.isInstancedMesh&&Ae.instancing===!0||W.isSkinnedMesh&&Ae.skinning===!1||!W.isSkinnedMesh&&Ae.skinning===!0||W.isInstancedMesh&&Ae.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ae.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ae.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ae.instancingMorph===!1&&W.morphTexture!==null||Ae.envMap!==Ie||V.fog===!0&&Ae.fog!==fe||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==J.numPlanes||Ae.numIntersection!==J.numIntersection)||Ae.vertexAlphas!==ze||Ae.vertexTangents!==it||Ae.morphTargets!==Ce||Ae.morphNormals!==qe||Ae.morphColors!==Pt||Ae.morphTargetsCount!==Qt||Ae.numLightProbeGrids!==_c(w.state.lightProbeGridArray)?ct=!0:(Ae.outputColorSpace!==pe||Ae.toneMapping!==vt)&&(Yn=!0):(ct=!0,Ae.__version=V.version);let jt=Ae.currentProgram;(ct===!0||Yn===!0)&&(jt=Yn===!0?md(V,k,W,pe,vt):qs(V,k,W),F&&V.isNodeMaterial&&F.onUpdateProgram(V,jt,Ae));let za=!1,Cn=!1,Kn=!1;const st=jt.getUniforms(),Yt=Ae.uniforms;if(ue.useProgram(jt.program)&&(za=!0,Cn=!0,Kn=!0),V.id!==X&&(X=V.id,Cn=!0),za||q!==T){ue.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),st.setValue(z,"projectionMatrix",T.projectionMatrix),st.setValue(z,"viewMatrix",T.matrixWorldInverse);const Xt=st.map.cameraPosition;Xt!==void 0&&Xt.setValue(z,Ui.setFromMatrixPosition(T.matrixWorld)),At.logarithmicDepthBuffer&&st.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&st.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),q!==T&&(q=T,Cn=!0,Kn=!0)}if(Ae.needsLights&&(oi.state.sunShadowMap.length>0&&st.setValue(z,"sunShadowMap",oi.state.sunShadowMap,Ge),oi.state.directionalShadowMap.length>0&&st.setValue(z,"directionalShadowMap",oi.state.directionalShadowMap,Ge),oi.state.spotShadowMap.length>0&&st.setValue(z,"spotShadowMap",oi.state.spotShadowMap,Ge),oi.state.pointShadowMap.length>0&&st.setValue(z,"pointShadowMap",oi.state.pointShadowMap,Ge)),W.isSkinnedMesh){st.setOptional(z,W,"bindMatrix"),st.setOptional(z,W,"bindMatrixInverse");const _t=W.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),st.setValue(z,"boneTexture",_t.boneTexture,Ge))}W.isBatchedMesh&&(st.setOptional(z,W,"batchingTexture"),st.setValue(z,"batchingTexture",W._matricesTexture,Ge),st.setOptional(z,W,"batchingIdTexture"),st.setValue(z,"batchingIdTexture",W._indirectTexture,Ge),st.setOptional(z,W,"batchingColorTexture"),W._colorsTexture!==null&&st.setValue(z,"batchingColorTexture",W._colorsTexture,Ge));const Oi=Z.morphAttributes;if((Oi.position!==void 0||Oi.normal!==void 0||Oi.color!==void 0)&&P.update(W,Z,jt),(Cn||Ae.receiveShadow!==W.receiveShadow)&&(Ae.receiveShadow=W.receiveShadow,st.setValue(z,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&k.environment!==null&&(Yt.envMapIntensity.value=k.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=gv()),Cn){if(st.setValue(z,"toneMappingExposure",E.toneMappingExposure),Ae.needsLights&&vd(Yt,Kn),fe&&V.fog===!0&&le.refreshFogUniforms(Yt,fe),le.refreshMaterialUniforms(Yt,V,_e,De,w.state.transmissionRenderTarget[T.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){const _t=_;let Xt=0;for(const Qi of w.state.lightProbeGridArray)Qi.texture!==null&&(_t.textures[Xt]=Qi.texture,_t.min[Xt]=Qi.boundingBox.min,_t.max[Xt]=Qi.boundingBox.max,_t.resolution[Xt]=Qi.resolution,_t.intensity[Xt]=Qi.intensity,Xt++);for(const Qi in _t)_t[Qi].length=Xt;Yt.probesSH.value=_t.textures,Yt.probesMin.value=_t.min,Yt.probesMax.value=_t.max,Yt.probesResolution.value=_t.resolution,Yt.probesIntensity.value=_t.intensity}Pr.upload(z,yc(Ae),Yt,Ge)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Pr.upload(z,yc(Ae),Yt,Ge),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&st.setValue(z,"center",W.center),st.setValue(z,"modelViewMatrix",W.modelViewMatrix),st.setValue(z,"normalMatrix",W.normalMatrix),st.setValue(z,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){const _t=V.uniformsGroups;for(let Xt=0,Qi=_t.length;Xt<Qi;Xt++){const Tc=_t[Xt];ge.update(Tc,jt),ge.bind(Tc,jt)}}return jt}function vd(T,k){T.ambientLightColor.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function bd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(T,k,Z){const V=Ue.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ue.get(T.texture).__webglTexture=k,Ue.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){const Z=Ue.get(T);Z.__webglFramebuffer=k,Z.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,Z=0){$=T,G=k,O=Z;let V=null,W=!1,fe=!1;if(T){const pe=Ue.get(T);if(pe.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(z.FRAMEBUFFER,pe.__webglFramebuffer),oe.copy(T.viewport),Se.copy(T.scissor),je=T.scissorTest,ue.viewport(oe),ue.scissor(Se),ue.setScissorTest(je),X=-1;return}else if(pe.__webglFramebuffer===void 0)Ge.setupRenderTarget(T);else if(pe.__hasExternalTextures)Ge.rebindTextures(T,Ue.get(T.texture).__webglTexture,Ue.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const ze=T.depthTexture;if(pe.__boundDepthTexture!==ze){if(ze!==null&&Ue.has(ze)&&(T.width!==ze.image.width||T.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(T)}}const ye=T.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(fe=!0);const Ie=Ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ie[k])?V=Ie[k][Z]:V=Ie[k],W=!0):T.samples>0&&Ge.useMultisampledRTT(T)===!1?V=Ue.get(T).__webglMultisampledFramebuffer:Array.isArray(Ie)?V=Ie[Z]:V=Ie,oe.copy(T.viewport),Se.copy(T.scissor),je=T.scissorTest}else oe.copy(ke).multiplyScalar(_e).round(),Se.copy(ft).multiplyScalar(_e).round(),je=wt;if(Z!==0&&(V=N),ue.bindFramebuffer(z.FRAMEBUFFER,V)&&ue.drawBuffers(T,V),ue.viewport(oe),ue.scissor(Se),ue.setScissorTest(je),W){const pe=Ue.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,pe.__webglTexture,Z)}else if(fe){const pe=k;for(let ye=0;ye<T.textures.length;ye++){const Ie=Ue.get(T.textures[ye]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+ye,Ie.__webglTexture,Z,pe)}}else if(T!==null&&Z!==0){const pe=Ue.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pe.__webglTexture,Z)}X=-1};function wc(T){const k=Ue.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=At.textureFormatReadable(T.format),k.__typeReadable=At.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,Z,V,W,fe,Ee,pe=0){if(!(T&&T.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ee!==void 0&&(ye=ye[Ee]),Array.isArray(ye)&&(ye=ye[0]),ye){const Ie=ue.getBoundFramebuffer(z.READ_FRAMEBUFFER);ue.bindFramebuffer(z.READ_FRAMEBUFFER,ye);try{const ze=T.textures[pe],it=ze.format,Ce=ze.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+pe);const qe=wc(ze);if(qe.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-V&&Z>=0&&Z<=T.height-W&&z.readPixels(k,Z,V,W,re.convert(it),re.convert(Ce),fe)}finally{ue.bindFramebuffer(z.READ_FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(T,k,Z,V,W,fe,Ee,pe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ee!==void 0&&(ye=ye[Ee]),Array.isArray(ye)&&(ye=ye[0]),ye)if(k>=0&&k<=T.width-V&&Z>=0&&Z<=T.height-W){const Ie=ue.getBoundFramebuffer(z.READ_FRAMEBUFFER);ue.bindFramebuffer(z.READ_FRAMEBUFFER,ye);const ze=T.textures[pe],it=ze.format,Ce=ze.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+pe);const qe=wc(ze);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Pt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Pt),z.bufferData(z.PIXEL_PACK_BUFFER,fe.byteLength,z.STREAM_READ),z.readPixels(k,Z,V,W,re.convert(it),re.convert(Ce),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(z.READ_FRAMEBUFFER,Ie);const vt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await ef(z,vt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Pt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,fe),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Pt),z.deleteSync(vt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,Z=0){const V=Math.pow(2,-Z),W=Math.floor(T.image.width*V),fe=Math.floor(T.image.height*V),Ee=k!==null?k.x:0,pe=k!==null?k.y:0;Ge.setTexture2D(T,0),ue.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Z,0,0,Ee,pe,W,fe),ue.unbindTexture()},this.copyTextureToTexture=function(T,k,Z=null,V=null,W=0,fe=0){let Ee,pe,ye,Ie,ze,it,Ce,qe,Pt;const vt=T.isCompressedTexture?T.mipmaps[fe]:T.image;if(Z!==null)Ee=Z.max.x-Z.min.x,pe=Z.max.y-Z.min.y,ye=Z.isBox3?Z.max.z-Z.min.z:1,Ie=Z.min.x,ze=Z.min.y,it=Z.isBox3?Z.min.z:0;else{const st=Math.pow(2,-W);Ee=Math.floor(T.width*st),pe=Math.floor(T.height*st),T.isDataArrayTexture?ye=vt.depth:T.isData3DTexture?ye=Math.floor(vt.depth*st):ye=1,Ie=0,ze=0,it=0}V!==null?(Ce=V.x,qe=V.y,Pt=V.z):(Ce=0,qe=0,Pt=0);const mt=re.convert(k.format),Qt=re.convert(k.type);let Ae;k.isData3DTexture?(Ge.setTexture3D(k,0),Ae=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ge.setTexture2DArray(k,0),Ae=z.TEXTURE_2D_ARRAY):(Ge.setTexture2D(k,0),Ae=z.TEXTURE_2D),ue.activeTexture(z.TEXTURE0),ue.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),ue.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ue.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);const oi=ue.getParameter(z.UNPACK_ROW_LENGTH),ct=ue.getParameter(z.UNPACK_IMAGE_HEIGHT),Yn=ue.getParameter(z.UNPACK_SKIP_PIXELS),jt=ue.getParameter(z.UNPACK_SKIP_ROWS),za=ue.getParameter(z.UNPACK_SKIP_IMAGES);ue.pixelStorei(z.UNPACK_ROW_LENGTH,vt.width),ue.pixelStorei(z.UNPACK_IMAGE_HEIGHT,vt.height),ue.pixelStorei(z.UNPACK_SKIP_PIXELS,Ie),ue.pixelStorei(z.UNPACK_SKIP_ROWS,ze),ue.pixelStorei(z.UNPACK_SKIP_IMAGES,it);const Cn=T.isDataArrayTexture||T.isData3DTexture,Kn=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){const st=Ue.get(T),Yt=Ue.get(k),Oi=Ue.get(st.__renderTarget),_t=Ue.get(Yt.__renderTarget);ue.bindFramebuffer(z.READ_FRAMEBUFFER,Oi.__webglFramebuffer),ue.bindFramebuffer(z.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Xt=0;Xt<ye;Xt++)Cn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ue.get(T).__webglTexture,W,it+Xt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ue.get(k).__webglTexture,fe,Pt+Xt)),z.blitFramebuffer(Ie,ze,Ie+Ee,ze+pe,Ce,qe,Ce+Ee,qe+pe,z.DEPTH_BUFFER_BIT,z.NEAREST);ue.bindFramebuffer(z.READ_FRAMEBUFFER,null),ue.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||Ue.has(T)){const st=Ue.get(T),Yt=Ue.get(k);ue.bindFramebuffer(z.READ_FRAMEBUFFER,I),ue.bindFramebuffer(z.DRAW_FRAMEBUFFER,U);for(let Oi=0;Oi<ye;Oi++)Cn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,st.__webglTexture,W,it+Oi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,st.__webglTexture,W),Kn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Yt.__webglTexture,fe,Pt+Oi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Yt.__webglTexture,fe),W!==0?z.blitFramebuffer(Ie,ze,Ie+Ee,ze+pe,Ce,qe,Ce+Ee,qe+pe,z.COLOR_BUFFER_BIT,z.NEAREST):Kn?z.copyTexSubImage3D(Ae,fe,Ce,qe,Pt+Oi,Ie,ze,Ee,pe):z.copyTexSubImage2D(Ae,fe,Ce,qe,Ie,ze,Ee,pe);ue.bindFramebuffer(z.READ_FRAMEBUFFER,null),ue.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Kn?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(Ae,fe,Ce,qe,Pt,Ee,pe,ye,mt,Qt,vt.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(Ae,fe,Ce,qe,Pt,vt.width,vt.height,ye,mt,vt.data):z.texSubImage3D(Ae,fe,Ce,qe,Pt,Ee,pe,ye,mt,Qt,vt):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,fe,Ce,qe,Ee,pe,mt,Qt,vt.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,fe,Ce,qe,vt.width,vt.height,mt,vt.data):z.texSubImage2D(z.TEXTURE_2D,fe,Ce,qe,Ee,pe,mt,Qt,vt);ue.pixelStorei(z.UNPACK_ROW_LENGTH,oi),ue.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ct),ue.pixelStorei(z.UNPACK_SKIP_PIXELS,Yn),ue.pixelStorei(z.UNPACK_SKIP_ROWS,jt),ue.pixelStorei(z.UNPACK_SKIP_IMAGES,za),fe===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(Ae),ue.unbindTexture()},this.initRenderTarget=function(T){Ue.get(T).__webglFramebuffer===void 0&&Ge.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ge.setTextureCube(T,0):T.isData3DTexture?Ge.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ge.setTexture2DArray(T,0):Ge.setTexture2D(T,0),ue.unbindTexture()},this.resetState=function(){G=0,O=0,$=null,ue.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}const ls='"Frank Ruhl Libre Variable", "Frank Ruhl Libre", serif';async function bv(){await Promise.all([document.fonts.load('900 80px "Frank Ruhl Libre Variable"',"עוד הזזה 0123456789"),document.fonts.load('600 20px "IBM Plex Sans Hebrew"',"אבג 123"),document.fonts.load('400 20px "IBM Plex Sans Hebrew"',"אבג 123")]).catch(()=>{})}function ia(n,e,t,i=.5,s=.66,a=.5){n.font=`900 ${t*(e.length>1?s*.86:s)}px ${ls}`,n.textAlign="center",n.textBaseline="alphabetic",n.direction="ltr";const r=n.measureText(e);n.fillText(e,t*a+(r.actualBoundingBoxLeft-r.actualBoundingBoxRight)/2,t*i+(r.actualBoundingBoxAscent-r.actualBoundingBoxDescent)/2)}function Uh(n,e,t,i){n.save(),n.translate(e,t),n.lineWidth=i*.42,n.beginPath(),n.arc(-i*1.1,0,i*.72,0,7),n.stroke(),n.fillRect(-i*.45,-i*.2,i*2.4,i*.4),n.fillRect(i*1.05,0,i*.34,i*.8),n.fillRect(i*1.6,0,i*.35,i*.62),n.restore()}function Uo(n,e,t=.05,i=.19){n.save(),n.translate(e/2,e/2),n.lineWidth=e*t,n.lineCap="round";for(const s of[0,Math.PI])n.save(),n.rotate(s),n.beginPath(),n.arc(0,0,e*i,-2.7,-.55),n.stroke(),n.translate(e*i*Math.cos(-.45),e*i*Math.sin(-.45)),n.rotate(1.15),n.beginPath(),n.moveTo(e*.075,0),n.lineTo(-e*.05,-e*.085),n.lineTo(-e*.05,e*.085),n.closePath(),n.fill(),n.restore();n.restore()}function ad(n,e,t,i){n.save(),n.translate(e,t),n.lineWidth=i*.26,n.lineCap="round";for(let s=0;s<6;s++)n.rotate(Math.PI/3),n.beginPath(),n.moveTo(0,0),n.lineTo(0,-i),n.moveTo(-i*.34,-i*.88),n.lineTo(0,-i*.54),n.lineTo(i*.34,-i*.88),n.stroke();n.restore()}function xv(n,e,t){const i=.105*t,s=.052*t,a=t/2,r=h=>{n.save(),n.translate(a,a),n.rotate(h);for(let u=0;u<5;u++){const d=-t/2+(u+.5)*t/5;n.save(),n.globalAlpha=1,n.fillStyle="#0f0",n.fillRect(d-t*.028,-i*1.75,t*.056,i*3.5),n.restore()}n.fillStyle="#f00",n.fillRect(-t/2,-i-s/2,t,s),n.fillRect(-t/2,i-s/2,t,s),n.restore()};if(e===15){r(0),r(Math.PI/2);return}if(e===5)return r(0);if(e===10)return r(Math.PI/2);const o=e&1?t:0,l=e&2?t:0,c=e===3?Math.PI:e===6?-Math.PI/2:e===12?0:Math.PI/2;n.save(),n.translate(o,l);for(let h=0;h<4;h++)n.save(),n.rotate(c+(h+.5)*Math.PI/8),n.fillStyle="#0f0",n.fillRect(t/2-i*1.75,-t*.028,i*3.5,t*.056),n.restore();n.strokeStyle="#f00",n.lineWidth=s;for(const h of[t/2-i,t/2+i])n.beginPath(),n.arc(0,0,h,c,c+Math.PI/2),n.stroke();n.restore()}function Fh(n,e){return{draw:(t,i)=>{const s=n.rail?n.rail[e?1:0]:0;s&&xv(t,s,i);const a=e?n.label2:n.label;if(t.fillStyle=t.strokeStyle="#f00",a?n.key?(ia(t,a,i,.4,.52),t.fillStyle="#0f0",t.beginPath(),t.roundRect(i*.28,i*.685,i*.44,i*.23,i*.115),t.fill(),t.fillStyle="#f00",Uh(t,i*.495,i*.795,i*.085)):n.lock?ia(t,a,i,.37,.58):n.fuse?ia(t,a,i,.6,.62,.45):ia(t,a,i,(n.flip||n.ice)&&!s&&a.length>1?.45:.5,s?.3:(n.flip||n.ice)&&a.length>1?.66:.74):e&&!s?n.label?(Uo(t,i,.045,.31),ia(t,n.label,i,.5,.42)):Uo(t,i):n.key&&Uh(t,i*.5,i*.5,i*.15),n.flip&&!e&&!s&&(t.save(),t.translate(i*.58,i*.58),Uo(t,i*.42,.085),t.restore()),n.ice&&!n.lock&&!s&&a&&ad(t,i*(n.flip?.17:.83),i*.83,i*.082),n.bolt)for(const[r,o]of[[.13,.13],[.87,.13],[.13,.87],[.87,.87]])t.beginPath(),t.arc(r*i,o*i,i*.052,0,7),t.fill()}}}class rd{constructor(e=2048){this.size=e,this.canvas=document.createElement("canvas"),this.x=0,this.y=0,this.rowH=0,this.canvas.width=this.canvas.height=e,this.g=this.canvas.getContext("2d"),this.g.fillStyle="#000",this.g.fillRect(0,0,e,e),this.tex=new an(this.canvas),this.tex.flipY=!1,this.tex.generateMipmaps=!0,this.tex.minFilter=Xn,this.tex.anisotropy=4}add(e,t,i,s=2.2){this.x+e>this.size&&(this.x=0,this.y+=this.rowH,this.rowH=0);const a=this.g,r=this.x,o=this.y;a.save(),a.beginPath(),a.rect(r,o,e,t),a.clip();const l=document.createElement("canvas");l.width=e,l.height=t;const c=l.getContext("2d");return c.globalCompositeOperation="lighter",i(c,e,t),a.fillStyle="#000",a.fillRect(r,o,e,t),a.filter=`blur(${s}px)`,a.globalCompositeOperation="lighter",a.drawImage(l,r,o),a.restore(),this.x+=e,this.rowH=Math.max(this.rowH,t),this.tex.needsUpdate=!0,new dt(r/this.size,o/this.size,e/this.size,t/this.size)}dispose(){this.tex.dispose()}}const Oh={walnut:0,ebony:1,brass:2,felt:3,leather:4,ceramic:5,linen:6,ice:7,slate:8,steel:9,copper:10,bronze:11,marble:12,basalt:13,lapis:14,oak:15,stone:16,velvet:17},Mv=`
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
`,_v=`precision highp float; precision highp int;
varying vec2 vUv; uniform int kind; uniform int pass_; uniform float seed; uniform float scale; uniform float texel;
${Mv}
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
}`;class yv{constructor(e){this.r=e,this.cam=new oc(-1,1,1,-1,0,1),this.scene=new Cr,this.mat=new Rn({uniforms:{kind:{value:0},pass_:{value:0},seed:{value:1},scale:{value:5},texel:{value:1/1024}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:_v,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.cache=new Map,this.scene.add(new Qe(new ui(2,2),this.mat))}get(e,t,i,s=1){const a=`${e}/${t}/${i}/${s}`,r=this.cache.get(a);if(r)return this.cache.delete(a),this.cache.set(a,r),r;const o=this.mat.uniforms;o.kind.value=Oh[e],o.seed.value=s,o.scale.value=t,o.texel.value=1/i;const l=this.r.getRenderTarget(),c=[0,1].map(u=>{const d=new Ai(i,i,{depthBuffer:!1,generateMipmaps:!0,minFilter:Xn,magFilter:di,wrapS:Ea,wrapT:Ea});return d.texture.anisotropy=Math.min(4,this.r.capabilities.getMaxAnisotropy()),o.pass_.value=u,this.r.setRenderTarget(d),this.r.render(this.scene,this.cam),d});this.r.setRenderTarget(l);const h={a:c[0].texture,b:c[1].texture,dispose:()=>c.forEach(u=>u.dispose())};return this.cache.set(a,h),h}probe(){const e=this.mat.uniforms,t=new Ai(256,256,{depthBuffer:!1}),i=new Uint8Array(4);e.kind.value=Oh.walnut,e.scale.value=5,e.texel.value=1/256,e.pass_.value=0;let s=0;for(let a=0;a<2;a++){e.seed.value=90+a;const r=performance.now();this.r.setRenderTarget(t),this.r.render(this.scene,this.cam),this.r.readRenderTargetPixels(t,0,0,1,1,i),s=performance.now()-r}return this.r.setRenderTarget(null),t.dispose(),s}trim(e=[...this.cache.keys()].some(t=>t.includes("/2048/"))?11:14){for(const[t,i]of this.cache){if(this.cache.size<=e)break;i.dispose(),this.cache.delete(t)}}}function ki(n){const e=new Lr({color:16777215,metalness:n.metal??0,roughness:1,clearcoat:n.clearcoat??0,clearcoatRoughness:n.clearRough??.12,envMapIntensity:n.env??1}),t=e.u={mapA:{value:n.maps.a},mapB:{value:n.maps.b},uScale:{value:1/n.scale},uOff:{value:new xe},uTint:{value:new Re(n.tint??16777215)},uRough:{value:n.rough??1},uBump:{value:n.bump??1},tInlay:{value:n.inlay??null},uRect:{value:new dt(0,0,0,0)},uRect2:{value:new dt(0,0,0,0)},uInlayCol:{value:new Re(n.inlayColor??14263642)},uInlay:{value:new xe(n.inlayRough??.26,n.inlayMetal??1)},tPic:{value:n.pic??null},uPicRect:{value:new dt(0,0,1,1)},uGlow:{value:new Re(0,0,0)},uRim:{value:new Re(0,0,0)},uEmber:{value:0},uDim:{value:1},uClip:{value:new dt(-99,-99,99,99)},uMir:{value:new xe(1,0)},uDark:{value:1},uTiles:{value:Array.from({length:24},()=>new xe(99,99))},uIn:{value:new xe(1,1)},uPos:{value:new xe},uWipe:{value:-99}},i=[n.inlay?"#define INLAY":"",n.pic?"#define PIC":"",n.clip?"#define CLIP":"",n.twoTone?"#define TWOTONE":"",n.floor?"#define FLOOR":"",n.table?"#define TABLE":""].join(`
`);return e.customProgramCacheKey=()=>"surf"+i,e.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=`${i}
attribute vec2 at; attribute vec2 slab; attribute float side;
varying vec2 vAt; varying vec2 vSlab; varying float vSide; varying vec3 vTx; varying vec3 vTz; varying vec3 vW; varying float vUp; varying float vLy;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vAt=at; vSlab=slab; vSide=side; vTx=normalMatrix*vec3(1.,0.,0.); vTz=normalMatrix*vec3(0.,0.,1.); vUp=normal.y; vLy=position.y; vW=(modelMatrix*vec4(position,1.)).xyz;`),s.fragmentShader=`${i}
varying vec2 vAt; varying vec2 vSlab; varying float vSide; varying vec3 vTx; varying vec3 vTz; varying vec3 vW; varying float vUp; varying float vLy;
uniform sampler2D mapA; uniform sampler2D mapB; uniform sampler2D tInlay; uniform sampler2D tPic;
uniform float uScale,uRough,uBump,uEmber,uDim; uniform vec2 uOff,uInlay,uIn; uniform vec3 uTint,uInlayCol,uGlow,uRim; uniform vec4 uRect,uRect2,uPicRect,uClip; uniform vec2 uTiles[24]; uniform vec2 uMir; uniform float uDark,uWipe; uniform vec2 uPos;
float gDk=0.; float gInl; float gPaint; float gLight; vec2 gSlope; float gAO; vec4 gA;
`+s.fragmentShader.replace("#include <map_fragment>",`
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
 diffuseColor.rgb=alb*uDim;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(clamp(gA.a*uRough,.05,1.),uInlay.x,gInl);").replace("#include <metalnessmap_fragment>","float metalnessFactor=mix(metalness,uInlay.y,gInl); metalnessFactor*=1.-gPaint;").replace("#include <normal_fragment_maps>",`
 { vec3 nn=normal-(vTx*gSlope.x+vTz*gSlope.y)*(1.-vSide*.6); normal=normalize(nn); }`).replace("#include <emissivemap_fragment>",`
 { vec3 V=normalize(vViewPosition); float fr=pow(1.-clamp(abs(dot(normal,V)),0.,1.),2.2);
   totalEmissiveRadiance+=uInlayCol*gInl*.085*(1.-vSide)+uGlow*(gInl+gLight*1.6)+uRim*(vSide*.9+fr*.5+.05);
   if(uEmber>0.){ float cr=texture2D(mapB,(vSlab+uOff)*uScale+.5).w; float k=smoothstep(.95-uEmber*.75,1.,cr); float edge=max(abs(vAt.x-.5),abs(vAt.y-.5))*2.;
     vec3 hot=mix(vec3(1.3,.16,.02),vec3(3.2,1.25,.30),k*k); totalEmissiveRadiance+=(hot*k*(.4+.8*uEmber)+vec3(.30,.045,.008)*cr*uEmber)*(.10+1.1*edge*edge)*(1.-gInl); } }`).replace("#include <aomap_fragment>",`
 reflectedLight.indirectDiffuse*=gAO; reflectedLight.indirectSpecular*=mix(1.,gAO,.8); reflectedLight.directDiffuse*=mix(1.,gAO,.5);`)},e}function Gn(n,e,t,i=.11,s=.05,a=6,r=4){const o=[],l=n/2,c=e/2,h=[[l-i,c-i,0],[-l+i,c-i,1],[-l+i,-c+i,2],[l-i,-c+i,3]];for(const[w,v,M]of h)for(let A=0;A<=a;A++){const E=(M+A/a)*Math.PI/2;o.push({x:w,z:v,nx:Math.cos(E),nz:Math.sin(E)})}const u=o.length,d=[];for(let w=0;w<=r;w++){const v=w/r*Math.PI/2;d.push([i-s+s*Math.sin(v),t/2-s+s*Math.cos(v),Math.sin(v),Math.cos(v)])}for(let w=0;w<=r;w++){const v=w/r*Math.PI/2;d.push([i-s+s*Math.cos(v),-t/2+s-s*Math.sin(v),Math.cos(v),-Math.sin(v)])}const f=[],p=[],x=[],g=[],m=[],b=[],y=(w,v,M,A,E,L,F,N,I,U)=>(f.push(w,v,M),p.push(A,E,L),x.push(w/n+.5,.5+M/e),g.push(F),m.push(w+I*N,M+U*N),f.length/3-1),_=d.map(([w,v,M,A])=>o.map(E=>y(E.x+E.nx*w,v,E.z+E.nz*w,E.nx*M,A,E.nz*M,1-Math.abs(A),t/2-v,E.nx,E.nz)));for(let w=0;w+1<_.length;w++)for(let v=0;v<u;v++){const M=_[w][v],A=_[w][(v+1)%u],E=_[w+1][v],L=_[w+1][(v+1)%u];b.push(M,A,E,A,L,E)}for(const[w,v,M]of[[_[0],t/2,1],[_[_.length-1],-t/2,-1]]){const A=y(0,v,0,0,M,0,0,0,0,0);for(let E=0;E<u;E++){const L=w[E],F=w[(E+1)%u];M>0?b.push(A,F,L):b.push(A,L,F)}}const R=new ri;return R.setAttribute("position",new et(f,3)),R.setAttribute("normal",new et(p,3)),R.setAttribute("at",new et(x,2)),R.setAttribute("side",new et(g,1)),R.setAttribute("slab",new et(m,2)),R.setIndex(b),R}function zr(n,e,t,i,s,a,r=.05,o=10){const l=(R,w,v)=>{const M=[],A=R/2-v,E=w/2-v;for(const[L,F,N]of[[A,E,0],[-A,E,1],[-A,-E,2],[A,-E,3]])for(let I=0;I<=o;I++){const U=(N+I/o)*Math.PI/2;M.push([L+Math.cos(U)*v,F+Math.sin(U)*v,Math.cos(U),Math.sin(U)])}return M},c=l(n,e,s),h=l(n+t*2,e+t*2,a),u=c.length,d=[],f=[],p=[],x=[],g=[],m=[],b=[],y=(R,w,v,M,A,E)=>{b.push(R.map(([L,F,N,I])=>{d.push(L+N*w,v,F+I*w);const U=Math.hypot(M,A);return f.push(N*M/U,A/U,I*M/U),p.push(1-Math.abs(A/U)),x.push(L+N*(w+E),F+I*(w+E)),g.push(0,0),d.length/3-1}))};y(c,0,0,-1,0,-i);for(let R=0;R<=4;R++){const w=R/4*Math.PI/2;y(c,r-r*Math.cos(w),i-r+r*Math.sin(w),-Math.cos(w),Math.sin(w),0)}for(let R=0;R<=4;R++){const w=R/4*Math.PI/2;y(h,-r+r*Math.sin(w),i-r+r*Math.cos(w),Math.sin(w),Math.cos(w),0)}y(h,0,0,1,0,i);for(let R=0;R+1<b.length;R++)for(let w=0;w<u;w++){const v=b[R][w],M=b[R][(w+1)%u],A=b[R+1][w],E=b[R+1][(w+1)%u];m.push(v,M,A,M,E,A)}const _=new ri;return _.setAttribute("position",new et(d,3)),_.setAttribute("normal",new et(f,3)),_.setAttribute("side",new et(p,1)),_.setAttribute("slab",new et(x,2)),_.setAttribute("at",new et(g,2)),_.setIndex(m),_}const zh=.35;class Sv{constructor(e){this.canvas=e,this.scene=new Cr,this.cam=new Di(24,1,1,80),this.key=new No(16777215,3),this.fill=new No(16777215,zh),this.envs=new Map,this.dirty=3,this.last=0,this.tickers=new Set,this.quality="high",this.soft=!1,this.slowGpu=!1,this.reduced=!1,this.frames=[],this.slow=0,this.autoScale=1,this.autoQuality=!0,this.insets={l:0,r:0,t:0,b:0},this.fitW=5,this.fitD=4,this.fitH=.4,this.kick={x:0,y:0,z:0},this.dist=20,this.tDist=20,this.tilt=.27,this.smooth=0,this.raises=0,this.v=new B,this.base=null,this.was=null,this.mix=1,this.swapped=!1,this.hd=[0,0],this.loop=()=>{requestAnimationFrame(this.loop);const a=performance.now(),r=Math.max(0,a-this.last);this.last=a;const o=Math.min(r,50)/1e3;let l=!1;for(const c of this.tickers)c(o,a)&&(l=!0);Math.abs(this.tDist-this.dist)>.002&&(this.dist+=(this.tDist-this.dist)*(1-Math.exp(-o*9)),this.place(),l=!0),(this.kick.x||this.kick.y)&&(this.kick.x*=Math.exp(-o*18),this.kick.y*=Math.exp(-o*18),Math.abs(this.kick.x)+Math.abs(this.kick.y)<.05&&(this.kick.x=this.kick.y=0),this.place(),l=!0),l&&(this.dirty=2),!(this.dirty<=0)&&(this.dirty--,this.r.render(this.scene,this.cam),l&&r<200&&(this.frames.push(r),this.frames.length>240&&this.frames.shift(),this.autoQuality&&(this.slow=this.slow*.97+(r>21?1:0)*.03,this.slow>.55&&this.autoScale>.55&&(this.autoScale*=.86,this.slow=0,this.smooth=0,this.resize()),this.smooth=this.slow<.04?this.smooth+1:0,this.autoScale<1&&this.smooth>900&&this.raises<3&&(this.raises++,this.smooth=0,this.autoScale=Math.min(1,this.autoScale/.86),this.resize()))))},this.ray=new xp,this.plane=new xn(new B(0,1,0),0),this.r=new vv({canvas:e,antialias:!0,powerPreference:"high-performance",alpha:!1}),this.r.toneMapping=Xl,this.r.toneMappingExposure=1,this.r.shadowMap.enabled=!0,this.r.shadowMap.type=va,this.r.shadowMap.autoUpdate=!1;const t=this.r.getContext(),i=t.getExtension("WEBGL_debug_renderer_info");this.soft=/swiftshader|llvmpipe|software|basic render/i.test(String(i?t.getParameter(i.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER))),this.baker=new yv(this.r),this.slowGpu=this.soft||this.baker.probe()>4,this.pmrem=new Da(this.r),this.key.castShadow=!0,this.key.position.set(-5.2,11,-5.6),this.key.shadow.radius=5,this.key.shadow.bias=-6e-4,this.key.shadow.normalBias=.02;const s=this.key.shadow.camera;s.left=s.bottom=-5.2,s.right=s.top=5.2,s.near=2,s.far=28,this.fill.position.set(6,6,5),this.scene.add(this.key,this.key.target,this.fill),window.addEventListener("resize",()=>this.resize()),e.addEventListener("webglcontextlost",a=>{a.preventDefault()}),e.addEventListener("webglcontextrestored",()=>location.reload()),this.setQuality("high"),requestAnimationFrame(this.loop)}get tiny(){return this.soft&&this.quality==="low"}fullScale(){this.slow=0,this.smooth=0,this.autoScale!==1&&(this.autoScale=1,this.resize())}setQuality(e){this.quality=e;const t=e==="high"?2048:this.tiny?512:1024;this.key.shadow.mapSize.x!==t&&(this.key.shadow.mapSize.set(t,t),this.key.shadow.map?.dispose(),this.key.shadow.map=null),this.resize()}get texSize(){return this.tiny?384:this.quality==="low"||this.slowGpu&&this.autoQuality?1024:2048}resize(){const e=window.innerWidth,t=window.innerHeight,i=this.tiny?.8:this.quality==="low"?1.25:this.quality==="mid"?1.75:2.5;this.r.setPixelRatio(Math.min(window.devicePixelRatio||1,i)*this.autoScale),this.r.setSize(e,t,!1),this.canvas.style.width="100%",this.canvas.style.height="100%",this.cam.aspect=e/t,this.frame(!0)}fit(e,t,i=.42,s=!1){this.fitW=e,this.fitD=t,this.fitH=i,this.frame(s)}setInsets(e,t=!1){this.insets=e,this.frame(t)}frame(e=!1){const t=window.innerWidth,i=window.innerHeight,s=this.insets,a=Math.max(60,t-s.l-s.r),r=Math.max(60,i-s.t-s.b);let o=4,l=70;for(let c=0;c<22;c++){const h=(o+l)/2,u=this.bounds(h);(u.x1-u.x0)*t/2<=a&&(u.y1-u.y0)*i/2<=r?l=h:o=h}this.tDist=l,(e||this.reduced)&&(this.dist=l),this.place(),this.invalidate()}bounds(e){this.cam.clearViewOffset(),this.cam.position.set(0,Math.cos(this.tilt)*e,Math.sin(this.tilt)*e),this.cam.lookAt(0,0,0),this.cam.updateMatrixWorld(),this.cam.updateProjectionMatrix();const t={x0:9,x1:-9,y0:9,y1:-9};for(const i of[-1,1])for(const s of[-1,1])for(const a of[0,this.fitH])this.v.set(i*this.fitW/2,a,s*this.fitD/2).project(this.cam),t.x0=Math.min(t.x0,this.v.x),t.x1=Math.max(t.x1,this.v.x),t.y0=Math.min(t.y0,this.v.y),t.y1=Math.max(t.y1,this.v.y);return t}place(){const e=window.innerWidth,t=window.innerHeight,i=this.insets,s=this.bounds(this.dist),a=((s.x0+s.x1)/2*.5+.5)*e,r=(.5-(s.y0+s.y1)/4)*t,o=i.l+(e-i.l-i.r)/2,l=i.t+(t-i.t-i.b)/2;this.cam.setViewOffset(e,t,a-o+this.kick.x,r-l+this.kick.y,e,t),this.cam.updateMatrixWorld()}get newCloth(){const e=this.swapped;return this.swapped=!1,e}mood(e=this.hd[0],t=this.hd[1]){this.hd=[e,t];const i=this.base;if(!i)return;const s=this.was,a=this.mix,r=(l,c)=>s?l+(c-l)*a:c,o={keyPow:r(s?.keyPow??0,i.keyPow),envPow:r(s?.envPow??0,i.envPow)};this.fill.color.set(i.sky),this.key.color.set(i.key),s&&a<1&&(this.fill.color.lerp(new Re(s.sky),1-a),this.key.color.lerp(new Re(s.key),1-a)),this.key.color.lerp(new Re(16734756),e*.62),this.key.intensity=o.keyPow*(1-e*.12)*(1-t*.86),this.fill.intensity=zh*(1-t*.9),this.scene.environmentIntensity=o.envPow*(1-e*.35)*(1-t*.8),this.invalidate()}setTheme(e){let t=this.envs.get(e.id);if(t||(t=this.makeEnv(e),this.envs.set(e.id,t)),this.scene.environment=t,this.scene.environmentIntensity=e.envPow,this.scene.background=new Re(e.bg),this.base&&this.base.id!==e.id&&(this.swapped=!0,!this.reduced)){this.was=this.base,this.mix=0;const i=this.add(s=>(this.mix=Math.min(1,this.mix+s/.4),this.mix>=1&&(this.was=null,i()),this.mood(),this.mix<1))}this.base=e,this.mood(0,0),this.invalidate(!0)}warm(e){const t=[()=>{this.envs.has(e.id)||this.envs.set(e.id,this.makeEnv(e))},...[[e.table,7],[e.floor,4],[e.frame,5],[e.tile,5]].map(([s,a])=>()=>{this.baker.get(s,a,this.texSize)})],i=()=>{t.shift()?.(),t.length&&setTimeout(i,60)};setTimeout(i,420)}makeEnv(e){const t=new Cr,i=new Qe(new Na(20,24,16),new Rn({side:pi,uniforms:{a:{value:new Re(e.sky)},b:{value:new Re(e.warm)}},vertexShader:"varying vec3 p; void main(){ p=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 p; uniform vec3 a; uniform vec3 b; void main(){ float u=p.y*.5+.5; vec3 c=mix(vec3(.02),mix(b,a,smoothstep(-.6,.6,-p.x*.6-p.z*.6))*.34,smoothstep(.25,1.,u)); gl_FragColor=vec4(c,1.); }"}));t.add(i);const s=(r,o,l,c,h,u,d)=>{const f=new Qe(new ui(l,c),new Xi({color:new Re(r).multiplyScalar(o),side:on}));f.position.set(h,u,d),f.lookAt(0,0,0),t.add(f)};s(16777215,9,7,3.2,-7,11,-8),s(e.warm,5,2,9,11,7,-2),s(e.sky,4,9,1.6,2,8,12),s(e.warm,2.4,1.2,7,-12,5,5),s(16777215,3,14,.5,0,14,3.4);const a=this.pmrem.fromScene(t,.018,.1,60);return t.traverse(r=>{const o=r;o.geometry?.dispose(),o.material?.dispose?.()}),a.texture}invalidate(e=!1){this.dirty=Math.max(this.dirty,2),e&&(this.r.shadowMap.needsUpdate=!0)}add(e){return this.tickers.add(e),this.invalidate(),()=>this.tickers.delete(e)}swatch(e){const i=new Ai(420,420,{samples:4,colorSpace:Jt}),s=new Cr;let a=this.envs.get(e.id);a||(a=this.makeEnv(e),this.envs.set(e.id,a)),s.environment=a,s.background=new Re(e.bg);const r=[e.tile,e.frame].map((b,y)=>ki({maps:this.baker.get(b,5,this.texSize),scale:5,tint:y?e.frameTint:e.tileTint,metal:y?e.frameMetal:e.metal,rough:y?1:e.tileRough,clearcoat:y?e.frameCoat:e.coat,bump:e.bump})),o=Gn(1.5,1.5,.4,.2,.08),l=Gn(4,4,.2,.1,.05),c=new Qe(o,r[0]),h=new Qe(l,r[1]);c.position.y=.3,c.rotation.y=.35,s.add(c,h);const u=new No(e.key,e.keyPow);u.position.set(-3,6,-3),s.add(u);const d=new Di(26,1,.1,30);d.position.set(0,5.2,2.2),d.lookAt(0,.1,0);const f=this.r.toneMapping;this.r.setRenderTarget(i),this.r.render(s,d);const p=new Uint8Array(420*420*4);this.r.readRenderTargetPixels(i,0,0,420,420,p),this.r.setRenderTarget(null),this.r.toneMapping=f;const x=document.createElement("canvas");x.width=x.height=420;const g=x.getContext("2d"),m=g.createImageData(420,420);for(let b=0;b<420;b++)for(let y=0;y<420*4;y++)m.data[(419-b)*420*4+y]=y%4===3?255:p[b*420*4+y];return g.putImageData(m,0,0),i.dispose(),o.dispose(),l.dispose(),r.forEach(b=>b.dispose()),x}pick(e,t,i=.3){return this.ray.setFromCamera(new xe(e/window.innerWidth*2-1,1-t/window.innerHeight*2),this.cam),this.plane.constant=-i,this.ray.ray.intersectPlane(this.plane,new B)}toScreen(e,t,i){return this.v.set(e,t,i).project(this.cam),{x:(this.v.x*.5+.5)*window.innerWidth,y:(.5-this.v.y*.5)*window.innerHeight}}}const od=n=>innerWidth/innerHeight>=1.2?[0,-.75*n]:[n,0],Dt=255,Oe=254,Ji=32,xt=64,Ne=31,mi=[1,0,-1,0],gi=[0,1,0,-1],Yi=n=>n+2&3;class fi{constructor(e){this.lv=e;const{w:t,h:i}=e;this.n=t*i,this.nb=new Int16Array(this.n*4).fill(-1);for(let s=0;s<this.n;s++)for(let a=0;a<4;a++){const r=s%t+mi[a],o=Math.floor(s/t)+gi[a];r>=0&&o>=0&&r<t&&o<i&&(this.nb[s*4+a]=o*t+r)}this.grid=this.nb.slice();for(const s of e.gates||[])this.nb[s.a*4+s.dir]=s.b,this.nb[s.b*4+Yi(s.dir)]=s.a;this.hasFuse=e.pieces.some(s=>s.fuse),this.hasLock=e.pieces.some(s=>s.lock),this.blanks=e.start.filter(s=>s===Dt).length}initial(){const e={c:Uint8Array.from(this.lv.start),t:0,dead:!1};return this.settle(e.c),e}piece(e){return e>=Oe?null:this.lv.pieces[e&Ne]}isHome(e,t){const i=this.lv.pieces[t&Ne];return!!i.home&&i.home[t&Ji?1:0]===e}settle(e){if(!(!this.hasFuse&&!this.hasLock))for(let t=0;t<this.n;t++){const i=e[t];if(i>=Oe||i&xt)continue;const s=this.lv.pieces[i&Ne];if(s.fuse&&this.isHome(t,i))e[t]|=xt;else if(s.lock)for(let a=0;a<4;a++){const r=this.grid[t*4+a];if(r>=0&&e[r]<Oe&&this.lv.pieces[e[r]&Ne].key){e[t]|=xt;break}}}}movable(e){if(e>=Oe)return!1;const t=this.lv.pieces[e&Ne];return!t.bolt&&!(t.lock&&!(e&xt))}reach(e,t,i){let s=0,a=this.nb[t*4+i];for(;a>=0&&a!==t&&e[a]===Dt&&s<8;)s++,a=this.nb[a*4+i];return s}at(e,t,i){for(let s=0;s<i;s++)e=this.nb[e*4+t];return e}apply(e,t){if(e.dead)return null;const i=e.c[t.cell];if(!this.movable(i))return null;const s=this.reach(e.c,t.cell,t.dir);if(!s)return null;const a=this.lv.pieces[i&Ne],r=a.ice?s:Math.min(s,Math.max(1,t.dist)),o=this.at(t.cell,t.dir,r),l=e.c.slice();l[t.cell]=Dt,l[o]=a.flip?i^Ji:i,this.settle(l);const c=e.t+1;return{c:l,t:c,dead:this.hasFuse&&this.burnt(l,c)}}burnt(e,t){for(let i=0;i<this.n;i++){const s=e[i];if(s>=Oe||s&xt)continue;const a=this.lv.pieces[s&Ne].fuse;if(a&&t>=a)return!0}return!1}moves(e){const t=[];if(e.dead)return t;for(let i=0;i<this.n;i++){const s=e.c[i];if(!this.movable(s))continue;const a=this.lv.pieces[s&Ne].ice;for(let r=0;r<4;r++){const o=this.reach(e.c,i,r);if(o)if(a)t.push({cell:i,dir:r,dist:o});else for(let l=1;l<=o;l++)t.push({cell:i,dir:r,dist:l})}}return t}trace(e,t){const i=[];let s=t.from[0],a=t.from[1];for(let r=0;r<this.n*2;r++){const o=e[s];if(o>=Oe)return{cells:i,ok:!1};const l=this.lv.pieces[o&Ne],c=l.rail?l.rail[o&Ji?1:0]:0;if(!(c&1<<a))return{cells:i,ok:!1};const h=c===15?Yi(a):31-Math.clz32(c&~(1<<a));if(i.push(s),s===t.to[0]&&h===t.to[1])return{cells:i,ok:!0};const u=this.grid[s*4+h];if(u<0)return{cells:i,ok:!1};s=u,a=Yi(h)}return{cells:i,ok:!1}}solved(e){return e.dead?!1:this.solvedCells(e.c)}solvedCells(e){for(let t=0;t<this.n;t++){const i=e[t];if(i<Oe&&this.lv.pieces[i&Ne].home&&!this.isHome(t,i))return!1}for(const t of this.lv.tracks||[])if(!this.trace(e,t).ok)return!1;return!0}predecessors(e){const t=[],i=(a,r)=>{for(let o=0;o<a.length;o++)if(a[o]!==r[o])return!1;return!0},s=[];for(let a=0;a<this.n;a++)e[a]<Oe&&e[a]&xt&&s.push(a);for(let a=0;a<this.n;a++){const r=e[a];if(r>=Oe||this.lv.pieces[r&Ne].bolt)continue;const o=this.lv.pieces[r&Ne];for(let l=0;l<4;l++){const c=this.reach(e,a,Yi(l));for(let h=1;h<=c;h++){const u=this.at(a,Yi(l),h),d=e.slice();d[a]=Dt,d[u]=o.flip?r^Ji:r;for(const f of[-1,...s]){const p=d.slice();f>=0&&(p[f===a?u:f]&=~xt);const x=p.slice();if(this.settle(x),!i(x,p))continue;const g=this.apply({c:p,t:-1e6,dead:!1},{cell:u,dir:l,dist:h});g&&i(g.c,e)&&t.push(p)}}}}return t}packMoves(e){return e.map(t=>t.cell.toString(36)+"rdlu"[t.dir]+(t.dist>1?t.dist:"")).join(".")}static unpackMoves(e){return e?e.split(".").map(t=>({cell:parseInt(t[0],36),dir:"rdlu".indexOf(t[1]),dist:t.length>2?+t.slice(2):1})):[]}}function wv(n,e,t,i){const s=[];let a=t;for(let r=0;r<=n.n;r++){if(a<0||e[a]===Oe)return null;if(e[a]===Dt)return s.length?s.reverse():null;if(!n.movable(e[a])||s.includes(a))return null;s.push(a),a=n.nb[a*4+i]}return null}const Fn=.955,St=.3,It=.42,wi=.36,mr=340;class Tv{constructor(e,t,i,s,a={}){this.stage=e,this.theme=t,this.ev=i,this.lv=s,this.opts=a,this.root=new os,this.xray=!1,this.slideX=0,this.slideTo=0,this.slideDone=null,this.sel=null,this.tiles=[],this.atlas=new rd,this.disposables=[],this.seq=0,this.drag=null,this.enabled=!0,this.cursorOn=!1,this.activeBlank=-1,this.hint=null,this.wave=-1,this.waveDone=null,this.balls=[],this.dustLife=0,this.streak=0,this.slideSmooth=0,this.homeGlow=new Re,this.gates=[],this._pic=null,this.frost=null,this.ringTex=null,this.gest=0,this.burnt=0,this.burnT=-1,this.turnT=-1,this.hintOf=null,this.land=null,this.lastBits=[],this.grand=1,this.tick=(c,h)=>{let u=!1,d=0,f=!1;const p=this.stage.reduced,x=this.tiles.filter(b=>b.q.length).sort((b,y)=>b.q[0].n-y.q[0].n);for(const b of x){u=f=!0;const y=Math.max(1,Math.ceil(c/.004)),_=c/y;for(let R=0;R<y&&b.q.length;R++)this.step(b,_);d=Math.max(d,Math.hypot(b.vx,b.vz)/14)}if(this.slideSmooth=Math.max(this.slideSmooth*Math.exp(-c*16),d),this.ev.onSlide(this.slideSmooth),this.slideSmooth>.01&&(u=!0),this.wave>=0){u=!0,this.wave+=c*(p?2.5:1),this.lastBits.some(y=>!y.in)&&this.dropLast(this.wave);const b=this.balls.length?1.75:1.05;for(const y of this.tiles){const _=(this.wave-(this.cx(y.cell)+this.cz(y.cell)+(this.w+this.h)/2)*.055)/.42;y.hop=_>0&&_<1&&!p?Math.sin(_*Math.PI)*.16:0,_>0&&_<1&&(y.glow=Math.max(y.glow,Math.sin(_*Math.PI)*1.5))}if(f=!0,this.wave>b&&this.grand>1&&!p)this.grand--,this.wave=0,this.burst();else if(this.wave>b){this.wave=-1;const y=this.waveDone;this.waveDone=null,y?.()}}for(const b of this.balls)if(b.t>=0){u=f=!0,b.t=Math.min(1,b.t+c/1.35);const y=b.t*b.t*(3-2*b.t),_=b.path;b.mesh.position.copy(_[Math.min(_.length-1,Math.floor(y*(_.length-1)))]),b.t>=1&&(b.t=-1)}if(this.dustLife>0){u=!0,this.dustLife-=c*.75;const b=this.dust.geometry.attributes.position,y=this.dustV;for(let _=0;_<b.count;_++)y[_*3+1]-=4.2*c,b.setXYZ(_,b.getX(_)+y[_*3]*c,b.getY(_)+y[_*3+1]*c,b.getZ(_)+y[_*3+2]*c);b.needsUpdate=!0,this.dust.material.opacity=Math.max(0,this.dustLife),this.dustLife<=0&&(this.dust.visible=!1)}if(this.turnT>=0&&(u=f=!0,this.turnT+=c,this.turnT>2&&(this.turnT=-1)),this.burnT>=0){u=!0;const b=this.burnT,y=this.burnT+=c,_=Math.max(...this.lv.pieces.map(R=>R.fuse||0));if(this.burnt=y<.3?0:y<1.5?_*(y-.3)/1.2:y<2.1?_:y<2.5?_*(2.5-y)/.4:0,b<1.5&&y>=1.5)for(const R of this.tiles)R.fuse&&(R.shake=p?0:1.2,R.glow=1.6);y>=2.5&&(this.burnT=-1),this.refresh(!1)}if(this.hint){u=!0;const b=this.hint;b.t+=c;const y=b.ghost?1.5:1.1,_=b.t%y/y,R=Vi((_-.18)/.5),w=R*R*(3-2*R);b.mesh.position.lerpVectors(b.a,b.b,w),this.land&&(this.land.material.opacity=.55+.4*Math.sin(_*Math.PI)),b.mesh.material.opacity=Vi(_/.12)*Vi((1-_)/.22)*.95;const v=b.ghost?1.15-.25*Vi(_/.15):1;b.mesh.scale.set(v,1,v)}if(this.cloth){u=!0,this.cloth+=c;const b=Vi(this.cloth/.42),y=this.table.material.u.uWipe;y.value=b<1?9-23*b*(2-b):-99,b>=1&&(this.cloth=0)}if(Math.abs(this.slideTo-this.slideX)>.004){if(this.slideX+=(this.slideTo-this.slideX)*(1-Math.exp(-c*(this.slideTo?9:13))),this.put(this.slideX),u=f=!0,this.slideDone&&this.slideX<-9.5&&(this.out+=c)>.4){const b=this.slideDone;return this.slideDone=null,b(),!1}}else this.slideX!==this.slideTo&&(this.slideX=this.slideTo,this.put(this.slideTo),u=f=!0);this.cursorOn&&(this.cursor.material.opacity=.9);const g=this.lv.pieces,m=this.state;for(const b of this.tiles){const y=g[b.id],_=(b.held&&this.drag?.tile===b?.035:0)+b.hop;b.vy+=((_-b.y)*900-b.vy*44)*Math.min(c,.02),b.y+=b.vy*Math.min(c,.02),Math.abs(_-b.y)>5e-4||Math.abs(b.vy)>.004?u=f=!0:b.y=_,b.wait&&(u=!0,(!b.wait.by.q.length||(b.wait.d+=c*.12)>.06)&&(b.wait.d+=c),b.wait.d>.06&&(b.wait=null,b.flag=!0,this.refresh(!1),y.lock&&(b.vy+=.9),this.ev.onLand(y.lock?"unlock":"quench",.6,b.v,b.cell))),b.shake>0&&(b.shake=Math.max(0,b.shake-c*4.2),u=f=!0);const R=b.shake>0?Math.sin(b.shake*26)*.022*b.shake:0;b.glow*=Math.exp(-c*3.6),b.glow<.01?b.glow=0:u=!0,Math.abs(b.glowT-b.rail)>.01&&(b.glowT+=(b.rail-b.glowT)*(1-Math.exp(-c*11)),u=!0);let w=b.x+b.hx,v=b.z+b.hz,M=0,A=0;if(b.back){const U=b.q[0];b.held||!U||U.flip||U.ox||U.oz?b.back=null:b.back.k=Math.min(b.back.k,Math.min(1,b.back.d0)*Vi(Math.hypot(b.x-U.x,b.z-U.z)/b.back.d0))}if(y.flip){let U=0,G=b.dir;const O=b.q[0];if(b.held)U=Math.min(1,Math.hypot(b.hx,b.hz));else if(O?.flip)U=Vi(Math.hypot(b.x-O.sx,b.z-O.sz)/Math.max(.001,Math.min(1,Math.hypot(O.x-O.sx,O.z-O.sz))));else if(b.back)U=b.back.k,G=b.back.dir;else if(this.turnT>=0&&!O){const $=Vi((this.turnT-.25)/.5)-Vi((this.turnT-1.4)/.5);U=$*$*(3-2*$),G=0}U>0&&(O&&!b.back&&(G=Math.abs(O.x-O.sx)>Math.abs(O.z-O.sz)?O.x>O.sx?0:2:O.z>O.sz?1:3),M=U*Math.PI,A=G,b.mat.u.uMir.value.set(G===0||G===2?1:0,G===1||G===3?1:0))}const E=M?Math.sin(M)*.4:0;if(b.mesh.position.set(w+R,St/2+b.y+E+.004,v),y.flip&&b.mesh.rotation.set(A===1?M:A===3?-M:0,0,A===0?-M:A===2?M:0),b.twin){const U=b.q[0],G=b.held?b.hox:b.back?b.back.ox:U?U.ox:0,O=b.held?b.hoz:b.back?b.back.oz:U?U.oz:0,$=!!(G||O);b.twin.visible=$,$&&(b.twin.position.set(w+G,b.mesh.position.y,v+O),b.twin.rotation.copy(b.mesh.rotation))}const L=y.home&&this.board.isHome(b.cell,b.v)?1:0,F=y.ice||(y.flip?b.faceUp:!y.fuse&&!y.lock&&["marble","ceramic"].includes(this.theme.tile)),N=(b.glow*.9+b.glowT*.55)*(y.ice?.03:F?.12:1),I=b.mat.u;if(I.uGlow.value.copy(this.homeGlow).multiplyScalar(N),I.uRim.value.copy(this.homeGlow).multiplyScalar(b.glow*(F?.1:.2)+(y.key?.05:0)+(this.xray&&L?.2:0)),this.xray&&L&&!b.home&&(b.home=this.ring(b)),b.home&&(b.home.visible=this.xray&&!!L),y.fuse){const U=b.flag,G=m.dead&&!U&&y.fuse-m.t<=0,O=I.uDim.value,$=G?.3:1;Math.abs(O-$)>.01?(I.uDim.value=O+($-O)*(1-Math.exp(-c*9)),u=!0):I.uDim.value=$;const X=U||G?0:.35+.65*Vi((m.t+this.burnt)/y.fuse),q=I.uEmber.value,oe=q+(X-q)*(1-Math.exp(-c*5));Math.abs(oe-X)>.01?(I.uEmber.value=oe,u=!0):I.uEmber.value=X}if(b.bands){const U=b.flag?0:1;Math.abs(b.bandK-U)>.003?(b.bandK+=(U-b.bandK)*(1-Math.exp(-c*9)),u=f=!0):b.bandK=U;const G=b.bandK;b.bands.visible=G>.02,b.bands.scale.set(Math.max(.01,G),1,Math.max(.01,G)),b.bands.rotation.y=(1-G)*1.6,b.bands.position.y=(1-G)*.12}}if(f||this.drag){const b=this.floorMat.u.uTiles.value;this.tiles.forEach((y,_)=>b[_].set(y.x+y.hx,y.z+y.hz)),this.stage.invalidate(!0)}return u},this.cloth=0,this.fresh=!1,this.out=0,this.gone=!1,e.scene.add(this.root),this.board=new fi(s),this.homeGlow.set(t.inlay),this.cursor=this.makeCursor();const r=90,o=new ri;o.setAttribute("position",new Hn(new Float32Array(r*3).fill(-50),3)),this.dustV=new Float32Array(r*3);const l=new Pu({color:new Re(t.inlay).multiplyScalar(1.6),size:.05,transparent:!0,depthWrite:!1,blending:Xo,map:Rv()});this.dust=new Cf(o,l),this.dust.frustumCulled=!1,this.dust.visible=!1,this.root.add(this.dust),this.disposables.push(o,l),this.build(),this.stop=e.add(this.tick)}get w(){return this.lv.w}get h(){return this.lv.h}cx(e){return e%this.w-(this.w-1)/2}cz(e){return Math.floor(e/this.w)-(this.h-1)/2}get outerW(){return this.w+.06+It*2}get outerD(){return this.h+.06+It*2}maps(e,t=5){return this.stage.baker.get(e,t,this.stage.texSize)}build(){const{theme:e,stage:t,lv:i}=this;t.setTheme(e),this.fresh=t.newCloth;const s=ki({maps:this.maps(e.table,7),scale:7,tint:e.tableTint,env:.5,bump:1,table:!0});s.u.uIn.value.set(this.outerW/2,this.outerD/2);const a=new ui(60,60);a.rotateX(-Math.PI/2),Br(a);const r=new Qe(a,s);r.position.y=-.16,r.receiveShadow=!0,this.table=r,t.scene.add(r),this.disposables.push(a,s);const o=this.floorMat=ki({maps:this.maps(e.floor,4),scale:4,tint:e.floorTint,floor:!0,inlay:this.floorAtlas(),inlayColor:new Re(e.inlay).multiplyScalar(.22),inlayMetal:.2,inlayRough:.6,env:.5}),l=new ui(i.w+.1,i.h+.1);l.rotateX(-Math.PI/2),Br(l),o.u.uRect.value.set(0,0,1,1),o.u.uIn.value.set(i.w/2+.03,i.h/2+.03);const c=new Qe(l,o);c.receiveShadow=!0,this.root.add(c),this.disposables.push(l,o);const h=ki({maps:this.maps(e.frame,5),scale:5,tint:e.frameTint,metal:e.frameMetal,clearcoat:e.frameCoat});h.u.uOff.value.set(.7,1.3);const u=zr(i.w+.06,i.h+.06,It,wi+.16,.13,.3,.07),d=new Qe(u,h);d.position.y=-.16,d.castShadow=d.receiveShadow=!0,this.root.add(d),this.disposables.push(u,h);const f=ki({maps:this.maps("brass",5),scale:5,metal:1,tint:new Re(e.trim).lerp(new Re(16777215),.45),rough:.9}),p=zr(i.w+.06+.27,i.h+.06+.27,.035,.03,.2,.235,.008);this.trim=f;const x=new Qe(p,f);x.position.y=wi-.022,x.receiveShadow=!0,this.root.add(x),this.disposables.push(p,f),this.buildGates(f),this.buildTracks(f);for(let m=0;m<this.board.n;m++)i.start[m]===Oe&&this.buildWall(m,h);const g=this.board.initial();for(let m=0;m<this.board.n;m++)g.c[m]<Oe&&this.makeTile(m,g.c[m]);this.state=g,this.activeBlank=g.c.lastIndexOf(Dt),this.refresh(!0),t.fit(this.outerW+(i.gates?.length||i.tracks?.3:.1),this.outerD+.1,wi),t.invalidate(!0)}floorAtlas(){const{w:e,h:t,pieces:i}=this.lv,s=256,a=document.createElement("canvas");a.width=e*s,a.height=t*s;const r=a.getContext("2d");if(r.fillStyle="#000",r.fillRect(0,0,a.width,a.height),this.opts.ghosts!==!1){r.fillStyle=r.strokeStyle="#f00",r.textAlign="center",r.textBaseline="alphabetic",r.filter="blur(1.2px)";for(const l of i)if(l.home&&l.label&&l.home[0]>=0){const c=l.home[0]%e,h=Math.floor(l.home[0]/e);r.font=`900 ${s*.4}px ${ls}`;const u=r.measureText(l.label);r.fillText(l.label,(c+.5)*s,(h+.5)*s+u.actualBoundingBoxAscent/2)}}const o=new an(a);return o.flipY=!1,o.anisotropy=4,this.disposables.push(o),o}buildWall(e,t){const i=Gn(1.02,1.02,wi,.1,.05),s=new Qe(i,t);s.position.set(this.cx(e),wi/2,this.cz(e)),s.castShadow=s.receiveShadow=!0,this.root.add(s),this.disposables.push(i)}buildGates(e){const t=this.lv.gates||[],i=[7314431,16757575,6283440,16743068];t.forEach((s,a)=>{for(const[r,o]of[[s.a,s.dir],[s.b,Yi(s.dir)]]){const l=o===1||o===3,c=this.cx(r)+mi[o]*(.53+It/2),h=this.cz(r)+gi[o]*(.53+It/2),u=Gn(l?1.12:It+.05,l?It+.05:1.12,.16,.09,.045),d=new Qe(u,e);d.position.set(c,wi+.04,h),d.castShadow=d.receiveShadow=!0,this.root.add(d),this.disposables.push(u);const f=new ui(.94,.3),p=new Xi({map:Cv(),color:new Re(i[a%4]).multiplyScalar(1.3),transparent:!0,toneMapped:!1}),x=new Qe(f,p);x.position.set(this.cx(r)+mi[o]*.522,.17,this.cz(r)+gi[o]*.522),x.rotation.y=o===0?-Math.PI/2:o===2?Math.PI/2:o===1?Math.PI:0,this.root.add(x);for(let g=0;g<=a;g++){const m=new xa(.045,20);m.rotateX(-Math.PI/2);const b=new Qe(m,p.clone());b.material.map=null;const y=(g-a/2)*.16;b.position.set(c+(l?y:0),wi+.125,h+(l?0:y)),this.root.add(b),this.disposables.push(m,b.material)}this.gates.push({a:x,mat:p}),this.disposables.push(f,p)}})}buildTracks(e){(this.lv.tracks||[]).forEach((t,i)=>{for(const[[s,a],r]of[[t.from,!0],[t.to,!1]]){const o=a===1||a===3,l=Gn(o?.62:It+.04,o?It+.04:.62,.12,.07,.03),c=new Qe(l,e),h=this.cx(s)+mi[a]*(.53+It/2),u=this.cz(s)+gi[a]*(.53+It/2);c.position.set(h,wi-.02,u),c.castShadow=c.receiveShadow=!0,this.root.add(c),this.disposables.push(l);const d=r?new Na(.15,32,20):new Fr(.13,.03,12,32);r||d.rotateX(Math.PI/2);const f=new Lr({color:i?16747082:r||(this.lv.tracks||[]).length>1?14673646:this.theme.inlay,metalness:1,roughness:r?.08:.25}),p=new Qe(d,f);if(p.position.set(h,wi+(r?.17:.06),u),p.castShadow=!0,this.root.add(p),this.disposables.push(d,f),r&&this.balls.push({mesh:p,path:[],t:-1,home:p.position.clone()}),i){const x=new Fr(r?.146:.07,r?.022:.024,12,36);r?x.rotateX(1.1):x.rotateX(Math.PI/2);const g=new Lr({color:r?2757128:16751196,metalness:r?.2:1,roughness:.3});p.add(new Qe(x,g)),this.disposables.push(x,g)}}})}tileMaterial(e){const t=this.theme,i=this.lv.pieces[e],s=this.opts.pic,a=!!this.lv.gates?.length;let r=t.tile,o={tint:t.tileTint,rough:t.tileRough,metal:t.metal,clearcoat:t.coat,bump:t.bump},l=t.inlay,c=t.inlayMetal,h=t.inlayRough;i.ice?(r="ice",o={tint:16777215,rough:1,metal:0,clearcoat:1,bump:1.4},l=801368,c=0,h=.2):i.fuse?(r="basalt",o={tint:10128004,rough:1,metal:0,clearcoat:0,bump:1.4},l=15976864,c=.2,h=.45):i.flip?(r="marble",o={tint:16777215,rough:1,metal:0,clearcoat:.8,bump:.4},l=9066264,c=1):i.lock&&t.id!=="locks"?(r="bronze",o={tint:16777215,rough:1,metal:.85,clearcoat:0,bump:1.2},l=16509370,c=.25,h=.4):i.bolt?(r="steel",o={tint:6975350,rough:1.2,metal:1,clearcoat:0,bump:.6},l=14212578):s&&t.metal&&(r="ceramic",o={tint:16777215,rough:1,metal:0,clearcoat:1,bump:.4});const u=ki({maps:this.maps(r),scale:5,inlay:this.atlas.tex,inlayColor:l,inlayMetal:c,inlayRough:h,pic:s?this.picTex():null,clip:a,twoTone:!!i.flip,clearRough:.1,...o});return s&&(u.u.uPicRect.value.set(-this.w/2,-this.h/2,this.w,this.h),u.clearcoat=1),a&&u.u.uClip.value.set(-this.w/2-It*.8,-this.h/2-It*.8,this.w/2+It*.8,this.h/2+It*.8),u}picTex(){if(!this._pic){const e=this._pic=new an(this.opts.pic);e.flipY=!1,e.anisotropy=8,this.disposables.push(e)}return this._pic}makeTile(e,t){const i=t&Ne,s=this.lv.pieces[i],a=this.tileMaterial(i),o=this.opts.labels!==!1?s:{...s,label:void 0,label2:void 0};a.u.uRect.value.copy(this.atlas.add(mr,mr,(d,f)=>Fh(o,!1).draw(d,f))),s.flip&&a.u.uRect2.value.copy(this.atlas.add(mr,mr,(d,f)=>Fh(o,!0).draw(d,f)));const l=s.home?s.home[0]>=0?s.home[0]:s.home[1]:i*7%this.board.n;a.u.uOff.value.set(this.cx(l),this.cz(l));const c=Bh(),h=new Qe(c,a);h.castShadow=h.receiveShadow=!0,this.root.add(h);const u={id:i,v:t,cell:e,mesh:h,mat:a,x:this.cx(e),z:this.cz(e),vx:0,vz:0,y:0,vy:0,q:[],seq:0,held:!1,hx:0,hz:0,hox:0,hoz:0,glow:0,glowT:0,shake:0,hop:0,faceUp:!(t&Ji),bandK:1,rail:0,bounce:0,dir:0,flag:!!(t&xt),wait:null};u.faceUp||this.swapFaces(u),this.lv.gates?.length&&(u.twinMat=a,u.twin=new Qe(c,a),u.twin.visible=!1,u.twin.castShadow=u.twin.receiveShadow=!0,this.root.add(u.twin)),s.lock&&this.addBands(u),s.fuse&&this.addFuse(u),s.ice&&this.opts.pic&&this.addFlake(u),this.tiles.push(u),this.disposables.push(a)}swapFaces(e){const t=e.mat.u,i=t.uRect.value.clone();t.uRect.value.copy(t.uRect2.value),t.uRect2.value.copy(i),t.uDark.value*=-1}addBands(e){const t=new os,i=ki({maps:this.maps("steel"),scale:5,metal:1,tint:9278105,rough:1.1});this.disposables.push(i);const s=.27,a=Gn(.95,.15,.06,.035,.018),r=new Qe(a,i);r.position.set(0,St/2+.02,s),r.castShadow=!0,t.add(r);const o=new Lr({color:14197326,metalness:1,roughness:.3}),l=new Na(.034,20,10,0,7,0,Math.PI/2);for(const p of[-.37,.37]){const x=new Qe(l,o);x.position.set(p,St/2+.048,s),t.add(x)}const c=new nc(.135,.148,.09,40),h=new Qe(c,o);h.position.set(0,St/2+.05,s),h.castShadow=!0,t.add(h);const u=new rc(Av());u.rotateX(-Math.PI/2);const d=new Xi({color:657157}),f=new Qe(u,d);f.scale.setScalar(.82),f.position.set(0,St/2+.097,s),t.add(f),this.disposables.push(a,l),this.disposables.push(c,o,u,d),e.mesh.add(t),e.bands=t}addFuse(e){const t=document.createElement("canvas");t.width=t.height=160;const i=new an(t);i.colorSpace=Jt;const s=new xa(.175,40);s.rotateX(-Math.PI/2);const a=new Xi({map:i,toneMapped:!1,transparent:!0}),r=new Qe(s,a);r.position.set(.275,St/2+.012,-.275),e.mesh.add(r),e.fuse={mesh:r,g:t.getContext("2d"),tex:i,n:-1,out:0},this.disposables.push(i,s,a)}addFlake(e){if(!this.frost){const u=document.createElement("canvas");u.width=u.height=256;const d=u.getContext("2d");d.fillStyle="rgba(150,212,245,.24)",d.beginPath(),d.roundRect(0,0,256,256,30),d.fill(),d.lineCap="round";for(let f=0;f<260;f++){const p=f%4,x=Math.random()*256,g=10+Math.random()**2*62,m=(Math.random()-.5)*34,[b,y,_,R]=p===0?[x,0,x+m,g]:p===1?[x,256,x+m,256-g]:p===2?[0,x,g,x+m]:[256,x,256-g,x+m],w=d.createLinearGradient(b,y,_,R);w.addColorStop(0,"rgba(238,250,255,.85)"),w.addColorStop(1,"rgba(238,250,255,0)"),d.strokeStyle=w,d.lineWidth=2+Math.random()*4,d.beginPath(),d.moveTo(b,y),d.lineTo(_,R),d.stroke()}this.frost=new an(u),this.frost.colorSpace=Jt,this.disposables.push(this.frost)}const t=new ui(.89,.89);t.rotateX(-Math.PI/2);const i=new Xi({map:this.frost,transparent:!0,depthWrite:!1,toneMapped:!1}),s=new Qe(t,i);s.position.y=St/2+.006,e.mesh.add(s),this.disposables.push(t,i);const a=document.createElement("canvas");a.width=a.height=128;const r=a.getContext("2d");r.fillStyle="#0c3a58",r.beginPath(),r.arc(64,64,60,0,7),r.fill(),r.strokeStyle="#dff3ff",r.lineWidth=6,r.beginPath(),r.arc(64,64,58,0,7),r.stroke(),ad(r,64,64,38);const o=new an(a);o.colorSpace=Jt;const l=new xa(.12,36);l.rotateX(-Math.PI/2);const c=new Xi({map:o,toneMapped:!1,transparent:!0}),h=new Qe(l,c);h.position.set(.3,St/2+.012,.3),e.mesh.add(h),this.disposables.push(o,l,c)}ring(e){if(!this.ringTex){const a=document.createElement("canvas");a.width=a.height=256;const r=a.getContext("2d");for(const[o,l]of[["#1a0f06",13],["#ffd98a",7]])r.strokeStyle=o,r.lineWidth=l,r.beginPath(),r.roundRect(9,9,238,238,28),r.stroke();this.ringTex=new an(a),this.ringTex.colorSpace=Jt,this.ringTex.anisotropy=4,this.disposables.push(this.ringTex)}const t=new ui(.925,.925);t.rotateX(-Math.PI/2);const i=new Xi({map:this.ringTex,transparent:!0,depthWrite:!1,toneMapped:!1});this.disposables.push(t,i);const s=new Qe(t,i);return s.position.y=St/2+.008,e.mesh.add(s),s}drawFuse(e,t,i,s){const a=e.fuse,r=s?-2:t<=0&&this.state.dead?-3:t;if(a.n===r)return;a.n=r;const o=a.g;if(o.clearRect(0,0,160,160),o.fillStyle="#120c0a",o.beginPath(),o.arc(80,80,78,0,7),o.fill(),!s&&t<=0&&this.state.dead)o.strokeStyle="#ff6a3c",o.lineWidth=15,o.lineCap="round",o.beginPath(),o.moveTo(50,50),o.lineTo(110,110),o.moveTo(110,50),o.lineTo(50,110),o.stroke();else if(s)o.strokeStyle="#8f8a84",o.lineWidth=12,o.lineCap="round",o.beginPath(),o.moveTo(48,82),o.lineTo(72,106),o.lineTo(114,58),o.stroke();else{const l=t<=5;o.strokeStyle="#3a241a",o.lineWidth=13,o.beginPath(),o.arc(80,80,68,0,7),o.stroke(),o.strokeStyle=l?"#ff5a26":"#ffb35c",o.beginPath(),o.arc(80,80,68,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(0,t/i)),o.stroke(),o.fillStyle=l?"#ffd9c2":"#ffe9c9",o.font=`900 ${t>9?74:92}px ${ls}`,o.textAlign="center",o.textBaseline="alphabetic";const c=o.measureText(String(t));o.fillText(String(t),80,80+c.actualBoundingBoxAscent/2)}a.tex.needsUpdate=!0}makeCursor(){const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d");t.strokeStyle="#fff",t.lineWidth=9,t.shadowColor="#fff",t.shadowBlur=16;for(const[o,l,c,h]of[[40,40,1,1],[216,40,-1,1],[40,216,1,-1],[216,216,-1,-1]])t.beginPath(),t.moveTo(o+c*46,l),t.lineTo(o+c*12,l),t.quadraticCurveTo(o,l,o,l+h*12),t.lineTo(o,l+h*46),t.stroke();const i=new an(e),s=new ui(.96,.96);s.rotateX(-Math.PI/2);const a=new Xi({map:i,transparent:!0,depthWrite:!1,color:new Re(this.theme.accent).multiplyScalar(1.4),toneMapped:!1}),r=new Qe(s,a);return r.position.y=.012,r.visible=!1,this.root.add(r),this.disposables.push(i,s,a),r}tileAt(e){return this.tiles.find(t=>t.cell===e)}play(e,t,i=1){let s;this.gest++;for(const a of e){const r=this.tileAt(a.cell);if(!r)continue;const o=this.lv.pieces[r.id],l=this.board.at(a.cell,a.dir,a.dist),c=r.q[r.q.length-1],h=c?c.x+c.ox:this.cx(a.cell),u=c?c.z+c.oz:this.cz(a.cell),d=h+mi[a.dir]*a.dist,f=u+gi[a.dir]*a.dist;r.q.push({x:d,z:f,ox:this.cx(l)-d,oz:this.cz(l)-f,sx:h,sz:u,ice:!!o.ice,flip:!!o.flip,v:0,snd:i,n:++this.seq,g:this.gest}),r.cell=l,r.seq=this.seq,r.dir=a.dir,r.held=!1,s=r,this.activeBlank=a.cell,r.hx=r.hz=r.hox=r.hoz=0}this.clearHint(),this.turnT=-1,this.commit(t,s)}showFuse(){this.burnT=0,this.stage.invalidate()}showTurn(){this.turnT=0,this.stage.invalidate()}commit(e,t){this.burnT=-1,this.burnt=0,this.state=e;for(const i of this.tiles){i.v=e.c[i.cell];const s=!!(i.v&xt);!s||!t?(i.flag=s,i.wait=null):!i.flag&&!i.wait&&(i.wait={by:t,d:0})}this.refresh(!1),this.stage.invalidate(!0)}setState(e,t=!1){this.turnT=-1,this.seq++,this.gest++;const i=new Map(this.tiles.map(s=>[s.id,s]));this.drag=null,this.clearLast();for(const s of this.balls)s.mesh.position.copy(s.home),s.t=-1;for(let s=0;s<this.board.n;s++)if(e.c[s]<Oe){const a=i.get(e.c[s]&Ne),r=a.cell!==s;a.cell=s,a.held=!1,a.hx=a.hz=a.hox=a.hoz=0;const o=!(e.c[s]&Ji);t?(a.q.length=0,a.x=this.cx(s),a.z=this.cz(s),a.vx=a.vz=0,o!==a.faceUp&&(a.faceUp=o,this.swapFaces(a))):r?(a.q.some(l=>l.flip)&&a.q.filter(c=>c.flip).length%2&&(a.faceUp=!a.faceUp,this.swapFaces(a)),a.q=[{x:this.cx(s),z:this.cz(s),ox:0,oz:0,sx:a.x,sz:a.z,ice:!1,flip:o!==a.faceUp,v:0,snd:.35,n:a.q[0]?.n??this.seq,g:this.gest}],a.seq=this.seq):(a.q.filter(l=>l.flip).length%2?!a.faceUp:a.faceUp)!==o&&(a.faceUp=!a.faceUp,this.swapFaces(a))}this.clearHint(),this.activeBlank=e.c[this.activeBlank]===Dt?this.activeBlank:e.c.lastIndexOf(Dt),this.commit(e)}refresh(e){const t=this.state;for(const i of this.tiles){const s=this.lv.pieces[i.id];if(e&&(i.glow=0),s.lock&&!(i.v&xt)&&(i.bandK=Math.max(i.bandK,1)),i.fuse){const a=i.flag;this.drawFuse(i,Math.max(0,s.fuse-t.t-Math.round(this.burnt)),s.fuse,a)}}if(this.lv.tracks){const i=new Set;for(const s of this.lv.tracks)for(const a of this.board.trace(t.c,s).cells)i.add(a);for(const s of this.tiles)s.rail=i.has(s.cell)?1:0}this.cursorOn&&!this.sel&&this.placeCursor()}pointerDown(e,t,i){if(!this.enabled||this.drag)return!1;if(this.sel){const c=this.stage.pick(e,t,St);if(!c)return!1;const h=Math.round(c.x+(this.w-1)/2),u=Math.round(c.z+(this.h-1)/2);return h<0||u<0||h>=this.w||u>=this.h?!1:(this.selOk(u*this.w+h),!0)}const s=this.stage.pick(e,t,St);if(!s)return!1;const a=Math.round(s.x+(this.w-1)/2),r=Math.round(s.z+(this.h-1)/2);if(a<0||r<0||a>=this.w||r>=this.h)return!1;const o=this.tileAt(r*this.w+a);if(!o)return!1;const l=performance.now();return this.drag={tile:o,id:i,sx:s.x,sz:s.z,px:s.x,pz:s.z,axis:-1,moved:0,t:l,vel:0,lp:0,lt:l,off:0},this.showCursor(!1),this.ev.onGrab(),this.stage.invalidate(),!0}room(e,t){const i=[],s=this.state.c;let a=0,r=e,o=0;for(let l=0;l<12&&(r=this.board.nb[r*4+t],!(r<0||r===e||s[r]===Oe));l++){if(s[r]===Dt){a++,o=a;continue}if(!this.board.movable(s[r]))break;i.push({t:this.tileAt(r),slack:a})}return{max:o,ahead:i.filter(l=>l.slack<o)}}pointerMove(e,t,i){const s=this.drag;if(!s||s.id!==i)return;if(!this.enabled){this.cancelDrag();return}const a=this.stage.pick(e,t,St);if(!a)return;s.px=a.x,s.pz=a.z;const r=a.x-s.sx,o=a.z-s.sz;s.moved=Math.max(s.moved,Math.hypot(r,o));const l=this.state.c;if(!this.board.movable(l[s.tile.cell])){s.moved>.12&&(s.tile.hx=na(r*.05,.02),s.tile.hz=na(o*.05,.02),s.tile.held=!0),this.stage.invalidate();return}if(s.axis<0||Math.abs(s.off)<.06){if(Math.hypot(r,o)<.035)return;const c=this.room(s.tile.cell,0).max+this.room(s.tile.cell,2).max>0,h=this.room(s.tile.cell,1).max+this.room(s.tile.cell,3).max>0,d=Math.abs(r)>=Math.abs(o)?c?0:h&&Math.abs(o)>.12?1:0:h?1:c&&Math.abs(r)>.12?0:1;d!==s.axis&&(this.releaseHeld(),s.axis=d)}this.applyDrag()}releaseHeld(){for(const e of this.tiles)if(e.held){const t=Math.hypot(e.hx,e.hz);t>.03&&(e.hox||e.hoz||this.lv.pieces[e.id].flip)&&(e.back={d0:t,k:Math.min(1,t),dir:e.dir,ox:e.hox,oz:e.hoz}),e.x+=e.hx,e.z+=e.hz,e.held=!1,e.hx=e.hz=0,e.hox=e.hoz=0,e.q.length||e.q.push({x:this.cx(e.cell),z:this.cz(e.cell),ox:0,oz:0,sx:e.x,sz:e.z,ice:!1,flip:!1,v:0,snd:0,n:++this.seq,g:this.gest})}}settle(e){const t=e.q.splice(0);t.filter(s=>s.flip).length%2&&(e.faceUp=!e.faceUp,this.swapFaces(e));const i=t.filter(s=>s.snd);if(i.length){for(const s of i)s.flip&&this.ev.onLand("flip",.4,e.v,e.cell),(s.ox||s.oz)&&this.ev.onLand("gate",.6,e.v,e.cell);this.ev.onLand("hit",.3,e.v,e.cell),this.lv.pieces[e.id].home&&this.board.isHome(e.cell,e.v)&&(e.glow=Math.max(e.glow,.75),this.ev.onLand("home",.4,e.v,e.cell))}}cancelDrag(){this.drag&&(this.drag=null,this.releaseHeld(),this.stage.invalidate(!0))}applyDrag(){const e=this.drag,t=e.axis===0;let i=t?e.px-e.sx:e.pz-e.sz;const s=t?i>=0?0:2:i>=0?1:3,a=i>=0?1:-1,r=Math.abs(i),{max:o,ahead:l}=this.room(e.tile.cell,s),c=performance.now(),h=r<=o?r:o+.05*(1-Math.exp(-(r-o)*1.6))*(o?.5:1);if(c>e.lt){const p=(i-e.lp)/((c-e.lt)/1e3);e.vel=e.vel*.55+p*.45,e.lp=i,e.lt=c}const u=new Set,d=(p,x)=>{u.add(p),p.held||(p.held=!0,p.vx=p.vz=0,this.settle(p),p.x=this.cx(p.cell),p.z=this.cz(p.cell)),p.hx=t?a*x:0,p.hz=t?0:a*x,p.dir=s,this.twinFor(p,s,x)},f=Math.abs(h-Math.abs(e.off));d(e.tile,h);for(const p of l)h>p.slack&&d(p.t,h-p.slack);for(const p of this.tiles)p.held&&!u.has(p)&&(p.held=!1,p.hx=p.hz=0,p.x=this.cx(p.cell),p.z=this.cz(p.cell),p.twin&&(p.twin.visible=!1));if(this.slideSmooth=Math.max(this.slideSmooth,Math.min(1,f*7)),e.off=a*h,this.stage.invalidate(!0),o>0){const p=this.lv.pieces[e.tile.id].ice||l.some(x=>h>x.slack&&this.lv.pieces[x.t.id].ice);(h>=o-.012||p&&h>.4)&&this.commitDrag(s,p?Math.max(1,Math.round(h)):o,!0)}}twinFor(e,t,i){if(!e.twin)return;const s=Math.ceil(i-.001);if(s<1){e.hox=e.hoz=0;return}const a=this.board.at(e.cell,t,s);if(a<0){e.hox=e.hoz=0;return}e.hox=this.cx(a)-(this.cx(e.cell)+mi[t]*s),e.hoz=this.cz(a)-(this.cz(e.cell)+gi[t]*s)}commitDrag(e,t,i){const s=this.drag,{ahead:a}=this.room(s.tile.cell,e),r=[{t:s.tile,slack:0},...a].filter(u=>t>u.slack).reverse(),o=r.map(u=>({cell:u.t.cell,dir:e,dist:t-u.slack})),l=r.map(u=>({t:u.t,hx:u.t.hx,hz:u.t.hz})),c=na(s.vel,16),h=s.tile;this.ev.onMoves(o);for(const u of l)u.t.x=u.t.q.length?u.t.q[u.t.q.length-1].sx+u.hx:u.t.x,u.t.z=u.t.q.length?u.t.q[u.t.q.length-1].sz+u.hz:u.t.z,u.t.held=!1,u.t.hx=u.t.hz=0,e===0||e===2?u.t.vx=c:u.t.vz=c;this.drag===s&&(i&&this.enabled&&!this.lv.pieces[h.id].ice?(s.sx=s.px,s.sz=s.pz,s.off=0,s.axis=-1,s.lp=0,s.vel=0,s.moved=1):this.drag=null)}pointerUp(e,t=!1){const i=this.drag;if(!i||i.id!==e)return;if(!this.enabled){this.cancelDrag();return}const s=i.tile,a=this.state.c;if(!t&&i.moved<.1&&performance.now()-i.t<600){this.drag=null,this.releaseHeld(),this.tap(s.cell,i.px-this.cx(s.cell),i.pz-this.cz(s.cell));return}if(!this.board.movable(a[s.cell])){this.drag=null,this.releaseHeld(),i.moved>.2&&(this.ev.onBlocked(s.cell),this.shake(s.cell));return}if(i.axis>=0&&!t){performance.now()-i.lt>90&&(i.vel=0);const r=i.off,o=i.axis===0?r>=0?0:2:r>=0?1:3,{max:l}=this.room(s.cell,o),c=i.vel*Math.sign(r||1),h=Math.abs(r)+c*.07,u=Math.min(l,Math.max(h>.34?1:0,Math.round(h)));if(u>0&&!(c<-2.5)){this.commitDrag(o,u,!1),this.drag=null;return}!l&&i.moved>.25&&this.ev.onBlocked(s.cell)}this.drag=null,this.releaseHeld(),this.stage.invalidate(!0)}get dragging(){return!!this.drag}tap(e,t=0,i=0){if(!this.enabled)return;let s=null;for(let a=0;a<4;a++){const r=wv(this.board,this.state.c,e,a);if(!r)continue;const o=r.length*10-(mi[a]*t+gi[a]*i)*4;(!s||o<s.s)&&(s={run:r,dir:a,s:o})}if(!s){this.shake(e),this.ev.onBlocked(e);return}this.ev.onMoves(s.run.map(a=>({cell:a,dir:s.dir,dist:1})))}arrow(e){if(!this.enabled||this.activeBlank<0)return!1;this.showCursor(!0);const t=this.state.c;let i=this.activeBlank,s=0;for(;;){if(i=this.board.nb[i*4+Yi(e)],s++,i<0||s>8||t[i]===Oe)return this.bump(e),!1;if(t[i]!==Dt)break}return this.board.movable(t[i])?(this.ev.onMoves([{cell:i,dir:e,dist:s}]),!0):(this.shake(i),this.ev.onBlocked(i),!1)}bump(e){const t=this.cursor;t.position.x+=mi[e]*.05,t.position.z+=gi[e]*.05,this.ev.onBlocked(this.activeBlank),this.stage.invalidate(),setTimeout(()=>this.placeCursor(),70)}nextBlank(){const e=[];return this.state.c.forEach((t,i)=>{t===Dt&&e.push(i)}),this.showCursor(!0),e.length<2?!1:(this.activeBlank=e[(e.indexOf(this.activeBlank)+1)%e.length],this.placeCursor(),!0)}showCursor(e){this.cursorOn=e,this.cursor.visible=e,e&&this.placeCursor(),this.stage.invalidate()}placeCursor(){this.activeBlank>=0&&this.cursor.position.set(this.cx(this.activeBlank),.012,this.cz(this.activeBlank)),this.stage.invalidate()}shake(e){const t=this.tileAt(e);t&&(t.shake=1,this.stage.invalidate())}showHint(e,t=!1){this.clearHint(),this.hintOf={m:e,ghost:t};const i=new ui(.9,.9);i.rotateX(-Math.PI/2);const s=new Xi({map:t?Iv():Lv(),transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,color:t?16777215:new Re(this.theme.accent).lerp(new Re(16777215),.45)}),a=new Qe(i,s);a.renderOrder=11,t||(a.rotation.y=[0,-Math.PI/2,Math.PI,Math.PI/2][e.dir]);const r=new B(this.cx(e.cell),St+.05,this.cz(e.cell)),o=r.clone().add(new B(mi[e.dir]*e.dist,0,gi[e.dir]*e.dist));if(!t){r.x+=mi[e.dir]*.42,r.z+=gi[e.dir]*.42,o.set(r.x+mi[e.dir]*.26,r.y,r.z+gi[e.dir]*.26);const l=this.board.at(e.cell,e.dir,e.dist);if(l>=0){const c=new Qe(i,new Xi({map:Pv(),transparent:!0,depthWrite:!1,toneMapped:!1,color:s.color}));c.position.set(this.cx(l),.02,this.cz(l)),c.renderOrder=10,this.root.add(c),this.land=c}}a.position.copy(r),this.root.add(a),this.hint={mesh:a,a:r,b:o,t:0,ghost:t},this.stage.invalidate()}hintVisible(e){this.hint&&(this.hint.mesh.visible=e,this.land&&(this.land.visible=e),this.stage.invalidate())}clearHint(){this.hintOf=null,this.land&&(this.root.remove(this.land),this.land.material.dispose(),this.land=null),this.hint&&(this.root.remove(this.hint.mesh),this.hint.mesh.geometry.dispose(),this.hint.mesh.material.dispose(),this.hint=null)}addLast(){if(!this.opts.pic||this.lastBits.length)return;const e=Math.max(0,this.lv.pieces.findIndex(t=>!t.ice&&!t.fuse&&!t.flip&&!t.lock&&!t.bolt));for(let t=0;t<this.board.n;t++)if(this.state.c[t]===Dt){const i=this.tileMaterial(e);i.u.uOff.value.set(this.cx(t),this.cz(t));const s=new Qe(Bh(),i);s.castShadow=s.receiveShadow=!0,s.visible=!1,this.root.add(s),this.lastBits.push({mesh:s,mat:i,cell:t,in:!1})}}dropLast(e){this.lastBits.forEach((t,i)=>{const s=Vi((e-.12-i*.1)/.3);if(t.mesh.visible=s>0,t.mesh.position.set(this.cx(t.cell),St/2+.004+1.5*(1-s*s),this.cz(t.cell)),s>=1&&!t.in){t.in=!0;const a=this.tiles.find(r=>!this.lv.pieces[r.id].ice)||this.tiles[0];this.ev.onLand("hit",.9,a.v,t.cell),this.stage.reduced||(this.stage.kick.y-=.8)}})}clearLast(){for(const e of this.lastBits)this.root.remove(e.mesh),e.mat.dispose();this.lastBits=[]}celebrate(){return this.clearHint(),this.showCursor(!1),this.addLast(),this.stage.reduced&&this.dropLast(9),new Promise(e=>{this.wave=0,this.waveDone=e;for(const[t,i]of this.balls.entries()){const s=this.lv.tracks[t],a=this.board.trace(this.state.c,s).cells,r=[i.mesh.position.clone()];let o=s.from[1];const l=(c,h,u)=>new B(this.cx(c)+h,St+.15,this.cz(c)+u);a.forEach((c,h)=>{const u=a[h+1],d=u===void 0?s.to[1]:[0,1,2,3].find(g=>this.board.grid[c*4+g]===u)??Yi(o),f=[mi[o]/2,gi[o]/2],p=[mi[d]/2,gi[d]/2],x=d!==Yi(o);for(let g=h?1:0;g<=8;g++){const m=g/8,b=m*Math.PI/2,y=1-Math.sin(b),_=1-Math.cos(b);r.push(x?l(c,f[0]*y+p[0]*_,f[1]*y+p[1]*_):l(c,f[0]*(1-2*m),f[1]*(1-2*m)))}o=Yi(d)}),r.push(new B(this.cx(s.to[0])+mi[s.to[1]]*.75,wi+.2,this.cz(s.to[0])+gi[s.to[1]]*.75)),i.path=new ku(r,!1,"catmullrom",.5).getSpacedPoints(160),i.t=0}this.stage.reduced||this.burst(),this.stage.invalidate(!0)})}skipCelebration(){if(this.waveDone){this.grand=1,this.dropLast(9),this.stage.invalidate(!0);const e=this.waveDone;this.waveDone=null,this.wave=-1;for(const t of this.balls)t.t>=0&&t.path.length&&(t.mesh.position.copy(t.path[t.path.length-1]),t.t=-1);for(const t of this.tiles)t.hop=0;e()}}burst(e=90){const t=this.dust.geometry.attributes.position;for(let i=0;i<e;i++)t.setXYZ(i,(Math.random()-.5)*this.w,.35,(Math.random()-.5)*this.h),this.dustV[i*3]=(Math.random()-.5)*1.6,this.dustV[i*3+1]=1.2+Math.random()*2.8,this.dustV[i*3+2]=(Math.random()-.5)*1.6;t.needsUpdate=!0,this.dust.visible=!0,this.dustLife=1}setStreak(e){this.streak=e}pulse(e,t=1){const i=this.tileAt(e);i&&(i.glow=Math.max(i.glow,t),this.stage.invalidate())}burn(){for(const e of this.tiles)e.fuse&&!(e.v&xt)&&(e.shake=1.6,this.lv.pieces[e.id].fuse-this.state.t>0&&(e.glow=2));this.stage.reduced||this.burst(60)}step(e,t){const i=e.q[0],s=Math.abs(i.x-e.x)>Math.abs(i.z-e.z)?!0:Math.abs(i.x-i.sx)>Math.abs(i.z-i.sz),a=e.q.length>1,r=(i.ice?26:38)*(1+.5*Math.min(6,this.gest-i.g)),o=.92,l=e.x,c=e.z,h=i.ice?13:30;e.vx+=(r*r*(i.x-e.x)-2*o*r*e.vx)*t,e.vz+=(r*r*(i.z-e.z)-2*o*r*e.vz)*t,e.vx=na(e.vx,h),e.vz=na(e.vz,h);let u=e.x+e.vx*t,d=e.z+e.vz*t;if(!i.ox&&!i.oz){for(const g of this.tiles)if(g!==e&&g.q.length&&g.q[0].n<i.n)for(let m=-1;m<g.q.length&&(m<0||g.q[m].n<i.n);m++){const b=m<0?g.x:g.q[m].x+g.q[m].ox,y=m<0?g.z:g.q[m].z+g.q[m].oz,_=u-b,R=d-y;if(!(Math.abs(_)>=Fn||Math.abs(R)>=Fn))if(s){if(Math.abs(_)>=Math.abs(l-b))continue;const w=b+(Math.sign(l-b)||-1)*Fn;u=Math.abs(l-b)<Fn?l:w,e.vx=m<0&&u===w?g.vx:0}else{if(Math.abs(R)>=Math.abs(c-y))continue;const w=y+(Math.sign(c-y)||-1)*Fn;d=Math.abs(c-y)<Fn?c:w,e.vz=m<0&&d===w?g.vz:0}}}e.x=u,e.z=d;const f=Math.hypot(e.vx,e.vz);i.v=Math.max(i.v,f);const p=s?(i.x-e.x)*Math.sign(i.x-i.sx||1):(i.z-e.z)*Math.sign(i.z-i.sz||1),x=Math.abs(i.x-e.x)+Math.abs(i.z-e.z);if((a?x<.14:x<.008||p<0&&f>.4||x<.02&&f<.5)&&(e.q.shift(),e.x=i.x+i.ox,e.z=i.z+i.oz,e.q.length||(e.vx=e.vz=0),i.flip&&(e.faceUp=!e.faceUp,this.swapFaces(e),i.snd&&this.ev.onLand("flip",.6,e.v,e.cell)),i.snd)){const g=Math.hypot(i.x-i.sx,i.z-i.sz),m=Math.min(1,.25+i.v/26)*i.snd*(i.ice?.5+.35*g:1);if(this.ev.onLand("hit",m,e.v,e.cell),(i.ox||i.oz)&&this.ev.onLand("gate",.8,e.v,e.cell),!this.stage.reduced){const b=m*1.1;s?this.stage.kick.x+=Math.sign(i.x-i.sx)*-b:this.stage.kick.y+=Math.sign(i.z-i.sz)*-b}!e.q.length&&this.lv.pieces[e.id].home&&this.board.isHome(e.cell,e.v)&&(e.glow=Math.max(e.glow,.75+Math.min(1.2,this.streak*.12)),e.vy=-.5,this.ev.onLand("home",m,e.v,e.cell))}}put(e){const[t,i]=od(e);if(this.root.position.x=t,this.root.position.z=i,this.lv.gates?.length)for(const s of this.tiles)s.mat.u.uPos.value.set(t,i),s.twinMat?.u.uPos.value.set(t,i);for(const s of this.lastBits)s.mat.u.uPos.value.set(t,i);this.floorMat.u.uPos.value.set(t,i),this.table.material.u.uPos.value.set(t,i)}ember(e){this.trim.u.uRim.value.setRGB(3.4*e,.75*e,.12*e),this.stage.invalidate()}get newCloth(){return this.cloth>0}enter(){this.stage.reduced||(this.fresh&&(this.cloth=.001,this.table.material.u.uWipe.value=11),this.slideX=9,this.slideTo=0,this.put(9),this.stage.invalidate(!0))}leave(){if(this.enabled=!1,this.drag=null,this.table.position.y-=.006,this.stage.reduced){this.dispose();return}this.slideTo=-11.5,this.slideDone=()=>this.dispose(),this.stage.invalidate(!0)}select(e,t=!0){if(!e){this.sel=null,this.cursor.position.y=.012,this.showCursor(!1);return}const i=this.tiles[Math.floor(this.tiles.length/2)].cell;this.sel={cell:i,cb:e},t?this.selMark():this.showCursor(!1)}get selecting(){return!!this.sel}selMark(){const e=this.sel;this.cursorOn=!0,this.cursor.visible=!0,this.cursor.position.set(this.cx(e.cell),St+.03,this.cz(e.cell)),this.stage.invalidate()}selMove(e){const t=this.sel;if(!t)return;let i=this.board.grid[t.cell*4+e];for(;i>=0&&!this.tileAt(i);)i=this.board.grid[i*4+e];i>=0&&(t.cell=i,this.selMark())}selOk(e=this.sel?.cell??-1){const t=this.sel;t&&this.tileAt(e)&&t.cb(e)}mark(e){const t=this.tileAt(e);t&&(t.glow=2.4,t.shake=.5,this.sel&&(this.sel.cell=e,this.selMark()),this.stage.invalidate())}adopt(e,t){this.lv=e,this.board=new fi(e);const i=new Set;for(const s of t.c)s<Oe&&i.add(s&Ne);for(let s=this.tiles.length-1;s>=0;s--)if(!i.has(this.tiles[s].id)){const a=this.tiles[s];this.tiles.splice(s,1);const r=a.mesh;let o=0;const l=this.stage.add(c=>(o+=c*2.6,r.position.y+=c*5,r.scale.setScalar(Math.max(.01,1-o)),this.stage.invalidate(!0),o>=1?(this.root.remove(r),l(),!1):!0))}this.floorMat.u.uTiles.value.forEach(s=>s.set(99,99)),this.setState(t),this.drag=null}dispose(){this.gone||(this.gone=!0,this.stage.scene.remove(this.table),this.stop(),this.clearHint(),this.stage.scene.remove(this.root),this.disposables.forEach(e=>e.dispose()),this.atlas.dispose(),this.ev.onSlide(0),this.stage.baker.trim())}}const na=(n,e)=>Math.max(-e,Math.min(e,n)),Vi=n=>Math.max(0,Math.min(1,n));let Ev=null;const Bh=()=>Ev||(Ev=Gn(Fn,Fn,St,.105,.045));function Br(n){const e=n.attributes.position;n.computeBoundingBox();const t=n.boundingBox,i=[],s=[],a=[];for(let r=0;r<e.count;r++)i.push((e.getX(r)-t.min.x)/(t.max.x-t.min.x),(e.getZ(r)-t.min.z)/(t.max.z-t.min.z)),s.push(e.getX(r),e.getZ(r)),a.push(0);n.setAttribute("at",new et(i,2)),n.setAttribute("slab",new et(s,2)),n.setAttribute("side",new et(a,1))}function Av(){const n=new Bu;return n.absarc(0,.035,.045,-.35*Math.PI,1.35*Math.PI,!1),n.lineTo(-.045,-.085),n.lineTo(.045,-.085),n.closePath(),n}const Gh=new Map;function Fa(n,e,t,i){let s=Gh.get(n);if(!s){const a=document.createElement("canvas");a.width=e,a.height=t,i(a.getContext("2d")),s=new an(a),Gh.set(n,s)}return s}const Rv=()=>Fa("dot",64,64,n=>{const e=n.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#fff"),e.addColorStop(.35,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,64,64)}),Cv=()=>Fa("mouth",256,80,n=>{n.fillStyle="#fff",n.beginPath(),n.roundRect(4,4,248,76,[26,26,0,0]),n.fill(),n.fillStyle="#02030a",n.filter="blur(5px)",n.beginPath(),n.roundRect(20,18,216,80,[18,18,0,0]),n.fill()}),Lv=()=>Fa("arrow",256,256,n=>{n.lineCap=n.lineJoin="round";const e=()=>{n.beginPath(),n.moveTo(62,128),n.lineTo(186,128),n.moveTo(138,76),n.lineTo(190,128),n.lineTo(138,180),n.stroke()};n.shadowColor="rgba(0,0,0,.6)",n.shadowBlur=10,n.strokeStyle="#1a0f08",n.lineWidth=48,e(),n.shadowBlur=0,n.strokeStyle="#fff",n.lineWidth=28,e()}),Pv=()=>Fa("land",256,256,n=>{n.lineWidth=11,n.strokeStyle="#fff",n.lineCap="round",n.setLineDash([30,24]),n.beginPath(),n.roundRect(26,26,204,204,30),n.stroke()}),Iv=()=>Fa("touch",256,256,n=>{const e=n.createRadialGradient(128,128,0,128,128,84);e.addColorStop(0,"rgba(255,255,255,.95)"),e.addColorStop(.45,"rgba(255,255,255,.75)"),e.addColorStop(.7,"rgba(255,255,255,.22)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,256,256),n.strokeStyle="rgba(255,255,255,.95)",n.lineWidth=7,n.beginPath(),n.arc(128,128,78,0,7),n.stroke()}),Gr={undo:'<path d="M9 6 4.5 10.5 9 15"/><path d="M5 10.5h9a5 5 0 0 1 0 10h-3"/>',restart:'<path d="M19.5 12a7.5 7.5 0 1 1-2.4-5.5"/><path d="M19.8 3.4v4.4h-4.4"/>',hint:'<path d="M8.6 15.4a6 6 0 1 1 6.8 0c-.8.6-1 1.2-1 2.1H9.6c0-.9-.2-1.5-1-2.1Z"/><path d="M10 20.8h4"/>',pause:'<path d="M8.5 5v14M15.5 5v14"/>',back:'<path d="m9.5 5 7 7-7 7"/>',next:'<path d="m14.5 5-7 7 7 7"/>',play:'<path d="M17.5 12 7.5 5.5v13Z"/>',trade:'<rect x="3" y="8.5" width="7" height="7" rx="1.4"/><rect x="14" y="8.5" width="7" height="7" rx="1.4"/><path d="M7 5.2c3-2.200 7-2.200 10 0M17 18.8c-3 2.200-7 2.200-10 0"/>',hold:'<circle cx="12" cy="12" r="8.5"/><path d="M9.8 8.8v6.4M14.2 8.8v6.4"/>',bell:'<path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 1.500h-15Z"/><path d="M10 20.800h4"/>',share:'<path d="M12 14.5V4M8 7.5 12 3.8l4 3.7"/><path d="M7.5 11H6v9h12v-9h-1.5"/>',home:'<path d="M4 11.5 12 4.5l8 7"/><path d="M6.2 10v9.5h11.6V10"/>',grid:'<path d="M4.5 4.5h6v6h-6zM13.5 4.5h6v6h-6zM4.5 13.5h6v6h-6z"/>',gear:'<path d="M4 7h9M18 7h2M4 17h2M11 17h9"/><circle cx="15.5" cy="7" r="2.5"/><circle cx="8.5" cy="17" r="2.5"/>',picture:'<rect x="3.5" y="5" width="17" height="14" rx="2"/><circle cx="9" cy="10" r="1.7"/><path d="m4 17 5-3.5 3 2 4-4.5 4 4"/>',star:'<path d="m12 3.6 2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.800l5.900-.8Z"/>',lock:'<rect x="5.5" y="10.5" width="13" height="9.5" rx="2"/><path d="M8.5 10.500V8a3.5 3.5 0 0 1 7 0v2.5"/>',check:'<path d="m5 12.5 4.5 4.500L19 7.5"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',sound:'<path d="M4.5 9.500v5h3.500l4.5 4v-13l-4.5 4Z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.500a8 8 0 0 1 0 11"/>',music:'<path d="M9 17.500V6l10-2v11.5"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="15.5" r="2.5"/>',trophy:'<path d="M7.5 4.500h9v5a4.5 4.5 0 0 1-9 0Z"/><path d="M7.5 6H4.500c0 3 1 4.5 3.300 5M16.5 6h3c0 3-1 4.5-3.300 5M12 14v3.500M8.5 20h7"/>',swap:'<path d="M4 8.500h13M13.5 5 17 8.5 13.5 12M20 15.500H7M10.5 12 7 15.500l3.5 3.5"/>',lift:'<path d="M8 3.500v6l4 3.5 4-3.500v-6"/><path d="M12 13v3"/><rect x="8" y="16" width="8" height="4.5" rx="1"/>',snow:'<path d="M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9"/><path d="m9.5 4.5 2.5 2 2.5-2M9.5 19.500l2.5-2 2.5 2"/>',compass:'<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/>',bolt:'<path d="M13 3 5.5 13.500H11L10.5 21 18.5 10H13Z"/>',row:'<rect x="3.5" y="9" width="17" height="6" rx="1.5"/><path d="M9.200 9v6M14.800 9v6"/>',col:'<rect x="9" y="3.5" width="6" height="17" rx="1.5"/><path d="M9 9.200h6M9 14.800h6"/>',corner:'<path d="M5 19V6.500A1.5 1.5 0 0 1 6.5 5H19"/><rect x="8.5" y="8.5" width="5.5" height="5.5" rx="1"/>',wind:'<path d="M3.5 9h10a2.700 2.700 0 1 0-2.6-3.500M3.5 13h14a2.700 2.700 0 1 1-2.6 3.500M3.5 17h7"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5.300l3.300 2"/>',tank:'<path d="M7 3.500h10M7 20.500h10M8 3.500c0 5 8 5.5 8 8.500s-8 3.5-8 8.500M16 3.500c0 5-8 5.5-8 8.500s8 3.5 8 8.5"/>',eye:'<path d="M3 12c2.5-4.300 5.5-6.300 9-6.300s6.5 2 9 6.300c-2.5 4.300-5.5 6.300-9 6.300S5.5 16.300 3 12Z"/><circle cx="12" cy="12" r="2.800"/>',heart:'<path d="M12 20C6 16 3.5 12.800 3.5 9.300A4.400 4.400 0 0 1 12 7.500a4.400 4.400 0 0 1 8.5 1.800C20.5 12.800 18 16 12 20Z"/>',train:'<rect x="3.5" y="8" width="7" height="8" rx="1.5"/><rect x="13.5" y="8" width="7" height="8" rx="1.5"/><path d="M10.5 12h3M3.5 19.500h17"/>',wave:'<path d="M3 12h3l2.5-6 4 12 3-8 1.5 2H21"/>',percent:'<path d="m18 6-12 12"/><circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/>',flag:'<path d="M6 21V4M6 4.500h12l-2.5 4 2.5 4H6"/>',rope:'<path d="M12 3v8M12 11c-3 0-3 4 0 4s3 4 0 6"/><path d="M7 6.5 12 9l5-2.5"/>',gap:'<rect x="4" y="4" width="6.5" height="6.5" rx="1.200"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.200" stroke-dasharray="2.200 2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.200" stroke-dasharray="2.200 2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.200"/>',joker:'<rect x="5" y="3.5" width="14" height="17" rx="2.5"/><path d="m12 8 1.200 2.5 2.700.4-2 1.900.5 2.700-2.400-1.300-2.400 1.300.5-2.700-2-1.900 2.700-.4Z"/>',steps:'<path d="M4 19h4v-4.500h4V10h4V5.500h4"/>',gate:'<path d="M5 20V9a7 7 0 0 1 14 0v11"/><path d="M9 14h7M13 11l3 3-3 3"/>',cup:'<path d="M5 9h11.500v5.500a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5ZM16.5 10.500H18a2.5 2.5 0 0 1 0 5h-1.700M8.5 3.500v2.500M12.5 3.500v2.5"/>',magnet:'<path d="M6 4.500v8a6 6 0 0 0 12 0v-8h-4v8a2 2 0 0 1-4 0v-8ZM6 8h4M14 8h4"/>',skate:'<path d="M7 4v8.500h9.500a3 3 0 0 1 3 3H5.500V4M4 20h15a2 2 0 0 0 2-2M8.5 15.500V20M16 15.500V20"/>',key:'<circle cx="8" cy="8" r="4"/><path d="m11 11 8.5 8.500M16 16l2.5-2.500M13.5 13.500l2-2"/>',flame:'<path d="M12 21c-4 0-6.5-2.5-6.5-6 0-4.5 4-5.5 4-11 4 1.5 5 5 4.5 7 1-.3 1.800-1.300 2-2.5 1.5 1.700 2.5 4 2.5 6.5 0 3.5-2.5 6-6.5 6Z"/>',ring:'<rect x="4.5" y="4.5" width="15" height="15" rx="3"/><rect x="8.5" y="8.5" width="7" height="7" rx="1.200"/>',arrow:'<path d="M20 12H5M11 5.5 4.5 12l6.5 6.5"/>',dice:'<rect x="4" y="4" width="16" height="16" rx="3.5"/><path d="M8.5 8.500h.01M15.5 8.500h.01M12 12h.01M8.5 15.500h.01M15.5 15.500h.01" stroke-width="2.6"/>',cascade:'<path d="M4 5.500h9M7 10h9M10 14.500h9M5 19.500h14"/>',shield:'<path d="M12 3.5 5 6v5.500c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6Z"/>',chain:'<rect x="3.5" y="8.5" width="9" height="7" rx="3.5"/><rect x="11.5" y="8.5" width="9" height="7" rx="3.5"/>',cards:'<rect x="4" y="6" width="9" height="13" rx="1.800"/><path d="m13 5.5 6.5 2-3.5 12-3-1"/>',two:'<path d="M8.5 9.500a3.5 3.5 0 1 1 6.5 1.900L8.5 19H16"/>',calendar:'<rect x="4" y="5.5" width="16" height="14.5" rx="2"/><path d="M4 10h16M8.5 3.500v4M15.5 3.500v4"/>',leaf:'<path d="M5 19C4 10 9 5 20 4.5 20 15 15 20 7.5 17M5 20c1-5 4-8.5 9-10.5"/>',path:'<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>',box:'<path d="M4 8.5 12 4.500l8 4v7.500l-8 4-8-4ZM4 8.500l8 4 8-4M12 12.500V20"/>',full:'<path d="M4.5 9V4.500H9M15 4.500h4.500V9M19.5 15v4.500H15M9 19.500H4.500V15"/>',ghost:'<path d="M5.5 20V11a6.5 6.5 0 0 1 13 0v9l-2.200-1.800L14 20l-2-1.800L10 20l-2.300-1.800ZM9.5 11h.01M14.5 11h.01"/>',download:'<path d="M12 4v11M7.5 11l4.5 4.5 4.5-4.500M5 20h14"/>',exit:'<path d="M14 4.500H6v15h8M10.5 12H20M16.5 8.5 20 12l-3.5 3.5"/>'},Rt=(n,e="")=>`<svg class="i ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Gr[n]||Gr.star}</svg>`,Nv=n=>Gr[n]||Gr.star;function sa(n,e,t,i,s,a=1.9){const r=/^(\d)x(\d)$/.exec(e);if(r){const[l,c]=[+r[1],+r[2]],h=s/4.2,u=t-l*h/2,d=i-c*h/2;n.beginPath();for(let f=0;f<c;f++)for(let p=0;p<l;p++)(p<l-1||f<c-1)&&n.roundRect(u+(p+.16)*h,d+(f+.16)*h,h*.68,h*.68,h*.12);n.fill();return}const o=Nv(e);n.save(),n.translate(t-s/2,i-s/2),n.scale(s/24,s/24),n.lineWidth=a,n.lineCap=n.lineJoin="round";for(const l of o.matchAll(/<(path|circle|rect)([^>]*)>/g)){const c=u=>(new RegExp(`\\b${u}="([^"]+)"`).exec(l[2])||[])[1],h=new Path2D(l[1]==="path"?c("d"):void 0);l[1]==="circle"&&h.arc(+c("cx"),+c("cy"),+c("r"),0,7),l[1]==="rect"&&h.roundRect(+c("x"),+c("y"),+c("width"),+c("height"),+(c("rx")||0)),n.stroke(h),e==="play"&&n.fill(h)}n.restore()}function Hh(n,e,t,i){n.beginPath();for(let s=0;s<10;s++){const a=-Math.PI/2+s*Math.PI/5,r=s%2?i*.44:i;n.lineTo(e+Math.cos(a)*r,t+Math.sin(a)*r)}n.closePath()}class Ls{constructor(e,t,i,s,a,r,o,l={}){this.stage=e,this.theme=t,this.cols=i,this.rows=s,this.host=r,this.root=new os,this.x=0,this.to=0,this.gone=null,this.chosen="",this.items=[],this.disp=[],this.t=0,this.tick=v=>{let M=!1;if(this.t+=v,Math.abs(this.to-this.x)>.004){if(this.put(this.x+(this.to-this.x)*(1-Math.exp(-v*(this.to?9:13)))),M=!0,this.gone&&this.x<-9.5&&(this.out+=v)>.4)return this.gone=null,this.dispose(),!1}else this.x!==this.to&&(this.put(this.to),M=!0);const A=document.activeElement,E=["key","pad"].includes(document.documentElement.dataset.in||"");for(const L of this.items){const F=!L.d.off&&(E&&A===L.btn||document.documentElement.dataset.in==="mouse"&&L.btn.matches(":hover")),N=this.chosen?L.d.id===this.chosen?.1:-.09:L.press?-.07:F?.07:0,I=this.chosen?L.d.id===this.chosen?1.5:0:F?1:L.press?.7:L.d.now?.45:0;Math.abs(N-L.y)>.001&&(L.y+=(N-L.y)*(1-Math.exp(-v*22)),M=!0),Math.abs(I-L.g)>.01&&(L.g+=(I-L.g)*(1-Math.exp(-v*16)),M=!0);const U=this.chosen&&L.d.id!==this.chosen?.3:L.d.off?.42:1;Math.abs(U-L.dim)>.01&&(L.dim+=(U-L.dim)*(1-Math.exp(-v*14)),L.mat.u.uDim.value=L.dim,M=!0),L.mesh.position.y=St/2+.004+L.y;const G=new Re((L.d.theme||this.theme).inlay);L.mat.u.uGlow.value.copy(G).multiplyScalar(.13+L.g*.55),L.mat.u.uRim.value.copy(G).multiplyScalar(L.g*.2)}return this.place(),M&&this.stage.invalidate(!0),M},this.out=0,e.scene.add(this.root),e.setTheme(t),e.newCloth;const c=e.baker,h=e.texSize,u=(v,M)=>c.get(v,M,h);this.atlas=new rd(2048);const d=(v,M,A=0,E=!0)=>{const L=new Qe(v,M);return L.position.y=A,L.castShadow=E,L.receiveShadow=!0,this.root.add(L),this.disp.push(v,M),L},f=i+.06,p=s+.06,x=this.tb=ki({maps:u(t.table,7),scale:7,tint:t.tableTint,env:.5,table:!0});x.u.uIn.value.set(f/2+It,p/2+It);const g=new ui(60,60);g.rotateX(-Math.PI/2),Br(g),this.table=d(g,x,-.16,!1);const m=this.fl=ki({maps:u(t.floor,4),scale:4,tint:t.floorTint,floor:!0,env:.5,inlay:this.floorTex(a,l.ghosts),inlayColor:new Re(t.inlay).multiplyScalar(.2),inlayMetal:.2,inlayRough:.6});m.u.uRect.value.set(0,0,1,1),m.u.uIn.value.set(f/2,p/2);const b=new ui(i+.1,s+.1);b.rotateX(-Math.PI/2),Br(b),d(b,m,0,!1);const y=ki({maps:u(t.frame,5),scale:5,tint:t.frameTint,metal:t.frameMetal,clearcoat:t.frameCoat});y.u.uOff.value.set(.7,1.3),d(zr(f,p,It,wi+.16,.13,.3,.07),y,-.16);const _=ki({maps:u("brass",5),scale:5,metal:1,tint:new Re(t.trim).lerp(new Re(16777215),.45),rough:.9});d(zr(f+.27,p+.27,.035,.03,.2,.235,.008),_,wi-.022,!1);const R=Math.min(330,Math.floor(2048/Math.ceil(Math.sqrt(a.reduce((v,M)=>v+M.w*M.h,0)*1.25)))),w=[];for(const v of a){const M=v.theme||t,A=ki({maps:M===t?u(M.tile,5):c.get(M.tile,5,Math.min(1024,h)),scale:5,tint:M.tileTint,rough:M.tileRough,metal:M.metal,clearcoat:M.coat,bump:M.bump,inlay:this.atlas.tex,inlayColor:M.id==="marble"?9723935:M.inlay,inlayRough:M.inlayRough,inlayMetal:M.inlayMetal}),E=Gn(v.w-.045,v.h-.045,St,.11,.05),L=d(E,A,St/2),F=v.x+v.w/2-i/2,N=v.y+v.h/2-s/2;L.position.set(F,St/2+.004,N),A.u.uOff.value.set(F+.31,N+.2),A.u.uRect.value.copy(this.atlas.add(R*v.w,R*v.h,(G,O,$)=>this.face(G,O,$,v),Math.max(1.2,R/170))),v.off&&(A.u.uDim.value=.42);const I=document.createElement("button");I.className="f tilebtn",I.dataset.tile=v.id,I.setAttribute("aria-label",v.aria||[v.title,v.sub].filter(Boolean).join(". ")),v.off&&I.setAttribute("disabled",""),v.first&&(I.dataset.first="1"),v.note&&(I.innerHTML=`<span class="note card">${v.note}</span>`);const U={dim:v.off?.42:1,d:v,mesh:L,mat:A,btn:I,y:0,g:0,press:0};I.addEventListener("pointerdown",()=>{U.press=1,e.invalidate()});for(const G of["pointerup","pointerleave","pointercancel"])I.addEventListener(G,()=>{U.press=0,e.invalidate()});I.addEventListener("focus",()=>e.invalidate()),I.addEventListener("blur",()=>e.invalidate()),I.addEventListener("pointerenter",()=>e.invalidate()),I.addEventListener("click",()=>o(v.id)),r.append(I),this.items.push(U);for(let G=0;G<v.w;G++)for(let O=0;O<v.h;O++)w.push(new xe(v.x+G+.5-i/2,v.y+O+.5-s/2))}w.slice(0,24).forEach((v,M)=>m.u.uTiles.value[M].copy(v)),this.stop=e.add(this.tick),e.fit(f+It*2+.1,p+It*2+.1,wi),e.invalidate(!0),this.root.position.y=e.reduced?0:-0}floorTex(e,t){const s=document.createElement("canvas");s.width=this.cols*200,s.height=this.rows*200;const a=s.getContext("2d");if(a.fillRect(0,0,s.width,s.height),t){a.fillStyle="#f00",a.textAlign="center",a.textBaseline="middle",a.font=`900 ${200*.4}px ${ls}`;const o=new Set(e.map(l=>`${l.x},${l.y}`));for(let l=0;l<this.rows;l++)for(let c=0;c<this.cols;c++)o.has(`${c},${l}`)||a.fillText(String(l*this.cols+c+1),(c+.5)*200,(l+.54)*200)}const r=new an(s);return r.flipY=!1,this.disp.push(r),r}face(e,t,i,s){e.fillStyle=e.strokeStyle="#f00",e.textAlign="center",e.textBaseline="middle";const a=(c,h,u,d,f,p=900)=>{e.font=`${p} ${d}px ${ls}`;const x=e.measureText(c).width;x>f&&(d=d*f/x,e.font=`${p} ${d}px ${ls}`),e.fillText(c,h,u),s.num===void 0&&(e.lineJoin="round",e.lineWidth=d*.035,e.strokeText(c,h,u))},r=(c,h,u,d,f)=>{const p='"IBM Plex Sans Hebrew", "Segoe UI", sans-serif';e.font=`700 ${d}px ${p}`;const x=e.measureText(c).width;x>f&&(e.font=`700 ${d*f/x}px ${p}`),e.fillText(c,h,u)},o=Math.min(t,i);if(s.note){e.direction="rtl",t>i*1.6?(s.icon&&sa(e,s.icon,t*.875,i*.5,i*.42,1.7),e.textAlign="right",a(s.title,t*.755,i*.24,i*.26,t*.7)):(s.icon&&sa(e,s.icon,t/2,i*.2,i*.24,1.7),a(s.title,t/2,i*.45,i*.15,t*.88));return}if(s.num!==void 0){if(e.direction="ltr",a(s.num,t/2,i*(s.stars===void 0?.53:.43),o*.52,t*.8),s.stars!==void 0)for(let c=0;c<3;c++){const h=c<s.stars;Hh(e,t/2+(c-1)*o*.23,i*.81,o*(h?.095:.08)),h?e.fill():(e.lineWidth=o*.018,e.lineJoin="round",e.stroke())}return}if(e.direction="rtl",s.w*s.h>=4)s.icon&&sa(e,s.icon,t/2,i*.27,o*.26,1.7),a(s.title,t/2,i*.58,o*.25,t*.86),s.sub&&r(s.sub,t/2,i*.79,o*.115,t*.86);else if(s.w>s.h)s.icon&&sa(e,s.icon,t*.83,i*.5,i*.4,1.8),a(s.title,t*.4,i*(s.sub?.4:.53),i*.36,t*.6),s.sub&&r(s.sub,t*.4,i*.74,i*.2,t*.62);else if(s.icon&&sa(e,s.icon,t/2,i*(s.sub?.28:.35),o*(s.sub?.32:.38),1.9),/[א-ת]/.test(s.title)&&!s.score&&!s.theme?r(s.title,t/2,i*(s.sub?.6:.76),o*.225,t*.86):a(s.title,t/2,i*(s.sub?.6:.75),o*.25,t*.84),s.score){e.direction="ltr";const c=o*.185;e.font=`900 ${c}px ${ls}`;const h=e.measureText(s.score).width;a(s.score,t/2-c*.5,i*.84,c,t*.7),Hh(e,t/2+h/2+c*.22,i*.825,c*.42),e.fill()}else s.sub&&r(s.sub,t/2,i*.84,o*.175,t*.82);s.badge&&(e.beginPath(),e.arc(t*.87,i*.13,o*.05,0,7),e.fill())}place(){const e=this.root.position.x,t=this.root.position.z;for(const i of this.items){const{x:s,y:a,w:r,h:o}=i.d,l=s-this.cols/2+e,c=a-this.rows/2+t,h=this.stage.toScreen(l,St,c),u=this.stage.toScreen(l+r,St,c+o),d=this.stage.toScreen(l,St,c+o),f=this.stage.toScreen(l+r,St,c),p=Math.min(h.x,d.x),x=Math.max(u.x,f.x),g=`${p.toFixed(1)}px,${h.y.toFixed(1)}px,${(x-p).toFixed(1)}px,${(u.y-h.y).toFixed(1)}px`;i.btn.dataset.p!==g&&(i.btn.dataset.p=g,Object.assign(i.btn.style,{left:p+"px",top:h.y+"px",width:x-p+"px",height:u.y-h.y+"px"}))}}put(e){this.x=e;const[t,i]=od(e);this.root.position.x=t,this.root.position.z=i,this.table.position.x=-t,this.table.position.z=-i,this.tb.u.uPos.value.set(t,i),this.fl.u.uPos.value.set(t,i)}settle(){this.place()}bare(){return this.to=-60,this.put(-60),this.stage.invalidate(!0),this}enter(){this.stage.reduced||(this.to=0,this.put(9),this.place(),this.stage.invalidate(!0))}choose(e){this.chosen=e,this.stage.invalidate(!0)}leave(){if(this.items.forEach(e=>e.btn.remove()),this.table.position.y-=.006,this.stage.reduced){this.dispose();return}this.to=-11.5,this.gone=()=>{},this.stage.invalidate(!0)}dispose(){this.stop(),this.stage.scene.remove(this.root),this.disp.forEach(e=>e.dispose()),this.atlas.dispose(),this.items.forEach(e=>e.btn.remove()),this.stage.baker.trim()}}const Mn=[{id:"walnut",name:"אגוז ופליז",tile:"walnut",coat:.55,bump:1,inlay:15777128,inlayRough:.24,inlayMetal:1,frame:"ebony",frameCoat:.5,trim:14723152,floor:"felt",table:"leather",key:16769725,keyPow:3.4,sky:10466511,warm:16757866,envPow:1,accent:"#e9b765",bg:"#140d09",sound:"wood",music:0},{id:"ceramic",name:"קרמיקה",tile:"ceramic",coat:1,bump:.8,inlay:1522275,inlayRough:.16,inlayMetal:0,frame:"oak",frameCoat:.25,trim:12159818,floor:"linen",table:"linen",tableTint:12175058,key:16773338,keyPow:3.2,sky:12572394,warm:16769200,envPow:1.05,accent:"#8fc0e6",bg:"#101821",sound:"ceramic",music:1},{id:"ice",name:"פלדה קפואה",tile:"steel",tileTint:7832204,metal:1,bump:.5,inlay:15332603,inlayRough:.3,inlayMetal:1,frame:"slate",trim:11060438,floor:"slate",floorTint:8362152,table:"slate",tableTint:9416904,key:14479359,keyPow:3.3,sky:8832496,warm:13227775,envPow:1.1,accent:"#9ad8f5",bg:"#0a1219",sound:"ice",music:2},{id:"rails",name:"נחושת ופלדה",tile:"basalt",tileTint:13226198,tileRough:.7,coat:.35,inlay:15768162,inlayRough:.24,inlayMetal:1,frame:"steel",frameTint:5988198,frameMetal:1,trim:14715477,floor:"leather",floorTint:9080726,table:"basalt",key:16770764,keyPow:3.6,sky:9085112,warm:16751196,envPow:1.1,accent:"#f2a06b",bg:"#0f0d0d",sound:"metal",music:3},{id:"locks",name:"ברונזה עתיקה",tile:"bronze",metal:.7,bump:.9,inlay:16769700,inlayRough:.28,inlayMetal:1,frame:"ebony",frameTint:12112068,frameCoat:.4,trim:8367768,floor:"velvet",table:"leather",tableTint:8367770,key:16771524,keyPow:3.6,sky:8370340,warm:16761466,envPow:1.15,accent:"#8fd0b4",bg:"#0a1210",sound:"bronze",music:4},{id:"marble",name:"שיש ואוניקס",tile:"marble",coat:.8,bump:.4,inlay:9855775,inlayRough:.24,inlayMetal:1,frame:"walnut",frameTint:10517094,frameCoat:.6,trim:14923372,floor:"velvet",floorTint:10125440,table:"velvet",tableTint:10119792,key:16773856,keyPow:2.9,sky:14209256,warm:16766624,envPow:.95,accent:"#efc98a",bg:"#150a0c",sound:"stone",music:5},{id:"fuse",name:"בזלת וגחלים",tile:"basalt",tileTint:15259340,bump:1.3,inlay:14268570,inlayRough:.34,inlayMetal:1,frame:"bronze",frameTint:9071192,frameMetal:.9,trim:16747068,floor:"slate",floorTint:9402992,table:"basalt",tableTint:12098188,key:16764832,keyPow:3.4,sky:6975370,warm:16742965,envPow:1.1,accent:"#ff9a57",bg:"#110a08",sound:"ember",music:6},{id:"gates",name:"לאפיס וזהב",tile:"lapis",coat:1,bump:.4,inlay:16765562,inlayRough:.2,inlayMetal:1,frame:"brass",frameTint:11569754,frameMetal:1,trim:4026336,floor:"velvet",floorTint:3820176,table:"velvet",tableTint:3160170,key:16773336,keyPow:3.5,sky:8032511,warm:16765066,envPow:1.15,accent:"#8fa8ff",bg:"#080a18",sound:"glass",music:7}],ii=n=>Mn.find(e=>e.id===n)||Mn[0],Ti=[{name:"מספרים",theme:"walnut",icon:"grid",rule:"מסדרים את האריחים לפי הסדר"},{name:"תמונה",theme:"ceramic",icon:"picture",rule:"מרכיבים את הציור"},{name:"קרח",theme:"ice",icon:"snow",rule:"אריח קפוא מחליק עד שנתקע"},{name:"מסילות",theme:"rails",icon:"path",rule:"מחברים מסילה מהכדור אל הטבעת"},{name:"מנעולים",theme:"locks",icon:"key",rule:"מפתח שנוגע במנעול פותח אותו"},{name:"דו צדדי",theme:"marble",icon:"swap",rule:"כל הזזה הופכת את האריח. בסוף הצד הבהיר למעלה"},{name:"פתיל",theme:"fuse",icon:"flame",rule:"מביאים את האריח למקומו לפני שהפתיל נגמר"},{name:"שערים",theme:"gates",icon:"gate",rule:"יוצאים מצד אחד ונכנסים מהשני"}],pa=(n,e)=>{let t=0;for(let i=0;i<20;i++)t+=n.levels[`${e}-${i}`]?.s||0;return t},ks=(n,e)=>{let t=0;for(let i=0;i<20;i++)t+=n.levels[`${e}-${i}`]?1:0;return t},Bn=n=>Object.values(n.levels).reduce((e,t)=>e+t.s,0),Dv=(n,e,t)=>t===0?ma(n,e):!!n.levels[`${e}-${t-1}`],ma=(n,e)=>e===0||ks(n,e-1)>=10,Ps=Mn.map((n,e)=>({id:n.id,name:n.name,how:e===0?"":`10 שלבים בעולם ${Ti[e].name}, או ${4+e*2} לוחות בריצה אחת`,test:t=>e===0||ks(t,e)>=10||t.best.round>=4+e*2})),Vh=[["auto","לפי החומר",0],["wood","עץ",0],["stone","אבן",100],["ceramic","קרמיקה",250],["metal","פלדה",500],["glass","זכוכית",1e3],["bronze","פעמון ברונזה",2e3],["ice","קרח",4e3]].map(([n,e,t])=>({id:n,mat:n,name:e,goal:t,how:t?`${t.toLocaleString("en")} מהלכים`:"",test:i=>i.st.moves>=t})),at=(n,e,t,i,s,a)=>({id:n,name:e,text:t,icon:i,goal:s,at:a}),ts=[at("first","הזזה ראשונה","פותרים לוח אחד","check",1,n=>n.st.solved),at("solve25","מתחמם","25 לוחות","grid",25,n=>n.st.solved),at("solve100","מאה לוחות","100 לוחות","grid",100,n=>n.st.solved),at("solve500","יד בטוחה","500 לוחות","grid",500,n=>n.st.solved),at("moves1k","אלף הזזות","1,000 מהלכים","arrow",1e3,n=>n.st.moves),at("moves10k","עשרת אלפים","10,000 מהלכים","arrow",1e4,n=>n.st.moves),...Ti.map((n,e)=>at(`world${e}`,`סוף עולם ${n.name}`,`פותרים את שלב המאסטר של ${n.name}`,n.icon,1,t=>t.levels[`${e}-19`]?1:0)),at("stars60","עולם מושלם","60 כוכבים בעולם אחד","star",60,n=>Math.max(...Ti.map((e,t)=>pa(n,t)))),at("stars150","שמיים","150 כוכבים","star",150,Bn),at("stars300","גלקסיה","300 כוכבים","star",300,Bn),at("stars480","כל הכוכבים","480 כוכבים","star",480,Bn),at("three","בדיוק מושלם","3 כוכבים ב-10 שלבים","star",10,n=>n.st.three),at("run5","חמישה לוחות","פותרים 5 לוחות בריצה אחת","play",5,n=>n.best.round),at("run10","עשרה לוחות","פותרים 10 לוחות בריצה אחת","play",10,n=>n.best.round),at("run20","אי אפשר להפסיק","פותרים 20 לוחות בריצה אחת","play",20,n=>n.best.round),at("run30","שלושים","פותרים 30 לוחות בריצה אחת","play",30,n=>n.best.round),at("score10k","חמש ספרות","10,000 נקודות בריצה","trophy",1e4,n=>n.best.score),at("streak5","רצף נקי","5 לוחות נקיים ברצף","chain",5,n=>n.best.streak),at("streak10","יד של מנתח","10 לוחות נקיים ברצף","chain",10,n=>n.best.streak),at("ups20","אספן","20 שדרוגים שונים","cards",20,n=>Object.keys(n.upsUsed).length),at("upsall","ארגז כלים מלא","כל 40 השדרוגים","cards",40,n=>Object.keys(n.upsUsed).length),at("daily1","הלוח של היום","אתגר יומי אחד","calendar",1,n=>Object.keys(n.daily).length),at("daily10","עשרה ימים","10 אתגרים יומיים, מתי שבא לך","calendar",10,n=>Object.keys(n.daily).length),at("classic4","קלאסיקה","פותרים 4×4 קלאסי בלי רמז","grid",1,n=>n.classic["4x4"]?1:0),at("classic5","המגש הגדול","פותרים 5×4 קלאסי בלי רמז","grid",1,n=>n.classic["5x4"]?1:0),at("fast3","חצי דקה","3×3 קלאסי בפחות מ-30 שניות, בלי רמז","clock",1,n=>n.classic["3x3"]&&n.classic["3x3"].ms<3e4?1:0),at("ghost","מהר מעצמי","מנצחים את רוח הרפאים בלי רמז","ghost",1,n=>n.st.races),at("undo100","חושבים שוב","100 ביטולי מהלך","undo",100,n=>n.st.undos),at("calm10","שקט","10 לוחות במצב רגוע","leaf",10,n=>n.st.calm),at("push100","רכבת ארוכה","100 דחיפות של כמה אריחים יחד","train",100,n=>n.st.pushes),at("glide100","מחליק","100 החלקות על קרח","snow",100,n=>n.st.glides),at("quench20","כבאי","מכבים 20 פתילים","flame",20,n=>n.st.quench),at("gates50","קיצור דרך","50 מעברים בשער","gate",50,n=>n.st.gates)],kv=[[{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"}],start:[0,1,2,3,4,255,6,7,5],opt:1,proven:!0,sol:"8u"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"}],start:[0,1,2,3,5,255,6,4,7],opt:3,proven:!0,sol:"4r.7u.8l"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"}],start:[1,3,2,0,255,4,6,7,5],opt:6,proven:!0,sol:"1d.0r.3u.4l.5l.8u"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"}],start:[3,0,2,6,5,255,4,1,7],opt:9,proven:!0,sol:"4r.7u.6r.3d.0d.1l.4u.7u.8l"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"}],start:[0,2,5,3,4,1,6,7,8,255,9,10],opt:8,proven:!0,sol:"al.6d.2d.1r.5u.6l.au.bl"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"}],start:[3,0,1,6,7,2,5,4,255],opt:12,proven:!0,sol:"7r.6r.3d.0d.1l.2l.5u.8u.7r.4d.5l.8u"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"}],start:[4,0,1,2,6,255,7,3,8,5,9,10],opt:11,proven:!0,sol:"4r.0d.1l.2l.3l.7u.6r.5r.9u.al.bl"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"}],start:[6,255,0,3,1,4,7,5,2],opt:17,proven:!0,sol:"2l.5u.4r.3r.0d.1l.2l.5u.8u.7r.6r.3d.4l.1d.2l.5u.8u"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"}],start:[255,6,1,3,0,4,5,2,8,9,10,7],opt:15,proven:!0,sol:"4u.5l.6l.7l.bu.ar.9r.5d.1d.2l.6u.5r.9u.al.bl"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[5,5],label:"5"},{home:[6,6],label:"6"},{home:[7,7],label:"7"},{home:[8,8],label:"8"}],start:[0,6,2,3,4,7,255,1,5],opt:14,proven:!0,sol:"7l.8l.5d.4r.1d.0r.3u.6u.7l.4d.3r.0d.1l.4u"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"}],start:[0,2,3,10,4,5,7,6,255,1,8,9],opt:19,proven:!0,sol:"4d.5l.9u.al.bl.7d.3d.2r.1r.5u.4r.8u.9l.al.bl.7d.6r.au.bl"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"}],start:[4,1,6,3,2,255,7,0,5],opt:23,proven:!0,sol:"2d.1r.4u.7u.6r.3d.4l.5l.8u.7r.4d.1d.0r.3u.6u.7l.8l.5d.4r.1d.2l.5u.8u"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[5,5],label:"4"},{home:[4,4],label:"5"},{home:[3,3],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"}],start:[255,1,5,0,2,3,6,7,4],opt:18,proven:!0,sol:"1l.4u.5l.2d.1r.0r.3u.6u.7l.4d.5l.8u.7r.6r.3d.4l.5l.8u"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"}],start:[1,9,3,6,5,8,2,7,4,255,0,10],opt:24,proven:!0,sol:"5d.4r.8u.9l.al.bl.7d.3d.2r.6u.5r.9u.8r.4d.5l.1d.0r.4u.8u.9l.5d.6l.7l.bu"},{w:4,h:4,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"},{home:[11,11],label:"12"},{home:[12,12],label:"13"},{home:[13,13],label:"14"},{home:[14,14],label:"15"}],start:[0,1,3,7,5,8,2,11,6,255,10,9,12,4,13,14],opt:21,proven:!0,sol:"8r.4d.5l.9u.du.el.ad.bl.7d.3d.2r.6u.5r.9u.8r.4d.5l.9u.al.eu.fl"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[4,4],label:"2"},{home:[8,8],label:"3"},{home:[1,1],label:"4"},{home:[5,5],label:"5"},{home:[9,9],label:"6"},{home:[2,2],label:"7"},{home:[6,6],label:"8"},{home:[10,10],label:"9"},{home:[3,3],label:"10"},{home:[7,7],label:"11"}],start:[6,5,4,9,0,3,1,255,2,8,10,7],opt:21,proven:!0,sol:"bu.ar.9r.8r.4d.5l.1d.0r.4u.8u.9l.5d.6l.2d.1r.0r.4u.5l.6l.7l.bu"},{w:4,h:4,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"},{home:[11,11],label:"12"},{home:[12,12],label:"13"},{home:[13,13],label:"14"},{home:[14,14],label:"15"}],start:[0,1,2,3,10,6,9,5,255,12,13,7,4,8,14,11],opt:24,proven:!0,sol:"cu.dl.9d.5d.6l.7l.bu.fu.er.ad.9r.5d.4r.8u.cu.dl.9d.5d.6l.au.9r.du.el.fl"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"}],start:[6,0,3,2,7,255,9,1,5,4,8,10],opt:31,proven:!0,sol:"9u.al.6d.7l.3d.2r.6u.7l.bu.ar.9r.5d.4r.0d.1l.2l.6u.5r.4r.8u.9l.al.bl.7d.6r.5r.4r.8u.9l.al.bl"},{w:4,h:4,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"},{home:[11,11],label:"12"},{home:[12,12],label:"13"},{home:[13,13],label:"14"},{home:[14,14],label:"15"}],start:[2,3,7,10,1,0,14,6,4,5,255,9,12,13,11,8],opt:28,proven:!0,sol:"6d.7l.bu.fu.er.ad.bl.7d.3d.2r.1r.0r.4u.5l.9u.al.bl.7d.3d.2r.1r.0r.4u.8u.9l.al.bl.fu"},{w:4,h:4,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[7,7],label:"5"},{home:[11,11],label:"6"},{home:[15,15],label:"7"},{home:[14,14],label:"8"},{home:[13,13],label:"9"},{home:[12,12],label:"10"},{home:[8,8],label:"11"},{home:[4,4],label:"12"},{home:[5,5],label:"13"},{home:[6,6],label:"14"},{home:[10,10],label:"15"}],start:[1,12,14,13,11,8,2,3,9,0,255,6,10,7,5,4],opt:33,proven:!0,sol:"bl.7d.6r.5r.9u.8r.4d.5l.6l.2d.3l.7u.bu.fu.er.ad.6d.2d.3l.7u.bu.fu.er.dr.9d.5d.1d.0r.4u.8u.cu.dl.9d"}],[{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"}],start:[0,1,2,3,4,5,255,6,7],opt:2,proven:!0,sol:"7l.8l",pic:"pomegranate"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"}],start:[0,1,2,255,7,4,3,6,5],opt:5,proven:!0,sol:"6u.7l.4d.5l.8u",pic:"peacock"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"}],start:[4,1,2,0,3,255,6,7,5],opt:9,proven:!0,sol:"2d.1r.0r.3u.4l.1d.2l.5u.8u",pic:"fish"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"}],start:[0,1,2,3,8,4,10,6,5,9,255,7],opt:9,proven:!0,sol:"9r.8r.4d.5l.9u.al.6d.7l.bu",pic:"grapes"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"}],start:[3,0,2,255,5,7,6,4,1],opt:13,proven:!0,sol:"6u.7l.8l.5d.4r.7u.6r.3d.0d.1l.4u.7u.8l",pic:"doves"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"}],start:[0,9,255,1,4,2,7,3,8,6,5,10],opt:13,proven:!0,sol:"3l.7u.6r.5r.1d.2l.6u.au.9r.5d.6l.au.bl",pic:"gazelle"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"}],start:[255,6,0,7,3,1,5,4,2],opt:18,proven:!0,sol:"1l.2l.5u.8u.7r.6r.3d.0d.1l.2l.5u.8u.7r.6r.3d.4l.5l.8u",pic:"boat"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"}],start:[2,255,5,4,1,7,6,3,0],opt:21,proven:!0,sol:"0r.3u.4l.7u.8l.5d.2d.1r.0r.3u.4l.7u.6r.3d.4l.1d.0r.3u.6u.7l.8l",pic:"city"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"}],start:[0,1,5,2,4,6,9,255,8,3,10,7],opt:19,proven:!0,sol:"bu.ar.9r.5d.6l.au.bl.7d.6r.2d.3l.7u.bu.ar.9r.5d.6l.au.bl",pic:"sun"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"}],start:[3,2,0,6,1,5,7,255,4],opt:15,proven:!0,sol:"8l.5d.4r.1d.2l.5u.4r.7u.6r.3d.0d.1l.2l.5u.8u",pic:"night"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"}],start:[6,5,1,2,0,10,9,255,4,8,3,7],opt:23,proven:!0,sol:"3d.2r.1r.0r.4u.8u.9l.5d.6l.au.9r.5d.1d.2l.3l.7u.6r.5r.1d.2l.3l.7u.bu",pic:"orange"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"}],start:[3,1,0,5,255,2,7,4,6],opt:24,proven:!0,sol:"1d.2l.5u.8u.7r.4d.3r.6u.7l.4d.5l.8u.7r.6r.3d.4l.7u.6r.3d.0d.1l.4u.5l.8u",pic:"olive"},{w:4,h:4,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"},{home:[11,11],label:"12"},{home:[12,12],label:"13"},{home:[13,13],label:"14"},{home:[14,14],label:"15"}],start:[4,0,1,2,8,5,7,3,10,9,255,6,12,13,14,11],opt:18,proven:!0,sol:"6d.5r.9u.8r.4d.0d.1l.2l.3l.7u.bu.ar.9r.5d.6l.7l.bu.fu",pic:"vase"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"}],start:[6,4,5,255,0,3,7,1,2],opt:25,proven:!0,sol:"4l.5l.2d.1r.4u.3r.0d.1l.4u.7u.8l.5d.4r.7u.6r.3d.0d.1l.4u.5l.2d.1r.4u.5l.8u",pic:"hoopoe"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"}],start:[8,4,0,2,5,255,3,6,1,9,10,7],opt:25,proven:!0,sol:"4r.8u.9l.al.bl.7d.6r.5r.4r.0d.1l.2l.3l.7u.bu.ar.9r.8r.4d.0d.1l.5u.6l.7l.bu",pic:"butterfly"},{w:4,h:4,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"},{home:[11,11],label:"12"},{home:[12,12],label:"13"},{home:[13,13],label:"14"},{home:[14,14],label:"15"}],start:[0,1,10,2,4,5,7,14,8,13,3,9,12,11,255,6],opt:25,proven:!0,sol:"dr.9d.5d.6l.au.bl.7d.6r.2d.3l.7u.6r.5r.9u.al.bl.fu.er.ad.bl.7d.6r.au.bl.fu",pic:"mandala"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"}],start:[4,7,2,255,5,1,6,0,3],opt:27,proven:!0,sol:"0d.1l.2l.5u.4r.1d.0r.3u.6u.7l.8l.5d.4r.3r.6u.7l.4d.1d.0r.3u.6u.7l.4d.1d.2l.5u.8u",pic:"lighthouse"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"}],start:[5,0,255,3,8,9,4,10,1,6,2,7],opt:31,proven:!0,sol:"3l.7u.6r.au.bl.7d.3d.2r.6u.au.bl.7d.6r.5r.9u.al.6d.5r.4r.8u.9l.5d.4r.0d.1l.5u.4r.8u.9l.al.bl",pic:"turtle"},{w:4,h:4,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"},{home:[11,11],label:"12"},{home:[12,12],label:"13"},{home:[13,13],label:"14"},{home:[14,14],label:"15"}],start:[1,2,3,5,255,4,9,6,8,0,10,13,12,14,11,7],opt:29,proven:!0,sol:"5l.9u.8r.4d.5l.6l.au.bl.7d.3d.2r.1r.0r.4u.8u.9l.al.6d.7l.bu.fu.er.dr.9d.5d.6l.7l.bu.fu",pic:"anemone"},{w:5,h:4,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"},{home:[11,11],label:"12"},{home:[12,12],label:"13"},{home:[13,13],label:"14"},{home:[14,14],label:"15"},{home:[15,15],label:"16"},{home:[16,16],label:"17"},{home:[17,17],label:"18"},{home:[18,18],label:"19"}],start:[5,2,3,9,8,1,6,255,13,18,10,0,4,11,7,15,16,12,17,14],opt:32,proven:!0,sol:"cu.dl.el.9d.8r.7r.6r.bu.cl.dl.el.9d.8r.3d.4l.9u.8r.3d.2r.1r.6u.5r.0d.1l.6u.7l.cu.hu.il.dd.el.ju",pic:"tree"}],[{w:3,h:3,pieces:[{home:[0,0],label:"1",ice:!0},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6",ice:!0}],start:[0,1,2,3,4,255,5,255,255],opt:2,proven:!0,sol:"6r2.8u"},{w:3,h:3,pieces:[{home:[0,0],label:"1",ice:!0},{home:[1,1],label:"2"},{home:[2,2],label:"3",ice:!0},{home:[3,3],label:"4"},{home:[4,4],label:"5",ice:!0},{home:[5,5],label:"6",ice:!0}],start:[0,1,255,3,4,255,5,255,2],opt:3,proven:!0,sol:"8u2.6r2.8u"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2",ice:!0},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6",ice:!0},{home:[6,6],label:"7"}],start:[0,255,1,5,255,2,3,4,6],opt:6,proven:!0,sol:"2l.5u.3r2.7u.6u.8l2"},{w:4,h:3,pieces:[{home:[0,0],label:"1",ice:!0},{home:[1,1],label:"2",ice:!0},{home:[2,2],label:"3",ice:!0},{home:[3,3],label:"4",ice:!0},{home:[4,4],label:"5"},{home:[5,5],label:"6",ice:!0},{home:[6,6],label:"7"},{home:[7,7],label:"8",ice:!0},{home:[8,8],label:"9",ice:!0}],start:[255,255,2,3,1,255,6,7,4,0,8,5],opt:8,proven:!0,sol:"9u2.4r.8u.al2.bl2.1l.5u.9u"},{w:3,h:3,pieces:[{home:[0,0],label:"1",ice:!0},{home:[1,1],label:"2",ice:!0},{home:[2,2],label:"3"},{home:[3,3],label:"4",ice:!0},{home:[4,4],label:"5"},{home:[5,5],label:"6",ice:!0},{home:[6,6],label:"7"}],start:[0,2,5,255,4,3,6,255,1],opt:9,proven:!0,sol:"4d.5l2.8u.5l.2d2.1r.8u.4u.7u"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2",ice:!0},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5",ice:!0},{home:[5,5],label:"6",ice:!0},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9",ice:!0},{home:[9,9],label:"10"}],start:[0,5,2,1,8,255,4,3,9,255,6,7],opt:10,proven:!0,sol:"8r.4d.6l2.1d.2d.3l2.7u.bu.6u.au"},{w:4,h:3,pieces:[{home:[0,0],label:"1",ice:!0},{home:[1,1],label:"2",ice:!0},{home:[2,2],label:"3",ice:!0},{home:[3,3],label:"4",ice:!0},{home:[4,4],label:"5",ice:!0},{home:[5,5],label:"6",ice:!0},{home:[6,6],label:"7",ice:!0},{home:[7,7],label:"8",ice:!0},{home:[8,8],label:"9",ice:!0}],start:[1,255,3,255,4,7,2,255,0,5,6,8],opt:10,proven:!0,sol:"2r.6u.5r2.0r.4r2.8u2.6l2.au.9u.bl3"},{w:3,h:3,pieces:[{home:[0,0],label:"1",ice:!0},{home:[1,1],label:"2",ice:!0},{home:[2,2],label:"3",ice:!0},{home:[3,3],label:"4",ice:!0},{home:[4,4],label:"5",ice:!0},{home:[5,5],label:"6",ice:!0},{home:[6,6],label:"7",ice:!0}],start:[6,4,2,0,5,1,255,255,3],opt:14,proven:!0,sol:"4d.3r.0d2.4l.3u.5l2.8u.7r.1d2.3r.4u.5l2.8u.7u"},{w:4,h:3,pieces:[{home:[0,0],label:"1",ice:!0},{home:[1,1],label:"2",ice:!0},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5",ice:!0},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9",ice:!0},{home:[9,9],label:"10",ice:!0}],start:[5,0,6,3,255,8,1,7,4,2,255,9],opt:14,proven:!0,sol:"0d.1l.6d.5r.9u2.al.6d.2d.1r.9u2.4r.8u.al2.bl2"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2",ice:!0},{home:[2,2],label:"3",ice:!0},{home:[3,3],label:"4",ice:!0},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"}],start:[255,6,1,4,255,3,0,5,2],opt:12,proven:!0,sol:"1d.3u.0r.6u2.4l.3d.5l2.1d.2l.8u2.7r.8u",pic:"doves"},{w:4,h:3,pieces:[{home:[0,0],label:"1",ice:!0},{home:[1,1],label:"2",ice:!0},{home:[2,2],label:"3",ice:!0},{home:[3,3],label:"4",ice:!0},{home:[4,4],label:"5",ice:!0},{home:[5,5],label:"6",ice:!0},{home:[6,6],label:"7",ice:!0},{home:[7,7],label:"8",ice:!0},{home:[8,8],label:"9",ice:!0},{home:[9,9],label:"10",ice:!0}],start:[0,5,3,1,255,4,7,6,8,255,2,9],opt:14,proven:!0,sol:"5l.1d2.6l.2d.3l2.6u.2r.au2.7l.6d.5r2.au.9u.bl2"},{w:4,h:4,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5",ice:!0},{home:[5,5],label:"6",ice:!0},{home:[6,6],label:"7",ice:!0},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"},{home:[11,11],label:"12",ice:!0},{home:[12,12],label:"13",ice:!0}],start:[0,2,255,3,255,1,4,7,255,8,10,11,5,12,6,9],opt:13,proven:!0,sol:"9l.1r.5u.6l2.al.eu2.9r.dr.cr.du2.el2.fl2.du"},{w:4,h:3,pieces:[{home:[0,0],label:"1",ice:!0},{home:[1,1],label:"2"},{home:[2,2],label:"3",ice:!0},{home:[3,3],label:"4"},{home:[4,4],label:"5",ice:!0},{home:[6,6],label:"6"},{home:[7,7],label:"7"},{home:[8,8],label:"8",ice:!0},{home:[9,9],label:"9",ice:!0}],start:[1,2,8,3,0,254,5,6,255,4,255,7],opt:13,proven:!0,sol:"9l.bl2.6d.ar.2d2.1r.0r.4u.8u.9l.al.bl.au"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3",ice:!0},{home:[3,3],label:"4",ice:!0},{home:[4,4],label:"5"},{home:[5,5],label:"6",ice:!0},{home:[6,6],label:"7"},{home:[7,7],label:"8",ice:!0},{home:[8,8],label:"9",ice:!0},{home:[9,9],label:"10",ice:!0}],start:[4,0,7,9,8,5,255,255,6,1,2,3],opt:18,proven:!0,sol:"3d.7l.bu2.6r.7d.2d.6r.au2.5r.9u.8r2.4d.0d.1l.5u.6l.au.bl2"},{w:4,h:4,pieces:[{home:[0,0],label:"1",ice:!0},{home:[1,1],label:"2",ice:!0},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[6,6],label:"6",ice:!0},{home:[7,7],label:"7",ice:!0},{home:[8,8],label:"8"},{home:[9,9],label:"9",ice:!0},{home:[11,11],label:"10"},{home:[12,12],label:"11",ice:!0}],start:[255,0,5,1,4,254,255,2,10,7,254,255,8,9,6,3],opt:15,proven:!0,sol:"2d.1l.3l2.7u.3l.fu3.er.fu2.dr2.fu.cr3.8d.fl2.9l.du"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3",ice:!0},{home:[3,3],label:"4"},{home:[4,4],label:"5",ice:!0},{home:[5,5],label:"6",ice:!0},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9",ice:!0},{home:[9,9],label:"10",ice:!0}],start:[1,4,9,5,0,255,2,3,8,255,6,7],opt:17,proven:!0,sol:"1d2.2l.9u.3l.7u.6r.5r.1d2.0r.4u.6l2.2d.6l.7l.bu.6u.au",pic:"orange"},{w:4,h:4,pieces:[{home:[0,0],label:"1",ice:!0},{home:[1,1],label:"2",ice:!0},{home:[2,2],label:"3"},{home:[3,3],label:"4",ice:!0},{home:[4,4],label:"5",ice:!0},{home:[5,5],label:"6",ice:!0},{home:[6,6],label:"7"},{home:[7,7],label:"8",ice:!0},{home:[8,8],label:"9",ice:!0},{home:[9,9],label:"10",ice:!0},{home:[10,10],label:"11"},{home:[11,11],label:"12"},{home:[12,12],label:"13"}],start:[0,4,255,3,5,6,2,7,1,10,8,255,12,9,11,255],opt:17,proven:!0,sol:"er.6u.5r.ad.9r2.1d2.9r.8r.9u2.al2.eu.4r.8u.al2.du.bl.fu"},{w:3,h:3,pieces:[{home:[0,0],label:"1",ice:!0},{home:[1,1],label:"2",ice:!0},{home:[2,2],label:"3",ice:!0},{home:[3,3],label:"4",ice:!0},{home:[4,4],label:"5",ice:!0},{home:[5,5],label:"6",ice:!0},{home:[6,6],label:"7",ice:!0}],start:[3,4,255,1,0,255,2,5,6],opt:17,proven:!0,sol:"4r.7u.5u.4r.6r.7u.8l2.5d.4r.1d2.3r.0d.2l2.5u.8u.4u.7u"},{w:4,h:3,pieces:[{home:[0,0],label:"1",ice:!0},{home:[1,1],label:"2",ice:!0},{home:[2,2],label:"3",ice:!0},{home:[3,3],label:"4",ice:!0},{home:[4,4],label:"5",ice:!0},{home:[5,5],label:"6",ice:!0},{home:[6,6],label:"7",ice:!0},{home:[7,7],label:"8",ice:!0},{home:[8,8],label:"9",ice:!0},{home:[9,9],label:"10",ice:!0}],start:[1,8,255,9,0,7,2,6,255,5,4,3],opt:21,proven:!0,sol:"9l.5d.1d.3l2.6u.7l.bu2.6r.au.9r2.8r2.5d.9l.1d2.0r.4u.6l2.au.6l.7l.bu"},{w:4,h:4,pieces:[{home:[0,0],label:"1",ice:!0},{home:[1,1],label:"2",ice:!0},{home:[2,2],label:"3",ice:!0},{home:[3,3],label:"4",ice:!0},{home:[4,4],label:"5",ice:!0},{home:[7,7],label:"6",ice:!0},{home:[8,8],label:"7",ice:!0},{home:[11,11],label:"8",ice:!0},{home:[12,12],label:"9",ice:!0},{home:[13,13],label:"10",ice:!0},{home:[14,14],label:"11",ice:!0},{home:[15,15],label:"12",ice:!0}],start:[5,0,255,1,255,6,2,3,10,9,4,8,255,7,11,255],opt:21,proven:!0,sol:"5l.1r.0r.1d.2l2.3l2.7u.6u.5r2.au.9u.8r2.er.ad.bl3.du.9r2.8d.5d2.4d.6l2"}],[{w:3,h:3,pieces:[{rail:[0,0]},{rail:[0,0]},{rail:[0,0]},{rail:[0,0]},{rail:[0,0]},{rail:[3,3]},{rail:[5,5]},{rail:[5,5]}],start:[1,2,4,0,6,3,5,255,7],tracks:[{from:[6,1],to:[8,0]}],opt:1,proven:!0,sol:"4d"},{w:3,h:3,pieces:[{rail:[0,0]},{rail:[10,10]},{rail:[0,0]},{rail:[3,3]},{rail:[12,12]},{rail:[0,0]},{rail:[10,10]},{rail:[0,0]}],start:[0,4,1,3,7,2,6,5,255],tracks:[{from:[6,1],to:[1,3]}],opt:4,proven:!0,sol:"7r.4d.1d.2l"},{w:3,h:3,pieces:[{rail:[3,3]},{rail:[5,5]},{rail:[0,0]},{rail:[9,9]},{rail:[6,6]},{rail:[0,0]},{rail:[0,0]},{rail:[9,9]}],start:[0,1,4,2,5,7,6,255,3],tracks:[{from:[2,0],to:[8,0]}],opt:5,proven:!0,sol:"4d.5l.2d.1r.0r"},{w:4,h:3,pieces:[{rail:[0,0]},{rail:[9,9]},{rail:[6,6]},{rail:[3,3]},{rail:[0,0]},{rail:[9,9]},{rail:[12,12]},{rail:[0,0]},{rail:[0,0]},{rail:[0,0]},{rail:[0,0]}],start:[0,1,3,6,8,255,5,2,4,7,9,10],tracks:[{from:[3,0],to:[1,3]}],opt:6,proven:!0,sol:"6l.7l.3d.2r.6u.5r"},{w:3,h:3,pieces:[{rail:[3,3]},{rail:[5,5]},{rail:[5,5]},{rail:[10,10]},{rail:[0,0]},{rail:[9,9]},{rail:[6,6]},{rail:[12,12]}],start:[0,1,4,3,2,255,6,5,7],tracks:[{from:[2,0],to:[7,1]}],opt:9,proven:!0,sol:"2d.1r.4u.7u.6r.3d.4l.7u.6r"},{w:4,h:3,pieces:[{rail:[0,0]},{rail:[3,3]},{rail:[6,6]},{rail:[0,0]},{rail:[0,0]},{rail:[10,10]},{rail:[10,10]},{rail:[0,0]},{rail:[9,9]},{rail:[10,10]},{rail:[9,9]}],start:[3,5,255,2,4,9,1,6,0,7,8,10],tracks:[{from:[11,0],to:[10,1]}],opt:10,proven:!0,sol:"6u.5r.1d.0r.4u.8u.9l.al.6d.5r"},{w:4,h:3,pieces:[{rail:[0,0]},{rail:[0,0]},{rail:[10,10]},{rail:[6,6]},{rail:[0,0]},{rail:[3,3]},{rail:[12,12]},{rail:[9,9]},{rail:[5,5]},{rail:[12,12]},{rail:[6,6]}],start:[0,1,6,10,4,5,255,2,3,7,8,9],tracks:[{from:[4,2],to:[3,3]}],opt:10,proven:!0,sol:"2d.3l.7u.6r.5r.4r.8u.9l.al.bl"},{w:3,h:3,pieces:[{rail:[0,0]},{rail:[9,9]},{rail:[6,6]},{rail:[6,6]},{rail:[10,10]},{rail:[9,9]},{rail:[5,5]},{rail:[12,12]}],start:[255,2,1,0,3,5,6,7,4],tracks:[{from:[3,2],to:[1,3]}],opt:12,proven:!0,sol:"3u.4l.5l.2d.1r.4u.5l.8u.7r.4d.3r.6u"},{w:4,h:3,pieces:[{rail:[0,0]},{rail:[10,10]},{rail:[9,9]},{rail:[5,5]},{rail:[3,3]},{rail:[12,12]},{rail:[3,3]},{rail:[9,9]},{rail:[5,5]},{rail:[5,5]},{rail:[5,5]}],start:[5,10,6,255,1,7,8,2,0,4,9,3],tracks:[{from:[1,3],to:[11,0]}],opt:14,proven:!0,sol:"2r.1r.0r.4u.8u.9l.5d.1d.0r.4u.8u.9l.al.6d"},{w:4,h:3,pieces:[{rail:[0,0]},{rail:[0,0]},{rail:[9,9]},{rail:[6,6]},{rail:[3,3],ice:!0},{rail:[5,5]},{rail:[12,12],ice:!0},{rail:[0,0]},{rail:[10,10]},{rail:[10,10],ice:!0}],start:[0,3,5,9,4,1,255,8,7,2,6,255],tracks:[{from:[2,3],to:[9,1]}],opt:10,proven:!0,sol:"7l.3d2.2r.6u.5r2.au.4r.8u.9l.bl2"},{w:4,h:3,pieces:[{rail:[0,0]},{rail:[0,0]},{rail:[3,3]},{rail:[6,6]},{rail:[9,9]},{rail:[3,3]},{rail:[12,12]},{rail:[9,9]},{rail:[9,9]},{rail:[5,5]},{rail:[6,6]}],start:[5,8,2,7,0,3,10,255,4,1,6,9],tracks:[{from:[11,1],to:[7,0]}],opt:14,proven:!0,sol:"3d.2r.1r.5u.9u.al.6d.2d.3l.7u.bu.ar.6d.2d"},{w:4,h:4,pieces:[{rail:[0,0]},{rail:[0,0]},{rail:[0,0]},{rail:[0,0]},{rail:[0,0]},{rail:[10,10]},{rail:[9,9]},{rail:[3,3]},{rail:[5,5]},{rail:[5,5]},{rail:[5,5]},{rail:[9,9]},{rail:[5,5]},{rail:[6,6]},{rail:[9,9]}],start:[0,1,5,2,11,3,10,255,12,7,4,6,9,13,14,8],tracks:[{from:[14,1],to:[11,0]}],opt:13,proven:!0,sol:"6r.2d.3l.7u.bu.ar.6d.7l.bu.fu.er.ad.9r"},{w:4,h:3,pieces:[{rail:[0,0]},{rail:[10,10]},{rail:[0,0]},{rail:[0,0]},{rail:[3,3]},{rail:[12,12]},{rail:[3,3]},{rail:[5,5]},{rail:[12,12]},{rail:[3,3]},{rail:[12,12]}],start:[0,8,6,1,4,5,9,3,10,2,255,7],tracks:[{from:[7,0],to:[9,1]},{from:[8,2],to:[1,3]}],opt:12,proven:!0,sol:"9r.5d.6l.2d.3l.7u.bu.ar.9r.5d.1d.2l"},{w:4,h:4,pieces:[{rail:[0,0]},{rail:[0,0]},{rail:[9,9]},{rail:[6,6]},{rail:[0,0]},{rail:[0,0]},{rail:[3,3]},{rail:[12,12]},{rail:[12,12]},{rail:[3,3]},{rail:[10,10]},{rail:[3,3]},{rail:[5,5]},{rail:[9,9]},{rail:[12,12]}],start:[1,4,3,6,9,0,12,2,8,14,5,7,255,13,11,10],tracks:[{from:[11,0],to:[2,3]}],opt:14,proven:!0,sol:"8d.9l.du.el.ad.6d.7l.3d.2r.6u.7l.bu.ar.9r"},{w:4,h:3,pieces:[{rail:[0,0]},{rail:[10,10]},{rail:[3,3]},{rail:[3,3]},{rail:[3,3]},{rail:[12,12]},{rail:[3,3]},{rail:[12,12]},{rail:[9,9]},{rail:[5,5]},{rail:[12,12]}],start:[4,255,0,2,9,6,1,3,5,8,10,7],tracks:[{from:[3,0],to:[1,3]}],opt:14,proven:!0,sol:"2l.6u.au.bl.7d.6r.5r.4r.0d.1l.2l.6u.5r.9u"},{w:4,h:3,pieces:[{rail:[0,0]},{rail:[3,3],ice:!0},{rail:[5,5]},{rail:[6,6],ice:!0},{rail:[10,10]},{rail:[9,9]},{rail:[10,10],ice:!0},{rail:[5,5],ice:!0},{rail:[12,12],ice:!0},{rail:[9,9]}],start:[4,3,9,255,255,1,2,5,7,8,0,6],tracks:[{from:[8,2],to:[11,0]}],opt:11,proven:!0,sol:"5l.1d.2l.6u.7l.bu2.6r.7d.5r2.2d.4r"},{w:4,h:4,pieces:[{rail:[3,3]},{rail:[12,12]},{rail:[0,0]},{rail:[0,0]},{rail:[9,9]},{rail:[5,5]},{rail:[5,5]},{rail:[5,5]},{rail:[5,5]},{rail:[6,6]},{rail:[0,0]},{rail:[0,0]},{rail:[3,3]},{rail:[12,12]},{rail:[10,10]}],start:[0,4,2,6,3,9,5,1,11,7,14,13,8,10,255,12],tracks:[{from:[8,2],to:[13,1]},{from:[7,0],to:[2,3]}],opt:16,proven:!0,sol:"ad.9r.5d.6l.7l.3d.2r.6u.5r.1d.0r.4u.8u.cu.dl.el"},{w:4,h:4,pieces:[{rail:[3,3]},{rail:[5,5]},{rail:[6,6]},{rail:[0,0]},{rail:[10,10]},{rail:[10,10]},{rail:[0,0]},{rail:[12,12]},{rail:[0,0]},{rail:[10,10]},{rail:[5,5]},{rail:[10,10]},{rail:[10,10]},{rail:[12,12]}],start:[4,0,9,1,7,254,255,2,12,8,5,3,10,11,6,13],tracks:[{from:[8,2],to:[14,1]}],opt:14,proven:!0,sol:"2d.3l.7u.bu.fu.er.dr.9d.8r.4d.0d.1l.2l.3l"},{w:4,h:3,pieces:[{rail:[0,0]},{rail:[9,9]},{rail:[6,6]},{rail:[3,3]},{rail:[5,5]},{rail:[6,6]},{rail:[9,9]},{rail:[12,12]},{rail:[9,9]},{rail:[5,5]},{rail:[5,5]}],start:[8,1,6,2,5,0,9,3,4,255,10,7],tracks:[{from:[4,2],to:[11,0]},{from:[3,0],to:[1,3]}],opt:17,proven:!0,sol:"al.6d.2d.1r.5u.4r.0d.1l.2l.3l.7u.bu.ar.9r.8r.4d.5l"},{w:4,h:4,pieces:[{rail:[3,3]},{rail:[6,6]},{rail:[9,9]},{rail:[6,6]},{rail:[12,12]},{rail:[10,10]},{rail:[3,3]},{rail:[12,12]},{rail:[3,3]},{rail:[12,12]},{rail:[10,10]},{rail:[12,12]},{rail:[3,3]},{rail:[12,12]},{rail:[0,0]}],start:[11,5,6,1,4,8,2,3,255,12,10,7,9,0,13,14],tracks:[{from:[2,3],to:[13,1]},{from:[4,2],to:[12,2]}],opt:17,proven:!0,sol:"4d.5l.1d.2l.3l.7u.6r.au.9r.8r.4d.0d.1l.2l.6u.7l.3d"}],[{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5",key:!0},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8",lock:!0}],start:[0,1,2,3,4,5,6,255,7],opt:3,proven:!0,sol:"4d.7u.8l"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7",key:!0},{home:[7,7],label:"8",lock:!0}],start:[0,1,2,4,6,5,3,255,7],opt:5,proven:!0,sol:"4d.3r.6u.7l.8l"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6",lock:!0},{home:[6,6],label:"7",key:!0},{home:[7,7],label:"8"}],start:[0,2,255,3,1,4,6,7,5],opt:8,proven:!0,sol:"1r.4u.7u.6r.7l.4d.5l.8u"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3",key:!0},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8",lock:!0},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"}],start:[0,5,1,2,255,9,7,3,4,8,6,10],opt:10,proven:!0,sol:"8u.9l.5d.1d.2l.3l.7u.6r.au.bl"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2",lock:!0},{home:[2,2],label:"3"},{home:[3,3],label:"4",key:!0},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7",lock:!0},{home:[7,7],label:"8"}],start:[0,4,1,255,3,2,6,7,5],opt:11,proven:!0,sol:"0d.1l.4u.1d.0r.3u.4l.1d.2l.5u.8u"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4",lock:!0},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10",lock:!0},{home:[10,10],label:"11",key:!0}],start:[0,5,7,1,4,2,3,255,8,9,6,10],opt:13,proven:!0,sol:"bu.7d.6r.2d.3l.7u.6r.5r.1d.2l.6u.au.bl"},{w:3,h:3,pieces:[{home:[0,0],label:"1",lock:!0},{home:[1,1],label:"2",lock:!0},{home:[2,2],label:"3",key:!0},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"}],start:[1,4,2,3,0,255,6,7,5],opt:15,proven:!0,sol:"2d.5u.8u.7r.6r.3d.4l.1d.2l.1r.0r.3u.6u.7l.8l"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2",ice:!0},{home:[2,2],label:"3"},{home:[3,3],label:"4",lock:!0},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7",ice:!0},{home:[7,7],label:"8"},{home:[8,8],label:"9",ice:!0},{home:[9,9],label:"10",key:!0}],start:[0,2,6,1,4,9,5,255,8,255,3,7],opt:12,proven:!0,sol:"5d.6l.au.6r.2d2.1r.2d.3l2.7u.bu.6u.au"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6",key:!0},{home:[6,6],label:"7",lock:!0},{home:[7,7],label:"8",lock:!0},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"}],start:[5,1,2,3,0,9,7,255,4,8,6,10],opt:17,proven:!0,sol:"3d.2r.1r.0r.4u.8u.9l.5d.1d.2l.3l.7u.6r.5r.6l.au.bl"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6",lock:!0},{home:[6,6],label:"7"},{home:[7,7],label:"8",key:!0}],start:[0,2,3,255,7,1,6,4,5],opt:15,proven:!0,sol:"6u.7l.4d.5l.2d.1r.4u.5l.8u.7r.6r.3d.4l.7u.8l",pic:"fish"},{w:4,h:3,pieces:[{home:[0,0],label:"1",lock:!0},{home:[1,1],label:"2",key:!0},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5",lock:!0},{home:[5,5],label:"6"},{home:[6,6],label:"7",lock:!0},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"}],start:[0,9,1,3,8,2,5,6,10,4,255,7],opt:19,proven:!0,sol:"6d.2d.1r.5u.6l.2d.1r.5u.9u.8r.4d.5l.6l.au.9r.5d.6l.7l.bu"},{w:4,h:3,pieces:[{rail:[3,3]},{rail:[6,6]},{rail:[0,0]},{rail:[10,10],lock:!0},{rail:[10,10]},{rail:[0,0]},{rail:[0,0],key:!0},{rail:[10,10]},{rail:[10,10]},{rail:[0,0]},{rail:[12,12]}],start:[0,5,255,2,3,4,1,10,7,8,9,6],tracks:[{from:[9,1],to:[8,1]}],opt:10,proven:!0,sol:"6u.au.9r.5d.1d.2l.6u.5r.9u.al"},{w:4,h:4,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2",lock:!0},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6",lock:!0},{home:[6,6],label:"7",key:!0},{home:[7,7],label:"8"},{home:[8,8],label:"9",lock:!0},{home:[9,9],label:"10"},{home:[10,10],label:"11",key:!0},{home:[11,11],label:"12"},{home:[12,12],label:"13"},{home:[13,13],label:"14"},{home:[14,14],label:"15"}],start:[0,1,2,3,255,8,5,7,10,4,13,11,12,6,9,14],opt:17,proven:!0,sol:"8u.9l.du.el.ad.9r.5d.4r.8u.9l.5d.6l.au.9r.du.el.fl"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2",lock:!0},{home:[2,2],label:"3",key:!0},{home:[3,3],label:"4",lock:!0},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"}],start:[1,5,7,0,2,255,3,4,6],opt:19,proven:!0,sol:"8u.7r.4d.7u.8l.5d.2d.1r.4u.7u.8l.5d.2d.1r.0r.3u.6u.7l.8l"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2",ice:!0},{home:[2,2],label:"3",ice:!0},{home:[3,3],label:"4",lock:!0},{home:[4,4],label:"5",ice:!0},{home:[5,5],label:"6",ice:!0},{home:[6,6],label:"7",key:!0},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10",lock:!0}],start:[1,9,255,3,0,255,7,4,8,6,2,5],opt:17,proven:!0,sol:"6l.au2.5r.9u.6d.7l.bu.ar.5d.9r.1d2.0r.4u.6l2.7l2.bu.au"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5",lock:!0},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8",lock:!0},{home:[8,8],label:"9"},{home:[9,9],label:"10",key:!0},{home:[10,10],label:"11",lock:!0}],start:[9,1,2,255,0,4,10,3,5,8,7,6],opt:22,proven:!0,sol:"2r.1r.0r.4u.5l.1d.0r.4u.8u.9l.5d.4r.0d.1l.2l.3l.7u.bu.ar.6d.7l.bu"},{w:4,h:4,pieces:[{rail:[0,0]},{rail:[10,10],lock:!0},{rail:[0,0]},{rail:[0,0]},{rail:[0,0]},{rail:[9,9]},{rail:[5,5]},{rail:[6,6]},{rail:[0,0],key:!0},{rail:[10,10]},{rail:[3,3]},{rail:[12,12]},{rail:[12,12]},{rail:[10,10]},{rail:[10,10],lock:!0}],start:[3,5,6,2,0,1,10,7,4,13,8,9,12,14,255,11],tracks:[{from:[1,3],to:[14,1]}],opt:14,proven:!0,sol:"ad.eu.dr.9d.al.6d.7l.3d.2r.6u.5r.9u.al.bl"},{w:4,h:3,pieces:[{home:[0,0],label:"1",lock:!0},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9",key:!0},{home:[9,9],label:"10",lock:!0},{home:[10,10],label:"11"}],start:[255,6,8,2,0,7,1,3,5,4,9,10],opt:21,proven:!0,sol:"1l.2l.6u.5r.1d.0r.4u.8u.9l.5d.1d.2l.3l.7u.6r.5r.4r.8u.9l.al.bl",pic:"sun"},{w:4,h:4,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2",lock:!0},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7",key:!0},{home:[7,7],label:"8"},{home:[8,8],label:"9",lock:!0},{home:[9,9],label:"10"},{home:[10,10],label:"11",lock:!0},{home:[11,11],label:"12"},{home:[12,12],label:"13"},{home:[13,13],label:"14",key:!0},{home:[14,14],label:"15",lock:!0}],start:[0,1,2,3,8,4,6,7,255,13,9,14,5,12,11,10],opt:20,proven:!0,sol:"9l.8r.cu.dl.9d.8r.4d.5l.9u.al.6d.au.eu.dr.el.fl.bd.ar.eu.fl"},{w:4,h:4,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4",lock:!0},{home:[4,4],label:"5",lock:!0},{home:[5,5],label:"6",lock:!0},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"},{home:[11,11],label:"12",lock:!0},{home:[12,12],label:"13",lock:!0},{home:[13,13],label:"14",key:!0},{home:[14,14],label:"15",lock:!0}],start:[1,3,255,7,0,2,13,6,4,5,8,11,12,10,9,14],opt:28,proven:!0,sol:"6u.2d.1r.5u.6l.au.9r.5d.6l.au.eu.dr.9d.5d.6l.7l.3d.2r.1r.0r.4u.8u.9l.al.eu.dr.el.fl"}],[{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[4,-1],label:"4",flip:!0},{home:[6,6],label:"5"},{home:[7,7],label:"6"},{home:[8,8],label:"7"}],start:[0,1,2,255,35,255,4,5,6],opt:3,proven:!0,sol:"4l.3r2.5l"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,-1],label:"4",flip:!0},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"}],start:[0,1,2,255,255,5,4,3,6],opt:5,proven:!0,sol:"7u.6r.4l.7u.8l2"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,-1],label:"2",flip:!0},{home:[2,-1],label:"3",flip:!0},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"}],start:[255,0,33,3,5,2,6,255,4],opt:7,proven:!0,sol:"8l.5d.1l.2l.8u2.4r.7u"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,-1],label:"8",flip:!0},{home:[8,8],label:"9"},{home:[9,-1],label:"10",flip:!0}],start:[0,1,255,2,4,7,255,3,8,5,6,9],opt:8,proven:!0,sol:"5r.9u.3l.7u.6r.au.bl.al"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,-1],label:"2",flip:!0},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,-1],label:"5",flip:!0},{home:[5,5],label:"6"},{home:[6,-1],label:"7",flip:!0}],start:[0,3,33,38,255,2,5,255,4],opt:9,proven:!0,sol:"1d.2l.5u.8u.6r2.3d.4l.5l.8u"},{w:4,h:3,pieces:[{home:[0,-1],label:"1",flip:!0},{home:[1,-1],label:"2",flip:!0},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,-1],label:"9",flip:!0},{home:[9,9],label:"10"}],start:[255,4,255,3,1,0,2,7,8,5,9,6],opt:11,proven:!0,sol:"6u.4u.5l.1d.0r.4u.5l.9u.al.bl.au"},{w:3,h:3,pieces:[{home:[0,-1],label:"1",flip:!0},{home:[1,-1],label:"2",flip:!0},{home:[2,2],label:"3"},{home:[3,-1],label:"4",flip:!0},{home:[4,-1],label:"5",flip:!0},{home:[5,-1],label:"6",flip:!0},{home:[6,6],label:"7"}],start:[255,6,2,1,37,36,255,32,35],opt:14,proven:!0,sol:"7l.8l.3u.6u.7l.5d.4r.1d2.0r.3u.6u.7l.8l.7u"},{w:4,h:3,pieces:[{home:[0,-1],label:"1",flip:!0},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,-1],label:"4",flip:!0},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,-1],label:"7",flip:!0},{home:[7,7],label:"8"},{home:[8,-1],label:"9",flip:!0},{home:[9,-1],label:"10",flip:!0}],start:[0,5,1,3,4,2,7,255,255,40,41,38],opt:12,proven:!0,sol:"9l.al.6r.5r.9u.bl2.9r.5d.1d.2l.6u.au"},{w:4,h:3,pieces:[{home:[0,0],label:"1",ice:!0},{home:[1,-1],label:"2",flip:!0},{home:[2,2],label:"3"},{home:[3,3],label:"4",ice:!0},{home:[4,4],label:"5"},{home:[5,5],label:"6",ice:!0},{home:[6,-1],label:"7",flip:!0},{home:[7,7],label:"8"},{home:[8,-1],label:"9",flip:!0},{home:[9,9],label:"10"}],start:[33,2,255,3,255,38,7,9,0,4,8,5],opt:13,proven:!0,sol:"1r.0r.8u2.9l.al.8u.9l.bl2.7d.6r.5r.9u.bl2"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,-1],label:"4",flip:!0},{home:[4,4],label:"5"},{home:[5,-1],label:"6",flip:!0},{home:[6,-1],label:"7",flip:!0},{home:[7,7],label:"8"},{home:[8,-1],label:"9",flip:!0},{home:[9,-1],label:"10",flip:!0}],start:[255,1,2,7,0,41,4,5,255,40,3,6],opt:15,proven:!0,sol:"9l.5d.4u.6l2.1d.2l.au2.bl.7l.3d.2r.1r.5u.6l.au"},{w:4,h:3,pieces:[{home:[0,-1],label:"1",flip:!0},{home:[1,1],label:"2",key:!0},{home:[2,2],label:"3"},{home:[3,-1],label:"4",flip:!0},{home:[4,4],label:"5"},{home:[5,5],label:"6",lock:!0},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,-1],label:"9",flip:!0},{home:[9,9],label:"10"}],start:[8,1,2,3,4,255,5,6,0,9,255,7],opt:15,proven:!0,sol:"1d.5u.6d.4r2.0d.4r.8u.4u.5l.4d.6l2.au.6l.7l.bu"},{w:3,h:3,pieces:[{home:[0,-1],label:"1",flip:!0},{home:[1,-1],label:"2",flip:!0},{home:[2,-1],label:"3",flip:!0},{home:[3,-1],label:"4",flip:!0},{home:[4,-1],label:"5",flip:!0},{home:[5,-1],label:"6",flip:!0},{home:[6,-1],label:"7",flip:!0}],start:[255,1,2,5,0,255,35,38,36],opt:15,proven:!0,sol:"8u.3u.4l.7r.1d2.0r.3u.5l2.1d.4r.7u2.8l.3r.6u.7l"},{w:4,h:3,pieces:[{rail:[0,0]},{rail:[0,0]},{rail:[3,3]},{rail:[5,5]},{rail:[0,0]},{rail:[9,9]},{rail:[6,10],flip:!0},{rail:[9,9]},{rail:[3,9],flip:!0},{rail:[12,9],flip:!0}],start:[0,7,1,2,8,4,3,255,5,38,255,9],tracks:[{from:[10,1],to:[3,0]}],opt:10,proven:!0,sol:"6d.5r.9u.al.6d.5r2.4r2.9u.al.6d"},{w:4,h:4,pieces:[{home:[0,0],label:"1"},{home:[1,-1],label:"2",flip:!0},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,-1],label:"6",flip:!0},{home:[6,6],label:"7"},{home:[7,-1],label:"8",flip:!0},{home:[8,8],label:"9"},{home:[9,-1],label:"10",flip:!0},{home:[10,-1],label:"11",flip:!0},{home:[11,11],label:"12"},{home:[12,-1],label:"13",flip:!0}],start:[0,1,3,255,37,4,2,7,41,255,6,11,8,10,255,12],opt:14,proven:!0,sol:"2r.6u.5r.4r.dr.5d2.6l2.du2.au.eu.fl2.8r.cu.dl"},{w:4,h:3,pieces:[{home:[0,-1],label:"1",flip:!0},{home:[1,-1],label:"2",flip:!0},{home:[2,-1],label:"3",flip:!0},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,-1],label:"6",flip:!0},{home:[6,-1],label:"7",flip:!0},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,-1],label:"10",flip:!0}],start:[33,255,2,3,38,8,37,7,4,255,32,9],opt:16,proven:!0,sol:"al.5u.6d.4r2.8u.9l.1d2.0r.4r.8u2.9l.al.bl.5l.9u.al"},{w:4,h:3,pieces:[{home:[0,-1],label:"1",flip:!0},{home:[1,1],label:"2",ice:!0},{home:[2,2],label:"3"},{home:[3,-1],label:"4",flip:!0},{home:[4,4],label:"5"},{home:[5,5],label:"6",ice:!0},{home:[6,6],label:"7",ice:!0},{home:[7,-1],label:"8",flip:!0},{home:[8,-1],label:"9",flip:!0},{home:[9,9],label:"10",ice:!0}],start:[0,3,6,255,40,9,255,5,4,1,2,39],opt:16,proven:!0,sol:"2r.1r.5r.9u2.8r.9u.4d.5l.6l.5d.7l2.3d.2r.au2.7l.bu"},{w:4,h:3,pieces:[{rail:[6,6]},{rail:[0,0]},{rail:[0,0]},{rail:[5,12],flip:!0},{rail:[10,6],flip:!0},{rail:[3,10],flip:!0},{rail:[5,5]},{rail:[5,12],flip:!0},{rail:[9,12],flip:!0},{rail:[12,12]}],start:[1,2,35,255,40,36,37,7,0,6,9,255],tracks:[{from:[7,0],to:[0,2]}],opt:12,proven:!0,sol:"ar.6d.2d.1r2.0r2.5u.9u.8r.4u.0d2.1l.8u"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,-1],label:"2",flip:!0},{home:[2,2],label:"3"},{home:[3,-1],label:"4",flip:!0},{home:[4,4],label:"5",lock:!0},{home:[5,5],label:"6"},{home:[6,6],label:"7",lock:!0},{home:[7,7],label:"8",key:!0},{home:[8,-1],label:"9",flip:!0},{home:[9,-1],label:"10",flip:!0}],start:[5,1,35,255,0,4,2,6,8,255,7,9],opt:16,proven:!0,sol:"2r.1r.0r.4u.al.bl.5l.1d.2l.6u.au.9r2.6d.al.7l.bu"},{w:4,h:3,pieces:[{home:[0,-1],label:"1",flip:!0},{home:[1,-1],label:"2",flip:!0},{home:[2,-1],label:"3",flip:!0},{home:[3,-1],label:"4",flip:!0},{home:[4,-1],label:"5",flip:!0},{home:[5,5],label:"6"},{home:[6,-1],label:"7",flip:!0},{home:[7,-1],label:"8",flip:!0},{home:[8,8],label:"9"},{home:[9,-1],label:"10",flip:!0}],start:[0,34,6,9,4,5,1,255,8,7,255,35],opt:18,proven:!0,sol:"6r.2d2.7l.3l.bu2.ar.bu.9r2.5d.6l.2d2.7l.bu.ar.1r.5u.9u.bl2"},{w:4,h:3,pieces:[{home:[0,-1],label:"1",flip:!0},{home:[1,-1],label:"2",flip:!0},{home:[2,-1],label:"3",flip:!0},{home:[3,-1],label:"4",flip:!0},{home:[4,-1],label:"5",flip:!0},{home:[5,-1],label:"6",flip:!0},{home:[6,-1],label:"7",flip:!0},{home:[7,-1],label:"8",flip:!0},{home:[8,-1],label:"9",flip:!0},{home:[9,-1],label:"10",flip:!0}],start:[0,3,2,1,4,8,255,255,5,41,7,6],opt:21,proven:!0,sol:"bu.ar.2d2.1r.2d.3l.2l.6u.2r.au2.7l.bu.9r2.5d.9r.8r.9u.al.bl.9l.al"}],[{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3",fuse:5},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"}],start:[0,255,1,3,4,2,6,7,5],opt:3,proven:!0,sol:"2l.5u.8u"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8",fuse:10}],start:[1,4,2,0,255,5,3,6,7],opt:6,proven:!0,sol:"1d.0r.3u.6u.7l.8l"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6",fuse:13},{home:[6,6],label:"7"},{home:[7,7],label:"8"}],start:[0,7,1,3,2,255,6,5,4],opt:9,proven:!0,sol:"4r.1d.2l.5u.8u.7r.4d.5l.8u"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10",fuse:12},{home:[10,10],label:"11"}],start:[0,1,3,6,5,10,2,255,4,8,9,7],opt:11,proven:!0,sol:"3d.2r.6u.5r.4r.8u.9l.al.6d.7l.bu"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5",fuse:15},{home:[5,5],label:"6",fuse:14},{home:[6,6],label:"7"},{home:[7,7],label:"8"}],start:[0,1,2,5,7,4,255,3,6],opt:12,proven:!0,sol:"7l.8l.5d.4r.3r.6u.7l.8l.5d.4r.7u.8l"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6",fuse:16},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10",fuse:11},{home:[10,10],label:"11"}],start:[255,9,0,3,4,1,2,7,8,6,5,10],opt:15,proven:!0,sol:"4u.5l.1d.2l.6u.au.9r.5d.4r.0d.1l.5u.6l.au.bl"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5",fuse:19},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8",fuse:20}],start:[0,255,2,5,3,1,6,4,7],opt:17,proven:!0,sol:"4u.5l.2d.1r.4u.3r.0d.1l.2l.5u.4r.1d.0r.3u.4l.7u.8l"},{w:4,h:3,pieces:[{home:[0,0],label:"1",ice:!0},{home:[1,1],label:"2"},{home:[2,2],label:"3",ice:!0},{home:[3,3],label:"4",ice:!0},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8",ice:!0},{home:[8,8],label:"9",fuse:15},{home:[9,9],label:"10"}],start:[2,6,3,7,1,255,255,5,0,4,8,9],opt:13,proven:!0,sol:"7l2.3d.2r.1r.2d.0r2.4u.0r.8u2.9l.8u.al2.bl2"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9",fuse:15},{home:[9,9],label:"10",fuse:16},{home:[10,10],label:"11"}],start:[0,6,3,255,9,1,2,7,4,8,5,10],opt:18,proven:!0,sol:"2r.6u.au.bl.7d.3d.2r.1r.5u.4r.8u.9l.5d.6l.2d.3l.7u.bu"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5",key:!0},{home:[5,5],label:"6"},{home:[6,6],label:"7",fuse:16},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10",lock:!0},{home:[10,10],label:"11"}],start:[5,255,1,2,0,9,10,3,4,8,7,6],opt:14,proven:!0,sol:"0r.4u.8u.9l.5d.1d.2l.3l.7u.bu.ar.6d.7l.bu"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3",fuse:21},{home:[3,3],label:"4"},{home:[4,4],label:"5",fuse:15},{home:[5,5],label:"6"},{home:[6,6],label:"7",fuse:17},{home:[7,7],label:"8"}],start:[255,6,3,7,1,0,4,2,5],opt:20,proven:!0,sol:"1l.2l.5u.4r.7u.6r.3d.0d.1l.2l.5u.4r.7u.6r.3d.0d.1l.2l.5u.8u"},{w:4,h:3,pieces:[{home:[0,0],label:"1",fuse:9},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,-1],label:"6",flip:!0},{home:[6,6],label:"7"},{home:[7,-1],label:"8",flip:!0},{home:[8,8],label:"9"},{home:[9,-1],label:"10",flip:!0}],start:[1,6,2,3,0,8,255,5,255,4,41,39],opt:14,proven:!0,sol:"9l.5d.1d.5r.0r.4u.8u.9l.al.6d.7l.bu.6l.au"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4",fuse:18},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7",fuse:20},{home:[7,7],label:"8"},{home:[8,8],label:"9",fuse:11},{home:[9,9],label:"10"},{home:[10,10],label:"11"}],start:[255,3,5,7,1,0,9,10,4,8,2,6],opt:19,proven:!0,sol:"4u.5l.6l.2d.1r.0r.4u.8u.9l.5d.6l.au.bl.7d.3d.2r.6u.au.bl"},{w:4,h:4,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8",fuse:14},{home:[8,8],label:"9"},{home:[9,9],label:"10",fuse:19},{home:[10,10],label:"11"},{home:[11,11],label:"12"},{home:[12,12],label:"13"},{home:[13,13],label:"14"},{home:[14,14],label:"15"}],start:[4,0,1,2,8,5,7,3,12,13,255,10,14,9,6,11],opt:18,proven:!0,sol:"eu.dr.cr.8d.4d.0d.1l.2l.3l.7u.6r.au.eu.dr.9d.al.bl.fu"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6",fuse:20},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11",fuse:22}],start:[1,255,2,9,0,8,7,3,6,4,5,10],opt:20,proven:!0,sol:"2l.3l.7u.6r.2d.1r.0r.4u.8u.9l.5d.4r.8u.9l.al.6d.5r.9u.al.bl",pic:"vase"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2",ice:!0},{home:[2,2],label:"3"},{home:[3,3],label:"4",ice:!0},{home:[4,4],label:"5",fuse:14},{home:[5,5],label:"6",ice:!0},{home:[6,6],label:"7",ice:!0},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10",fuse:13}],start:[0,1,2,6,5,9,7,255,8,4,255,3],opt:15,proven:!0,sol:"3d.6d.7l.bu2.ar.6r.5r.6d.4r2.9u.al.5l.6l.7l.bu"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4",fuse:20},{home:[4,4],label:"5"},{home:[5,5],label:"6",key:!0},{home:[6,6],label:"7",fuse:22},{home:[7,7],label:"8"},{home:[8,8],label:"9",lock:!0},{home:[9,9],label:"10"},{home:[10,10],label:"11",lock:!0}],start:[255,0,5,1,4,10,9,6,8,3,7,2],opt:21,proven:!0,sol:"1l.2l.3l.7u.bu.ar.9r.5d.6l.au.9r.5d.1d.2l.6u.7l.3d.2r.6u.7l.bu"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3",fuse:17},{home:[3,3],label:"4"},{home:[4,-1],label:"5",flip:!0},{home:[5,-1],label:"6",flip:!0},{home:[6,6],label:"7"},{home:[7,-1],label:"8",flip:!0},{home:[8,8],label:"9",fuse:13},{home:[9,-1],label:"10",flip:!0}],start:[2,37,1,3,4,0,255,41,255,8,6,39],opt:18,proven:!0,sol:"7l.4d.5l.6l.2d.1r.0r.4u.bu.8u.9l.5d.6l.2d.1r.5u.6l.au"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3",fuse:20},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6",fuse:4},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10",fuse:25},{home:[10,10],label:"11",fuse:26}],start:[2,3,7,6,1,4,255,10,0,5,8,9],opt:24,proven:!0,sol:"5r.9u.al.bl.7d.3d.2r.1r.0r.4u.8u.9l.5d.6l.7l.3d.2r.1r.0r.4u.5l.9u.al.bl"},{w:4,h:4,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2",fuse:4},{home:[2,2],label:"3"},{home:[3,3],label:"4",fuse:6},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8",fuse:23},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11",fuse:25},{home:[11,11],label:"12",fuse:26},{home:[12,12],label:"13",fuse:18},{home:[13,13],label:"14",fuse:19},{home:[14,14],label:"15"}],start:[255,0,1,2,5,7,14,3,4,12,6,10,9,8,13,11],opt:24,proven:!0,sol:"1l.2l.3l.7u.bu.ar.6d.5r.4r.8u.cu.dl.9d.8r.cu.dl.el.ad.bl.7d.6r.au.bl.fu"}],[{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"}],start:[0,1,2,255,4,3,6,7,5],gates:[{a:5,dir:0,b:3}],opt:2,proven:!0,sol:"5r.8u"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"}],start:[0,1,2,5,4,255,3,6,7],gates:[{a:5,dir:0,b:3}],opt:4,proven:!0,sol:"3l.6u.7l.8l"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"}],start:[0,1,2,3,255,6,7,4,5],gates:[{a:5,dir:0,b:3}],opt:8,proven:!0,sol:"3r.5r.4r.7u.6r.3d.5r.8u"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"}],start:[1,2,6,3,4,0,5,255,8,9,10,7],gates:[{a:7,dir:0,b:4}],opt:9,proven:!0,sol:"4l.5l.6l.2d.1r.0r.4u.7r.bu"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"}],start:[2,4,5,0,6,3,1,255,7],gates:[{a:5,dir:0,b:3},{a:7,dir:1,b:1}],opt:12,proven:!0,sol:"1u.0r.3u.4l.7u.6r.3d.5r.2d.1r.7d.8l"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"}],start:[0,2,255,7,4,3,5,6,8,1,9,10],gates:[{a:10,dir:1,b:2}],opt:13,proven:!0,sol:"1r.5u.9u.al.2u.1r.5u.6l.7l.3d.2r.ad.bl"},{w:4,h:3,pieces:[{home:[0,0],label:"1",ice:!0},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5",ice:!0},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8",ice:!0},{home:[8,8],label:"9",ice:!0},{home:[9,9],label:"10"}],start:[8,1,2,3,4,0,255,7,9,5,6,255],gates:[{a:7,dir:0,b:4}],opt:11,proven:!0,sol:"7d.5r2.4r2.9u.8r.0d2.7r.4u.6r2.bu.au"},{w:3,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"}],start:[1,4,7,0,2,3,255,5,6],gates:[{a:2,dir:0,b:6}],opt:15,proven:!0,sol:"2r.5u.8u.7r.6r.2r.5u.4r.1d.0r.3u.6u.2r.5u.8u"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3",lock:!0},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7",lock:!0},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10",key:!0},{home:[10,10],label:"11"}],start:[0,3,4,5,8,2,6,1,9,255,10,7],gates:[{a:7,dir:0,b:4}],opt:16,proven:!0,sol:"8r.4d.7r.3d.2r.1r.5u.4r.7r.3d.2r.1r.5u.4r.7r.bu"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"}],start:[1,2,4,0,5,9,6,3,7,8,255,10],gates:[{a:3,dir:0,b:0},{a:11,dir:0,b:8}],opt:17,proven:!0,sol:"bl.7d.3d.2r.1r.0r.3r.7u.bu.8l.9l.5d.4r.0d.3r.7u.bu"},{w:4,h:3,pieces:[{home:[0,-1],label:"1",flip:!0},{home:[1,-1],label:"2",flip:!0},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,-1],label:"5",flip:!0},{home:[5,-1],label:"6",flip:!0},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"}],start:[2,4,33,3,32,5,9,7,8,255,6,255],gates:[{a:9,dir:1,b:1}],opt:14,proven:!0,sol:"ar.6d.5r.1d.2l.1u.0r2.9d.al.bl.4u.5l.6l.au"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"}],start:[1,6,5,3,9,8,255,4,2,0,10,7],gates:[{a:7,dir:0,b:4},{a:9,dir:1,b:1}],opt:18,proven:!0,sol:"2d.1r.9d.8r.4d.5l.1d.9d.8r.4d.5l.6l.2d.1r.0r.4u.7r.bu",pic:"mandala"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3",fuse:8},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7",fuse:9},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"}],start:[7,0,1,3,5,6,2,10,8,4,9,255],gates:[{a:7,dir:0,b:4}],opt:16,proven:!0,sol:"7d.4l.0d.1l.2l.6u.5r.9u.al.6d.7l.4l.5l.6l.au.bl"},{w:4,h:4,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"},{home:[11,11],label:"12"},{home:[12,12],label:"13"},{home:[13,13],label:"14"},{home:[14,14],label:"15"}],start:[1,2,10,3,0,5,7,255,8,9,6,11,12,13,4,14],gates:[{a:7,dir:0,b:4},{a:14,dir:1,b:2}],opt:18,proven:!0,sol:"6r.2d.ed.ad.6d.2d.ed.fl.bd.7d.6r.2d.1r.0r.4u.7r.bu.fu"},{w:4,h:3,pieces:[{rail:[0,0]},{rail:[3,3]},{rail:[5,5]},{rail:[12,12]},{rail:[3,3]},{rail:[12,12]},{rail:[0,0]},{rail:[9,9]},{rail:[6,6]},{rail:[3,3]},{rail:[5,5]}],start:[6,4,3,9,10,0,2,8,255,7,1,5],tracks:[{from:[9,1],to:[3,3]}],gates:[{a:7,dir:0,b:4}],opt:13,proven:!0,sol:"4d.7r.3d.2r.6u.5r.4r.7r.6r.5r.9u.al.bl"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4",ice:!0},{home:[4,-1],label:"5",flip:!0},{home:[5,-1],label:"6",flip:!0},{home:[6,-1],label:"7",flip:!0},{home:[7,7],label:"8"},{home:[8,8],label:"9",ice:!0},{home:[9,9],label:"10",ice:!0}],start:[36,1,2,6,255,7,3,9,0,8,255,37],gates:[{a:7,dir:0,b:4}],opt:16,proven:!0,sol:"bl.7d.6r2.3d.7l.4l.7u.5l2.0d.4r.8u2.9l.al.5l.9u.bl2"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"}],start:[255,3,8,7,5,2,6,1,9,10,0,4],gates:[{a:3,dir:0,b:8},{a:11,dir:0,b:0}],opt:17,proven:!0,sol:"br.7d.3d.2r.1r.5u.4r.0d.br.ar.9r.8r.3r.2r.1r.0r.br"},{w:4,h:3,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2",lock:!0},{home:[2,2],label:"3",key:!0},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7",fuse:10},{home:[7,7],label:"8",fuse:17},{home:[8,8],label:"9"},{home:[9,9],label:"10",lock:!0},{home:[10,10],label:"11"}],start:[0,1,6,2,3,4,5,255,8,7,9,10],gates:[{a:7,dir:0,b:4}],opt:19,proven:!0,sol:"4l.5l.9u.8r.4d.5l.6l.2d.3l.7u.6r.2d.6u.7l.4l.8u.9l.al.bl"},{w:4,h:4,pieces:[{home:[0,0],label:"1"},{home:[1,1],label:"2"},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5"},{home:[5,5],label:"6"},{home:[6,6],label:"7"},{home:[7,7],label:"8"},{home:[8,8],label:"9"},{home:[9,9],label:"10"},{home:[10,10],label:"11"},{home:[11,11],label:"12"},{home:[12,12],label:"13"},{home:[13,13],label:"14"},{home:[14,14],label:"15"}],start:[4,2,6,11,5,9,3,0,8,14,10,7,1,255,12,13],gates:[{a:3,dir:0,b:0},{a:15,dir:0,b:12},{a:12,dir:1,b:0},{a:15,dir:1,b:3}],opt:20,proven:!0,sol:"9d.5d.4r.0d.cd.fr.er.dr.cr.fr.3u.7u.6r.2d.1r.0r.3r.7u.bu.fu"},{w:4,h:4,pieces:[{home:[0,-1],label:"1",flip:!0},{home:[1,1],label:"2",fuse:11},{home:[2,2],label:"3"},{home:[3,3],label:"4"},{home:[4,4],label:"5",ice:!0},{home:[5,5],label:"6",lock:!0},{home:[6,-1],label:"7",flip:!0},{home:[7,7],label:"8",ice:!0},{home:[8,8],label:"9",fuse:15},{home:[9,9],label:"10",ice:!0},{home:[10,10],label:"11",lock:!0},{home:[11,-1],label:"12",flip:!0},{home:[12,12],label:"13",key:!0},{home:[13,13],label:"14"}],start:[0,2,12,3,1,38,4,7,9,5,10,11,8,255,255,13],gates:[{a:7,dir:0,b:4},{a:14,dir:1,b:2}],opt:16,proven:!0,sol:"2u.1r.el.5u.2u.1r.4r.5u.6l2.9u.8r.cu.dl.2d.ed.fl2"}]],ci="#141a30",$e="#f3ecdb",bt="#1b4590",yi="#102a5e",ot="#2b9f9e",Wh="#8fd0c6",vi="#3f8450",ni="#5d9d57",Je="#b8392c",aa="#e08a78",yt="#dba03b",Ht="#f0c559",Dn="#5a3160",as="#7a4a2a";let Pe,ae=400;const bi=300;let Zi=()=>.5;const Us=n=>()=>(n=n*16807%2147483647,n/2147483647),Ol=(n,e)=>{const t=parseInt(n.slice(1),16),i=s=>Math.max(0,Math.min(255,Math.round(e>0?s+(255-s)*e:s*(1+e))));return`rgb(${i(t>>16)},${i(t>>8&255)},${i(t&255)})`};function te(n,e,t=2.3,i){const s=typeof n=="string"?new Path2D(n):n;if(e){if(i){const a=Pe.createLinearGradient(i[0],i[1],i[2],i[3]);a.addColorStop(0,Ol(e,.22)),a.addColorStop(.5,e),a.addColorStop(1,Ol(e,-.28)),Pe.fillStyle=a}else Pe.fillStyle=e;Pe.fill(s)}t&&(Pe.strokeStyle=ci,Pe.lineWidth=t,Pe.lineJoin=Pe.lineCap="round",Pe.stroke(s))}const ut=(n,e,t,i,s=1,a=s)=>{Pe.save(),Pe.translate(n,e),Pe.rotate(t),Pe.scale(s,a),i(),Pe.restore()},ht=(n,e,t,i,s=2.3)=>{const a=new Path2D;a.arc(n,e,t,0,7),te(a,i,s,[n-t,e-t,n+t,e+t])},sn=(n,e,t,i,s,a,r=2.3)=>{const o=new Path2D;o.ellipse(n,e,t,i,s,0,7),te(o,a,r,[n-t,e-i,n+t,e+i])},Vt=(n,e,t,i,s=ni,a=.32)=>ut(n,e,i,()=>{te(`M0 0C${t*.25} ${-t*a} ${t*.75} ${-t*a} ${t} 0C${t*.75} ${t*a} ${t*.25} ${t*a} 0 0Z`,s,1.9,[0,-t*a,0,t*a]),te(`M${t*.08} 0L${t*.82} 0`,null,1.1)}),Ut=(n,e,t,i,s,a=Ht,r=0)=>ut(n,e,r,()=>{for(let o=0;o<i;o++)ut(0,0,o/i*6.2832,()=>te(`M0 0C${t*.45} ${-t*.55} ${t*.95} ${-t*.42} ${t} 0C${t*.95} ${t*.42} ${t*.45} ${t*.55} 0 0Z`,s,1.9,[0,0,t,0]));ht(0,0,t*.28,a,1.8)}),ra=(n,e,t,i,s=Je)=>ut(n,e,i,()=>{te("M0 0C-20 -4 -22 -30 -15 -46C-10 -36 -6 -34 0 -50C6 -34 10 -36 15 -46C22 -30 20 -4 0 0Z",s,2.1/t,[0,-50,0,0]),te("M0 -4C-7 -16 -6 -32 0 -46M0 -4C7 -16 6 -32 0 -46",null,1.3/t)},t),bn=(n,e=3.4)=>{const t=new Path2D(n);Pe.lineCap="round",Pe.strokeStyle=ci,Pe.lineWidth=e+2.4,Pe.stroke(t),Pe.strokeStyle=vi,Pe.lineWidth=e,Pe.stroke(t)};function oa(n,e,t,i,s,a=bt,r=ot){ut(n,e,i,()=>{bn(`M0 0C${t*.5} ${-t*.9} ${t*1.5} ${-t*.8} ${t*1.5} ${-t*.1}C${t*1.5} ${t*.45} ${t*.8} ${t*.45} ${t*.82} ${-t*.02}`,2.4),Vt(t*.35,-t*.52,t*.5,-1.9,a),Vt(t*1.05,-t*.74,t*.48,-.9,ni),Vt(t*1.5,-t*.1,t*.46,.35,a),Ut(t*.86,-t*.06,t*.27,6,r)},1,s)}const vn=n=>{n(),Pe.save(),Pe.translate(ae,0),Pe.scale(-1,1),n(),Pe.restore()};function Bt(n,e=bt,t=Ht){Pe.fillStyle=n,Pe.fillRect(0,0,ae,bi);const i=17;Pe.fillStyle=e,Pe.beginPath(),Pe.rect(0,0,ae,bi),Pe.rect(ae-i,i,-(ae-2*i),bi-2*i),Pe.fill("evenodd"),Pe.strokeStyle=ci,Pe.lineWidth=2,Pe.strokeRect(i,i,ae-2*i,bi-2*i),Pe.lineWidth=1.4,Pe.strokeRect(i+4,i+4,ae-2*i-8,bi-2*i-8);const s=Math.round(ae/24),a=Math.round(bi/24);for(let r=0;r<s;r++)for(const o of[i/2,bi-i/2])ut((r+.5)*ae/s,o,0,()=>{te("M-8 0L0 -5.500L8 0L0 5.500Z",r%2?t:$e,1.2)});for(let r=1;r<a-1;r++)for(const o of[i/2,ae-i/2])ut(o,(r+.5)*bi/a,1.5708,()=>te("M-8 0L0 -5.500L8 0L0 5.500Z",r%2?t:$e,1.2))}const gr=(n,e,t=bt,i=ot)=>{for(let s=0;s<e;s++){const a=n+s*21,r=new Path2D;r.moveTo(-20,bi),r.lineTo(-20,a);const o=40;for(let l=-20-s%2*20;l<ae+40;l+=o)r.bezierCurveTo(l+o*.25,a-15,l+o*.7,a-13,l+o*.62,a-1),r.bezierCurveTo(l+o*.7,a+5,l+o*.9,a+3,l+o,a);r.lineTo(ae+40,bi),r.closePath(),te(r,s%2?i:t,2)}},vr=(n,e,t,i=!1,s=0)=>ut(n,e,s,()=>{if(te(`M${-t*.24} ${-t*.9}L${-t*.36} ${-t*1.4}L${-t*.1} ${-t*1.18}L0 ${-t*1.48}L${t*.1} ${-t*1.18}L${t*.36} ${-t*1.4}L${t*.24} ${-t*.9}Z`,yt),ht(0,0,t,Je),i){te(`M0 ${-t*.82}C${t*.72} ${-t*.4} ${t*.66} ${t*.5} 0 ${t*.8}C${-t*.66} ${t*.5} ${-t*.72} ${-t*.4} 0 ${-t*.82}Z`,$e,2);for(let a=-3;a<=3;a++)for(let r=-1;r<=1;r++)Math.abs(r)*.24<.5-Math.abs(a)*.12&&sn(r*t*.27+a%2*t*.1,a*t*.2,t*.1,t*.12,0,"#d8443a",1.2)}else te(`M${-t*.6} ${-t*.35}C${-t*.75} ${t*.1} ${-t*.55} ${t*.5} ${-t*.3} ${t*.66}`,null,1.7)}),br=(n,e)=>{te("M-52 6C-70 10 -88 22 -98 36C-76 34 -58 30 -42 22Z",e),te("M-50 8C-44 -18 -12 -30 14 -30C22 -48 52 -50 58 -28L74 -22L57 -16C52 14 22 34 -10 30C-32 28 -46 22 -50 8Z",n,2.3,[0,-40,0,34]),te("M-36 2C-20 -16 10 -16 20 -2C6 14 -20 18 -46 24C-42 14 -40 8 -36 2Z",e,2,[0,-14,0,20]),te("M-24 6C-10 0 2 0 12 2M-30 13C-16 8 -6 8 4 9",null,1.4),ht(44,-29,3.3,$e,1.8),ht(44.5,-29,1,ci,0),te("M-4 30L-6 44M8 28L9 43",null,2.4)},Fo=(n,e)=>{te("M-46 0L-76 -24C-70 -8 -70 8 -76 24Z",e),te("M-52 0C-30 -34 28 -34 58 0C28 34 -30 34 -52 0Z",n,2.3,[0,-28,0,28]),te("M-14 -24C-6 -42 14 -42 22 -23ZM-8 25C-4 38 10 38 14 24Z",e,2),te("M30 -20C20 -8 20 8 30 20",null,2);for(let t=0;t<4;t++)for(let i=-1;i<=1;i++)(t<3||!i)&&te(`M${12-t*14} ${i*12-6}a7 7 0 0 0 0 12`,null,1.4);ht(42,-5,4.5,$e,1.8),ht(43,-5,1.6,ci,0)},Is=(n,e,t,i=vi)=>{te(`M${n-3} ${e}v-14h6v14Z`,as,1.8),te(`M${n} ${e-t}C${n+t*.17} ${e-t*.62} ${n+t*.17} ${e-t*.25} ${n} ${e-9}C${n-t*.17} ${e-t*.25} ${n-t*.17} ${e-t*.62} ${n} ${e-t}Z`,i,2.1,[n-t*.15,0,n+t*.15,0]),te(`M${n} ${e-t*.8}V${e-16}M${n} ${e-t*.3}l${t*.08} ${-t*.1}M${n} ${e-t*.42}l${-t*.08} ${-t*.1}M${n} ${e-t*.52}l${t*.06} ${-t*.08}`,null,1.3)},Uv=(n,e,t,i,s,a)=>{a&&(te(`M${n+t*.16} ${e-i}A${t*.34} ${t*.36} 0 0 1 ${n+t*.84} ${e-i}Z`,a,2.1,[n,e-i-t*.3,n+t,e-i]),te(`M${n+t/2} ${e-i-t*.36}v-9`,null,2.2)),te(`M${n} ${e}V${e-i}H${n+t}V${e}Z`,s,2.1,[n,0,n+t,0]);const r=Math.max(1,Math.floor(t/24));for(let o=0;o<r;o++){const l=n+(o+.5)*t/r;te(`M${l-5} ${e-i*.38}v-11a5 5 0 0 1 10 0v11Z`,yi,1.6)}},Xh=(n,e=[$e,"#ead9b4","#dcc391"])=>{let t=22,i=0;for(;t<ae-24;){const s=Math.min(ae-21-t,28+Zi()*34),a=32+Zi()*50;s>12&&Uv(t,n,s,a,e[i%3],i%3===1?[yt,ot,bt][i%9===1?0:i%2?1:2]:void 0),t+=s-2,i++}},is=(n,e,t,i,s=0)=>ut(n,e,s,()=>{const a=new Path2D;for(let r=0;r<16;r++){const o=r%2?t*.7:t;a.lineTo(Math.cos(r*Math.PI/8)*o,Math.sin(r*Math.PI/8)*o)}a.closePath(),te(a,i,2)}),Ye=()=>ae/2,zl=[["pomegranate","רימונים",()=>{Bt($e),vn(()=>{oa(40,250,46,-.3,1),oa(44,96,34,-.2,1,ot,aa)}),bn(`M${Ye()} 272C${Ye()-8} 220 ${Ye()+6} 190 ${Ye()} 150M${Ye()} 214C${Ye()-34} 206 ${Ye()-56} 180 ${Ye()-62} 158M${Ye()} 200C${Ye()+34} 192 ${Ye()+54} 170 ${Ye()+60} 144`,5),Vt(Ye()-6,236,48,2.7),Vt(Ye()+6,230,48,.4),Vt(Ye()-40,196,36,2.2,ot),Vt(Ye()+42,186,36,1,ot),vr(Ye()-62,134,32,!1,-.25),vr(Ye()+62,122,30,!1,.25),vr(Ye(),108,47,!0)}],["peacock","טווס",()=>{Bt($e,ot);const n=Ye(),e=212;for(const[t,i,s]of[[172,13,1],[130,10,.86],[92,7,.72]])for(let a=0;a<i;a++){const r=-Math.PI+.1+a/(i-1)*(Math.PI-.2),o=Math.min(.93,(ae/2-46)/172),l=t/Math.hypot(Math.cos(r)/o,Math.sin(r)/Math.min(1,o+.25));ut(n,e,r,()=>{te(`M0 0L${l-20} 0`,null,2),ut(l,0,0,()=>{te("M-34 0C-20 -20 12 -21 17 0C12 21 -20 20 -34 0Z",a%2?vi:ot,2,[-20,-16,10,16]),sn(0,0,11,11,0,yt,1.6),sn(2,0,6,7,0,bt,1.4)},s)})}te(`M${n-25} 262C${n-36} 222 ${n-20} 196 ${n-11} 172C${n-7} 154 ${n-12} 138 ${n} 128C${n+14} 132 ${n+15} 146 ${n+11} 160C${n+12} 188 ${n+38} 214 ${n+25} 262Z`,bt,2.6,[n-25,0,n+30,0]);for(let t=0;t<4;t++)te(`M${n-17+t} ${204+t*14}q9 9 18 0q9 9 17 0`,null,1.5);te(`M${n+12} 142l16 6l-15 5Z`,yt,1.8),ht(n+4,142,3.6,$e,1.6),ht(n+4.5,142,1.3,ci,0);for(const t of[-9,0,9])te(`M${n} 128L${n+t} 111`,null,1.7),ht(n+t,108,3.6,Ht,1.4)}],["fish","דגים",()=>{Bt("#d9ece4",yi);for(let e=40;e<280;e+=26)for(let t=34+e/26%2*14;t<ae-24;t+=28)te(`M${t-8} ${e}q4 -6 8 0q4 6 8 0`,null,1.1);const n=Math.min(1,ae/400+.06);ut(Ye()-62*n,88,.18,()=>Fo(yt,Je),1.05*n),ut(Ye()+66*n,146,Math.PI-.12,()=>{Pe.scale(1,-1),Fo(bt,ot)},1.1*n),ut(Ye()-46*n,212,-.14,()=>Fo(Je,yt),1.05*n);for(const[e,t,i]of[[70,150,6],[84,136,4],[ae-62,70,6],[ae-76,84,4],[ae-66,226,7],[ae-82,212,4]])ht(e,t,i,$e,1.6)}],["grapes","אשכול",()=>{Bt($e,Dn,Wh);const n=Ye();vn(()=>oa(36,236,40,-.1,1,ot,Dn)),bn(`M${n-118} 62C${n-40} 34 ${n+40} 88 ${n+118} 54M${n} 62V92`,6);for(const[e,t,i,s]of[[-78,92,.2,1],[80,92,-.3,1.02]])ut(n+e,t,i,()=>{te("M0 -34C10 -24 14 -26 30 -28C26 -12 32 -8 40 4C24 6 22 12 20 28C8 20 4 24 0 38C-4 24 -8 20 -20 28C-22 12 -24 6 -40 4C-32 -8 -26 -12 -30 -28C-14 -26 -10 -24 0 -34Z",ni,2.3,[-30,-30,30,30]),te("M0 32V-24M0 6L-26 -16M0 6L26 -16M0 14L-24 6M0 14L24 6",null,1.4)},s);for(let e=0;e<7;e++){const t=[5,6,5,4,3,2,1][e];for(let i=0;i<t;i++)ht(n+(i-(t-1)/2)*25,112+e*22,14,(i+e)%3?Dn:"#7c4a86",2)}}],["doves","שתי ציפורים",()=>{Bt($e);const n=Ye();bn(`M${n} 274C${n-5} 220 ${n+5} 160 ${n} 66`,5);for(let t=0;t<6;t++){const i=246-t*32;Vt(n,i,40-t*3,-.5,t%2?ot:ni),Vt(n,i,40-t*3,Math.PI+.5,t%2?ot:ni)}Ut(n,60,27,8,Je);const e=Math.min(.92,(ae/2-34)/192);ut(n-86*e-4,172,0,()=>br(bt,ot),e),ut(n+86*e+4,172,0,()=>br(ot,bt),-e,e),vn(()=>{ra(50,272,.95,-.15),ra(78,276,.7,.25,yt),Ut(58,66,19,6,yt,Je)})}],["gazelle","איילה",()=>{Bt($e,vi);const n=Ye()+8;te(`M18 254C${ae*.3} 226 ${ae*.7} 244 ${ae-18} 228V282H18Z`,ni),Is(58,252,142),Is(ae-54,244,170,ot),ht(ae*.32,72,21,Ht),ut(n,160,0,()=>{te("M-62 -8C-50 -30 10 -28 32 -30C40 -46 42 -64 50 -76C56 -88 76 -86 82 -74L96 -62C92 -54 82 -54 74 -56C70 -36 68 -16 56 0C50 16 40 18 34 20L38 84H28L18 26C-4 30 -20 28 -32 22L-46 84H-56L-50 24C-62 18 -70 6 -62 -8Z",yt,2.6,[0,-60,0,60]),te("M22 24L10 82H1L8 26ZM-36 22L-30 82H-39L-50 22Z",Ol(yt,-.25),2.2),te("M58 -84C50 -106 58 -122 70 -132C66 -116 68 -104 66 -86ZM66 -86C68 -106 80 -116 92 -122C84 -108 80 -98 74 -84Z",as,2),te("M50 -76C40 -84 32 -84 26 -80C32 -72 40 -68 50 -68Z",yt,2),te("M-64 -8C-74 -10 -76 0 -72 10",null,3.4),ht(74,-72,2.8,ci,0);for(const[e,t]of[[-40,-10],[-24,-16],[-6,-13],[12,-17],[-30,4],[-12,3],[6,0]])ht(e,t,3.6,$e,1.2)}),ra(118,262,.62,-.1),ra(ae-108,260,.62,.1)}],["boat","מפרשית",()=>{Bt("#f6e3b8",yi,Je);const n=Ye();ht(ae*.76,82,30,Je);for(let e=0;e<16;e++)ut(ae*.76,82,e/16*6.283,()=>te("M36 0L47 0",null,2.6));for(const[e,t]of[[84,66],[120,90]])te(`M${e} ${t}q8 -9 14 0q8 -9 14 0`,null,2.2);gr(196,1,ot),te(`M${n-4} 60V200`,null,5),te(`M${n-10} 66C${n-60} 110 ${n-76} 150 ${n-78} 178L${n-10} 182Z`,$e,2.5,[n-70,80,n,180]),te(`M${n+4} 74C${n+42} 106 ${n+58} 140 ${n+62} 176L${n+4} 182Z`,yt,2.5,[n,80,n+60,180]),te(`M${n-48} 118L${n-10} 122M${n-68} 150L${n-10} 154`,null,1.7),te(`M${n-4} 60l30 9l-30 9Z`,Je,2),te(`M${n-92} 190H${n+88}C${n+80} 220 ${n+52} 234 ${n+36} 236H${n-44}C${n-70} 232 ${n-88} 214 ${n-92} 190Z`,as,2.6,[0,190,0,236]),te(`M${n-86} 203H${n+84}`,null,1.8),gr(228,3),Pe.strokeStyle=yi,Pe.lineWidth=17,Pe.strokeRect(8.5,8.5,ae-17,bi-17)}],["city","חומות העיר",()=>{Bt("#cfe6e4",bt),Zi=Us(77),ht(ae*.24,74,24,Ht),te(`M${ae*.5} 74q8 -16 24 -10q10 -14 26 -2q18 0 16 14h-68Z`,$e,2),Xh(188);const e=250;te(`M18 ${e+32}V${e-52}${Array.from({length:Math.round((ae-36)/24)},()=>"h12v-11h12v11").join("")}H${ae-18}V${e+32}Z`,"#e3cd9c",2.4,[0,190,0,280]);for(let t=0;t<4;t++)for(let i=24+t%2*14;i<ae-30;i+=28)te(`M${i} ${e-38+t*17}h20`,null,1.1);te(`M${Ye()-22} ${e+32}V${e-8}a22 24 0 0 1 44 0V${e+32}Z`,yi,2.6),te(`M${Ye()-31} ${e+32}V${e-8}a31 33 0 0 1 62 0V${e+32}`,null,2.2),Is(56,272,92),Is(ae-56,272,104),Pe.strokeStyle=bt,Pe.lineWidth=17,Pe.strokeRect(8.5,8.5,ae-17,bi-17)}],["sun","שמש",()=>{Bt(bt,yt,$e);const n=Ye(),e=150;for(let t=0;t<24;t++)ut(n,e,t/24*6.2832,()=>t%2?te("M58 -7C80 -16 96 6 122 0C98 16 82 2 58 8Z",Je,2):te("M56 -11L128 0L56 11Z",Ht,2,[56,0,128,0]));ht(n,e,60,yt,2.8),ht(n,e,47,Ht,1.8),Ut(n,e,42,12,yt,Je);for(const[t,i]of[[48,50],[ae-48,50],[48,250],[ae-48,250]])is(t,i,21,$e);for(const[t,i]of[[36,150],[ae-36,150]])is(t,i,11,Wh)}],["night","לילה",()=>{Bt(yi,Dn,Ht),Zi=Us(41);for(let n=0;n<26;n++){const e=34+Zi()*(ae-68),t=34+Zi()*128;is(e,t,3+Zi()*6,n%3?$e:Ht,Zi())}te(`M${ae*.68} 44A44 44 0 1 0 ${ae*.68+42} 104A36 36 0 1 1 ${ae*.68} 44Z`,Ht,2.6),te(`M18 206C${ae*.25} 160 ${ae*.45} 190 ${ae*.6} 200S${ae*.9} 176 ${ae-18} 190V282H18Z`,bt),Zi=Us(9),Xh(252,["#3c5fa0","#5b7db8","#2f4a86"]),te(`M18 250C${ae*.3} 238 ${ae*.6} 262 ${ae-18} 246V282H18Z`,"#1d6b6c"),Is(76,268,86,"#1f5a49"),Is(ae-74,266,104,"#1f5a49")}],["orange","עץ תפוזים",()=>{Bt($e,yt,bt);const n=Ye();te(`M${n-10} 222C${n-4} 190 ${n-12} 170 ${n-34} 148M${n} 180C${n+10} 166 ${n+20} 158 ${n+36} 146`,null,9),te(`M${n-11} 226L${n-6} 140H${n+6}L${n+11} 226Z`,as),Zi=Us(5);for(let e=0;e<88;e++){const t=e*2.39996,i=Math.sqrt(e/88)*88;Vt(n+Math.cos(t)*i*1.12,104+Math.sin(t)*i*.78,27,t+.6,e%3?vi:e%2?ni:ot,.36)}for(const[e,t]of[[-62,100],[-28,66],[26,58],[66,88],[-34,128],[8,104],[46,132],[-84,134],[88,124]])ht(n+e,t,14,"#e8842c",2.2),te(`M${n+e-3} ${t-13}l3 -5l4 4`,null,1.8);te(`M${n-44} 222H${n+44}L${n+32} 272H${n-32}Z`,bt,2.6,[n-40,0,n+40,0]),te(`M${n-49} 214H${n+49}V228H${n-49}Z`,ot);for(let e=-2;e<=2;e++)te(`M${n+e*15-6} 248l6 -9l6 9l-6 9Z`,Ht,1.5);vn(()=>{Ut(54,240,20,7,Je),Vt(60,260,30,.1),Vt(48,260,24,3.1),Ut(52,66,15,6,bt)})}],["olive","ענף זית",()=>{Bt("#dcebe0",vi,$e);const n=Ye();ut(n+12,128,0,()=>br($e,"#cddbe6"),Math.min(1.5,ae/270)),bn(`M44 224C${ae*.34} 268 ${ae*.66} 262 ${ae-44} 196`,5);for(let e=0;e<11;e++){const t=(e+.5)/11,i=44+(ae-88)*t,s=224+Math.sin(t*Math.PI)*33-t*28;Vt(i,s,44,-1-t*.3,e%2?vi:ni,.2),Vt(i,s,42,1.1-t*.5,e%2?ni:vi,.2),e%2&&sn(i+9,s+14,7,10,.4,Dn,1.9)}Ut(56,62,18,6,yt,Je),Ut(ae-56,62,18,6,yt,Je)}],["vase","אגרטל",()=>{Bt($e,Je,Ht);const n=Ye(),e=[[-92,96,-.75,yt,.95],[-50,74,-.36,bt,1.05],[0,80,0,Je,1.22],[50,74,.36,Dn,1.05],[92,96,.75,ot,.95]];for(const[t,i]of e)bn(`M${n+t*.08} 188C${n+t*.3} 160 ${n+t*.8} 140 ${n+t} ${i}`,3.4);for(const[t,i]of[[-2.5,74],[-.64,74],[-2,58],[-1.14,58]])Vt(n,186,i,t,i>60?vi:ni,.2);for(const[t,i,s,a,r]of e)ra(n+t,i+14,r,s,a);te(`M${n-24} 176H${n+24}C${n+18} 194 ${n+52} 206 ${n+50} 236C${n+48} 258 ${n+24} 266 ${n+22} 276H${n-22}C${n-24} 266 ${n-48} 258 ${n-50} 236C${n-52} 206 ${n-18} 194 ${n-24} 176Z`,bt,2.7,[n-46,0,n+46,0]),Ut(n,232,22,8,$e,Je),te(`M${n-26} 200Q${n} 210 ${n+26} 200`,null,2),vn(()=>oa(40,262,28,-.4,1,ot,yt))}],["hoopoe","דוכיפת",()=>{Bt("#e6eee2",ot,Je);const n=Ye();bn(`M20 236C${ae*.3} 210 ${ae*.6} 250 ${ae-20} 214`,7);for(let e=0;e<5;e++){const t=(e+.6)/5.4;Vt(20+(ae-40)*t,230-Math.sin(t*6)*6,38,e%2?.9:-.8,e%2?ni:vi)}ut(n,158,0,()=>{te("M-40 26L-104 62L-92 72L-30 46Z",ci,2),te("M-78 48l-6 12M-66 42l-6 13",null,0),te("M-54 44C-52 0 -20 -28 10 -36C14 -62 44 -70 56 -54C62 -44 56 -30 46 -22C46 16 10 58 -30 54C-42 54 -54 52 -54 44Z","#dc9a62",2.6,[0,-50,0,50]),te("M55 -50C80 -54 96 -46 110 -34C92 -40 74 -40 54 -40Z",yi,2);for(let e=0;e<7;e++)ut(34,-58,-2.75+e*.3,()=>{te("M0 0C14 -7 34 -7 46 0C34 7 14 7 0 0Z","#dc9a62",1.9),sn(43,0,6,4,0,ci,0)});te("M-44 40C-34 6 -4 -8 22 -6C18 24 -8 46 -44 40Z",$e,2.4),te("M-36 34C-24 18 -8 6 14 0M-30 40C-12 34 4 18 18 2M-41 28C-34 12 -18 -2 2 -6",null,5.5),ht(42,-48,3.4,ci,0),te("M-10 54l-2 18M2 50l2 18",null,2.6)},Math.min(1.08,ae/340)),Ut(62,74,22,8,yt,Je),Ut(ae-58,252,15,6,Je)}],["butterfly","פרפר",()=>{Bt($e,bt,aa);const n=Math.min(1,ae/380);Pe.save(),Pe.translate(Ye(),150),Pe.scale(n,n);for(const e of[1,-1])ut(0,0,0,()=>{te("M6 -8C30 -100 130 -116 142 -70C150 -30 84 4 6 4Z",bt,2.8,[0,-100,140,0]),te("M6 2C70 6 118 40 98 82C78 114 24 72 6 14Z",ot,2.8,[0,0,100,100]),te("M24 -20C44 -72 104 -88 118 -64C122 -42 72 -14 24 -20Z",Ht,2),sn(92,-60,14,11,-.4,Je,2),sn(62,-44,9,7,-.4,$e,1.7),ht(70,58,15,yt),ht(70,58,7,Je,1.6),ht(40,36,8,$e,1.7);for(let t=0;t<5;t++)ht(134-t*13,-36+t*7.5,3.6,$e,1.2);te("M4 -44C10 -74 26 -92 44 -98",null,2.4),ht(46,-99,4,Je,1.6)},e,1);te("M0 -50C9 -46 8 -34 6 -28C10 0 8 50 0 78C-8 50 -10 0 -6 -28C-8 -34 -9 -46 0 -50Z",ci,2),te("M-6 -8h12M-7 8h14M-6 24h12M-5 40h10",null,0),Pe.restore(),vn(()=>{Ut(48,250,19,7,Je),Vt(66,258,28,.2),Vt(34,258,0,0)})}],["mandala","כוכב שמונה",()=>{Bt(ot,yi,Ht);const n=Ye(),e=150;for(let t=0;t<16;t++)ut(n,e,t/16*6.2832,()=>te("M70 -13C96 -28 116 -14 128 0C116 14 96 28 70 13Z",t%2?$e:bt,2.1,[70,0,128,0]));is(n,e,88,bt),is(n,e,72,$e,Math.PI/8),is(n,e,58,Je),Ut(n,e,46,8,Ht,bt),Ut(n,e,24,8,$e,Je,.39);for(const[t,i]of[[44,44],[ae-44,44],[44,256],[ae-44,256]])Ut(t,i,22,8,Ht,Je);if(ae>340)for(const t of[38,ae-38])is(t,150,17,yt)}],["lighthouse","מגדלור",()=>{Bt("#f2cf9d",yi,$e);const n=Ye()+ae*.1;te(`M${n} 74L18 30V96ZM${n} 74L${ae-18} 40V108Z`,"#f8e6b4",0),gr(190,1,ot),te(`M${n-74} 236C${n-60} 206 ${n-30} 200 ${n} 200S${n+66} 208 ${n+78} 240Z`,as,2.6,[0,200,0,240]),te(`M${n-25} 206L${n-15} 94H${n+15}L${n+25} 206Z`,$e,2.6,[n-22,0,n+26,0]);for(const[e,t,i]of[[116,134,17.4],[156,174,21]])te(`M${n-i} ${e}H${n+i}L${n+i+1.6} ${t}H${n-i-1.6}Z`,Je,2);te(`M${n-22} 88H${n+22}V96H${n-22}Z`,yi),te(`M${n-12} 62H${n+12}V88H${n-12}Z`,Ht),te(`M${n-16} 62Q${n} 36 ${n+16} 62Z`,Je),te(`M${n} 48V38`,null,2.4),te(`M${n-6} 206V192a6 6 0 0 1 12 0V206Z`,yi,2);for(const[e,t]of[[74,128],[104,112],[ae-66,142]])te(`M${e} ${t}q9 -10 15 0q8 -10 15 0`,null,2.4);ut(86,206,-.05,()=>{te("M-34 0H34L24 16H-24Z",Je),te("M0 0V-44L28 -8H0Z",$e)}),gr(226,3),Pe.strokeStyle=yi,Pe.lineWidth=17,Pe.strokeRect(8.5,8.5,ae-17,bi-17)}],["turtle","צב",()=>{Bt("#dff0e8",vi,Ht),ut(Ye(),152,-.42,()=>{for(const[e,t,i]of[[62,-62,-.7],[62,62,.7],[-62,-56,-2.4],[-62,56,2.4]])ut(e,t,i,()=>te("M-14 -15C12 -24 40 -14 46 0C40 14 12 24 -14 15Z",ot,2.6));te("M84 -18C108 -26 132 -16 134 0C132 16 108 26 84 18Z",ot,2.6),ht(118,-9,3,ci,0),ht(118,9,3,ci,0),te("M-84 -8L-108 0L-84 8Z",ot),sn(0,0,90,74,0,vi,3),sn(0,0,77,62,0,yt,2);const n=(e,t,i,s)=>{const a=new Path2D;for(let r=0;r<6;r++)a.lineTo(e+Math.cos(r*Math.PI/3)*i,t+Math.sin(r*Math.PI/3)*i*.92);a.closePath(),te(a,s,2.2),Ut(e,t,i*.5,6,$e,Je)};for(let e=0;e<6;e++){const t=e*Math.PI/3+Math.PI/6;n(Math.cos(t)*45,Math.sin(t)*41,24,e%2?bt:as)}n(0,0,26,Je)},Math.min(1,ae/330)),vn(()=>{oa(38,262,30,-.3,1)}),Ut(60,62,20,7,aa),Ut(ae-56,244,16,7,aa)}],["anemone","כלניות",()=>{Bt("#cfe7ee",Je,$e),te(`M18 214C${ae*.3} 184 ${ae*.7} 212 ${ae-18} 190V282H18Z`,ni);const n=[[.17,124,31,Je],[.36,78,35,Dn],[.55,128,38,Je],[.76,84,34,$e],[.88,158,25,Je],[.31,176,25,aa],[.71,186,25,Dn]];for(const[e,t]of n)bn(`M${ae*e} ${t}Q${ae*e+12} ${(t+270)/2} ${ae*e-4} 274`,3.6);for(const[e,t,i,s]of n){for(const a of[-.5,-1.1,-2.1,-2.7])Vt(ae*e+4,Math.min(262,t+72),26,a,vi,.18);ut(ae*e,t,e*9,()=>{for(let a=0;a<7;a++)ut(0,0,a/7*6.2832,()=>sn(i*.6,0,i*.46,i*.36,0,s,2.1));ht(0,0,i*.36,$e,1.6),ht(0,0,i*.24,ci,0);for(let a=0;a<12;a++)ht(Math.cos(a*.5236)*i*.33,Math.sin(a*.5236)*i*.33,1.7,ci,0)})}}],["tree","עץ החיים",()=>{Bt($e,yi,ot);const n=Ye();vn(()=>{bn(`M${n} 262C${n-4} 220 ${n-12} 200 ${n-46} 188S${n-112*ae/400} 204 ${n-126*ae/400} 168M${n} 190C${n-6} 160 ${n-30} 142 ${n-62} 138S${n-124*ae/400} 124 ${n-122*ae/400} 92M${n} 150C${n-2} 116 ${n-20} 92 ${n-50} 82`,5)}),te(`M${n-13} 272C${n-4} 220 ${n-9} 160 ${n} 84C${n+9} 160 ${n+4} 220 ${n+13} 272Z`,as,2.6),vn(()=>{for(const[e,t,i,s,a]of[[-46,188,34,-1.9,ni],[-76,196,32,2,ot],[-62,138,32,-2,ot],[-88,132,30,2.1,ni],[-50,82,32,-2.5,ni],[-28,98,28,2.4,ot],[-24,160,28,2.6,ni],[-30,232,34,2.9,vi]])Vt(n+e*ae/400*(ae<400?1.06:1),t,i,s,a);vr(n-126*ae/400,154,17),Ut(n-122*ae/400,80,22,8,bt,Ht),ht(n-56,74,10,yt),Ut(n-60,236,16,6,Je),ut(n-108*ae/400,250,0,()=>br(ot,bt),.44)}),Ut(n,66,27,10,Je,Ht)}]],Oo=zl.map(([n,e])=>({id:n,name:e})),Fv=["boat","city","night","olive","hoopoe","lighthouse","anemone"],la=new Map;function Zh(n,e,t,i=1400){const s=`${n}/${e}/${t}/${i}`,a=la.get(s);if(a)return a;const r=document.createElement("canvas");ae=Math.round(bi*e/t),r.width=i,r.height=Math.round(i*t/e),Pe=r.getContext("2d"),Pe.scale(i/ae,i/ae),Zi=Us(11),(zl.find(l=>l[0]===n)||zl[0])[2](),Pe.setTransform(1,0,0,1,0,0);const o=Us(97);Pe.globalCompositeOperation="soft-light";for(let l=0;l<260;l++){const c=o()*r.width,h=o()*r.height,u=(.03+o()*.09)*i,d=Pe.createRadialGradient(c,h,0,c,h,u),f=o()<.5?"255,255,255":"20,30,70";d.addColorStop(0,`rgba(${f},${.05+o()*.12})`),d.addColorStop(1,`rgba(${f},0)`),Pe.fillStyle=d,Pe.fillRect(c-u,h-u,u*2,u*2)}return Pe.globalCompositeOperation="source-over",la.size>24&&la.delete(la.keys().next().value),la.set(s,r),r}const Ov="modulepreload",zv=function(n,e){return new URL(n,e).href},$h={},Bv=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){const r=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");s=Promise.allSettled(t.map(c=>{if(c=zv(c,i),c in $h)return;$h[c]=!0;const h=c.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(!!i)for(let p=r.length-1;p>=0;p--){const x=r[p];if(x.href===c&&(!h||x.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${u}`))return;const f=document.createElement("link");if(f.rel=h?"stylesheet":Ov,h||(f.as="script"),f.crossOrigin="",f.href=c,l&&f.setAttribute("nonce",l),document.head.appendChild(f),h)return new Promise((p,x)=>{f.addEventListener("load",p),f.addEventListener("error",()=>x(new Error(`Unable to preload CSS for ${c}`)))})}))}function a(r){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=r,window.dispatchEvent(o),!o.defaultPrevented)throw r}return s.then(r=>{for(const o of r||[])o.status==="rejected"&&a(o.reason);return e().catch(a)})},ld="KGZ1bmN0aW9uKCl7InVzZSBzdHJpY3QiO2NvbnN0IGV0PVsxLDAsLTEsMF0sc3Q9WzAsMSwwLC0xXSxQPW49Pm4rMiYzO2NsYXNzIFR7Y29uc3RydWN0b3IodCl7dGhpcy5sdj10O2NvbnN0e3c6ZSxoOnN9PXQ7dGhpcy5uPWUqcyx0aGlzLm5iPW5ldyBJbnQxNkFycmF5KHRoaXMubio0KS5maWxsKC0xKTtmb3IobGV0IG89MDtvPHRoaXMubjtvKyspZm9yKGxldCBpPTA7aTw0O2krKyl7Y29uc3Qgcj1vJWUrZXRbaV0sZD1NYXRoLmZsb29yKG8vZSkrc3RbaV07cj49MCYmZD49MCYmcjxlJiZkPHMmJih0aGlzLm5iW28qNCtpXT1kKmUrcil9dGhpcy5ncmlkPXRoaXMubmIuc2xpY2UoKTtmb3IoY29uc3QgbyBvZiB0LmdhdGVzfHxbXSl0aGlzLm5iW28uYSo0K28uZGlyXT1vLmIsdGhpcy5uYltvLmIqNCtQKG8uZGlyKV09by5hO3RoaXMuaGFzRnVzZT10LnBpZWNlcy5zb21lKG89Pm8uZnVzZSksdGhpcy5oYXNMb2NrPXQucGllY2VzLnNvbWUobz0+by5sb2NrKSx0aGlzLmJsYW5rcz10LnN0YXJ0LmZpbHRlcihvPT5vPT09MjU1KS5sZW5ndGh9aW5pdGlhbCgpe2NvbnN0IHQ9e2M6VWludDhBcnJheS5mcm9tKHRoaXMubHYuc3RhcnQpLHQ6MCxkZWFkOiExfTtyZXR1cm4gdGhpcy5zZXR0bGUodC5jKSx0fXBpZWNlKHQpe3JldHVybiB0Pj0yNTQ/bnVsbDp0aGlzLmx2LnBpZWNlc1t0JjMxXX1pc0hvbWUodCxlKXtjb25zdCBzPXRoaXMubHYucGllY2VzW2UmMzFdO3JldHVybiEhcy5ob21lJiZzLmhvbWVbZSYzMj8xOjBdPT09dH1zZXR0bGUodCl7aWYoISghdGhpcy5oYXNGdXNlJiYhdGhpcy5oYXNMb2NrKSlmb3IobGV0IGU9MDtlPHRoaXMubjtlKyspe2NvbnN0IHM9dFtlXTtpZihzPj0yNTR8fHMmNjQpY29udGludWU7Y29uc3Qgbz10aGlzLmx2LnBpZWNlc1tzJjMxXTtpZihvLmZ1c2UmJnRoaXMuaXNIb21lKGUscykpdFtlXXw9NjQ7ZWxzZSBpZihvLmxvY2spZm9yKGxldCBpPTA7aTw0O2krKyl7Y29uc3Qgcj10aGlzLmdyaWRbZSo0K2ldO2lmKHI+PTAmJnRbcl08MjU0JiZ0aGlzLmx2LnBpZWNlc1t0W3JdJjMxXS5rZXkpe3RbZV18PTY0O2JyZWFrfX19fW1vdmFibGUodCl7aWYodD49MjU0KXJldHVybiExO2NvbnN0IGU9dGhpcy5sdi5waWVjZXNbdCYzMV07cmV0dXJuIWUuYm9sdCYmIShlLmxvY2smJiEodCY2NCkpfXJlYWNoKHQsZSxzKXtsZXQgbz0wLGk9dGhpcy5uYltlKjQrc107Zm9yKDtpPj0wJiZpIT09ZSYmdFtpXT09PTI1NSYmbzw4OylvKyssaT10aGlzLm5iW2kqNCtzXTtyZXR1cm4gb31hdCh0LGUscyl7Zm9yKGxldCBvPTA7bzxzO28rKyl0PXRoaXMubmJbdCo0K2VdO3JldHVybiB0fWFwcGx5KHQsZSl7aWYodC5kZWFkKXJldHVybiBudWxsO2NvbnN0IHM9dC5jW2UuY2VsbF07aWYoIXRoaXMubW92YWJsZShzKSlyZXR1cm4gbnVsbDtjb25zdCBvPXRoaXMucmVhY2godC5jLGUuY2VsbCxlLmRpcik7aWYoIW8pcmV0dXJuIG51bGw7Y29uc3QgaT10aGlzLmx2LnBpZWNlc1tzJjMxXSxyPWkuaWNlP286TWF0aC5taW4obyxNYXRoLm1heCgxLGUuZGlzdCkpLGQ9dGhpcy5hdChlLmNlbGwsZS5kaXIsciksbD10LmMuc2xpY2UoKTtsW2UuY2VsbF09MjU1LGxbZF09aS5mbGlwP3NeMzI6cyx0aGlzLnNldHRsZShsKTtjb25zdCBmPXQudCsxO3JldHVybntjOmwsdDpmLGRlYWQ6dGhpcy5oYXNGdXNlJiZ0aGlzLmJ1cm50KGwsZil9fWJ1cm50KHQsZSl7Zm9yKGxldCBzPTA7czx0aGlzLm47cysrKXtjb25zdCBvPXRbc107aWYobz49MjU0fHxvJjY0KWNvbnRpbnVlO2NvbnN0IGk9dGhpcy5sdi5waWVjZXNbbyYzMV0uZnVzZTtpZihpJiZlPj1pKXJldHVybiEwfXJldHVybiExfW1vdmVzKHQpe2NvbnN0IGU9W107aWYodC5kZWFkKXJldHVybiBlO2ZvcihsZXQgcz0wO3M8dGhpcy5uO3MrKyl7Y29uc3Qgbz10LmNbc107aWYoIXRoaXMubW92YWJsZShvKSljb250aW51ZTtjb25zdCBpPXRoaXMubHYucGllY2VzW28mMzFdLmljZTtmb3IobGV0IHI9MDtyPDQ7cisrKXtjb25zdCBkPXRoaXMucmVhY2godC5jLHMscik7aWYoZClpZihpKWUucHVzaCh7Y2VsbDpzLGRpcjpyLGRpc3Q6ZH0pO2Vsc2UgZm9yKGxldCBsPTE7bDw9ZDtsKyspZS5wdXNoKHtjZWxsOnMsZGlyOnIsZGlzdDpsfSl9fXJldHVybiBlfXRyYWNlKHQsZSl7Y29uc3Qgcz1bXTtsZXQgbz1lLmZyb21bMF0saT1lLmZyb21bMV07Zm9yKGxldCByPTA7cjx0aGlzLm4qMjtyKyspe2NvbnN0IGQ9dFtvXTtpZihkPj0yNTQpcmV0dXJue2NlbGxzOnMsb2s6ITF9O2NvbnN0IGw9dGhpcy5sdi5waWVjZXNbZCYzMV0sZj1sLnJhaWw/bC5yYWlsW2QmMzI/MTowXTowO2lmKCEoZiYxPDxpKSlyZXR1cm57Y2VsbHM6cyxvazohMX07Y29uc3QgYT1mPT09MTU/UChpKTozMS1NYXRoLmNsejMyKGYmfigxPDxpKSk7aWYocy5wdXNoKG8pLG89PT1lLnRvWzBdJiZhPT09ZS50b1sxXSlyZXR1cm57Y2VsbHM6cyxvazohMH07Y29uc3QgYz10aGlzLmdyaWRbbyo0K2FdO2lmKGM8MClyZXR1cm57Y2VsbHM6cyxvazohMX07bz1jLGk9UChhKX1yZXR1cm57Y2VsbHM6cyxvazohMX19c29sdmVkKHQpe3JldHVybiB0LmRlYWQ/ITE6dGhpcy5zb2x2ZWRDZWxscyh0LmMpfXNvbHZlZENlbGxzKHQpe2ZvcihsZXQgZT0wO2U8dGhpcy5uO2UrKyl7Y29uc3Qgcz10W2VdO2lmKHM8MjU0JiZ0aGlzLmx2LnBpZWNlc1tzJjMxXS5ob21lJiYhdGhpcy5pc0hvbWUoZSxzKSlyZXR1cm4hMX1mb3IoY29uc3QgZSBvZiB0aGlzLmx2LnRyYWNrc3x8W10paWYoIXRoaXMudHJhY2UodCxlKS5vaylyZXR1cm4hMTtyZXR1cm4hMH1wcmVkZWNlc3NvcnModCl7Y29uc3QgZT1bXSxzPShpLHIpPT57Zm9yKGxldCBkPTA7ZDxpLmxlbmd0aDtkKyspaWYoaVtkXSE9PXJbZF0pcmV0dXJuITE7cmV0dXJuITB9LG89W107Zm9yKGxldCBpPTA7aTx0aGlzLm47aSsrKXRbaV08MjU0JiZ0W2ldJjY0JiZvLnB1c2goaSk7Zm9yKGxldCBpPTA7aTx0aGlzLm47aSsrKXtjb25zdCByPXRbaV07aWYocj49MjU0fHx0aGlzLmx2LnBpZWNlc1tyJjMxXS5ib2x0KWNvbnRpbnVlO2NvbnN0IGQ9dGhpcy5sdi5waWVjZXNbciYzMV07Zm9yKGxldCBsPTA7bDw0O2wrKyl7Y29uc3QgZj10aGlzLnJlYWNoKHQsaSxQKGwpKTtmb3IobGV0IGE9MTthPD1mO2ErKyl7Y29uc3QgYz10aGlzLmF0KGksUChsKSxhKSxtPXQuc2xpY2UoKTttW2ldPTI1NSxtW2NdPWQuZmxpcD9yXjMyOnI7Zm9yKGNvbnN0IHUgb2ZbLTEsLi4ub10pe2NvbnN0IGg9bS5zbGljZSgpO3U+PTAmJihoW3U9PT1pP2M6dV0mPS02NSk7Y29uc3QgZz1oLnNsaWNlKCk7aWYodGhpcy5zZXR0bGUoZyksIXMoZyxoKSljb250aW51ZTtjb25zdCBiPXRoaXMuYXBwbHkoe2M6aCx0Oi0xZTYsZGVhZDohMX0se2NlbGw6YyxkaXI6bCxkaXN0OmF9KTtiJiZzKGIuYyx0KSYmZS5wdXNoKGgpfX19fXJldHVybiBlfXBhY2tNb3Zlcyh0KXtyZXR1cm4gdC5tYXAoZT0+ZS5jZWxsLnRvU3RyaW5nKDM2KSsicmRsdSJbZS5kaXJdKyhlLmRpc3Q+MT9lLmRpc3Q6IiIpKS5qb2luKCIuIil9c3RhdGljIHVucGFja01vdmVzKHQpe3JldHVybiB0P3Quc3BsaXQoIi4iKS5tYXAoZT0+KHtjZWxsOnBhcnNlSW50KGVbMF0sMzYpLGRpcjoicmRsdSIuaW5kZXhPZihlWzFdKSxkaXN0OmUubGVuZ3RoPjI/K2Uuc2xpY2UoMik6MX0pKTpbXX19Y29uc3QgWT02ZTQ7ZnVuY3Rpb24gbnQobix0KXtjb25zdCBlPW4ubHYucGllY2VzW3RdO2lmKCFlLmhvbWUpcmV0dXJuIG51bGw7Y29uc3Qgcz1uLm4sbz1uZXcgVWludDE2QXJyYXkocyoyKS5maWxsKFkpLGk9W107Zm9yKGxldCByPTA7cjwyO3IrKyllLmhvbWVbcl0+PTAmJihvW3IqcytlLmhvbWVbcl1dPTAsaS5wdXNoKHIqcytlLmhvbWVbcl0pKTtmb3IobGV0IHI9MDtyPGkubGVuZ3RoO3IrKyl7Y29uc3QgZD1NYXRoLmZsb29yKGlbcl0vcyksbD1pW3JdJXM7Zm9yKGxldCBmPTA7Zjw0O2YrKyl7bGV0IGE9bDtmb3IobGV0IGM9MDtjPG4uYmxhbmtzJiYoYT1uLm5iW2EqNCtmXSwhKGE8MHx8YT09PWx8fG4ubHYuc3RhcnRbYV09PT0yNTQpKTtjKyspe2NvbnN0IG09ZS5mbGlwPzEtZDpkO29bbSpzK2FdPT09WSYmKG9bbSpzK2FdPW9baVtyXV0rMSxpLnB1c2gobSpzK2EpKX19fXJldHVybiBvfWNsYXNzIEt7Y29uc3RydWN0b3IodCl7dGhpcy5iPXQ7Y29uc3QgZT10Lmx2O3RoaXMudGFibGVzPWUucGllY2VzLm1hcCgobyxpKT0+bnQodCxpKSksdGhpcy5jYW5vbj1uZXcgVWludDhBcnJheSgzMik7Y29uc3Qgcz1uZXcgTWFwO2UucGllY2VzLmZvckVhY2goKG8saSk9Pntjb25zdCByPUpTT04uc3RyaW5naWZ5KFtvLmhvbWUsby5pY2Usby5mbGlwLG8ubG9jayxvLmtleSxvLmZ1c2Usby5yYWlsLG8uYm9sdF0pO3MuaGFzKHIpfHxzLnNldChyLGkpLHRoaXMuY2Fub25baV09cy5nZXQocil9KSx0aGlzLnBsYWluPXQuYmxhbmtzPT09MSYmIShlLmdhdGVzfHxbXSkubGVuZ3RoJiZlLnBpZWNlcy5ldmVyeShvPT5vLmhvbWUmJiFvLmZsaXApfWgodCxlKXtjb25zdCBzPXRoaXMuYixvPXMubjtsZXQgaT0wO2ZvcihsZXQgcj0wO3I8bztyKyspe2NvbnN0IGQ9dFtyXTtpZihkPj0yNTQpY29udGludWU7Y29uc3QgbD10aGlzLnRhYmxlc1tkJjMxXTtpZihsKXtjb25zdCBmPWxbKGQmMzI/bzowKStyXTtpZihmPT09WSlyZXR1cm4gWTtpKz1mfX1yZXR1cm4gdGhpcy5wbGFpbiYmKGkrPXRoaXMuY29uZmxpY3RzKHQpKSxzLmx2LnRyYWNrcyYmaT09PTA/ZT9pKz10aGlzLnJhaWxHdWVzcyh0LGUpOnMuc29sdmVkQ2VsbHModCl8fChpPTEpOmUmJnMubHYudHJhY2tzJiYoaSs9dGhpcy5yYWlsR3Vlc3ModCxlKSksaX1yYWlsR3Vlc3ModCxlKXtjb25zdCBzPXRoaXMuYi5sdi53O2xldCBvPTA7Zm9yKGxldCBpPTA7aTxlLmxlbmd0aDtpKyspe2NvbnN0IHI9ZVtpXTtpZihyPj0yNTQpY29udGludWU7Y29uc3QgZD10aGlzLmNhbm9uW3ImMzFdfHImMzI7bGV0IGw9OTk7Zm9yKGxldCBmPTA7Zjx0Lmxlbmd0aDtmKyspe2lmKHRbZl0+PTI1NHx8KHRoaXMuY2Fub25bdFtmXSYzMV18dFtmXSYzMikhPT1kKWNvbnRpbnVlO2NvbnN0IGE9TWF0aC5hYnMoaSVzLWYlcykrTWF0aC5hYnMoTWF0aC5mbG9vcihpL3MpLU1hdGguZmxvb3IoZi9zKSk7YTxsJiYobD1hKX1vKz1sPT09OTk/MjpsfXJldHVybiBvfWNvbmZsaWN0cyh0KXtjb25zdHt3OmUsaDpzfT10aGlzLmIubHYsbz10aGlzLmIubHYucGllY2VzO2xldCBpPTA7Y29uc3Qgcj1bXSxkPSgpPT57bGV0IGw9MDtmb3IoOzspe2xldCBmPS0xLGE9MDtmb3IobGV0IGM9MDtjPHIubGVuZ3RoO2MrKyl7aWYocltjXTwwKWNvbnRpbnVlO2xldCBtPTA7Zm9yKGxldCB1PTA7dTxyLmxlbmd0aDt1Kyspclt1XT49MCYmKHU+YyYmclt1XTxyW2NdfHx1PGMmJnJbdV0+cltjXSkmJm0rKzttPmEmJihhPW0sZj1jKX1pZihmPDApcmV0dXJuIGw7cltmXT0tMSxsKz0yfX07Zm9yKGxldCBsPTA7bDxzO2wrKyl7ci5sZW5ndGg9MDtmb3IobGV0IGY9MDtmPGU7ZisrKXtjb25zdCBhPXRbbCplK2ZdLGM9YTwyNTQ/b1thJjMxXS5ob21lWzBdOi0xO3IucHVzaChjPj0wJiZNYXRoLmZsb29yKGMvZSk9PT1sP2MlZTotMSl9aSs9ZCgpfWZvcihsZXQgbD0wO2w8ZTtsKyspe3IubGVuZ3RoPTA7Zm9yKGxldCBmPTA7ZjxzO2YrKyl7Y29uc3QgYT10W2YqZStsXSxjPWE8MjU0P29bYSYzMV0uaG9tZVswXTotMTtyLnB1c2goYz49MCYmYyVlPT09bD9NYXRoLmZsb29yKGMvZSk6LTEpfWkrPWQoKX1yZXR1cm4gaX1zb2x2ZSh0PXt9KXtjb25zdCBlPXRoaXMuYixzPWUubixvPXQud2VpZ2h0Pz8xLGk9dC5tYXhOb2Rlcz8/M2U2LHI9dC50MD8/MCxkPXQuZnJvbT90LmZyb20uc2xpY2UoKTplLmluaXRpYWwoKS5jLGw9dC5tYXhNcz9EYXRlLm5vdygpK3QubWF4TXM6MS8wO2xldCBmPTE2Mzg0LGE9bmV3IFVpbnQ4QXJyYXkoZipzKSxjPW5ldyBVaW50MTZBcnJheShmKSxtPW5ldyBVaW50MTZBcnJheShmKSx1PW5ldyBJbnQzMkFycmF5KGYpLGg9bmV3IFVpbnQxNkFycmF5KGYpLGc9bmV3IFVpbnQ4QXJyYXkoZiksYj02NTUzNixXPW5ldyBJbnQzMkFycmF5KGIpLmZpbGwoLTEpLEE9MDtjb25zdCB5PXRoaXMuY2Fub24sTz12PT52Pj0yNTQ/djp5W3YmMzFdfHYmOTYsQj0odixMKT0+e2xldCB4PTIxNjYxMzYyNjE7Zm9yKGxldCBNPTA7TTxzO00rKyl4PU1hdGguaW11bCh4Xk8odltMK01dKSwxNjc3NzYxOSk7cmV0dXJuIHhePXg+Pj4xNSx4Pj4+MH0sTj12PT57bGV0IEw9Qih2LDApJmItMTtmb3IoOzspe2NvbnN0IHg9V1tMXTtpZih4PDApcmV0dXJufkw7bGV0IE09ITA7Y29uc3Qgdz14KnM7Zm9yKGxldCBJPTA7STxzO0krKylpZihPKGFbdytJXSkhPT1PKHZbSV0pKXtNPSExO2JyZWFrfWlmKE0pcmV0dXJuIHg7TD1MKzEmYi0xfX0sUz0odixMLHgsTSx3LEkpPT57aWYoQT09PWYpe2YqPTI7Y29uc3QgRj0oVSx0dCk9Pih0dC5zZXQoVSksdHQpO2E9RihhLG5ldyBVaW50OEFycmF5KGYqcykpLGM9RihjLG5ldyBVaW50MTZBcnJheShmKSksbT1GKG0sbmV3IFVpbnQxNkFycmF5KGYpKSx1PUYodSxuZXcgSW50MzJBcnJheShmKSksaD1GKGgsbmV3IFVpbnQxNkFycmF5KGYpKSxnPUYoZyxuZXcgVWludDhBcnJheShmKSl9aWYoYS5zZXQodixBKnMpLGNbQV09eCxtW0FdPU0sdVtBXT13LGhbQV09SSxXW0xdPUErKyxBKjI+Yil7Yio9MixXPW5ldyBJbnQzMkFycmF5KGIpLmZpbGwoLTEpO2ZvcihsZXQgRj0wO0Y8QTtGKyspe2xldCBVPUIoYSxGKnMpJmItMTtmb3IoO1dbVV0+PTA7KVU9VSsxJmItMTtXW1VdPUZ9fXJldHVybiBBLTF9LEc9W107bGV0IHA9MDtjb25zdCBrPXY9Pntjb25zdCBMPU1hdGgucm91bmQoY1t2XStvKm1bdl0pOyhHW0xdfHwoR1tMXT1bXSkpLnB1c2godiksTDxwJiYocD1MKX0sRT10aGlzLmgoZCx0LnRhcmdldCk7aWYoRT49WSlyZXR1cm57bW92ZXM6bnVsbCxwcm92ZW46ITAsbm9kZXM6MH07ayhTKGQsfk4oZCksMCxFLC0xLDApKTtsZXQgRD0wO2NvbnN0IF89bmV3IFVpbnQ4QXJyYXkocyk7Zm9yKDs7KXtmb3IoO3A8Ry5sZW5ndGgmJiEoR1twXSYmR1twXS5sZW5ndGgpOylwKys7aWYocD49Ry5sZW5ndGgpcmV0dXJue21vdmVzOm51bGwscHJvdmVuOiEwLG5vZGVzOkR9O2NvbnN0IHY9R1twXS5wb3AoKTtpZihnW3ZdKWNvbnRpbnVlO2lmKGdbdl09MSxEKyssXy5zZXQoYS5zdWJhcnJheSh2KnMsdipzK3MpKSxtW3ZdPT09MCYmZS5zb2x2ZWRDZWxscyhfKSl7Y29uc3QgTT1bXTtmb3IobGV0IHc9djt1W3ddPj0wO3c9dVt3XSlNLnB1c2goe2NlbGw6aFt3XSYzMSxkaXI6aFt3XT4+NSYzLGRpc3Q6aFt3XT4+N30pO3JldHVybnttb3ZlczpNLnJldmVyc2UoKSxwcm92ZW46bz09PTEmJiF0LnRhcmdldCxub2RlczpEfX1pZihEPml8fEQlMjA0OD09PTAmJkRhdGUubm93KCk+bClyZXR1cm57bW92ZXM6bnVsbCxwcm92ZW46ITEsbm9kZXM6RH07Y29uc3QgTD17YzpfLHQ6citjW3ZdLGRlYWQ6ITF9LHg9Y1t2XSsxO2Zvcihjb25zdCBNIG9mIGUubW92ZXMoTCkpe2NvbnN0IHc9ZS5hcHBseShMLE0pO2lmKHcuZGVhZCljb250aW51ZTtjb25zdCBJPU4ody5jKSxGPU0uY2VsbHxNLmRpcjw8NXxNLmRpc3Q8PDc7aWYoST49MCl7eDxjW0ldJiYoY1tJXT14LHVbSV09dixoW0ldPUYsYS5zZXQody5jLEkqcyksZ1tJXT0wLGsoSSkpO2NvbnRpbnVlfWNvbnN0IFU9dGhpcy5oKHcuYyx0LnRhcmdldCk7VT49WXx8ayhTKHcuYyx+SSx4LFUsdixGKSl9fX1iZXN0KHQ9e30pe2NvbnN0IGU9dC5tcz8/MTUwMCxvPXRoaXMuYi5uPjEyP1tbMSwuMjVdLFsxLjUsLjNdLFsyLjUsLjVdLFs1LDJdXTpbWzEsLjZdLFsyLC40XSxbNCwxXV07bGV0IGk9e21vdmVzOm51bGwscHJvdmVuOiExLG5vZGVzOjB9O2Zvcihjb25zdFtyLGRdb2YgbylpZihpPXRoaXMuc29sdmUoe2Zyb206dC5mcm9tLHQwOnQudDAsd2VpZ2h0OnIsbWF4TXM6ZSpkLG1heE5vZGVzOjRlNn0pLGkubW92ZXN8fGkucHJvdmVuKXJldHVybiBpO3JldHVybiB0LnRhcmdldCYmKGk9dGhpcy5zb2x2ZSh7ZnJvbTp0LmZyb20sdDA6dC50MCx3ZWlnaHQ6MyxtYXhNczplKjIsdGFyZ2V0OnQudGFyZ2V0LG1heE5vZGVzOjRlNn0pKSxpfX1mdW5jdGlvbiBYKG4sdCxlLHMsbyxpPVtdKXtjb25zdCByPW4qdCxkPW5ldyBTZXQoWy4uLmUsLi4uaV0pLGw9cz8/QXJyYXkuZnJvbSh7bGVuZ3RoOnJ9LChjLG0pPT5tKS5maWx0ZXIoYz0+IWQuaGFzKGMpKSxmPW5ldyBBcnJheShyKS5maWxsKDI1NSk7Zm9yKGNvbnN0IGMgb2YgaSlmW2NdPTI1NDtjb25zdCBhPWwubWFwKChjLG0pPT4oe2hvbWU6W2MsY10sbGFiZWw6U3RyaW5nKG0rMSl9KSk7cmV0dXJuIGwuZm9yRWFjaCgoYyxtKT0+e2ZbY109bXwoYVttXS5sb2NrfHxhW21dLmZ1c2U/NjQ6MCl9KSx7dzpuLGg6dCxwaWVjZXM6YSxzdGFydDpmfX1mdW5jdGlvbiBRKG4sdCxlKXtjb25zdCBzPW5ldyBUKG4pO2xldCBvPVVpbnQ4QXJyYXkuZnJvbShuLnN0YXJ0KTtjb25zdCBpPWM9PmMuam9pbigpLHI9bmV3IFNldChbaShvKV0pO2xldCBkPXQsbD0wO2NvbnN0IGY9KCk9Pntmb3IoY29uc3QgYyBvZiBvKWlmKGM8MjU0JiZjJjY0KXJldHVybiExO3JldHVybiEwfTtmb3IoOyhkPjB8fCFmKCkpJiZsKys8dCo2KzIwMDspe2xldCBjPXMucHJlZGVjZXNzb3JzKG8pO2lmKCFjLmxlbmd0aClyZXR1cm4gbnVsbDtjb25zdCBtPWMuZmlsdGVyKGg9PiFyLmhhcyhpKGgpKSk7bS5sZW5ndGgmJihjPW0pO2NvbnN0IHU9Yy5maWx0ZXIoaD0+VihoKTxWKG8pKTt1Lmxlbmd0aCYmZSgpPC41JiYoYz11KSxvPWNbTWF0aC5mbG9vcihlKCkqYy5sZW5ndGgpXSxyLmFkZChpKG8pKSxkLS19aWYoIWYoKSlyZXR1cm4gbnVsbDtjb25zdCBhPXsuLi5uLHN0YXJ0OkFycmF5LmZyb20obyl9O3JldHVybiBuZXcgVChhKS5zb2x2ZWRDZWxscyhvKT9udWxsOmF9Y29uc3QgVj1uPT57bGV0IHQ9MDtmb3IoY29uc3QgZSBvZiBuKWU8MjU0JiZlJjY0JiZ0Kys7cmV0dXJuIHR9O2Z1bmN0aW9uIHEobil7bGV0IHQ9bj4+PjA7cmV0dXJuKCk9Pnt0PXQrMTgzMTU2NTgxMz4+PjA7bGV0IGU9dDtyZXR1cm4gZT1NYXRoLmltdWwoZV5lPj4+MTUsZXwxKSxlXj1lK01hdGguaW11bChlXmU+Pj43LGV8NjEpLCgoZV5lPj4+MTQpPj4+MCkvNDI5NDk2NzI5Nn19ZnVuY3Rpb24gSihuKXtsZXQgdD0yMTY2MTM2MjYxO2ZvcihsZXQgZT0wO2U8bi5sZW5ndGg7ZSsrKXQ9TWF0aC5pbXVsKHRebi5jaGFyQ29kZUF0KGUpLDE2Nzc3NjE5KTtyZXR1cm4gdD4+PjB9Y29uc3QgQz0obix0KT0+dFtNYXRoLmZsb29yKG4oKSp0Lmxlbmd0aCldO2Z1bmN0aW9uIEgobix0KXtmb3IobGV0IGU9dC5sZW5ndGgtMTtlPjA7ZS0tKXtjb25zdCBzPU1hdGguZmxvb3IobigpKihlKzEpKTtbdFtlXSx0W3NdXT1bdFtzXSx0W2VdXX1yZXR1cm4gdH1jb25zdCBaPVsxLDIsNCw4XTtmdW5jdGlvbiBvdChuLHQsZSxzLG8pe2NvbnN0IGk9bip0LHI9ZD0+e2NvbnN0IGw9ZCVuLGY9TWF0aC5mbG9vcihkL24pLGE9W107cmV0dXJuIGw9PT1uLTEmJmEucHVzaCgwKSxmPT09dC0xJiZhLnB1c2goMSksbD09PTAmJmEucHVzaCgyKSxmPT09MCYmYS5wdXNoKDMpLGF9O2ZvcihsZXQgZD0wO2Q8NDAwO2QrKyl7Y29uc3QgbD1NYXRoLmZsb29yKHMoKSppKTtpZihvLmhhcyhsKXx8IXIobCkubGVuZ3RoKWNvbnRpbnVlO2NvbnN0IGY9QyhzLHIobCkpLGE9W2xdO2xldCBjPWwsbT1mO2Zvcig7YS5sZW5ndGg8ZTspe2NvbnN0IGg9WzAsMSwyLDNdLmZpbHRlcihiPT57aWYoYj09PW0pcmV0dXJuITE7Y29uc3QgVz1jJW4rWzEsMCwtMSwwXVtiXSxBPU1hdGguZmxvb3IoYy9uKStbMCwxLDAsLTFdW2JdLHk9QSpuK1c7cmV0dXJuIFc+PTAmJkE+PTAmJlc8biYmQTx0JiYhYS5pbmNsdWRlcyh5KSYmIW8uaGFzKHkpfSk7aWYoIWgubGVuZ3RoKWJyZWFrO2NvbnN0IGc9QyhzLGgpO2M9YytbMSxuLC0xLC1uXVtnXSxhLnB1c2goYyksbT1QKGcpfWlmKGEubGVuZ3RoPGUpY29udGludWU7Y29uc3QgdT1yKGMpLmZpbHRlcihoPT5oIT09bSYmIShjPT09bCYmaD09PWYpKTtpZih1Lmxlbmd0aClyZXR1cm57Y2VsbHM6YSxmcm9tOltsLGZdLHRvOltjLEMocyx1KV19fXJldHVybiBudWxsfWZ1bmN0aW9uIGl0KG4sdCl7Y29uc3R7dzplLGg6c309bixvPWUqcyxpPW4ud2FsbHN8fFtdO2lmKG4ucmFpbCl7Y29uc3QgdT1uZXcgU2V0KGkpLGg9W10sZz1uZXcgQXJyYXkobykuZmlsbCgwKTtmb3IobGV0IHA9MDtwPChuLnJhaWwudHJhY2tzfHwxKTtwKyspe2NvbnN0IGs9b3QoZSxzLG4ucmFpbC5sZW4sdCx1KTtpZighaylyZXR1cm4gbnVsbDtrLmNlbGxzLmZvckVhY2goKEUsRCk9Pnt1LmFkZChFKTtjb25zdCBfPUQ9PT0wP2suZnJvbVsxXTpbMSxlLC0xLC1lXS5pbmRleE9mKGsuY2VsbHNbRC0xXS1FKSx2PUQ9PT1rLmNlbGxzLmxlbmd0aC0xP2sudG9bMV06WzEsZSwtMSwtZV0uaW5kZXhPZihrLmNlbGxzW0QrMV0tRSk7Z1tFXT1aW19dfFpbdl19KSxoLnB1c2goe2Zyb206ay5mcm9tLHRvOmsudG99KX1jb25zdCBiPUgodCxBcnJheS5mcm9tKHtsZW5ndGg6b30sKHAsayk9PmspLmZpbHRlcihwPT4hdS5oYXMocCkpKSxXPW4uZ2Fwc3x8MTtpZihiLmxlbmd0aDxXKXJldHVybiBudWxsO2NvbnN0IEE9bmV3IEFycmF5KG8pLmZpbGwoMjU1KTtmb3IoY29uc3QgcCBvZiBpKUFbcF09MjU0O2NvbnN0IHk9W107bGV0IE89bi5yYWlsLnBsYWluPz85OTtmb3IobGV0IHA9MDtwPG87cCsrKXtpZihpLmluY2x1ZGVzKHApfHxiLnNsaWNlKDAsVykuaW5jbHVkZXMocCkpY29udGludWU7Y29uc3Qgaz1nW3BdfHwoTy0tID4wPzA6Qyh0LFs1LDEwLDMsNiwxMiw5XSkpO0FbcF09eS5sZW5ndGgseS5wdXNoKHtyYWlsOltrLGtdfSl9Y29uc3QgQj1IKHQseS5tYXAoKHAsayk9PmspLmZpbHRlcihwPT55W3BdLnJhaWxbMF0pKTtmb3IobGV0IHA9MDtwPChuLmZsaXB8fDApJiZwPEIubGVuZ3RoO3ArKyl7Y29uc3Qgaz15W0JbcF1dO2suZmxpcD0hMDtjb25zdCBFPWsucmFpbFswXTtrLnJhaWw9W0UsQyh0LFs1LDEwLDMsNiwxMiw5XS5maWx0ZXIoRD0+RCE9PUUpKV19Y29uc3QgTj1CLnNsaWNlKG4uZmxpcHx8MCk7Zm9yKGxldCBwPTA7cDwobi5pY2V8fDApJiZwPE4ubGVuZ3RoO3ArKyl5W05bcF1dLmljZT0hMDtjb25zdCBTPU4uc2xpY2Uobi5pY2V8fDApLEc9SCh0LHkubWFwKChwLGspPT5rKS5maWx0ZXIocD0+IXlbcF0ucmFpbFswXSkpO2ZvcihsZXQgcD0wO3A8KG4ubG9ja3x8MCkmJnA8Uy5sZW5ndGg7cCsrKXlbU1twXV0ubG9jaz0hMCxBW0EuaW5kZXhPZihTW3BdKV09U1twXXw2NDtpZihuLmxvY2spe2NvbnN0IHA9Ry5sZW5ndGg/R1swXTpTW24ubG9ja107aWYocD09PXZvaWQgMClyZXR1cm4gbnVsbDt5W3BdLmtleT0hMH1yZXR1cm57dzplLGg6cyxwaWVjZXM6eSxzdGFydDpBLHRyYWNrczpoLGdhdGVzOm4uZ2F0ZXN9fWNvbnN0IHI9bi5nYXBzfHwxLGQ9bi5nYXBBdHx8QXJyYXkuZnJvbSh7bGVuZ3RoOnJ9LCh1LGgpPT5vLTEtaCksbD1YKGUscyxkLG4ub3JkZXIsdm9pZCAwLGkpLGY9bC5waWVjZXMubWFwKCh1LGgpPT5oKTtmb3IoY29uc3QgdSBvZiBuLmJvbHR8fFtdKXtjb25zdCBoPWwuc3RhcnRbdV07bC5waWVjZXNbaF0uYm9sdD0hMCxmLnNwbGljZShmLmluZGV4T2YoaCksMSl9Y29uc3QgYT1IKHQsZi5zbGljZSgpKSxjPWwucGllY2VzLmxlbmd0aC0xO2ZvcihsZXQgdT0wO3U8KG4uam9rZXJ8fDApO3UrKyl7Y29uc3QgaD1jLXU7bC5waWVjZXNbaF0uaG9tZT12b2lkIDAsbC5waWVjZXNbaF0ubGFiZWw9IuKYhSIsYS5pbmNsdWRlcyhoKSYmYS5zcGxpY2UoYS5pbmRleE9mKGgpLDEpfWNvbnN0IG09dT0+e2NvbnN0IGg9bC5zdGFydC5maW5kSW5kZXgoZz0+ZzwyNTQmJihnJjMxKT09PXUpO2wuc3RhcnRbaF09dXw2NH07Zm9yKGxldCB1PTA7dTwobi5sb2NrfHwwKTt1Kyspe2NvbnN0IGg9YS5wb3AoKTtpZihoPT09dm9pZCAwKWJyZWFrO2wucGllY2VzW2hdLmxvY2s9ITAsbShoKX1pZihuLmxvY2spZm9yKGxldCB1PTA7dTwobi5rZXl8fDEpO3UrKyl7Y29uc3QgaD1hLnBvcCgpO2lmKGg9PT12b2lkIDApYnJlYWs7bC5waWVjZXNbaF0ua2V5PSEwfWZvcihsZXQgdT0wO3U8KG4uZnVzZXx8MCk7dSsrKXtjb25zdCBoPWEucG9wKCk7aWYoaD09PXZvaWQgMClicmVhaztsLnBpZWNlc1toXS5mdXNlPTk5OSxtKGgpfWZvcihsZXQgdT0wO3U8KG4uZmxpcHx8MCk7dSsrKXtjb25zdCBoPWEucG9wKCk7aWYoaD09PXZvaWQgMClicmVhaztjb25zdCBnPWwucGllY2VzW2hdO2cuZmxpcD0hMCxnLmhvbWU9W2cuaG9tZVswXSwtMV19Zm9yKGxldCB1PTA7dTwobi5pY2V8fDApO3UrKyl7Y29uc3QgaD1hLnBvcCgpO2lmKGg9PT12b2lkIDApYnJlYWs7bC5waWVjZXNbaF0uaWNlPSEwfXJldHVybiBuLmdhdGVzJiYobC5nYXRlcz1uLmdhdGVzKSxsfWZ1bmN0aW9uIHJ0KG4sdCxlKXtjb25zdCBzPW5ldyBUKG4pO2xldCBvPXMuaW5pdGlhbCgpO3QuZm9yRWFjaCgoaSxyKT0+e2NvbnN0IGQ9bztvPXMuYXBwbHkobyxpKTtmb3IobGV0IGw9MDtsPHMubjtsKyspe2NvbnN0IGY9by5jW2xdO2Y8MjU0JiZmJjY0JiZuLnBpZWNlc1tmJjMxXS5mdXNlPT09OTk5JiYhQXJyYXkuZnJvbShkLmMpLmluY2x1ZGVzKGYpJiYobi5waWVjZXNbZiYzMV0uZnVzZT1yKzErZSl9fSl9ZnVuY3Rpb24geihuLHQpe2xldCBlPW51bGwscz0xZTk7Y29uc3Qgbz1uLnRyaWVzPz8yNDtmb3IobGV0IGk9MDtpPG87aSsrKXtjb25zdCByPWl0KG4sdCk7aWYoIXIpY29udGludWU7Y29uc3QgZD0obi5sbytuLmhpKS8yLGw9UShyLG4uc3RlcHM/P01hdGgucm91bmQoZCooMS4yNSt0KCkqMS40KSkrMix0KTtpZighbCljb250aW51ZTtjb25zdCBmPW5ldyBLKG5ldyBUKGwpKTtsZXQgYT1mLnNvbHZlKHttYXhOb2RlczpuLm5vZGVzPz82ZTR9KTtpZighYS5tb3ZlcyYmIWEucHJvdmVuJiYoYT1mLnNvbHZlKHt3ZWlnaHQ6Mi41LG1heE5vZGVzOihuLm5vZGVzPz82ZTQpKjIsdGFyZ2V0OmwudHJhY2tzP1VpbnQ4QXJyYXkuZnJvbShyLnN0YXJ0KTp2b2lkIDB9KSksIWEubW92ZXN8fCFhLm1vdmVzLmxlbmd0aHx8bi5mdXNlJiYocnQobCxhLm1vdmVzLG4uc2xhY2s/PzMpLGwucGllY2VzLnNvbWUobT0+bS5mdXNlPT09OTk5KSkpY29udGludWU7bC5vcHQ9YS5tb3Zlcy5sZW5ndGgsbC5wcm92ZW49YS5wcm92ZW4sbC5zb2w9bmV3IFQobCkucGFja01vdmVzKGEubW92ZXMpO2NvbnN0IGM9bC5vcHQ8bi5sbz8obi5sby1sLm9wdCkqMS41Omwub3B0Pm4uaGk/bC5vcHQtbi5oaTowO2lmKGM8cyYmKHM9YyxlPWwpLCFjKXJldHVybiBsfXJldHVybiBlfWNvbnN0IFI9KG4sdCxlPXQpPT4oe2E6dCpuK24tMSxkaXI6MCxiOmUqbn0pLGx0PShuLHQsZSxzPWUpPT4oe2E6KHQtMSkqbitlLGRpcjoxLGI6c30pLGo9NDtmdW5jdGlvbiBjdChuKXtyZXR1cm4gbjxqPzQuNStuKjEuOTpNYXRoLm1pbig0NCw2K24qMS43LU1hdGgubWF4KDAsbi0xMCkqLjYpfWZ1bmN0aW9uIGZ0KG4sdCxlKXtjb25zdCBzPUooYCR7bn06JHt0fWApLG89cShzKSxpPWg9PmUuZmlsdGVyKGc9Pmc9PT1oKS5sZW5ndGgscj1pKCJzbWFsbCIpJiZ0JTQ9PT0zO2xldCBkPWN0KHQpKihpKCJnYW1ibGUiKT8xLjI6MSktaSgiaGVhZCIpKjM7ciYmKGQqPS41KSxkPU1hdGgubWF4KDMsZCk7Y29uc3QgZj0hciYmdD49NiYmKHQ+PTE0fHxvKCk8LjU1KT80OjMsYT0zLGM9W107aWYodD49MyYmIXIpe2NvbnN0IGg9WyJpY2UiLCJmbGlwIiwibG9jayIsImdhdGUiXTtpZih0Pj02JiZoLnB1c2goImZ1c2UiKSxpKCJza2F0ZXMiKSYmaC5wdXNoKCJpY2UiLCJpY2UiLCJpY2UiKSxpKCJtYXN0ZXIiKSYmaC5wdXNoKCJsb2NrIiwibG9jayIsImxvY2siKSxpKCJmaXJlIikmJmgucHVzaCgiZnVzZSIsImZ1c2UiLCJmdXNlIiksbygpPE1hdGgubWluKC44LC4zNSt0Ki4wMykmJmMucHVzaChDKG8saCkpLHQ+PTExJiZvKCk8LjQpe2NvbnN0IGc9QyhvLGgpO2MuaW5jbHVkZXMoZyl8fGMucHVzaChnKX19Y29uc3QgbT0oYy5pbmNsdWRlcygiaWNlIil8fGMuaW5jbHVkZXMoImZsaXAiKT8yOjEpKyhpKCJnYXAyIik/MTowKTttPjEmJihkKj0uODIpO2NvbnN0IHU9e3c6ZixoOmEsZ2FwczptLGxvOk1hdGgubWF4KDIsTWF0aC5yb3VuZChkLTEuNSkpLGhpOk1hdGgucm91bmQoZCsxLjUpLG5vZGVzOjFlNCx0cmllczo4LGpva2VyOmkoImpva2VyIil9O3JldHVybiB0PGomJiFjLmxlbmd0aCYmKHUuc3RlcHM9TWF0aC5yb3VuZChkK28oKSoxLjQpKSxjLmluY2x1ZGVzKCJpY2UiKSYmKHUuaWNlPTIrKG8oKTwuND8xOjApKSxjLmluY2x1ZGVzKCJmbGlwIikmJih1LmZsaXA9MiksYy5pbmNsdWRlcygibG9jayIpJiYodS5sb2NrPTErKHQ+MTI/MTowKSksYy5pbmNsdWRlcygiZnVzZSIpJiYodS5mdXNlPTEsdS5zbGFjaz1NYXRoLm1heCg0LDktTWF0aC5mbG9vcih0LzYpKStpKCJmaXJlIikqNiksKGMuaW5jbHVkZXMoImdhdGUiKXx8aSgiZ2F0ZSIpKSYmKHUuZ2F0ZXM9W1IoZiwxKV0pLHtzcGVjOnUsbW9kczpjLHNlZWQ6c319ZnVuY3Rpb24gYXQobix0LGUpe2NvbnN0e3NwZWM6cyxtb2RzOm8sc2VlZDppfT1mdChuLHQsZSk7bGV0IHI9eihzLHEoaV4xNTQwNDgzNDc3KSk7cmV0dXJuIHJ8fChyPXooe3c6MyxoOjMsbG86cy5sbyxoaTpzLmhpLHRyaWVzOjMwfSxxKGleNzcpKSkse2x2OnIsbW9kczpvfX1mdW5jdGlvbiBodChuLHQsZSl7Y29uc3Qgcz1xKGUpO2Zvcig7Oyl7Y29uc3Qgbz1RKFgobix0LFtuKnQtMV0pLDYwK24qdCoyMitNYXRoLmZsb29yKHMoKSoyKSxzKTtpZihvKXJldHVybiBvfX1mdW5jdGlvbiB1dChuKXtyZXR1cm4gQyhxKEooImtpbmQiK24pKSxbInBsYWluIiwiaWNlIiwiZmxpcCIsImxvY2siLCJmdXNlIiwiZ2F0ZSIsInJhaWwiLCJtaXgiXSl9ZnVuY3Rpb24gZHQobil7Y29uc3QgdD11dChuKSxlPXEoSigiZGFpbHkiK24pKSxzPXt3OjQsaDozLGxvOjE4LGhpOjI2LG5vZGVzOjZlNCx0cmllczoxNH0sbz17cGxhaW46ey4uLnMsbG86MjYsaGk6MzR9LGljZTp7Li4ucyxnYXBzOjIsaWNlOjQsbG86MTUsaGk6MjJ9LGZsaXA6ey4uLnMsZ2FwczoyLGZsaXA6NCxsbzoxNSxoaToyMn0sbG9jazp7Li4ucyxsb2NrOjJ9LGZ1c2U6ey4uLnMsZnVzZToyLHNsYWNrOjN9LGdhdGU6ey4uLnMsZ2F0ZXM6W1IoNCwxKSxsdCg0LDMsMSldfSxyYWlsOnsuLi5zLHJhaWw6e2xlbjo2LHBsYWluOjJ9LGxvOjEwLGhpOjE4fSxtaXg6ey4uLnMsZ2FwczoyLGljZToyLGxvY2s6MSxnYXRlczpbUig0LDEpXSxsbzoxNCxoaToyMn19O3JldHVybntraW5kOnQsbHY6eihvW3RdLGUpfHx6KG8ucGxhaW4sZSl9fWZ1bmN0aW9uIHB0KG4pe2lmKG4udD09PSJydW4iKXJldHVybiBhdChuLnNlZWQsbi5yb3VuZCxuLnVwcyk7aWYobi50PT09ImNsYXNzaWMiKXJldHVybiBodChuLncsbi5oLG4uc2VlZCk7aWYobi50PT09ImRhaWx5IilyZXR1cm4gZHQobi5kYXkpO2NvbnN0IHQ9bmV3IFQobi5sdik7bGV0IGU7aWYobi5sdi50cmFja3MmJm4ubHYuc29sKXtsZXQgbz10LmluaXRpYWwoKTtmb3IoY29uc3QgaSBvZiBULnVucGFja01vdmVzKG4ubHYuc29sKSlvPXQuYXBwbHkobyxpKXx8bztlPW8uY31jb25zdCBzPW5ldyBLKHQpLmJlc3Qoe2Zyb206VWludDhBcnJheS5mcm9tKG4uYyksdDA6bi5hdCx0YXJnZXQ6ZSxtczoxNjAwfSk7cmV0dXJue21vdmVzOnMubW92ZXMsZGVhZDohcy5tb3ZlcyYmcy5wcm92ZW59fWNvbnN0ICQ9c2VsZjt0eXBlb2YgJC5kb2N1bWVudD4idSImJigkLm9ubWVzc2FnZT1uPT57bGV0IHQ9bnVsbDt0cnl7dD1wdChuLmRhdGEpfWNhdGNoKGUpe2NvbnNvbGUuZXJyb3IoZSl9JC5wb3N0TWVzc2FnZSh7aWQ6bi5kYXRhLmlkLHY6dH0pfSl9KSgpOwo=",Gv=n=>Uint8Array.from(atob(n),e=>e.charCodeAt(0)),Yh=typeof self<"u"&&self.Blob&&new Blob([Gv(ld)],{type:"text/javascript;charset=utf-8"});function Hv(n){let e;try{if(e=Yh&&(self.URL||self.webkitURL).createObjectURL(Yh),!e)throw"";const t=new Worker(e,{name:n?.name});return t.addEventListener("error",()=>{(self.URL||self.webkitURL).revokeObjectURL(e)}),t}catch{return new Worker("data:text/javascript;base64,"+ld,{name:n?.name})}finally{e&&(self.URL||self.webkitURL).revokeObjectURL(e)}}let Vv=0;const rs=new Map,Fs=[null,null];function Ds(n){const e=++Vv,t=n.t==="hint"?0:1,i={...n,id:e},s=()=>Bv(()=>import("./worker-BnavziSl.js"),__vite__mapDeps([0,1,2]),import.meta.url).then(a=>a.doJob(i));try{if(!Fs[t]){const a=new Hv;a.onmessage=r=>{rs.get(r.data.id)?.ok(r.data.v),rs.delete(r.data.id)},a.onerror=()=>{Fs[t]=null,a.terminate();for(const[r,o]of rs)o.k===t&&(rs.delete(r),o.direct().then(o.ok,()=>o.ok(null)))},Fs[t]=a}}catch{return s()}return new Promise(a=>{rs.set(e,{k:t,ok:a,direct:s}),Fs[t].postMessage(i)})}function Wv(){let n=!1;for(const[e,t]of rs)t.k===0&&(n=!0,rs.delete(e),t.ok(null));n&&(Fs[0]?.terminate(),Fs[0]=null)}class Sn{constructor(e){this.lv=e,this.past=[],this.groups=[],this.times=[],this.ms=0,this.board=new fi(e),this.state=this.board.initial()}get moves(){return this.state.t}get steps(){return this.groups.length}get canUndo(){return this.past.length>0}get solved(){return this.board.solved(this.state)}push(e){const t=[],i=this.state;for(const s of e){if(this.state.dead||this.solved)break;const a=this.state.c[s.cell],r=this.board.reach(this.state.c,s.cell,s.dir),o=this.board.apply(this.state,s);if(!o)break;t.push({cell:s.cell,dir:s.dir,dist:this.lv.pieces[a&Ne].ice?r:Math.min(r,Math.max(1,s.dist))}),this.state=o}return t.length&&(this.past.push(i),this.groups.push(t),this.times.push(Math.round(this.ms))),t}undo(){const e=this.past.pop();return e?(this.groups.pop(),this.times.pop(),this.state=e,!0):!1}restart(){this.past=[],this.groups=[],this.times=[],this.state=this.board.initial(),this.ms=0}log(){return this.groups.map(e=>this.board.packMoves(e)).join("/")}save(){return{lv:this.lv,log:this.log(),at:this.times,ms:Math.round(this.ms)}}static restore(e){const t=new Sn(e.lv);if(e.log){for(const[i,s]of e.log.split("/").entries())if(t.ms=e.at?.[i]??0,!t.push(fi.unpackMoves(s)).length)break}return t.ms=e.ms||0,t}}function Xv(n,e){return n<=e+Math.max(1,Math.floor(e*.12))?3:n<=Math.ceil(e*1.6)+2?2:1}function Zv(n){return[n+Math.max(1,Math.floor(n*.12)),Math.ceil(n*1.6)+2]}const xr={wood:{f:410,r:[1,2.42,4.1,6.3],g:[1,.55,.3,.14],d:[.05,.032,.02,.012],noise:.5,nf:2400,thump:.75,tf:118,gain:.95,slide:[620,.8,.1]},ceramic:{f:1480,r:[1,1.71,2.83,4.3],g:[1,.6,.42,.2],d:[.075,.05,.03,.018],noise:.42,nf:5200,thump:.5,tf:150,gain:.62,slide:[2300,1.1,.05]},ice:{f:1980,r:[1,1.48,2.36,3.71,5.2],g:[.8,.7,.5,.35,.2],d:[.13,.1,.07,.04,.02],noise:.5,nf:7e3,thump:.38,tf:135,gain:.5,slide:[3600,.6,.07]},metal:{f:690,r:[1,1.52,2.41,3.83,5.4],g:[.8,.7,.55,.32,.2],d:[.19,.15,.1,.06,.03],noise:.45,nf:4200,thump:.55,tf:125,gain:.55,slide:[1500,2.2,.06]},bronze:{f:372,r:[1,1.99,2.76,4.07,5.43],g:[.9,.5,.5,.3,.16],d:[.34,.22,.15,.08,.04],noise:.4,nf:2600,thump:.6,tf:96,gain:.55,slide:[900,1.8,.07]},stone:{f:860,r:[1,1.83,3.1,4.6],g:[.9,.6,.4,.2],d:[.034,.024,.016,.01],noise:.6,nf:3200,thump:.85,tf:104,gain:.8,slide:[1250,.7,.08]},ember:{f:255,r:[1,2.2,3.7,5.9],g:[1,.5,.34,.2],d:[.045,.03,.02,.012],noise:.7,nf:1700,thump:1,tf:88,gain:.95,slide:[480,.6,.12]},glass:{f:1640,r:[1,1.34,2.09,2.92,4.4],g:[.8,.6,.5,.35,.18],d:[.22,.17,.11,.06,.03],noise:.3,nf:6e3,thump:.5,tf:128,gain:.45,slide:[2700,1.6,.045]}},ca=[{root:50,scale:[0,2,4,5,7,9,11],chords:[[0,2,4,6],[3,5,7,9],[5,7,9,11],[4,6,8,10]],b:[[1,3,5,8],[4,6,8,10],[2,4,6,9],[5,7,9,11]],vol:1.05,bar:6.4,pad:"triangle",cut:700,pluck:"string",dens:.5,oct:1},{root:53,scale:[0,2,4,6,7,9,11],chords:[[0,2,4,8],[1,3,5,8],[5,7,9,11],[4,6,8,11]],b:[[2,4,6,9],[5,7,9,11],[3,5,7,9],[4,6,8,11]],vol:.85,bar:6,pad:"sine",cut:1400,pluck:"kalimba",dens:.62,oct:2},{root:49,scale:[0,2,3,5,7,8,10],chords:[[0,4,7,9],[5,7,9,11],[2,4,6,9],[3,5,7,8]],b:[[6,8,10,12],[2,4,6,9],[5,7,9,12],[4,6,8,11]],vol:1,bar:8,pad:"sine",cut:2200,pluck:"glass",dens:.36,oct:2},{root:45,scale:[0,2,3,5,7,9,10],chords:[[0,2,4,6],[3,5,7,9],[0,2,4,8],[6,8,10,11]],b:[[5,7,9,11],[2,4,6,9],[3,5,7,9],[4,6,8,11]],vol:1.45,bar:4.8,pad:"sawtooth",cut:420,pluck:"low",dens:.7,oct:1},{root:47,scale:[0,1,4,5,7,8,10],chords:[[0,2,4,7],[1,3,5,7],[0,2,4,6],[6,8,10,12]],b:[[3,5,7,10],[1,3,5,8],[5,7,9,12],[1,3,5,7]],vol:1.15,bar:7,pad:"triangle",cut:620,pluck:"string",dens:.42,oct:1},{root:51,scale:[0,2,4,5,7,9,11],chords:[[0,4,8,9],[5,9,11,14],[3,7,9,12],[4,7,8,11]],b:[[1,5,8,10],[4,8,11,13],[2,6,9,11],[5,7,9,12]],vol:.95,bar:7.4,pad:"sine",cut:1100,pluck:"bell",dens:.36,oct:1},{root:43,scale:[0,1,3,5,7,8,10],chords:[[0,4,7,9],[1,5,8,10],[0,4,6,9],[3,5,7,10]],b:[[5,7,9,12],[6,8,10,12],[2,4,6,9],[1,5,8,10]],vol:1.5,bar:5.6,pad:"sawtooth",cut:330,pluck:"low",dens:.6,oct:2},{root:48,scale:[0,2,4,6,7,9,10],chords:[[0,2,4,6],[1,3,5,7],[6,8,10,12],[4,6,8,11]],b:[[3,5,7,10],[1,3,5,8],[5,7,9,11],[4,6,8,10]],vol:1.05,bar:6.6,pad:"triangle",cut:1500,pluck:"bell",dens:.55,oct:2}],zo=n=>440*2**((n-69)/12),ns=48e3;class $v{constructor(){this.ctx=null,this.hits=new Map,this.notes=new Map,this.slideG=null,this.mat="wood",this.song=0,this.timer=0,this.bar=0,this.next=0,this.lastHit=0,this.sfxOn=!0,this.musicOn=!0,this.sfxVol=1,this.musicVol=1,this.energy=0,this.queue=[],this.warming=0,this.imp=null,this.bed=null,this.pre=null,this.bedSrc=null,this.bus=null,this.motif=[],this.send=null}warm(){if(this.queue=[()=>this.imp||(this.imp=this.impulse(2.4,ns)),()=>this.bed||(this.bed=this.slideBed()),()=>{this.hits.has(this.mat)||this.makeHits(this.mat)},...["kalimba","low",ca[this.song].pluck,"glass","bell"].map(e=>()=>this.note(e)),()=>{this.hits.has("metal")||this.makeHits("metal")},()=>this.build()],!this.warming){const e=()=>{const t=this.queue.shift();if(!t){this.warming=0;return}t(),this.warming=window.setTimeout(e,45)};this.warming=window.setTimeout(e,60)}}slideBed(){let e=0;return this.buf(2,(t,i)=>{const s=Math.random()*2-1;return e=e*.6+s*.4,e*(.75+.25*Math.sin(i/190)*Math.sin(i/1230))})}unlock(){if(!this.ctx){if(this.build(),!this.pre)return;this.ctx=this.pre,this.bedSrc?.start(),this.levels(),this.setMaterial(this.mat),this.setSong(this.song),document.addEventListener("visibilitychange",()=>{document.hidden?this.ctx?.suspend():this.ctx?.resume()})}this.ctx.state!=="running"&&!document.hidden&&this.ctx.resume().catch(()=>{})}build(){if(this.pre)return;try{this.pre=new AudioContext({latencyHint:"interactive"})}catch{return}const e=this.pre;this.master=e.createGain();const t=e.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=4,t.attack.value=.002,t.release.value=.16,this.master.connect(t).connect(e.destination),this.master.gain.value=.9,this.sfx=e.createGain(),this.mus=e.createGain(),this.sfx.connect(this.master),this.mus.connect(this.master),this.rev=e.createConvolver(),this.rev.buffer=e.sampleRate===ns&&this.imp?this.imp:this.impulse(2.4,e.sampleRate);const i=e.createGain();i.gain.value=.5,this.rev.connect(i).connect(this.master),this.sfxRev=e.createGain(),this.sfxRev.gain.value=.1,this.sfx.connect(this.sfxRev).connect(this.rev);const s=this.bed||(this.bed=this.slideBed()),a=e.createBufferSource();a.buffer=s,a.loop=!0,this.slideF=e.createBiquadFilter(),this.slideF.type="bandpass",this.slideG=e.createGain(),this.slideG.gain.value=0,a.connect(this.slideF).connect(this.slideG).connect(this.sfx),this.bedSrc=a}levels(){if(!this.ctx)return;const e=this.ctx.currentTime;this.sfx.gain.setTargetAtTime(this.sfxOn?this.sfxVol:0,e,.03),this.mus.gain.setTargetAtTime(this.musicOn?this.musicVol*.5:0,e,.15),this.musicOn&&this.startMusic()}impulse(e,t){const i=Math.floor(t*e),s=new AudioBuffer({numberOfChannels:2,length:i,sampleRate:t});for(let a=0;a<2;a++){const r=s.getChannelData(a);let o=0;for(let l=0;l<i;l++){const c=l/i,h=.75-.6*c;o+=h*(Math.random()*2-1-o),r[l]=o*(1-c)**3.2*(l<400?l/400:1)}}return s}buf(e,t){const i=Math.floor(ns*e),s=new AudioBuffer({numberOfChannels:1,length:i,sampleRate:ns}),a=s.getChannelData(0);for(let r=0;r<i;r++)a[r]=t(r/ns,r);return s}makeHits(e){const t=[0,1,2,3,4].map(()=>this.strike(e));return this.hits.set(e,t),t}prep(e){const t=[],i=()=>{this.hits.has(e)||(t.push(this.strike(e)),t.length===5?this.hits.set(e,t):setTimeout(i,70))};setTimeout(i,700)}strike(e){const t=xr[e],i=t.r.map(()=>1+(Math.random()-.5)*.05),s=t.r.map(()=>.7+Math.random()*.6),a=t.r.map(()=>Math.random()*.6);let r=0,o=0;const l=Math.min(1,2*Math.PI*t.nf/ns);return this.buf(Math.max(...t.d)*5+.06,c=>{let h=0;for(let d=0;d<t.r.length;d++)h+=Math.sin(2*Math.PI*t.f*t.r[d]*i[d]*c+a[d])*t.g[d]*s[d]*Math.exp(-c/t.d[d]);const u=Math.random()*2-1;return r+=l*(u-r),o+=l*(r-o),h+=o*t.noise*3.2*Math.exp(-c/.006),h+=Math.sin(2*Math.PI*(t.tf*c+1.1*(1-Math.exp(-c*60))))*t.thump*Math.exp(-c/.038),h*.36*t.gain*Math.min(1,c/6e-4)})}setMaterial(e){if(this.mat=e,!this.ctx){this.warm();return}this.hits.has(e)||this.makeHits(e);const[t,i]=xr[e].slide;this.slideF.frequency.value=t,this.slideF.Q.value=i}play(e,t,i=1,s=this.sfx,a=0,r=0){const o=this.ctx,l=o.createBufferSource();l.buffer=e,l.playbackRate.value=i;const c=o.createGain();if(c.gain.value=t,l.connect(c),r){const h=o.createStereoPanner();h.pan.value=r,c.connect(h).connect(s)}else c.connect(s);return l.start(a||o.currentTime),c}hit(e,t,i=0){if(!this.ctx||!this.sfxOn)return;const s=t||this.mat,a=this.hits.get(s)||this.makeHits(s),r=performance.now();r-this.lastHit<14&&(e*=.5),this.lastHit=r;const o=Math.min(1,Math.max(0,e)),l=this.ctx.createBiquadFilter();l.type="lowpass",l.Q.value=.5,l.frequency.value=Math.min(18e3,xr[s].f*(.7+13*o**2)+500),l.connect(this.sfx),this.play(a[Math.floor(Math.random()*a.length)],.24+o*.8,.95+Math.random()*.08+o*.03,l,0,i*.5)}slide(e){if(!this.slideG||!this.ctx)return;const t=xr[this.mat].slide;this.slideG.gain.setTargetAtTime(e<.01?0:Math.min(1,e)*t[2]*2.2,this.ctx.currentTime,.012),this.slideF.frequency.setTargetAtTime(t[0]*(.7+e*.7),this.ctx.currentTime,.02)}note(e){let t=this.notes.get(e);if(t)return t;const i=261.63,s=2*Math.PI*i;if(e==="kalimba")t=this.buf(1.3,a=>(Math.sin(s*a)*Math.exp(-a*4.2)+.28*Math.sin(s*5.4*a)*Math.exp(-a*26)+.1*Math.sin(s*2*a)*Math.exp(-a*7))*Math.min(1,a/.002)*.5);else if(e==="bell")t=this.buf(3,a=>(Math.sin(s*a+1.1*Math.sin(s*3.5*a)*Math.exp(-a*3))*Math.exp(-a*1.7)+.35*Math.sin(s*2.76*a)*Math.exp(-a*4))*Math.min(1,a/.002)*.36);else if(e==="glass")t=this.buf(3.4,a=>(Math.sin(s*a)*.7+Math.sin(s*2.005*a)*.24+Math.sin(s*4.1*a)*.14*Math.exp(-a*3))*Math.exp(-a*1.4)*Math.min(1,a/.03)*.42);else if(e==="low")t=this.buf(1.8,a=>{let r=0;for(let o=1;o<9;o++)r+=Math.sin(s*o*a*(1+6e-4*o*o))/o*Math.exp(-a*(1.6+o*1.5));return r*Math.min(1,a/.002)*.36});else{const a=ns,r=Math.round(a/i),o=new Float32Array(r);for(let c=0;c<r;c++)o[c]=Math.random()*2-1;for(let c=0;c<3;c++)for(let h=0;h<r;h++)o[h]=(o[h]+o[(h+1)%r])/2;let l=0;t=this.buf(2.4,c=>{const h=o[l];return o[l]=(o[l]+o[(l+1)%r])*.4985,l=(l+1)%r,h*.9*Math.min(1,c/.001)*(1-c/2.4)})}return this.notes.set(e,t),t}tone(e,t,i,s,a=0,r=0,o=0){const l=this.play(this.note(e),i,zo(t)/261.63,s,a,o);if(r){const c=this.ctx.createGain();c.gain.value=r,l.connect(c).connect(this.rev)}}deg(e,t=0){const i=ca[this.song];return i.root+12*(t+Math.floor(e/7))+i.scale[(e%7+7)%7]}pluck(){const e=ca[this.song].pluck;return e==="low"||e==="string"?"kalimba":e}home(e){if(!this.ctx||!this.sfxOn)return;const t=[0,1,2,4,5],i=Math.min(e,14),s=t[i%5]+7*Math.floor(i/5);this.tone(this.pluck(),this.deg(s,2),.2+Math.min(.16,e*.02),this.sfx,0,.35)}solve(e=0){if(!this.ctx||!this.sfxOn)return;const t=this.ctx.currentTime+.03;[0,2,4,7,9,11,14].forEach((i,s)=>this.tone(this.pluck(),this.deg(i,1+(s>3,0))+12,.26,this.sfx,t+s*.062,.5,(s-3)*.12)),this.tone("low",this.deg(0,0),.4,this.sfx,t,.4),e&&this.tone("glass",this.deg(14,2),.14,this.sfx,t+.5,.6)}star(e){this.ctx&&this.sfxOn&&this.tone("bell",this.deg([4,7,9][e]??9,2),.24,this.sfx,0,.5)}ui(e="move"){!this.ctx||!this.sfxOn||(e==="move"?this.hit(.05):e==="bad"?this.blocked():(this.hit(.35),this.tone("kalimba",this.deg(e==="back"?0:e==="open"?4:2,2),.1,this.sfx,0,.2)))}blocked(){if(!this.ctx||!this.sfxOn)return;const e=this.hits.get(this.mat)||this.makeHits(this.mat);this.play(e[0],.3,.62)}unlockLock(){if(!this.ctx||!this.sfxOn)return;const e=this.ctx.currentTime,t=this.hits.get("metal")||this.makeHits("metal");this.play(t[0],.5,1.5,this.sfx,e),this.play(t[1],.7,.9,this.sfx,e+.085),this.tone("bell",this.deg(4,2),.16,this.sfx,e+.12,.5)}quench(){!this.ctx||!this.sfxOn||this.noise(.5,5200,.16,900)}burn(){!this.ctx||!this.sfxOn||(this.noise(.7,900,.5,120),this.tone("low",this.deg(0,-1),.6,this.sfx,0,.5))}lift(){this.whoosh(),this.hit(.7)}whoosh(){this.ctx&&this.sfxOn&&this.noise(.22,700,.1,2600)}tick(e){this.ctx&&this.sfxOn&&this.tone("kalimba",this.deg(e?1:0,3),e?.12:.06,this.sfx)}noise(e,t,i,s){const a=this.ctx,r=a.currentTime,o=a.createBufferSource();o.buffer=this.notes.get("white")||(()=>{const h=this.buf(1,()=>Math.random()*2-1);return this.notes.set("white",h),h})();const l=a.createBiquadFilter();l.type="bandpass",l.Q.value=.8,l.frequency.setValueAtTime(t,r),l.frequency.exponentialRampToValueAtTime(s,r+e);const c=a.createGain();c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(i,r+.012),c.gain.exponentialRampToValueAtTime(5e-4,r+e),o.connect(l).connect(c).connect(this.sfx),o.start(r),o.stop(r+e)}setSong(e){if(e%=ca.length,!(this.bus&&e===this.song)){if(this.song=e,this.ctx){const t=this.bus;t&&(t.gain.setTargetAtTime(0,this.ctx.currentTime,.28),setTimeout(()=>t.disconnect(),2500)),this.bus=this.ctx.createGain(),this.bus.connect(this.mus)}this.bar=0,this.motif=[],this.ctx&&(this.next=this.ctx.currentTime+.4),this.startMusic()}}startMusic(){!this.ctx||!this.bus||this.timer||(this.next=this.ctx.currentTime+.4,this.timer=window.setInterval(()=>this.sched(),500))}newMotif(e){let t=Math.floor(Math.random()*4);const i=Math.random()<.5?1:-1;return Array.from({length:8},(s,a)=>{if(a&&Math.random()>e*(a%2?.7:1.15))return null;const r=t;return t=Math.max(0,Math.min(7,t+(Math.random()<.7?i:-i)*(Math.random()<.75?1:2))),t===r&&(t=r?r-1:1),r})}sched(){const e=this.ctx;if(e.state!=="running"||!this.musicOn){this.next=Math.max(this.next,e.currentTime+.3);return}for(;this.next<e.currentTime+1.2;){const t=ca[this.song],i=Math.floor(this.bar/4)%4,s=this.bar%4,a=(i===2?t.b:t.chords)[s],r=this.next,o=t.bar,l=e.createBiquadFilter();l.type="lowpass",l.Q.value=.4,l.frequency.setValueAtTime(t.cut*.6,r),l.frequency.linearRampToValueAtTime(t.cut*(1.1+this.energy*.8),r+o*.5),l.frequency.linearRampToValueAtTime(t.cut*.6,r+o+2);const c=e.createGain();c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime((t.pad==="sawtooth"?.05:t.pad==="sine"?.085:.075)*t.vol,r+o*.38),c.gain.linearRampToValueAtTime(0,r+o+2.2),l.connect(c),c.connect(this.bus),this.wire(),a.forEach((d,f)=>{for(const p of[-4,5]){const x=e.createOscillator();x.type=t.pad,x.frequency.value=zo(this.deg(d,0)),x.detune.value=p+(f-1.5)*1.5,x.connect(l),x.start(r),x.stop(r+o+2.3)}});const h=e.createOscillator();h.type="sine",h.frequency.value=zo(this.deg(a[0],-1));const u=e.createGain();u.gain.setValueAtTime(0,r),u.gain.linearRampToValueAtTime(.13*Math.min(1.15,t.vol),r+.5),u.gain.linearRampToValueAtTime(0,r+o+.6),h.connect(u).connect(this.bus),h.start(r),h.stop(r+o+.7),s===0&&(i===0||i===2||!this.motif.length)&&(this.motif=this.newMotif(t.dens)),this.bar%16!==15&&this.motif.forEach((d,f)=>{if(d===null||s===3&&f>4||s===2&&f%2&&Math.random()<.5)return;const p=a[d%4]+(d>3?7:0)+(s===1&&f===6?1:0);this.tone(t.pluck,this.deg(p,t.oct),(f===0?.17:.11+Math.random()*.05)*t.vol,this.bus,r+f/8*o+(Math.random()-.5)*.03,0,(d%4-1.5)*.28),this.energy>.5&&f%4===0&&this.tone(t.pluck,this.deg(p,t.oct)+12,.05*t.vol,this.bus,r+f/8*o+.02,0,.5)}),this.bar++,this.next+=o}}wire(){this.send||(this.send=this.ctx.createGain(),this.send.gain.value=.42,this.mus.connect(this.send).connect(this.rev))}}const he=new $v,hc=[{id:"swap",name:"החלפה",text:"פעם בכל לוח שני: מחליפים בין שני אריחים, והאריח האחרון יוצא מהלוח.",icon:"trade",kind:"tool"},{id:"lift",name:"צבת",text:"פעם בכל לוח שני: מוציאים אריח אחד ונשאר עוד רווח.",icon:"lift",kind:"tool"},{id:"freeze",name:"הקפאה",text:"פעם בלוח: השעון עומד 5 שניות.",icon:"hold",kind:"tool"},{id:"guide",name:"מצפן",text:"פעם בלוח: שלושת המהלכים הבאים משחקים את עצמם.",icon:"compass",kind:"tool"},{id:"recharge",name:"טעינה כפולה",text:"בכל כלי אפשר להשתמש פעמיים בלוח.",icon:"bolt",kind:"tool",needs:["swap","lift","freeze","guide"]},{id:"toolbell",name:"כלי עבודה",text:"כל שימוש בכלי נותן 3 שניות.",icon:"bell",kind:"time",needs:["swap","lift","freeze","guide"]},{id:"homesec",name:"הביתה",text:"אריח שמגיע לראשונה למקומו נותן 0.7 שנייה.",icon:"home",kind:"time",max:3},{id:"rowsec",name:"שורה שלמה",text:"השלמת שורה בפעם הראשונה בלוח נותנת 2 שניות.",icon:"row",kind:"time",max:2},{id:"colsec",name:"עמודה שלמה",text:"השלמת עמודה בפעם הראשונה בלוח נותנת 2 שניות.",icon:"col",kind:"time",max:2},{id:"corner",name:"אבני פינה",text:"אריח פינה שמגיע למקומו נותן שנייה וחצי.",icon:"corner",kind:"time",max:2},{id:"combo",name:"נשימה",text:"שלושה אריחים שמגיעים למקום ברצף מהיר מקפיאים את השעון ל-3 שניות.",icon:"wind",kind:"time"},{id:"clean",name:"יד נקייה",text:"פתרון נקי נותן 5 שניות נוספות.",icon:"star",kind:"time",max:2},{id:"slow",name:"קפיץ רך",text:"השעון איטי ב-12 אחוז.",icon:"clock",kind:"time",max:3},{id:"tank",name:"שעון גדול",text:"השעון מחזיק 25 שניות יותר, ומתמלא מיד ב-15.",icon:"tank",kind:"time",max:2},{id:"think",name:"רגע לחשוב",text:"השעון מתחיל לרוץ רק במהלך הראשון, עד 6 שניות.",icon:"eye",kind:"time",max:2},{id:"wind2",name:"נשמה שנייה",text:"פעם אחת בריצה: כשהזמן נגמר חוזרות 20 שניות.",icon:"heart",kind:"time"},{id:"push",name:"רכבת",text:"דחיפת שני אריחים או יותר יחד מחזירה שנייה, עד 5 פעמים בלוח.",icon:"train",kind:"time",max:2},{id:"tempo",name:"קצב",text:"חמישה מהלכים מהירים ברצף, והשעון רץ בחצי מהירות כל עוד ממשיכים.",icon:"wave",kind:"time"},{id:"interest",name:"ריבית",text:"בסוף לוח מתווספים 12 אחוז מהזמן שנשאר.",icon:"percent",kind:"time",max:2},{id:"sprint",name:"ספרינט",text:"סיום לפני זמן היעד נותן 4 שניות. היעד סופר לאחור בסמל הדגל.",icon:"flag",kind:"time",max:2},{id:"last10",name:"קצה החבל",text:"ב-10 השניות האחרונות השעון רץ בחצי מהירות.",icon:"rope",kind:"time"},{id:"rewind",name:"גלגול לאחור",text:"ביטול מהלך מחזיר גם את הזמן שעבר מאז, עד 20 שניות.",icon:"undo",kind:"time"},{id:"gap2",name:"רווח שני",text:"בכל לוח יש עוד משבצת ריקה.",icon:"gap",kind:"board"},{id:"joker",name:"ג׳וקר",text:"האריח האחרון מתאים לכל מקום.",icon:"joker",kind:"board"},{id:"head",name:"התחלה טובה",text:"לוחות מתחילים 3 מהלכים קרוב יותר לפתרון.",icon:"steps",kind:"board",max:3},{id:"gate",name:"שער קבוע",text:"בכל לוח השורה האמצעית מחוברת מקצה לקצה.",icon:"gate",kind:"board"},{id:"small",name:"מנוחה",text:"כל לוח רביעי קצר במיוחד.",icon:"cup",kind:"board"},{id:"magnet",name:"מגנט",text:"אריח שהבית הריק שלו צמוד אליו קופץ לשם לבד, פעם אחת לכל אריח.",icon:"magnet",kind:"board"},{id:"finish",name:"נחיתה רכה",text:"כשנשארו 3 מהלכים לסיום הלוח מסיים את עצמו.",icon:"check",kind:"board"},{id:"skates",name:"מחליקיים",text:"החלקה על קרח עוצרת את השעון לשנייה וחצי, עד 6 פעמים בלוח. קרח מופיע יותר.",icon:"skate",kind:"time",minRound:3},{id:"master",name:"מפתח מאסטר",text:"מנעול שנפתח במפתח נותן 4 שניות. מנעולים מופיעים יותר.",icon:"key",kind:"time",minRound:3},{id:"fire",name:"חסין אש",text:"לפתילים יש 6 מהלכים נוספים, וכיבוי נותן 4 שניות.",icon:"flame",kind:"time",minRound:3},{id:"xray",name:"עין טובה",text:"אריח שכבר במקום מקבל מסגרת זהב.",icon:"ring",kind:"sense"},{id:"first",name:"דחיפה ראשונה",text:"המהלך הראשון בכל לוח מסומן, ונותן שנייה אם הולכים איתו.",icon:"arrow",kind:"sense"},{id:"gamble",name:"הימור",text:"לוחות ארוכים ב-20 אחוז, ופי שניים ניקוד.",icon:"dice",kind:"score"},{id:"overflow",name:"גלישה",text:"זמן מעבר לקיבולת הופך לניקוד: 25 לכל שנייה.",icon:"cascade",kind:"score"},{id:"keeper",name:"שומר הרצף",text:"פתרון לא נקי מוריד את הרצף רק באחד, לא לאפס.",icon:"shield",kind:"score"},{id:"chain",name:"שרשרת",text:"כל לוח נקי ברצף מוסיף גם שנייה, עד 6.",icon:"chain",kind:"time"},{id:"pick4",name:"מבחר",text:"בוחרים מתוך 4 שדרוגים במקום 3.",icon:"cards",kind:"sense"},{id:"double",name:"שניים במחיר אחד",text:"עכשיו בוחרים עוד שני שדרוגים.",icon:"two",kind:"sense"}],Un=n=>hc.find(e=>e.id===n),Yv=[["recharge","swap"],["recharge","lift"],["recharge","freeze"],["recharge","guide"],["toolbell","swap"],["toolbell","lift"],["toolbell","freeze"],["toolbell","guide"],["toolbell","recharge"],["magnet","homesec"],["magnet","combo"],["magnet","corner"],["gap2","joker"],["gap2","push"],["homesec","corner"],["rowsec","colsec"],["clean","chain"],["keeper","chain"],["keeper","gamble"],["sprint","head"],["sprint","guide"],["sprint","finish"],["overflow","interest"],["overflow","homesec"],["tank","interest"],["tempo","push"],["last10","slow"]],Kv=(n,e)=>{for(const[t,i]of Yv){const s=t===n?i:i===n?t:"";if(s&&e.includes(s))return Un(s)}return null},cs="od-hazaza",Jr=()=>({v:1,levels:{},best:{score:0,round:0,streak:0},classic:{},daily:{},ach:{},seen:[],upsUsed:{},known:{},st:{moves:0,solved:0,ms:0,runs:0,undos:0,hints:0,tiles:0,flips:0,glides:0,locks:0,quench:0,gates:0,burnt:0,clean:0,pushes:0,calm:0,races:0,bestStreak:0,three:0},set:{sfx:!0,music:!0,sfxVol:.9,musicVol:.6,haptics:!0,reduced:!1,cb:!1,quality:"auto",theme:"walnut",pic:"pomegranate",song:-1,sound:"auto"},resume:{}}),En=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:{},hs=n=>typeof n=="string"&&/^[\w:-]{1,40}$/.test(n),Sa=n=>Object.fromEntries(Object.entries(En(n)).filter(([e,t])=>hs(e)&&Number.isFinite(t))),Bo=(n,e)=>{const t=En(e),i={...n};for(const s in n){const a=t[s],r=typeof n[s];typeof a===r&&(r!=="number"||Number.isFinite(a))&&(r!=="string"||hs(a))&&(i[s]=a)}return i},Kh=n=>{const e={};for(const[t,i]of Object.entries(En(n))){const s=Sa(i);hs(t)&&s.s>=1&&Number.isFinite(s.m)&&(e[t]={s:Math.min(3,Math.floor(s.s)),m:s.m,ms:s.ms||0})}return e},qv=n=>{const e={};for(const[t,i]of Object.entries(En(n))){const s=Sa(i);if(!hs(t)||!Number.isFinite(s.ms)||!Number.isFinite(s.moves))continue;const a=En(En(i).ghost).save;let r=!1;try{r=!!a&&Sn.restore(a).board.n>0}catch{}e[t]={ms:s.ms,msMoves:s.msMoves??s.moves,moves:s.moves,...r?{ghost:{save:a}}:{}}}return e},Jv=n=>{try{const e=n;if(!e?.lv?.pieces?.length||!e.lv.start?.length)return!1;const t=Sn.restore(e);return t.board.n===e.lv.w*e.lv.h&&t.state.c.length===t.board.n&&t.state.c.some(i=>i===255)}catch{return!1}},Qv=n=>{const e={};for(const[t,i]of Object.entries(En(n))){const s=En(i);if(s.mode===t){if((t!=="run"||s.s)&&!Jv(s.s)){if(t!=="run")continue;s.s=null,delete s.extra}if(!(t==="journey"&&!(Number.isInteger(s.w)&&Number.isInteger(s.l)&&s.w>=0&&s.w<8&&s.l>=0&&s.l<20))&&!(t==="daily"&&typeof s.day!="string")){if(t==="run"){const a=En(s.run);if(!["seed","round","time","score"].every(o=>Number.isFinite(a[o]))||!Array.isArray(a.ups))continue;const r=o=>Array.isArray(o)?o.filter(l=>hc.some(c=>c.id===l)):void 0;s.run={...a,ups:r(a.ups),...a.pending?{pending:r(a.pending)}:{}},a.pending&&!s.run.pending?.length&&delete s.run.pending}e[t]=s}}}return e};function Hr(n){const e=Jr();if(!n||typeof n!="object")return e;const t=n,i=t.best?.ups,s=Bo(e.set,t.set);return["auto","low","mid","high"].includes(s.quality)||(s.quality="auto"),{v:1,best:{...Bo(e.best,t.best),...Array.isArray(i)?{ups:i.filter(hs)}:{}},st:Bo(e.st,t.st),set:s,levels:Kh(t.levels),classic:qv(t.classic),daily:Kh(t.daily),ach:Sa(t.ach),upsUsed:Sa(t.upsUsed),known:Sa(t.known),resume:Qv(t.resume),seen:Array.isArray(t.seen)?t.seen.filter(hs):[],...Number.isFinite(t.gen)?{gen:t.gen}:{},...hs(t.active)?{active:t.active}:{}}}let D=Jr();function jv(){let n=!1;try{n=!localStorage.getItem(cs),D=Hr(JSON.parse(localStorage.getItem(cs)||"null"))}catch{try{D=Hr(JSON.parse(localStorage.getItem(cs+".bak")||"null"))}catch{D=Jr()}}n&&matchMedia("(prefers-reduced-motion: reduce)").matches&&(D.set.reduced=!0)}let Vr=0;function si(){clearTimeout(Vr),Vr=0;try{const n=JSON.stringify(D),e=localStorage.getItem(cs);e&&Math.random()<.05&&localStorage.setItem(cs+".bak",e),localStorage.setItem(cs,n),window.desktop?.saved?.()}catch{}}function Si(){Vr||(Vr=window.setTimeout(si,250))}function qh(){const{resume:n,...e}=D;return"ODH1."+btoa(unescape(encodeURIComponent(JSON.stringify(e))))}function eb(n){try{const e=n.replace(/\s+/g,"");if(!e.startsWith("ODH1."))return!1;const t=JSON.parse(decodeURIComponent(escape(atob(e.slice(5)))));return!t||typeof t.levels!="object"?!1:(D=Hr({...t,resume:{},active:void 0}),D.gen=Date.now(),si(),!0)}catch{return!1}}function tb(){const n=D.set,e=Jr();D=e,D.set={...n,theme:e.set.theme,pic:e.set.pic,song:e.set.song,sound:e.set.sound},D.gen=Date.now(),si()}const Mr=(n,e)=>{for(const t in e)typeof e[t]=="number"&&(n[t]=Math.max(n[t]||0,e[t]))};function ib(n,e,t){const i=Hr(e);if((i.gen||0)!==(n.gen||0)){if((i.gen||0)>(n.gen||0)){const o=n.set;Object.assign(n,i),n.set=Object.assign(o,i.set)}return}for(const[o,l]of[[n.levels,i.levels],[n.daily,i.daily]])for(const c in l){const h=o[c],u=l[c];o[c]=h?{s:Math.max(h.s,u.s),m:Math.min(h.m,u.m),ms:Math.min(h.ms,u.ms)}:u}for(const o in i.classic){const l=n.classic[o],c=i.classic[o],h=l&&l.ms<=c.ms?l:c;n.classic[o]={...h,moves:Math.min(l?.moves??1e9,c.moves)}}i.best.score>n.best.score&&(n.best.ups=i.best.ups);const{ups:s,...a}=i.best;Mr(n.best,a),Mr(n.st,i.st),Mr(n.upsUsed,i.upsUsed),Mr(n.known,i.known),n.ach={...i.ach,...n.ach},n.seen=[...new Set([...n.seen,...i.seen])],Object.assign(n.set,i.set);const r={...i.resume};if(t){const o=n.resume[t];o?r[t]=o:delete r[t]}n.resume=r}function nb(n,e){addEventListener("storage",t=>{if(!(t.key!==cs||!t.newValue))try{ib(D,JSON.parse(t.newValue),n()),e()}catch{}})}let kn=()=>{},Wr="touch";const Go=n=>{Wr=n,document.documentElement.dataset.in=n},Jh={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right",w:"up",s:"down",a:"left",d:"right",Enter:"ok",NumpadEnter:"ok"," ":"ok",Select:"ok",Escape:"back",Backspace:"back",GoBack:"back",BrowserBack:"back",z:"undo",u:"undo",h:"hint",r:"restart",Tab:"gap",F11:"full"},Qh={KeyW:"up",KeyS:"down",KeyA:"left",KeyD:"right",KeyZ:"undo",KeyU:"undo",KeyH:"hint",KeyR:"restart"};function sb(n){kn=n;let e=0,t=!1;addEventListener("keydown",f=>{const p=f.target;if(p.tagName==="TEXTAREA"||p.tagName==="INPUT"&&p.type==="text"){f.key==="Escape"&&p.blur();return}if((f.ctrlKey||f.metaKey)&&f.code!=="KeyZ")return;const x=Qh[f.code]||Jh[f.key];if(x){if(f.preventDefault(),Go("key"),x==="ok"){if(f.repeat)return;t=!1,clearTimeout(e),e=window.setTimeout(()=>{t=!0,kn("hold","key")},480);return}f.repeat&&!["up","down","left","right","undo"].includes(x)||kn(x,"key")}}),addEventListener("keyup",f=>{if((Qh[f.code]||Jh[f.key])==="ok"){const x=e;clearTimeout(e),e=0,x&&!t&&kn("ok","key"),t=!1}}),addEventListener("pointerdown",f=>Go(f.pointerType==="mouse"?"mouse":"touch"),!0);const i=new Map;let s=!1;const a=(f,p,x)=>{const g=i.get(f);if(!p){i.delete(f),f==="ok"&&g!==void 0&&g>=0&&kn("ok","pad");return}if(g===void 0){Go("pad"),i.set(f,x+380),f!=="ok"&&kn(f,"pad");return}if(f==="ok"){g>=0&&x>g+100&&(i.set(f,-1),kn("hold","pad"));return}x>g&&["up","down","left","right","undo"].includes(f)&&(i.set(f,x+130),kn(f,"pad"))},r=[[0,"ok"],[1,"back"],[2,"undo"],[3,"hint"],[4,"undo"],[5,"gap"],[6,"restart"],[9,"pause"],[12,"up"],[13,"down"],[14,"left"],[15,"right"]],o={k:new Set,ax:[0,0,0,0]},l={96:"ok",23:"ok",97:"back",4:"back",99:"undo",100:"hint",102:"undo",103:"gap",104:"restart",108:"pause",19:"up",20:"down",21:"left",22:"right"};window.__ibpad=f=>{if(s=!0,f.gone){c();return}f.k!==void 0&&(f.down?o.k.add(f.k):o.k.delete(f.k)),f.ax&&(o.ax=f.ax),u(),h||(h=requestAnimationFrame(d))};const c=()=>{o.k.clear(),o.ax=[0,0,0,0],i.clear(),clearTimeout(e),e=0};addEventListener("blur",c),document.addEventListener("visibilitychange",c);let h=0;const u=()=>{const f=performance.now(),p=new Set;let x=s;const g=(m,b)=>{Math.abs(m)>.55&&Math.abs(m)>Math.abs(b)?p.add(m>0?"right":"left"):Math.abs(b)>.55&&p.add(b>0?"down":"up")};if(s){for(const m of o.k)l[m]&&p.add(l[m]);g(o.ax[0],o.ax[1]),g(o.ax[2],o.ax[3])}else for(const m of navigator.getGamepads?.()||[])if(m&&m.connected){x=!0;for(const[b,y]of r)m.buttons[b]?.pressed&&p.add(y);g(m.axes[0]||0,m.axes[1]||0)}for(const m of new Set([...p,...i.keys()]))a(m,p.has(m),f);return x},d=()=>{h=u()?requestAnimationFrame(d):0};addEventListener("gamepadconnected",()=>{h||d()}),[...navigator.getGamepads?.()||[]].some(Boolean)&&d()}function Ho(n,e){const t=[...n.querySelectorAll(".f")].filter(c=>!c.hasAttribute("disabled")&&c.offsetParent!==null||c.dataset.tile!==void 0&&!c.hasAttribute("disabled"));if(!t.length)return!1;const i=document.activeElement;if(!i||!t.includes(i))return wa(n.querySelector(".f[data-first]")||t[0]),!0;const s=i.getBoundingClientRect(),a=s.left+s.width/2,r=s.top+s.height/2;let o=null,l=1e9;for(const c of t){if(c===i)continue;const h=c.getBoundingClientRect(),u=h.left+h.width/2,d=h.top+h.height/2,f=u-a,p=d-r,x=e==="left"?s.left-h.right:e==="right"?h.left-s.right:e==="up"?s.top-h.bottom:h.top-s.bottom,g=e==="left"?-f:e==="right"?f:e==="up"?-p:p;if(g<4||x<-Math.min(s.height,s.width)*.45)continue;const m=e==="left"||e==="right"?Math.max(0,Math.max(h.top-s.bottom,s.top-h.bottom))+Math.abs(p)*.25:Math.max(0,Math.max(h.left-s.right,s.left-h.right))+Math.abs(f)*.25,b=Math.max(0,x)+m*2.2+g*.1;b<l&&(l=b,o=c)}return o?(wa(o),!0):!1}function wa(n){n&&(n.focus({preventScroll:!0}),n.scrollIntoView?.({block:"nearest",inline:"nearest"}))}const Bl="1.0.0",ab="israelb014/od-hazaza",_r="https://israelb014.github.io/od-hazaza/";function us(){return window.desktop?"desktop":window.Capacitor?.isNativePlatform?.()?"android":"web"}const Qr=n=>window.Capacitor?.Plugins?.[n],Gl=new URLSearchParams(location.search);let jh=0;function hi(n,e=.7){if(!D.set.haptics)return;const t=performance.now();if(n!=="big"&&t-jh<28)return;jh=t;const i=Qr("Haptics");if(Wr==="pad"){const[s,a,r]=n==="big"?[170,.5,.45]:n==="land"?[34,.12+e*.3,e*.22]:n==="no"?[60,.25,0]:[22,.16,0];for(const o of navigator.getGamepads?.()||[])o?.vibrationActuator?.playEffect?.("dual-rumble",{duration:s,weakMagnitude:a,strongMagnitude:r})?.catch(()=>{});return}if(us()==="android"&&i)n==="big"?i.notification({type:"SUCCESS"}).catch(()=>{}):i.impact({style:n==="land"&&e>.45?"MEDIUM":"LIGHT"}).catch(()=>{});else if(navigator.vibrate&&matchMedia("(pointer: coarse)").matches)try{navigator.vibrate(n==="big"?[14,40,18]:n==="land"?Math.round(5+e*8):n==="no"?[6,24,6]:6)}catch{}}function eu(n){us()==="desktop"?window.desktop.openExternal(n):window.open(n,"_blank","noopener")}function rb(n){Qr("App")?.addListener?.("backButton",n)}function ob(){us()==="android"?Qr("App")?.exitApp?.():window.desktop?.quit?.()}function lb(n,e){const t=a=>String(a).replace(/^v/,"").split(".").map(r=>parseInt(r,10)||0),i=t(n),s=t(e);for(let a=0;a<3;a++)if((i[a]||0)!==(s[a]||0))return(i[a]||0)-(s[a]||0);return 0}async function cb(n){if(Gl.has("noupdate"))return;const e=us();if(e==="desktop"){let o="";window.desktop.onUpdate(l=>{o=l.version}),window.desktop.onReady(()=>n({version:o,label:"הפעלה מחדש ועדכון",busy:"מפעיל מחדש",apply:async()=>window.desktop.restart()})),window.desktop.checkUpdates();return}if(e==="android"){try{const o=await fetch(`https://api.github.com/repos/${ab}/releases/latest`,{headers:{Accept:"application/vnd.github+json"}});if(!o.ok)return;const l=await o.json(),c=(l.assets||[]).find(h=>/\.apk$/.test(h.name));if(!c||lb(l.tag_name,Bl)<=0)return;n({version:String(l.tag_name).replace(/^v/,""),label:"הורדה והתקנה",busy:"מוריד את הגרסה החדשה",apply:async h=>{const u=Qr("ApkUpdater"),d=await u.addListener("progress",f=>h?.(f.percent));try{await u.downloadAndInstall({url:c.browser_download_url})}finally{d?.remove?.()}}})}catch{}return}if(!("serviceWorker"in navigator)||["localhost","127.0.0.1"].includes(location.hostname)&&!Gl.has("sw"))return;let t=!1,i=!1,s=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener("controllerchange",()=>{s&&!t&&!i&&(t=!0,location.reload()),s=!0});const a=o=>{const l=new MessageChannel;l.port1.onmessage=c=>{c.data===Bl?(i=!0,o.postMessage("skip")):r(o)},o.postMessage("ver",[l.port2])},r=o=>n({version:"",label:"רענון לגרסה החדשה",busy:"מרענן",apply:async()=>o.postMessage("skip")});navigator.serviceWorker.register("./sw.js").then(o=>{o.waiting&&navigator.serviceWorker.controller&&a(o.waiting),o.addEventListener("updatefound",()=>{const l=o.installing;l?.addEventListener("statechange",()=>{l.state==="installed"&&(navigator.serviceWorker.controller?a(l):l.postMessage("skip"))})}),setInterval(()=>o.update().catch(()=>{}),30*60*1e3)}).catch(()=>{})}class ha{constructor(e,t,i,s,a={}){this.stage=e,this.hooks=s,this.hints=0,this.started=!1,this.paused=!1,this.done=!1,this.base=0,this.seen=new Set,this.streak=0,this.lastHome=-1e9,this.plan=null,this.busy=!1,this.free=[],this.peeking=0,this.quiet=0,this.held=null,this.blank=-1,this.sess=a.from?Sn.restore(a.from):new Sn(t),this.started=this.sess.steps>0,this.sound=a.sound||i.sound,he.setMaterial(this.sound),this.view=new Tv(e,i,{onMoves:r=>this.move(r),onSlide:r=>he.slide(r),onGrab:()=>{},onBlocked:()=>{he.blocked(),hi("no")},onLand:(r,o,l,c)=>this.land(r,o,l,c)},this.sess.lv,{pic:a.pic,labels:a.labels,ghosts:a.ghosts}),this.view.xray=D.set.cb,this.sync(),a.from&&this.view.setState(this.sess.state,!0),this.sess.state.dead&&(this.view.enabled=!1,setTimeout(()=>{this.done||s.burnt()},0))}sync(){for(let e=0;e<this.sess.board.n;e++){const t=this.sess.state.c[e];t<Oe&&this.sess.board.isHome(e,t)&&this.seen.add(t&Ne)}}get moves(){return this.base+this.sess.moves-this.free.length}gift(e){const t=this.sess.steps;this.free.push(t),this.move([e]),this.sess.steps===t&&this.free.pop()}get opt(){return this.sess.lv.opt||0}get stars(){return Math.min(this.hints?2:3,Xv(this.moves,this.opt))}get limits(){return Zv(this.opt)}land(e,t,i,s){const a=this.sess.lv.pieces[i&Ne],r=this.view.cx(s)/3;if(e==="hit")he.hit(t,a.ice?"ice":a.fuse?"ember":a.flip?"stone":a.lock?"metal":void 0,r),hi("land",t);else if(e==="unlock")he.unlockLock(),hi("tick");else if(e==="quench")he.quench();else if(e==="flip")he.whoosh();else if(e==="gate")he.whoosh(),D.st.gates++;else if(e==="home"){if(performance.now()<this.quiet)return;const o=i&Ne,l=performance.now();this.seen.has(o)||(this.seen.add(o),this.streak=l-this.lastHome<3200?this.streak+1:0,this.lastHome=l,this.view.setStreak(this.streak),he.home(this.streak),hi("tick"),he.energy=Math.min(1,this.streak/6))}}move(e){if(this.done||this.paused)return;this.unpeek();const t=this.sess.state,i=this.plan?this.key():"",s=this.sess.push(e);if(!s.length){e[0]&&this.view.shake(e[0].cell),he.blocked();return}i&&this.follow(s,i),this.started||(this.started=!0,this.hooks.firstMove?.());const a=this.sess.lv;D.st.moves+=s.length,s.length>1&&D.st.pushes++;for(const h of s){const u=a.pieces[t.c[h.cell]&Ne];u.ice&&D.st.glides++,u.flip&&D.st.flips++}const r=this.sess.state,o=h=>{let u=0;for(let d=0;d<r.c.length;d++){const f=r.c[d];f<Oe&&f&xt&&a.pieces[f&Ne][h]&&!t.c.some(p=>p<Oe&&(p&Ne)===(f&Ne)&&p&xt)&&u++}return u},l=o("lock"),c=o("fuse");if(D.st.locks+=l,D.st.quench+=c,this.view.play(s,r),this.hooks.moved?.(t,s,r),r.dead)this.view.enabled=!1,D.st.burnt++,setTimeout(()=>{this.view.burn(),he.burn(),hi("big")},120),this.hooks.burnt();else if(this.sess.solved)this.finish();else if(a.pieces.some(h=>h.fuse)){let h=99;for(const u of r.c)u<Oe&&!(u&xt)&&a.pieces[u&Ne].fuse&&(h=Math.min(h,a.pieces[u&Ne].fuse-r.t));h<=5&&he.tick(h<=3)}this.hooks.changed()}peek(e,t=!1,i=!1){if(this.done||this.busy||this.paused||this.peeking)return;this.held=this.view.hintOf,this.blank=this.view.activeBlank;const{lv:s,state:a}=this.sess,r=this.sess.board.n,o=new Uint8Array(r).fill(Dt),l=[];for(let c=0;c<r;c++)a.c[c]===Oe&&(o[c]=Oe);for(const c of a.c)if(c<Oe){const h=c&Ne,u=s.pieces[h].home,d=u?u.findIndex(f=>f>=0&&o[f]===Dt):-1;u&&d>=0?o[u[d]]=h|(d?Ji:0)|c&xt:l.push(c)}if(l.length&&s.sol){const c=new Sn(s);c.push(fi.unpackMoves(s.sol)),c.solved?o.set(c.state.c):l.forEach(h=>o[o.indexOf(Dt)]=h)}else for(const c of l)o[o.indexOf(Dt)]=c;if(i)for(let c=0;c<r;c++)o[c]<Oe&&(s.pieces[o[c]&Ne].fuse||s.pieces[o[c]&Ne].lock)&&(o[c]|=xt);this.view.cancelDrag(),this.view.clearHint(),this.view.enabled=!1,this.quiet=1/0,this.view.setState({c:o,t:a.t,dead:!1},t),this.peeking=window.setTimeout(()=>this.unpeek(),e),this.hooks.changed()}unpeek(e=!0){this.peeking&&(clearTimeout(this.peeking),this.peeking=0,this.quiet=0,!this.done&&(this.view.activeBlank=this.blank,this.view.enabled=!this.sess.state.dead,e&&(this.view.setState(this.sess.state),this.held&&this.view.showHint(this.held.m,this.held.ghost)),this.hooks.changed()))}finish(){this.done=!0,this.view.enabled=!1,D.st.solved++,this.hooks.solved()}undo(){return this.unpeek(),this.done||this.busy||!this.sess.undo()?(he.blocked(),!1):(this.free=this.free.filter(e=>e<this.sess.steps),D.st.undos++,this.view.enabled=!0,this.view.setState(this.sess.state),he.hit(.18),hi("tick"),this.hooks.changed(),!0)}restart(){if(this.busy)return;this.unpeek(!1);const e=this.sess.ms;this.sess.restart(),this.free=[],this.done?(this.hints=0,this.started=!1,this.streak=0):this.sess.ms=e,this.done=!1,this.seen.clear(),this.sync(),this.view.enabled=!0,this.view.setState(this.sess.state),he.hit(.4),this.hooks.changed()}tick(e){!this.paused&&!this.done&&this.started&&(this.sess.ms+=e*1e3)}key(){return this.sess.state.c.join()+"|"+(this.sess.lv.pieces.some(e=>e.fuse)?this.sess.state.t:"")}async solve(){const e=this.key();if(this.plan?.key===e)return this.plan.moves;const t=this.sess.state,i=await Ds({t:"hint",lv:this.sess.lv,c:Array.from(t.c),at:t.t});if(!(this.key()!==e||!i))return i.moves?(this.plan={key:e,moves:i.moves},i.moves):i.dead?null:void 0}follow(e,t){const i=this.plan;if(!(!i||i.key!==t)){for(const s of e){const a=i.moves[0];if(!a||a.cell!==s.cell||a.dir!==s.dir||a.dist!==s.dist){this.plan=null;return}i.moves=i.moves.slice(1)}i.key=this.key()}}async auto(e,t=130){this.unpeek(),this.busy=!0,this.view.cancelDrag(),this.view.enabled=!1;for(const i of e){for(;this.paused&&!this.done;)await new Promise(s=>setTimeout(s,80));if(this.done)break;this.move([i]),await new Promise(s=>setTimeout(s,t))}this.busy=!1,!this.done&&!this.sess.state.dead&&(this.view.enabled=!0)}rebase(e,t){const i=this.sess.lv,s=this.sess.state.t,a=e.slice(),r=i.pieces;for(let l=0;l<a.length;l++)a[l]<Oe&&r[a[l]&Ne].fuse&&(a[l]|=xt);if(t!==null){const l=a.findIndex(c=>c<Oe&&(c&Ne)===t);if(i.pieces[t].key&&!a.some(c=>c<Oe&&(c&Ne)!==t&&i.pieces[c&Ne].key))for(let c=0;c<a.length;c++)a[c]<Oe&&i.pieces[a[c]&Ne].lock&&(a[c]|=xt);l>=0&&(a[l]=Dt)}this.base+=s-this.free.length,this.free=[];const o=this.sess.ms;this.sess=new Sn({...i,pieces:r,start:Array.from(a),sol:void 0}),this.sess.ms=o,this.plan=null,this.view.adopt(this.sess.lv,this.sess.state),this.sess.solved&&this.finish(),this.hooks.changed()}dispose(e=!1){clearTimeout(this.peeking),this.peeking=0,this.done=!0,e?this.view.leave():this.view.dispose(),Si()}}function cd(n,e,t,i,s,a=[]){const r=n*e,o=new Set([...t,...a]),l=i??Array.from({length:r},(u,d)=>d).filter(u=>!o.has(u)),c=new Array(r).fill(Dt);for(const u of a)c[u]=Oe;const h=l.map((u,d)=>({home:[u,u],label:String(d+1)}));return l.forEach((u,d)=>{c[u]=d|(h[d].lock||h[d].fuse?xt:0)}),{w:n,h:e,pieces:h,start:c}}function hd(n,e,t){const i=new fi(n);let s=Uint8Array.from(n.start);const a=u=>u.join(),r=new Set([a(s)]);let o=e,l=0;const c=()=>{for(const u of s)if(u<Oe&&u&xt)return!1;return!0};for(;(o>0||!c())&&l++<e*6+200;){let u=i.predecessors(s);if(!u.length)return null;const d=u.filter(p=>!r.has(a(p)));d.length&&(u=d);const f=u.filter(p=>tu(p)<tu(s));f.length&&t()<.5&&(u=f),s=u[Math.floor(t()*u.length)],r.add(a(s)),o--}if(!c())return null;const h={...n,start:Array.from(s)};return new fi(h).solvedCells(s)?null:h}const tu=n=>{let e=0;for(const t of n)t<Oe&&t&xt&&e++;return e},Os=6e4;function hb(n,e){const t=n.lv.pieces[e];if(!t.home)return null;const i=n.n,s=new Uint16Array(i*2).fill(Os),a=[];for(let r=0;r<2;r++)t.home[r]>=0&&(s[r*i+t.home[r]]=0,a.push(r*i+t.home[r]));for(let r=0;r<a.length;r++){const o=Math.floor(a[r]/i),l=a[r]%i;for(let c=0;c<4;c++){let h=l;for(let u=0;u<n.blanks&&(h=n.nb[h*4+c],!(h<0||h===l||n.lv.start[h]===Oe));u++){const d=t.flip?1-o:o;s[d*i+h]===Os&&(s[d*i+h]=s[a[r]]+1,a.push(d*i+h))}}}return s}class ub{constructor(e){this.b=e;const t=e.lv;this.tables=t.pieces.map((s,a)=>hb(e,a)),this.canon=new Uint8Array(32);const i=new Map;t.pieces.forEach((s,a)=>{const r=JSON.stringify([s.home,s.ice,s.flip,s.lock,s.key,s.fuse,s.rail,s.bolt]);i.has(r)||i.set(r,a),this.canon[a]=i.get(r)}),this.plain=e.blanks===1&&!(t.gates||[]).length&&t.pieces.every(s=>s.home&&!s.flip)}h(e,t){const i=this.b,s=i.n;let a=0;for(let r=0;r<s;r++){const o=e[r];if(o>=Oe)continue;const l=this.tables[o&Ne];if(l){const c=l[(o&Ji?s:0)+r];if(c===Os)return Os;a+=c}}return this.plain&&(a+=this.conflicts(e)),i.lv.tracks&&a===0?t?a+=this.railGuess(e,t):i.solvedCells(e)||(a=1):t&&i.lv.tracks&&(a+=this.railGuess(e,t)),a}railGuess(e,t){const i=this.b.lv.w;let s=0;for(let a=0;a<t.length;a++){const r=t[a];if(r>=Oe)continue;const o=this.canon[r&Ne]|r&Ji;let l=99;for(let c=0;c<e.length;c++){if(e[c]>=Oe||(this.canon[e[c]&Ne]|e[c]&Ji)!==o)continue;const h=Math.abs(a%i-c%i)+Math.abs(Math.floor(a/i)-Math.floor(c/i));h<l&&(l=h)}s+=l===99?2:l}return s}conflicts(e){const{w:t,h:i}=this.b.lv,s=this.b.lv.pieces;let a=0;const r=[],o=()=>{let l=0;for(;;){let c=-1,h=0;for(let u=0;u<r.length;u++){if(r[u]<0)continue;let d=0;for(let f=0;f<r.length;f++)r[f]>=0&&(f>u&&r[f]<r[u]||f<u&&r[f]>r[u])&&d++;d>h&&(h=d,c=u)}if(c<0)return l;r[c]=-1,l+=2}};for(let l=0;l<i;l++){r.length=0;for(let c=0;c<t;c++){const h=e[l*t+c],u=h<Oe?s[h&Ne].home[0]:-1;r.push(u>=0&&Math.floor(u/t)===l?u%t:-1)}a+=o()}for(let l=0;l<t;l++){r.length=0;for(let c=0;c<i;c++){const h=e[c*t+l],u=h<Oe?s[h&Ne].home[0]:-1;r.push(u>=0&&u%t===l?Math.floor(u/t):-1)}a+=o()}return a}solve(e={}){const t=this.b,i=t.n,s=e.weight??1,a=e.maxNodes??3e6,r=e.t0??0,o=e.from?e.from.slice():t.initial().c,l=e.maxMs?Date.now()+e.maxMs:1/0;let c=16384,h=new Uint8Array(c*i),u=new Uint16Array(c),d=new Uint16Array(c),f=new Int32Array(c),p=new Uint16Array(c),x=new Uint8Array(c),g=65536,m=new Int32Array(g).fill(-1),b=0;const y=this.canon,_=I=>I>=Oe?I:y[I&Ne]|I&(Ji|xt),R=(I,U)=>{let G=2166136261;for(let O=0;O<i;O++)G=Math.imul(G^_(I[U+O]),16777619);return G^=G>>>15,G>>>0},w=I=>{let U=R(I,0)&g-1;for(;;){const G=m[U];if(G<0)return~U;let O=!0;const $=G*i;for(let X=0;X<i;X++)if(_(h[$+X])!==_(I[X])){O=!1;break}if(O)return G;U=U+1&g-1}},v=(I,U,G,O,$,X)=>{if(b===c){c*=2;const q=(oe,Se)=>(Se.set(oe),Se);h=q(h,new Uint8Array(c*i)),u=q(u,new Uint16Array(c)),d=q(d,new Uint16Array(c)),f=q(f,new Int32Array(c)),p=q(p,new Uint16Array(c)),x=q(x,new Uint8Array(c))}if(h.set(I,b*i),u[b]=G,d[b]=O,f[b]=$,p[b]=X,m[U]=b++,b*2>g){g*=2,m=new Int32Array(g).fill(-1);for(let q=0;q<b;q++){let oe=R(h,q*i)&g-1;for(;m[oe]>=0;)oe=oe+1&g-1;m[oe]=q}}return b-1},M=[];let A=0;const E=I=>{const U=Math.round(u[I]+s*d[I]);(M[U]||(M[U]=[])).push(I),U<A&&(A=U)},L=this.h(o,e.target);if(L>=Os)return{moves:null,proven:!0,nodes:0};E(v(o,~w(o),0,L,-1,0));let F=0;const N=new Uint8Array(i);for(;;){for(;A<M.length&&!(M[A]&&M[A].length);)A++;if(A>=M.length)return{moves:null,proven:!0,nodes:F};const I=M[A].pop();if(x[I])continue;if(x[I]=1,F++,N.set(h.subarray(I*i,I*i+i)),d[I]===0&&t.solvedCells(N)){const O=[];for(let $=I;f[$]>=0;$=f[$])O.push({cell:p[$]&31,dir:p[$]>>5&3,dist:p[$]>>7});return{moves:O.reverse(),proven:s===1&&!e.target,nodes:F}}if(F>a||F%2048===0&&Date.now()>l)return{moves:null,proven:!1,nodes:F};const U={c:N,t:r+u[I],dead:!1},G=u[I]+1;for(const O of t.moves(U)){const $=t.apply(U,O);if($.dead)continue;const X=w($.c),q=O.cell|O.dir<<5|O.dist<<7;if(X>=0){G<u[X]&&(u[X]=G,f[X]=I,p[X]=q,h.set($.c,X*i),x[X]=0,E(X));continue}const oe=this.h($.c,e.target);oe>=Os||E(v($.c,~X,G,oe,I,q))}}}best(e={}){const t=e.ms??1500,s=this.b.n>12?[[1,.25],[1.5,.3],[2.5,.5],[5,2]]:[[1,.6],[2,.4],[4,1]];let a={moves:null,proven:!1,nodes:0};for(const[r,o]of s)if(a=this.solve({from:e.from,t0:e.t0,weight:r,maxMs:t*o,maxNodes:4e6}),a.moves||a.proven)return a;return e.target&&(a=this.solve({from:e.from,t0:e.t0,weight:3,maxMs:t*2,target:e.target,maxNodes:4e6})),a}}function gs(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function jr(n){let e=2166136261;for(let t=0;t<n.length;t++)e=Math.imul(e^n.charCodeAt(t),16777619);return e>>>0}const Vn=(n,e)=>e[Math.floor(n()*e.length)];function ga(n,e){for(let t=e.length-1;t>0;t--){const i=Math.floor(n()*(t+1));[e[t],e[i]]=[e[i],e[t]]}return e}const iu=[1,2,4,8];function db(n,e,t,i,s){const a=n*e,r=o=>{const l=o%n,c=Math.floor(o/n),h=[];return l===n-1&&h.push(0),c===e-1&&h.push(1),l===0&&h.push(2),c===0&&h.push(3),h};for(let o=0;o<400;o++){const l=Math.floor(i()*a);if(s.has(l)||!r(l).length)continue;const c=Vn(i,r(l)),h=[l];let u=l,d=c;for(;h.length<t;){const p=[0,1,2,3].filter(g=>{if(g===d)return!1;const m=u%n+[1,0,-1,0][g],b=Math.floor(u/n)+[0,1,0,-1][g],y=b*n+m;return m>=0&&b>=0&&m<n&&b<e&&!h.includes(y)&&!s.has(y)});if(!p.length)break;const x=Vn(i,p);u=u+[1,n,-1,-n][x],h.push(u),d=Yi(x)}if(h.length<t)continue;const f=r(u).filter(p=>p!==d&&!(u===l&&p===c));if(f.length)return{cells:h,from:[l,c],to:[u,Vn(i,f)]}}return null}function fb(n,e){const{w:t,h:i}=n,s=t*i,a=n.walls||[];if(n.rail){const f=new Set(a),p=[],x=new Array(s).fill(0);for(let A=0;A<(n.rail.tracks||1);A++){const E=db(t,i,n.rail.len,e,f);if(!E)return null;E.cells.forEach((L,F)=>{f.add(L);const N=F===0?E.from[1]:[1,t,-1,-t].indexOf(E.cells[F-1]-L),I=F===E.cells.length-1?E.to[1]:[1,t,-1,-t].indexOf(E.cells[F+1]-L);x[L]=iu[N]|iu[I]}),p.push({from:E.from,to:E.to})}const g=ga(e,Array.from({length:s},(A,E)=>E).filter(A=>!f.has(A))),m=n.gaps||1;if(g.length<m)return null;const b=new Array(s).fill(Dt);for(const A of a)b[A]=Oe;const y=[];let _=n.rail.plain??99;for(let A=0;A<s;A++){if(a.includes(A)||g.slice(0,m).includes(A))continue;const E=x[A]||(_-- >0?0:Vn(e,[5,10,3,6,12,9]));b[A]=y.length,y.push({rail:[E,E]})}const R=ga(e,y.map((A,E)=>E).filter(A=>y[A].rail[0]));for(let A=0;A<(n.flip||0)&&A<R.length;A++){const E=y[R[A]];E.flip=!0;const L=E.rail[0];E.rail=[L,Vn(e,[5,10,3,6,12,9].filter(F=>F!==L))]}const w=R.slice(n.flip||0);for(let A=0;A<(n.ice||0)&&A<w.length;A++)y[w[A]].ice=!0;const v=w.slice(n.ice||0),M=ga(e,y.map((A,E)=>E).filter(A=>!y[A].rail[0]));for(let A=0;A<(n.lock||0)&&A<v.length;A++)y[v[A]].lock=!0,b[b.indexOf(v[A])]=v[A]|xt;if(n.lock){const A=M.length?M[0]:v[n.lock];if(A===void 0)return null;y[A].key=!0}return{w:t,h:i,pieces:y,start:b,tracks:p,gates:n.gates}}const r=n.gaps||1,o=n.gapAt||Array.from({length:r},(f,p)=>s-1-p),l=cd(t,i,o,n.order,void 0,a),c=l.pieces.map((f,p)=>p);for(const f of n.bolt||[]){const p=l.start[f];l.pieces[p].bolt=!0,c.splice(c.indexOf(p),1)}const h=ga(e,c.slice()),u=l.pieces.length-1;for(let f=0;f<(n.joker||0);f++){const p=u-f;l.pieces[p].home=void 0,l.pieces[p].label="★",h.includes(p)&&h.splice(h.indexOf(p),1)}const d=f=>{const p=l.start.findIndex(x=>x<Oe&&(x&Ne)===f);l.start[p]=f|xt};for(let f=0;f<(n.lock||0);f++){const p=h.pop();if(p===void 0)break;l.pieces[p].lock=!0,d(p)}if(n.lock)for(let f=0;f<(n.key||1);f++){const p=h.pop();if(p===void 0)break;l.pieces[p].key=!0}for(let f=0;f<(n.fuse||0);f++){const p=h.pop();if(p===void 0)break;l.pieces[p].fuse=999,d(p)}for(let f=0;f<(n.flip||0);f++){const p=h.pop();if(p===void 0)break;const x=l.pieces[p];x.flip=!0,x.home=[x.home[0],-1]}for(let f=0;f<(n.ice||0);f++){const p=h.pop();if(p===void 0)break;l.pieces[p].ice=!0}return n.gates&&(l.gates=n.gates),l}function pb(n,e,t){const i=new fi(n);let s=i.initial();e.forEach((a,r)=>{const o=s;s=i.apply(s,a);for(let l=0;l<i.n;l++){const c=s.c[l];c<Oe&&c&xt&&n.pieces[c&Ne].fuse===999&&!Array.from(o.c).includes(c)&&(n.pieces[c&Ne].fuse=r+1+t)}})}function Xr(n,e){let t=null,i=1e9;const s=n.tries??24;for(let a=0;a<s;a++){const r=fb(n,e);if(!r)continue;const o=(n.lo+n.hi)/2,l=hd(r,n.steps??Math.round(o*(1.25+e()*1.4))+2,e);if(!l)continue;const c=new ub(new fi(l));let h=c.solve({maxNodes:n.nodes??6e4});if(!h.moves&&!h.proven&&(h=c.solve({weight:2.5,maxNodes:(n.nodes??6e4)*2,target:l.tracks?Uint8Array.from(r.start):void 0})),!h.moves||!h.moves.length||n.fuse&&(pb(l,h.moves,n.slack??3),l.pieces.some(d=>d.fuse===999)))continue;l.opt=h.moves.length,l.proven=h.proven,l.sol=new fi(l).packMoves(h.moves);const u=l.opt<n.lo?(n.lo-l.opt)*1.5:l.opt>n.hi?l.opt-n.hi:0;if(u<i&&(i=u,t=l),!u)return l}return t}const Hl=(n,e,t=e)=>({a:e*n+n-1,dir:0,b:t*n}),mb=(n,e,t,i=t)=>({a:(e-1)*n+t,dir:1,b:i}),gb={ice:"קרח",flip:"דו צדדי",lock:"מנעול",fuse:"פתיל",gate:"שער"},ud=4;function vb(n){return n<ud?4.5+n*1.9:Math.min(44,6+n*1.7-Math.max(0,n-10)*.6)}const dd=["small","gamble","head","skates","master","fire","gap2","gate","joker"],nu=(n,e,t)=>`${n}:${e}:${t.filter(i=>dd.includes(i)).sort().join()}`;function bb(n,e,t){const i=jr(`${n}:${e}`),s=gs(i),a=p=>t.filter(x=>x===p).length,r=a("small")&&e%4===3;let o=vb(e)*(a("gamble")?1.2:1)-a("head")*3;r&&(o*=.5),o=Math.max(3,o);const c=!r&&e>=6&&(e>=14||s()<.55)?4:3,h=3,u=[];if(e>=3&&!r){const p=["ice","flip","lock","gate"];if(e>=6&&p.push("fuse"),a("skates")&&p.push("ice","ice","ice"),a("master")&&p.push("lock","lock","lock"),a("fire")&&p.push("fuse","fuse","fuse"),s()<Math.min(.8,.35+e*.03)&&u.push(Vn(s,p)),e>=11&&s()<.4){const x=Vn(s,p);u.includes(x)||u.push(x)}}const d=(u.includes("ice")||u.includes("flip")?2:1)+(a("gap2")?1:0);d>1&&(o*=.82);const f={w:c,h,gaps:d,lo:Math.max(2,Math.round(o-1.5)),hi:Math.round(o+1.5),nodes:1e4,tries:8,joker:a("joker")};return e<ud&&!u.length&&(f.steps=Math.round(o+s()*1.4)),u.includes("ice")&&(f.ice=2+(s()<.4?1:0)),u.includes("flip")&&(f.flip=2),u.includes("lock")&&(f.lock=1+(e>12?1:0)),u.includes("fuse")&&(f.fuse=1,f.slack=Math.max(4,9-Math.floor(e/6))+a("fire")*6),(u.includes("gate")||a("gate"))&&(f.gates=[Hl(c,1)]),{spec:f,mods:u,seed:i}}function Eb(n,e,t){const{spec:i,mods:s,seed:a}=bb(n,e,t);let r=Xr(i,gs(a^1540483477));return r||(r=Xr({w:3,h:3,lo:i.lo,hi:i.hi,tries:30},gs(a^77))),{lv:r,mods:s}}const xb=80,Mb=(n,e)=>Math.max(.12,1.6-n*.068)*(1.6-1.35*Math.min(1,Math.max(0,(e-15)/65))),su={push:5,glide:6};class Zr{constructor(e){this.round=0,this.time=xb,this.score=0,this.ups=[],this.streak=0,this.bestStreak=0,this.wind2=!1,this.tiles=0,this.clean=0,this.elapsed=0,this.picks=0,this.pending=null,this.frozen=0,this.over=!1,this.mods=[],this.toolsLeft={},this.events=[],this.due=0,this.far=0,this.spent=0,this.marks=[],this.homes=new Set,this.rows=new Set,this.cols=new Set,this.magnets=new Set,this.recent=[],this.quick=[],this.boardTime=0,this.started=!1,this.opened=new Set,this.touched=!1,this.paid={push:0,glide:0},this.seed=e}n(e){return this.ups.filter(t=>t===e).length}get cap(){return 100+this.n("tank")*25}get par(){return 6+(this.lv.opt||8)*1.1}get multiplier(){return(1+Math.min(this.streak,10)*.1)*(this.n("gamble")?2:1)}get cleanMax(){const e=this.lv.opt||8;return e+2+Math.floor(e*.15)}get half(){return this.tempoOn?"tempo":this.n("last10")&&this.time<10?"last10":""}get quarter(){return this.tempoOn&&this.n("last10")>0&&this.time<10}get tempoOn(){return this.n("tempo")>0&&this.quick.length>=5}begin(e){this.lv=e.lv,this.mods=e.mods,this.board=new fi(e.lv),this.homes.clear(),this.rows.clear(),this.cols.clear(),this.magnets.clear(),this.opened.clear(),this.recent=[],this.quick=[],this.boardTime=0,this.started=!1,this.touched=!1,this.frozen=0,this.far=0,this.spent=0,this.marks=[];const t=this.n("recharge")?2:1;this.toolsLeft={};for(const s of["swap","lift","freeze","guide"])this.n(s)&&(s!=="swap"||this.round%2===1)&&(s!=="lift"||this.round%2===0)&&(this.toolsLeft[s]=t);const i=this.board.initial();for(let s=0;s<this.board.n;s++)i.c[s]<Oe&&this.home(i,s)&&this.homes.add(i.c[s]&Ne);this.paid={push:0,glide:0};for(let s=0;s<e.lv.h;s++)this.line(i,this.row(s))&&this.rows.add(s);for(let s=0;s<e.lv.w;s++)this.line(i,this.col(s))&&this.cols.add(s)}row(e){return Array.from({length:this.lv.w},(t,i)=>e*this.lv.w+i)}col(e){return Array.from({length:this.lv.h},(t,i)=>i*this.lv.w+e)}line(e,t){return t.every(i=>e.c[i]===Dt||e.c[i]<Oe&&this.home(e,i))&&t.some(i=>e.c[i]!==Dt)}home(e,t){return!this.board.lv.pieces[e.c[t]&Ne].home||this.board.isHome(t,e.c[t])}add(e,t,i){if(e<=0)return;const s=this.cap-this.time,a=Math.min(s,e);this.time+=a,e>a&&this.n("overflow")&&(this.score+=Math.round((e-a)*25)),this.events.push({t:"time",v:a,why:t,cell:i})}tick(e){if(this.over)return!1;if(this.elapsed+=e,this.boardTime+=e,!this.started&&this.round===0&&this.boardTime<20||!this.started&&this.n("think")&&this.boardTime<6*this.n("think")||this.frozen>0&&(this.frozen-=e,this.frozen>0))return!0;const t=this.boardTime;for(;this.quick.length&&t-this.quick[this.quick.length-1]>.8;)this.quick.length=0;let i=.88**this.n("slow")*(1+Math.max(0,this.round-7)*.06+Math.max(0,this.round-26)**2*.012);return this.tempoOn&&(i*=.5),this.n("last10")&&this.time<10&&(i*=.5),this.time-=e*i,this.spent+=e*i,this.time<=0?this.n("wind2")&&!this.wind2?(this.wind2=!0,this.time=20,this.events.push({t:"time",v:20,why:"נשמה שנייה"}),!0):(this.time=0,this.over=!0,!1):!0}freeze(e,t=""){this.frozen=Math.max(this.frozen,e),this.events.push({t:"freeze",v:e,why:t})}moved(e,t,i){this.started=!0;const s=this.boardTime,a=this.quick[this.quick.length-1];a!==void 0&&s-a>.8&&(this.quick.length=0);const r=i.t>this.far;this.far=Math.max(this.far,i.t),r&&this.quick.push(s),r&&t.length>=2&&this.n("push")&&this.paid.push<su.push&&(this.paid.push++,this.add(this.n("push"),"רכבת"));for(const c of t){const h=this.lv.pieces[e.c[c.cell]&Ne];r&&h?.ice&&this.n("skates")&&this.paid.glide<su.glide&&(this.paid.glide++,this.freeze(1.5,"skates"))}const{w:o,h:l}=this.lv;for(let c=0;c<this.board.n;c++){const h=i.c[c];if(h>=Oe)continue;const u=h&Ne,d=this.lv.pieces[u];if(h&xt&&!this.opened.has(u)&&!Array.from(e.c).includes(h)&&(this.opened.add(u),d.lock&&this.n("master")&&this.add(4,"מנעול",c),d.fuse&&this.n("fire")&&this.add(4,"כיבוי",c)),d.home&&!this.homes.has(u)&&this.board.isHome(c,h)){this.homes.add(u),this.tiles++,this.recent.push(s),this.n("homesec")&&this.add(.7*this.n("homesec"),"הביתה",c);const f=c%o,p=Math.floor(c/o);this.n("corner")&&(f===0||f===o-1)&&(p===0||p===l-1)&&this.add(1.5*this.n("corner"),"פינה",c),this.recent=this.recent.filter(x=>s-x<5),this.n("combo")&&this.recent.length>=3&&(this.recent=[],this.freeze(3,"combo"))}}if(this.n("rowsec"))for(let c=0;c<l;c++)!this.rows.has(c)&&this.line(i,this.row(c))&&(this.rows.add(c),this.add(2*this.n("rowsec"),"שורה",c*o));if(this.n("colsec"))for(let c=0;c<o;c++)!this.cols.has(c)&&this.line(i,this.col(c))&&(this.cols.add(c),this.add(2*this.n("colsec"),"עמודה",c))}magnetMove(e){if(!this.n("magnet"))return null;for(const t of this.board.moves(e)){const i=e.c[t.cell],s=i&Ne,a=this.lv.pieces[s];if(!(this.magnets.has(s)||!a.home||a.ice||a.flip||t.dist!==1||this.board.isHome(t.cell,i))&&this.board.isHome(this.board.at(t.cell,t.dir,1),i))return this.magnets.add(s),t}return null}useTool(e){return this.toolsLeft[e]?(this.toolsLeft[e]--,this.touched=!0,(e==="swap"||e==="lift")&&(this.far=0,this.marks=[]),this.n("toolbell")&&this.add(3,"כלי"),e==="freeze"&&this.freeze(Math.max(0,this.frozen)+5),!0):!1}solved(e){const t=this.lv.opt||e,i=!this.lv.opt||e<=this.cleanMax,s=this.boardTime<this.par,a=Mb(this.round,this.time),r=Math.max(.7,Math.min(1,(t+2)/e));let o=this.par*a*r;const l=[i&&"clean",i&&"chain",s&&"sprint",this.time>8&&"interest",!i&&this.streak>1&&"keeper","gamble"].filter(h=>!!h&&this.n(h)>0);i?(this.streak++,this.clean++,o+=5*this.n("clean"),this.n("chain")&&(o+=Math.min(6,this.streak))):this.streak=this.n("keeper")?Math.max(0,this.streak-1):0,this.bestStreak=Math.max(this.bestStreak,this.streak),s&&(o+=4*this.n("sprint")),o+=this.time*.12*this.n("interest");const c=Math.round((t*10+(i?50:0)+Math.max(0,Math.round((this.par-this.boardTime)*4)))*this.multiplier);return this.score+=c,this.add(o,"לוח"),this.round++,{gain:o,points:c,clean:i,fast:s,by:l}}get wantsPick(){return this.round>0&&this.round%3===0&&this.picks<this.round/3}offer(){const e=gs(jr(`${this.seed}:pick:${this.picks}:${this.ups.length}`)),t=this.n("pick4")?4:3,i=hc.filter(r=>this.n(r.id)<(r.max||1)&&(!r.needs||r.needs.some(o=>this.n(o)))&&this.round>=(r.minRound||0)),s=ga(e,i.slice()),a=[];for(const r of s){if(a.length>=t)break;a.filter(o=>o.kind===r.kind).length>=2||a.push(r)}for(const r of s){if(a.length>=t)break;a.includes(r)||a.push(r)}return this.pending=a.map(r=>r.id),a}take(e,t=0){this.ups.push(e),e==="tank"&&this.add(15,"שעון גדול"),this.pending=null;const i=t+(e==="double"?2:0);return i<=0&&(this.picks=Math.floor(this.round/3)),i}mark(e){this.marks[e-1]=this.spent}rewind(e){const t=this.time,i=this.marks[e-1];i===void 0||!this.n("rewind")||(this.time=Math.min(this.cap,this.time+Math.max(0,Math.min(20,this.spent-i))),this.spent=i,this.time-t>=.3&&this.events.push({t:"time",v:this.time-t,why:"rewind"}),this.marks.length=e-1)}boardState(){return{homes:[...this.homes],rows:[...this.rows],cols:[...this.cols],opened:[...this.opened],magnets:[...this.magnets],tools:{...this.toolsLeft},paid:{...this.paid},bt:this.boardTime,started:this.started,touched:this.touched,far:this.far,frozen:this.frozen,spent:this.spent,marks:[...this.marks]}}restoreBoard(e){const t=this.lv.pieces.map((i,s)=>s);this.homes=new Set(e.homes||t),this.rows=new Set(e.rows||t),this.cols=new Set(e.cols||t),this.opened=new Set(e.opened||t),this.magnets=new Set(e.magnets||t),this.toolsLeft={...e.tools},this.paid={push:0,glide:0,...e.paid},this.boardTime=e.bt||0,this.started=e.started??!0,this.touched=!!e.touched,this.far=e.far||0,this.frozen=e.frozen||0,this.spent=e.spent||0,this.marks=e.marks||[]}save(){const{seed:e,round:t,time:i,score:s,ups:a,streak:r,bestStreak:o,wind2:l,tiles:c,clean:h,elapsed:u,picks:d,due:f}=this;return{due:f,seed:e,round:t,time:i,score:s,ups:a,streak:r,bestStreak:o,wind2:l,tiles:c,clean:h,elapsed:u,picks:d,pending:this.pending||void 0}}static restore(e){const t=new Zr(e.seed);return Object.assign(t,{...e,pending:e.pending||null}),t}}function Ab(n,e,t){const i=gs(t);for(;;){const s=hd(cd(n,e,[n*e-1]),60+n*e*22+Math.floor(i()*2),i);if(s)return s}}const Vo={plain:"קלאסי",ice:"קרח",flip:"דו צדדי",lock:"מנעולים",fuse:"פתיל",gate:"שערים",rail:"מסילות",mix:"ערבוב"};function Vl(n){return Vn(gs(jr("kind"+n)),["plain","ice","flip","lock","fuse","gate","rail","mix"])}function Rb(n){const e=Vl(n),t=gs(jr("daily"+n)),i={w:4,h:3,lo:18,hi:26,nodes:6e4,tries:14},s={plain:{...i,lo:26,hi:34},ice:{...i,gaps:2,ice:4,lo:15,hi:22},flip:{...i,gaps:2,flip:4,lo:15,hi:22},lock:{...i,lock:2},fuse:{...i,fuse:2,slack:3},gate:{...i,gates:[Hl(4,1),mb(4,3,1)]},rail:{...i,rail:{len:6,plain:2},lo:10,hi:18},mix:{...i,gaps:2,ice:2,lock:1,gates:[Hl(4,1)],lo:14,hi:22}};return{kind:e,lv:Xr(s[e],t)||Xr(s.plain,t)}}const nn=(n=new Date)=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,_b=n=>{const e=Math.floor(n/6e4),t=Math.floor(e/60),i=e%60;if(!e)return"פחות מדקה";const s=i===1?"דקה":`${i} דקות`;return t?`${t===1?"שעה":t===2?"שעתיים":`${t} שעות`}${i?` ו${i===1?"דקה":`-${s}`}`:""}`:s},Wi=n=>{const e=Math.floor(n/1e3);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`},yr=()=>document.getElementById("ui");function Q(n,e="",t=""){const i=document.createElement(n);return e&&(i.className=e),t&&(i.innerHTML=t),i}function rt(n,e,t,i,s=!1){const a=Q("button","f "+n,(t?Rt(t):"")+(n.includes("key")?"":`<span>${e}</span>`));return n.includes("key")&&a.setAttribute("aria-label",e),s&&(a.dataset.first="1"),a.addEventListener("click",i),a}const Wo=n=>`<span class="stars" aria-label="${n} כוכבים">${Rt("star").repeat(n)}</span>`;let au=0;function Gt(n,e=2600,t){const i=document.getElementById("toast");i.textContent=n,delete i.dataset.news,i.classList.add("show"),i.onclick=t||null,i.style.pointerEvents=t?"auto":"none",clearTimeout(au),e&&(au=window.setTimeout(()=>i.classList.remove("show"),e))}const fd=kv,ss=n=>!!fd[n],kt=()=>innerWidth*5>=innerHeight*6,gt=n=>n.toLocaleString("en-US"),yb={הביתה:"homesec",פינה:"corner",שורה:"rowsec",עמודה:"colsec",מנעול:"master",כיבוי:"fire",רכבת:"push",כלי:"toolbell","נשמה שנייה":"wind2",לוח:""},Sb={walnut:"#7b4a28",ceramic:"#e9e6df",steel:"#51606d",basalt:"#4a4440",bronze:"#7a5a33",marble:"#ebe4da",lapis:"#22307a"};class wb{constructor(e){this.layers=[],this.menu=null,this.play=null,this.run=null,this.redraw=null,this.hud=null,this.hudFocus=!1,this.offer=null,this.mode="",this.nextRun=null,this.token=0,this.keyed=!1,this.party=null,this.pad={l:14,r:14,t:14,b:14},this.homeDay="",this.updating=!1,this.after=()=>this.home(),this.sheet=null,this.tipOf=null,this.asking=null,this.cur={},this.ready=new Map,this.firstMv=null,this.pickTool=null,this.fuseT=0,this.newUp="",this.ended=null,this.clockEl=null,this.clockK=1,this.shown=0,this.countRaf=0,this.heat=0,this.dark=0,this.darkTo=0,this.ghost=null,this.toasts=[],this.tab="mat",this.sw=new Map,this.stage=new Sv(e),this.applySettings();const t=e;t.addEventListener("pointerdown",r=>{if(he.unlock(),!(this.layers.length>1)){if(this.leaveHud(),!this.sheet&&this.play?.peeking){this.play.unpeek();return}if(this.play?.view.pointerDown(r.clientX,r.clientY,r.pointerId))try{t.setPointerCapture(r.pointerId)}catch{}}}),t.addEventListener("pointermove",r=>{const o=r.getCoalescedEvents?.()||[],l=o[o.length-1]||r;this.play?.view.pointerMove(l.clientX,l.clientY,r.pointerId)}),t.addEventListener("pointerup",r=>this.play?.view.pointerUp(r.pointerId)),t.addEventListener("pointercancel",r=>this.play?.view.pointerUp(r.pointerId,!0)),t.addEventListener("contextmenu",r=>r.preventDefault()),addEventListener("pointerdown",()=>he.unlock(),!0),addEventListener("keydown",()=>he.unlock(),!0),sb(r=>this.act(r)),rb(()=>this.act("back"));let i=0,s=kt();addEventListener("resize",()=>{this.play?.view.cancelDrag(),clearTimeout(i),i=window.setTimeout(()=>{kt()!==s&&(s=kt(),this.redraw?.()),this.insets()},60),this.insets()}),document.addEventListener("visibilitychange",()=>{document.hidden||this.newDay(),document.hidden&&(this.persist(),si(),this.run&&this.play&&!this.play.done&&this.layers.length===1&&this.pause())}),addEventListener("pagehide",()=>{this.persist(),si()}),this.stage.add(r=>(this.tick(r),!1));let a=performance.now();setInterval(()=>{const r=performance.now();this.clock((r-a)/1e3),a=r},50),setInterval(()=>{this.newDay(),this.play&&(this.run||this.play.started)&&!this.play.done&&!this.play.paused&&(this.persist(),Si())},1500),nb(()=>this.play&&!this.play.done?this.mode:void 0,()=>{this.applySettings(),this.menu&&this.layers.length===1&&this.redraw?.()}),cb(r=>{this.offer=r,this.play||this.showOffer()})}applySettings(){const e=D.set;he.sfxOn=e.sfx,he.musicOn=e.music,he.sfxVol=e.sfxVol,he.musicVol=e.musicVol,he.levels(),this.stage.reduced=e.reduced,document.documentElement.classList.toggle("reduced",e.reduced);const t=Gl.get("quality"),i=(navigator.hardwareConcurrency||8)<=4;this.stage.autoQuality=e.quality==="auto"&&!t,this.stage.autoQuality||this.stage.fullScale();const s=t||(e.quality==="auto"?this.stage.soft?"low":i||this.stage.slowGpu?"mid":"high":e.quality);s!==this.stage.quality&&this.stage.setQuality(s)}accent(e){const t=document.documentElement.style;t.setProperty("--acc",e.accent),t.setProperty("--bg",e.bg),document.querySelector("meta[name=theme-color]")?.setAttribute("content",e.bg)}song(e){he.setSong(D.set.song>=0?D.set.song:e.music),he.setMaterial(this.soundOf(e))}soundOf(e){return D.set.sound==="auto"?e.sound:D.set.sound}hush(){const e=document.getElementById("toast");e?.dataset.news&&e.classList.remove("show")}clear(){Wv(),this.heat=this.dark=this.darkTo=0,this.toasts.splice(0).forEach(clearTimeout),this.hush(),this.sheet=null,this.party=null,this.pickTool=null,this.token++,this.menu?.dispose(),this.menu=null,this.play&&(this.play.dispose(),this.play=null),this.run=null,this.hud=null,this.hudFocus=!1,yr().replaceChildren(),this.layers=[],he.energy=0}push(e,t,i){const s=Q("div","layer "+e);return yr().append(s),this.layers.push({el:s,back:t,act:i}),s}pop(){this.layers.pop()?.el.remove()}focusFirst(){const e=this.layers[this.layers.length-1];if(!e)return;const t=e.el.querySelector(".f[data-first]:not([disabled])")||e.el.querySelector(".f:not([disabled])");t&&t.focus({preventScroll:!0})}leaveHud(){this.hudFocus&&(this.hudFocus=!1,document.activeElement?.blur?.())}act(e){const t=e==="hold"&&!(this.play&&this.layers.length===1&&!this.sheet&&!this.play.view.selecting)?"ok":e;if(he.unlock(),this.play&&(this.keyed=!0),t==="full"){this.fullscreen();return}if(this.party){this.party.armed&&this.party.skip();return}const i=this.layers[this.layers.length-1];if(!i)return;if(t==="gap"&&!(this.play&&this.layers.length===1&&!this.sheet&&!this.hudFocus)){const r=[...(this.sheet||(this.hudFocus?this.hud.root:i.el)).querySelectorAll(".f:not([disabled])")].filter(o=>o.offsetParent);r.length&&(wa(r[(r.indexOf(document.activeElement)+1)%r.length]),he.ui("move"));return}if(i.act?.(t))return;const s=t==="up"||t==="down"||t==="left"||t==="right",a=this.play;if(a&&this.layers.length===1){if(a.peeking&&!this.sheet&&!(this.hudFocus&&t==="ok")&&(a.unpeek(),(s||t==="ok")&&!this.hudFocus))return;const r=a.view;if(this.sheet){if(s){Ho(this.sheet,t);return}if(t==="ok"){this.click();return}(t==="back"||t==="pause")&&this.sheet.querySelector("[data-back]")?.click();return}if(r.selecting){s?r.selMove({right:0,down:1,left:2,up:3}[t]):t==="ok"?r.selOk():t==="back"&&(r.select(null),this.pickTool=null,this.hud?.upd());return}if(this.hudFocus){if(s){Ho(this.hud.root,t)&&he.ui("move");return}if(t==="ok"){this.click();return}if(t==="back"||t==="hold"){this.leaveHud(),r.showCursor(!0);return}}if(s){r.arrow({right:0,down:1,left:2,up:3}[t]);return}if(t==="gap"){r.nextBlank(),he.ui("move");return}if(t==="ok"){r.nextBlank()?he.ui("move"):this.enterHud();return}if(t==="hold"){this.enterHud();return}if(t==="undo"){this.undo();return}if(t==="restart"){this.restart();return}if(t==="hint"){this.hint();return}if(t==="back"||t==="pause"){this.pause();return}return}if(s&&!this.keyed&&document.activeElement?.dataset.first){this.keyed=!0;const r=document.activeElement;r.blur(),wa(r),he.ui("move"),this.stage.invalidate(!0);return}if(s){const r=document.activeElement;if(r?.dataset.adj&&(t==="left"||t==="right")){r.dispatchEvent(new CustomEvent("adj",{detail:t==="left"?1:-1}));return}Ho(i.el,t)&&he.ui("move");return}t==="ok"?this.click():(t==="back"||t==="pause")&&i.back&&(he.ui("back"),i.back())}click(){const e=document.activeElement;e&&e.classList.contains("f")?e.click():this.focusFirst()}enterHud(){this.hud&&(this.hudFocus=!0,this.play?.view.showCursor(!1),wa(this.hud.root.querySelector(".f[data-first]:not([disabled])")||this.hud.root.querySelector(".f:not([disabled])")))}fullscreen(){us()==="desktop"?window.desktop.toggleFullscreen():document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})}insets(e=!0){const t=window.__ibInsets||{l:0,r:0,t:0,b:0},i=document.documentElement.style;window.__ibInsets&&(i.setProperty("--sl",t.l+"px"),i.setProperty("--sr",t.r+"px"),i.setProperty("--st",t.t+"px"),i.setProperty("--sb",t.b+"px"));const s={...this.pad},a=innerWidth,r=innerHeight;for(const l of document.querySelectorAll("[data-inset]")){const c=l.getBoundingClientRect();if(!c.width)continue;const h=l.dataset.inset;kt()?h==="a"?s.r=Math.max(s.r,a-c.left+18):h==="b"?s.l=Math.max(s.l,c.right+18):h==="t"&&(s.t=Math.max(s.t,c.bottom+14)):h==="a"||h==="t"?s.t=Math.max(s.t,c.bottom+14):h==="b"&&(s.b=Math.max(s.b,r-c.top+16))}s.l=Math.max(s.l,t.l+10),s.r=Math.max(s.r,t.r+10),s.t=Math.max(s.t,t.t+10),s.b=Math.max(s.b,t.b+10);const o=this.sheet;o?.dataset.win&&(this.hud?.root.querySelectorAll(".hud.b,.hud.a .key").forEach(l=>l.style.visibility="hidden"),kt()||(s.b=Math.max(s.b,o.getBoundingClientRect().height-20))),o&&kt()&&(s.l=Math.max(s.l,o.querySelector(".rowb").getBoundingClientRect().right+16)),this.stage.setInsets(s,e),document.querySelector(".note")&&(this.menu?.settle(),document.querySelectorAll(".note").forEach(l=>{l.style.fontSize="";for(let c=parseFloat(getComputedStyle(l).fontSize);c>11&&l.scrollHeight>l.clientHeight+1;c-=.5)l.style.fontSize=c+"px"}))}home(){this.clear(),D.active=void 0,Si(),this.redraw=()=>this.home();const e=ii(D.set.theme);this.accent(e),this.song(e);const t=this.push("",()=>this.exit()),i=Q("div","brand","<h1>עוד הזזה</h1>");i.dataset.inset="a",t.append(i);const s=kt(),a=D.best.round,r=D.resume.run,o=this.homeDay=nn(),l=D.daily[o],c=Math.max(0,Array.from({length:8},(u,d)=>d).filter(u=>ss(u)&&ma(D,u)).pop()||0),h=[{id:"run",title:"עוד אחד",sub:r?`ממשיכים מלוח ${r.run.round+1}`:a?`השיא: לוח ${a}`:"לוחות מהירים",icon:"play",x:s?2:1,y:0,w:2,h:2,first:!0},{id:"journey",title:"מסע",sub:Bn(D)?`${Ti[c].name}, ${Bn(D)} כוכבים`:"160 שלבים",icon:"path",x:s?0:1,y:s?0:2,w:2,h:1},{id:"daily",title:"יומי",sub:l?`נפתר ב-${l.m}`:Vo[Vl(o)],icon:l?"check":"calendar",x:s?1:0,y:s?1:0,w:1,h:1},{id:"classic",title:"קלאסי",icon:"clock",x:0,y:1,w:1,h:1},{id:"calm",title:"רגוע",icon:"leaf",x:s?3:0,y:2,w:1,h:1},{id:"box",title:"אוסף",icon:"trophy",x:2,y:s?2:3,w:1,h:1},{id:"set",title:"הגדרות",icon:"gear",x:1,y:s?2:3,w:1,h:1}];if(this.pad=s?{l:20,r:20,t:20,b:20}:{l:14,r:14,t:14,b:40},this.menu=new Ls(this.stage,e,s?4:3,s?3:4,h,t,u=>{he.ui("open"),hi("tick"),{run:()=>this.startRun(!!D.resume.run),journey:()=>this.worlds(),daily:()=>this.daily(),classic:()=>this.classicMenu(),calm:()=>this.calm(!0),box:()=>this.collection(),set:()=>this.settings()}[u]?.()}),this.offer){const u=this.offer,d=Q("div","foot");d.append(rt("btn",u.version?`גרסה ${u.version}: ${u.label}`:u.label,"download",()=>this.applyOffer())),d.style.pointerEvents="none",t.append(d),s||(d.dataset.inset="b")}this.insets(),this.focusFirst(),this.nextRun||this.prepRun()}exit(){if(us()==="web")return;const e=this.push("",()=>{this.pop(),this.focusFirst()}),t=Q("div","veil"),i=Q("div","panel");i.append(Q("h2","","לצאת מהמשחק?"),rt("btn main","להישאר",null,()=>{this.pop(),this.focusFirst()},!0),rt("btn","יציאה","exit",()=>{si(),ob()})),t.append(i),e.append(t),this.focusFirst()}newDay(){this.homeDay!==nn()&&this.menu&&this.layers.length===1&&document.querySelector(".brand")&&this.home()}showOffer(){this.menu&&this.redraw&&this.layers.length===1&&document.querySelector(".brand")&&this.home()}applyOffer(){const e=this.offer;e&&(si(),Gt(e.busy,8e3),!this.updating&&(this.updating=!0,e.apply(t=>Gt(`${e.busy}: ${t}%`,8e3)).finally(()=>this.updating=!1).catch(()=>Gt("העדכון לא הצליח. אפשר להוריד מדף ההורדות",5e3,()=>eu(_r+"download/")))))}head(e,t,i=""){const s=Q("div","head");return s.append(rt("key","חזרה","back",()=>{he.ui("back"),t()}),Q("h2","",e)),i&&s.append(Q("div","sum",i)),s}worlds(){this.clear(),D.active=void 0,this.redraw=()=>this.worlds();const e=ii(D.set.theme);this.accent(e),this.song(e);const t=()=>this.home(),i=this.push("",t),s=this.head("מסע",t,`<span class="num">${Bn(D)}</span>${Rt("star")}`);s.dataset.inset="t",i.append(s);const a=kt();let r=0;for(let l=0;l<8;l++)ss(l)&&ma(D,l)&&(r=l);const o=Ti.map((l,c)=>{const h=ss(c)&&ma(D,c);return{id:String(c),title:l.name,sub:ss(c)?h?`${pa(D,c)} מתוך 60`:ma(D,c-1)?`עוד ${10-ks(D,c-1)} שלבים`:"":"בגרסה הבאה",...h&&ss(c)?{score:`${pa(D,c)}/60`}:{},icon:h?l.icon:"lock",x:a?3-c%4:1-c%2,y:Math.floor(a?c/4:c/2),w:1,h:1,theme:ii(l.theme),off:!h,first:c===r}});this.pad={l:18,r:18,t:14,b:22},this.menu=new Ls(this.stage,e,a?4:2,a?2:4,o,i,l=>{he.ui("open"),this.world(+l)}),this.insets(),this.focusFirst()}world(e){this.clear(),this.redraw=()=>this.world(e);const t=Ti[e],i=ii(t.theme);this.accent(i),this.song(i);const s=()=>this.worlds(),a=this.push("",s),r=this.head(t.name,s,`<span class="num">${pa(D,e)}</span>${Rt("star")}`);r.dataset.inset="t",a.append(r);const o=Q("div","foot",t.rule);o.dataset.inset=kt()?"t":"b",a.append(o);const l=kt()?5:4,c=[];for(let u=0;u<20;u++)Dv(D,e,u)&&c.push({id:String(u),title:`שלב ${u+1}`,num:String(u+1),stars:D.levels[`${e}-${u}`]?.s||0,x:u%l,y:Math.floor(u/l),w:1,h:1,aria:`שלב ${u+1}, ${D.levels[`${e}-${u}`]?.s||0} כוכבים`});const h=c[c.length-1];h.first=!0,h.now=!h.stars,this.pad={l:14,r:14,t:14,b:18},this.menu=new Ls(this.stage,i,l,20/l,c,a,u=>{he.ui("open"),this.level(e,+u)},{ghosts:!0}),this.insets(),this.focusFirst()}level(e,t,i){const s=i||D.resume.journey,a=s&&s.mode==="journey"&&s.w===e&&s.l===t?s:null,r=this.play&&this.mode==="journey"?this.play:null;r&&(this.play=null,r.dispose(!0)),this.clear(),this.mode="journey",this.cur={w:e,l:t};const o=a?a.s.lv:fd[e][t],l=Ti[e],c=ii(l.theme);this.accent(c),this.song(c);const h=!!o.pic,u=o.pic?this.pic(o.pic,o.w,o.h):null,d=()=>this.world(e),f=this.play=new ha(this.stage,o,c,{changed:()=>this.hud?.upd(),firstMove:()=>f.view.clearHint(),burnt:()=>this.burnt(),solved:()=>this.wonLevel(e,t)},{from:a?.s,pic:u,labels:!h,ghosts:!h,sound:D.set.sound==="auto"?void 0:this.soundOf(c)});f.hints=a?.hints||0,r&&f.view.enter(),this.push("",()=>this.pause()),this.redraw=()=>{this.buildHud(t===19?"מאסטר":`${l.name} ${t+1}`,"",!0,h?u:this.needsGoal(o)?this.goalPic(o):null)},this.redraw(),this.after=d,t===0&&!a&&!f.started?this.demo():!h&&this.needsGoal(o)&&!f.started&&f.peek(1700,!0)}demo(){const e=this.play,t=fi.unpackMoves(e.sess.lv.sol),i=e.sess.lv.pieces,s=i.some(h=>h.fuse),a=s||i.some(h=>h.flip||h.lock);let r=0;const o=(h,u)=>{const d=++r;setTimeout(()=>{if(e.paused&&d===r&&this.play===e){o(300,u);return}const f=u();f&&d===r&&this.play===e&&!e.done&&!e.peeking&&!e.view.dragging&&e.view.showHint(f,!0)},h)},l=i.some(h=>h.flip);s?e.view.showFuse():l&&e.view.showTurn(),t[0]&&o(s?2600:l?2200:500,()=>e.started?void 0:t[0]);const c=e.hooks.changed;e.hooks.changed=()=>{if(c(),r++,e.done||e.peeking||this.play!==e)return;const h=performance.now(),u=r;e.solve().then(d=>{d?.length&&u===r&&o(Math.max(0,(a?1150:420)-(performance.now()-h)),()=>d[0])})}}needsGoal(e){return!e.tracks&&e.pieces.some((t,i)=>t.home&&t.home[0]>=0&&t.home[0]!==i)}wonLevel(e,t){const i=this.play,s=`${e}-${t}`,a=i.stars,r=D.levels[s];a===3&&(r?.s||0)<3&&D.st.three++,D.levels[s]={s:Math.max(a,r?.s||0),m:Math.min(i.moves,r?.m??1e9),ms:Math.min(i.sess.ms,r?.ms??1e9)},delete D.resume.journey,si();const o=!r&&Array.from({length:20},(m,b)=>D.levels[`${e}-${b}`]).every(Boolean),l=o&&Ti.every((m,b)=>ks(D,b)===20),c=ss(e+1),h=l?`<h2>המסע הושלם</h2><p>160 שלבים, <b class="num">${Bn(D)}</b> כוכבים מתוך 480</p>`:o?`<h2>העולם הושלם</h2><p>${Ti[e].name}, <b class="num">${pa(D,e)}</b> כוכבים מתוך 60</p>`:"";o&&(i.view.grand=l?3:2);const u=ks(D,e),d=!r&&u===10&&c,f=10-u,p=Q("div","strip"+(r?"":" fresh"),`<div>${Array.from({length:20},(m,b)=>`<i class="k${D.levels[`${e}-${b}`]?.s||0}${b===t?" now":""}"></i>`).join("")}</div>${c&&f>0?`<span>${f===1?"עוד שלב אחד פותח":`עוד ${f} שלבים פותחים`} את ${Ti[e+1].name}</span>`:""}`);p.setAttribute("role","img"),p.setAttribute("aria-label",`${u} מתוך 20 שלבים`);const x=[p];if(d){const m=Q("button","f opened",`<span><small>נפתח עולם</small><b>${Ti[e+1].name}</b></span><i class="lk">${Rt("lock")}</i>`);m.prepend(this.swatch(ii(Ti[e+1].theme))),m.addEventListener("click",()=>{he.ui("open"),m.closest(".sheet")?.remove(),this.sheet=null,this.level(e+1,0),this.insets()}),x.push(m),setTimeout(()=>{m.isConnected&&(he.unlockLock(),hi("big"))},900)}const g=a<3?`<br>${i.hints?"בלי רמז מגיעים לשלושה כוכבים":`שלושה כוכבים: עד <b class="num">${i.limits[0]}</b>`}`:"";this.celebrate(()=>{o&&setTimeout(()=>he.solve(l?8:5),250),this.sheetWin(a,`${i.moves===1?"מהלך <b>אחד</b>":`<b class="num">${i.moves}</b> מהלכים`}. ${i.moves<=i.opt?i.moves<i.opt?"קצר מכל פתרון שהכרנו":"זה הפתרון הקצר ביותר":`הכי קצר: <b class="num">${i.opt}</b>`}${g}`,t<19?"השלב הבא":c?"העולם הבא":"חזרה למסע",()=>t<19?this.level(e,t+1):c?this.level(e+1,0):this.worlds(),()=>{i.restart()},()=>this.world(e),h,x)})}celebrate(e){const t=this.play;this.leaveHud();const i=this.party={armed:!1,skip:()=>t.view.skipCelebration()};setTimeout(()=>{if(this.play!==t)return;i.armed=!0,he.solve(this.run?this.run.streak:0),hi("big");let s=!1;const a=()=>{s||this.play!==t||(s=!0,r(),e())},r=()=>{removeEventListener("pointerdown",i.skip,!0),this.party===i&&(this.party=null)};addEventListener("pointerdown",i.skip,!0),t.view.celebrate().then(a)},150)}sheetWin(e,t,i,s,a,r,o="",l=[],c,h=""){const u=this.checkAch(!1,!0),d=this.sheet=Q("div","sheet");d.dataset.win="1";const f=g=>()=>{he.ui("ok"),d.remove(),this.sheet=null,this.hud?.root.querySelectorAll(".hud.b,.hud.a .key").forEach(m=>m.style.visibility=""),g(),this.insets()};if(e!==null){d.append(Q("div","big3",[0,1,2].map(g=>Rt("star",g<e?"on":"")).join("")));for(let g=0;g<e;g++)setTimeout(()=>he.star(g),g*120+60)}o&&d.prepend(Q("div","done",o)),d.append(Q("div","res",t),...l),u.length&&d.append(this.news(u));const p=Q("div","rowb");if(p.append(rt("btn main",i,null,f(s),!0)),a){const g=rt("btn",h||"שוב",h?"ghost":"restart",f(a));p.append(g)}d.append(p);const x=rt("btn flat","לתפריט",null,f(r));if(x.dataset.back="1",c){const g=Q("div","rowf");g.append(c,x),d.append(g)}else d.append(x);this.layers[0].el.append(d),d.querySelector(".main").focus({preventScroll:!0}),this.pad.b=14,this.insets(!1)}burnt(){const e=this.play;if(this.run){setTimeout(()=>{this.play!==e||!this.run||this.run.over||!e.sess.state.dead||(this.run.time=Math.max(.1,this.run.time-4),this.popAt("4-",null),e.restart())},700);return}const t=()=>{if(this.play!==e||!e.sess.state.dead||this.sheet)return;if(this.layers.length>1){setTimeout(t,200);return}const i=this.sheet=Q("div","sheet"),s=r=>()=>{i.remove(),this.sheet=null,r(),this.insets()};i.append(Q("h2","","הפתיל נגמר"));const a=Q("div","rowb");a.append(rt("btn main","ביטול מהלך","undo",s(()=>e.undo()),!0),rt("btn","מהתחלה","restart",s(()=>e.restart()))),i.append(a),a.querySelectorAll("button")[1].dataset.back="1",this.layers[0].el.append(i),this.insets(!1),a.firstChild.focus({preventScroll:!0})};setTimeout(t,650)}pic(e,t,i){return Zh(e,t,i)}goalPic(e){const t=this.play.view.theme,i=o=>"#"+o.toString(16).padStart(6,"0"),s=Q("canvas"),a=64;s.width=e.w*a,s.height=e.h*a;const r=s.getContext("2d");return r.fillStyle="#20140c",r.fillRect(0,0,s.width,s.height),r.textAlign="center",r.textBaseline="middle",e.pieces.forEach(o=>{if(!o.home||o.home[0]<0)return;const l=o.home[0]%e.w*a,c=Math.floor(o.home[0]/e.w)*a,h=o.flip||o.ice;r.fillStyle=h?o.ice?"#cfe6f3":"#ebe4da":Sb[t.tile]||"#7b4a28",r.beginPath(),r.roundRect(l+3,c+3,a-6,a-6,8),r.fill(),r.fillStyle=o.ice?"#1d4f86":o.flip?"#8a5718":i(t.inlay),r.font='900 38px "Frank Ruhl Libre Variable"',r.fillText(o.label||"",l+a/2,c+a/2+3)}),s}tip(e){const t=this.play,i=["key","pad"].includes(document.documentElement.dataset.in||"");if(i&&!this.hudFocus&&t.view.showCursor(!0),this.tipOf?.p!==t){const s=t.sess.lv,a=s.pieces,o=[a.some(c=>c.ice)&&2,a.some(c=>c.rail)&&3,a.some(c=>c.lock)&&4,a.some(c=>c.flip)&&5,a.some(c=>c.fuse)&&6,!!s.gates?.length&&7].filter(c=>!!c&&(this.mode==="daily"||this.mode==="run")).filter(c=>!D.levels[`${c}-0`]&&(D.known[c]||0)<3);for(const c of o)D.known[c]=(D.known[c]||0)+1;const l=o.map(c=>`<div>${Ti[c].rule}</div>`);i&&!l.length&&(D.known.keys||0)<3&&(D.known.keys=(D.known.keys||0)+1,l.push("<div>החיצים מזיזים אריח, אישור עובר לכפתורים</div>")),this.mode==="run"&&!l.length&&this.run?.round===1&&!t.started&&(D.known.clean||0)<2&&(D.known.clean=(D.known.clean||0)+1,l.push(`<div>עד ${this.run.cleanMax} מהלכים זה פתרון נקי. רצף נקי מעלה את הניקוד</div>`)),l.length&&Si(),this.tipOf={p:t,t:l.join("")},!i&&!D.st.moves&&this.mode!=="journey"&&setTimeout(()=>{this.play===t&&!t.started&&!t.done&&t.solve().then(c=>{c?.length&&this.play===t&&!t.started&&!t.view.dragging&&t.view.showHint(c[0],!0)},()=>{})},700)}if(this.tipOf.t){const s=Q("div","tip",this.tipOf.t);s.dataset.inset=kt()?"t":"b",e.append(s)}}buildHud(e,t,i,s){const a=this.layers[0].el;this.hudFocus=!1,this.hud?.root.remove();const r=Q("div"),o=this.play,l=Q("div",s?"hud a g":"hud a");l.dataset.inset="a";const c=rt("key","הפסקה","pause",()=>this.pause()),h=Q("div","mid",`<h2>${e}</h2>${t?`<div class="rule">${t}</div>`:""}`),u=Q("div","lims");i&&h.append(u);const d=Q("div","count",'<span class="n num"></span><span class="l">מהלכים</span>');if(l.append(c,h),s){const v=document.createElement("canvas"),M=kt()?Math.min(150,innerHeight*.2):innerWidth<374?58:74,A=Math.max(s.width,s.height),E=s.width/A*M,L=s.height/A*M,F=Math.min(3,devicePixelRatio||1);v.width=E*F,v.height=L*F,v.style.width=E+"px",v.style.height=L+"px";const N=v.getContext("2d");N.imageSmoothingQuality="high",N.drawImage(s,0,0,v.width,v.height),v.className="goal";const I=Q("button","f peek");I.setAttribute("aria-label","הצגת הלוח הפתור"),I.append(v),I.insertAdjacentHTML("beforeend",Rt("eye")),I.addEventListener("click",()=>{this.sheet||o.done||(o.peeking?o.unpeek():(this.dropTool(),o.peek(2600),he.ui("move")))}),l.append(I)}this.mode==="calm"||l.append(d);const p=Q("div","hud b");p.dataset.inset="b";const x=(v,M,A,E=!1)=>{const L=rt("key",v,M,()=>{A()},E);return L.append(Q("small","",v)),L},g=x("ביטול","undo",()=>this.undo(),!0),m=x("רמז","hint",()=>this.hint()),b=x("מהתחלה","restart",()=>this.restart());m.dataset.hint="1",p.append(b,g,m),r.append(l,p),this.tip(r),a.prepend(r);const y=Q("div","time num"),_=D.classic[`${o.sess.lv.w}x${o.sess.lv.h}`];this.mode==="classic"&&(h.classList.add("cl"),h.append(y),_?.ms&&h.append(Q("div","rule",`שיא <span class="num">${Wi(_.ms)}</span>`)));const R=d.querySelector(".n"),w=()=>{if(r.querySelector(".peek")?.classList.toggle("on",!!o.peeking),R.textContent=String(o.moves),g.toggleAttribute("disabled",!o.sess.canUndo),b.toggleAttribute("disabled",!o.sess.steps),i){const[v,M]=o.limits,A=o.moves<=v&&!o.hints?3:o.moves<=M?2:1,E=`<span>${Wo(A)}${A>1?`<small>עד</small><span class="num">${A>2?v:M}</span>`:""}</span>`;u.dataset.k!==String(A)&&(u.dataset.k=String(A),u.innerHTML=E)}this.mode==="classic"&&(y.textContent=Wi(o.sess.ms),y.classList.toggle("late",!!_?.ms&&o.sess.ms>_.ms))};this.hud={root:r,upd:w},w(),this.pad={l:12,r:12,t:12,b:12},this.insets()}dropTool(){this.pickTool&&(this.pickTool=null,this.play?.view.select(null),this.hud?.upd())}undo(){const e=this.play;if(!(!e||e.done||this.sheet||e.paused||this.run&&e.sess.state.dead)){if(this.dropTool(),this.run&&this.run.n("rewind")&&e.sess.canUndo){const t=e.sess.steps,i=this.run;e.undo()&&(i.rewind(t),this.flush());return}e.undo()}}restart(){const e=this.play;!e||e.done||this.sheet||e.paused||!e.sess.steps||this.run&&e.sess.state.dead||(this.dropTool(),e.restart())}async hint(){const e=this.play;if(!e||e.done||e.paused||this.sheet||e.busy)return;if(e.unpeek(),this.run){this.run.toolsLeft.guide?this.tool("guide"):Gt('ב"עוד אחד" הרמז מגיע עם השדרוג מצפן');return}if(this.asking===e)return;this.asking=e;const t=setTimeout(()=>this.play===e&&this.hud?.root.querySelector("[data-hint]")?.classList.add("wait"),180),i=await e.solve().catch(()=>{});if(clearTimeout(t),this.asking===e&&(this.asking=null),this.play===e&&this.hud?.root.querySelector("[data-hint]")?.classList.remove("wait"),!(this.play!==e||e.done||e.paused)){if(e.unpeek(),i===null){Gt("מכאן אין פתרון. כדאי לבטל מהלך"),he.blocked();return}if(!i){Gt("לא נמצא רמז בזמן. אפשר לנסות שוב אחרי מהלך");return}e.hints++,D.st.hints++,e.hints===1&&["journey","daily"].includes(this.mode)&&(D.known.hint||0)<2&&(D.known.hint=(D.known.hint||0)+1,Gt("עם רמז אפשר להגיע עד 2 כוכבים"),document.getElementById("toast").dataset.news="1"),e.view.showHint(i[0]),he.ui("move"),this.hud?.upd()}}pause(){const e=this.play;if(!e||this.sheet||this.layers.length>1||e.done)return;e.unpeek(),e.paused=!0,this.hush(),e.view.cancelDrag(),e.view.hintVisible(!1),this.persist(),si(),he.ui("open");const t=()=>{this.pop(),this.hudFocus=!1,this.insets(!1),e.paused=!1,e.view.hintVisible(!0),!e.view.selecting&&(Wr==="key"||Wr==="pad")&&e.view.showCursor(!0)},i=this.push("",t),s=Q("div","veil"+(this.run||this.mode==="classic"?"":" clear")),a=Q("div","panel menu");a.append(Q("h2","","הפסקה"),rt("btn main","ממשיכים",null,t,!0)),a.append(rt("btn","מהתחלה","restart",()=>{t(),this.run?(this.run.over=!0,this.endRun(!0)):e.restart()}));const r=(l,c,h)=>{const u=rt("btn"+(D.set[l]?"":" flat"),"",h,()=>{D.set[l]=!D.set[l],this.applySettings(),Si(),d()}),d=()=>{u.querySelector("span").textContent=`${c}: ${D.set[l]?"פועל":"כבוי"}`,u.classList.toggle("flat",!D.set[l])};return d(),u};this.run&&(a.lastElementChild.querySelector("span").textContent="סיום הריצה");const o=this.run?.ups.filter(l=>l!=="double")||[];o.length&&a.append(rt("btn","השדרוגים שלי","cards",()=>this.mine(o))),a.append(r("sfx","צלילים","sound"),r("music","מוזיקה","music"),rt("btn",this.run?"שמירה ויציאה":"יציאה","exit",()=>{he.ui("back"),this.persist();const l=this.after;l()})),s.append(a),i.append(s),s.classList.contains("clear")&&(a.dataset.inset="b",this.insets(!1)),this.focusFirst()}mine(e){he.ui("open");const t=()=>{he.ui("back"),this.pop(),this.focusFirst()},i=this.push("",t),s=Q("div","veil"),a=Q("div","panel mine");a.append(Q("h2","","השדרוגים שלי"));for(const r of new Set(e)){const o=Un(r),l=e.filter(h=>h===r).length,c=Q("div","f line",`<div class="ico">${Rt(o.icon)}</div><div class="tx"><b>${o.name}${l>1?` <span class="num">×${l}</span>`:""}</b><span>${o.text}</span></div>`);c.tabIndex=-1,a.append(c)}a.append(rt("btn main","חזרה",null,t,!0)),s.append(a),i.append(s),this.focusFirst()}persist(){const e=this.play;if(!e)return;if(D.active=this.mode,this.run){this.run.over||(D.resume.run={mode:"run",run:this.run.save(),...e.done?{s:null}:{s:e.sess.save(),extra:{base:e.base,free:e.free,mods:this.run.mods,...this.run.boardState()}}}),Si();return}if(e.done||!e.started&&!e.hints)return;const t=e.sess.save(),i=this.mode,s=this.cur;i==="journey"?D.resume.journey={mode:"journey",w:+s.w,l:+s.l,s:t,hints:e.hints}:i==="daily"?D.resume.daily={mode:"daily",day:String(s.day),s:t,hints:e.hints}:i==="classic"?D.resume.classic={mode:"classic",s:t,race:!!s.race,hints:e.hints}:i==="calm"&&(D.resume.calm={mode:"calm",s:t,pic:s.pic,hints:e.hints}),Si()}prepRun(){const e=Math.random()*2147483648|0;this.nextRun={seed:e,b:Ds({t:"run",seed:e,round:0,ups:[]})}}board(e,t=[],i=e.round){const s=[...e.ups,...t],a=nu(e.seed,i,s),r=this.ready.get(a);if(r)return r;const o=Ds({t:"run",seed:e.seed,round:i,ups:s});return this.ready.set(a,o),this.ready.size>10&&this.ready.delete(this.ready.keys().next().value),o}runTheme(e,t=e.round,i=3){const s=Math.max(0,Mn.findIndex(a=>a.id===D.set.theme));return Mn[(s+Math.floor(t/i))%Mn.length]}async startRun(e=!1){const t=D.resume.run;this.clear();const i=this.token;if(this.mode="run",this.after=()=>this.home(),this.redraw=()=>this.runHud(),e&&t){this.run=Zr.restore(t.run),this.push("",()=>this.pause()),this.run.pending||!t.s&&this.run.wantsPick?this.pickUp(this.run.due):await this.nextBoard(i,t);return}delete D.resume.run,this.nextRun||this.prepRun();const s=this.nextRun;this.nextRun=null,this.run=new Zr(s.seed),this.ready.set(nu(s.seed,0,[]),s.b),D.st.runs++,this.push("",()=>this.pause()),await this.nextBoard(i,null)}async nextBoard(e,t,i=!1,s=!1){const a=this.run,r=t?.s?t.extra:void 0,o=t?.s?{lv:t.s.lv,mods:r?.mods||[]}:await this.board(a);if(this.token!==e||this.run!==a)return;const l=this.play,c=this.runTheme(a);this.accent(c),this.song(this.runTheme(a,a.round,6)),he.setMaterial(this.soundOf(c)),l&&(this.play=null,l.dispose(l.view.theme.id===c.id)),a.begin(o),r&&a.restoreBoard(r);const h=this.play=new ha(this.stage,o.lv,c,{changed:()=>this.hud?.upd(),burnt:()=>this.burnt(),solved:()=>this.runSolved(),moved:(u,d,f)=>{const p=this.firstMv;if(p&&d.length===1&&d[0].cell===p.cell&&d[0].dir===p.dir){const x=Math.min(1,a.cap-a.time);a.time+=x,a.events.push({t:"time",v:x,why:"first"})}this.firstMv=null,a.moved(u,d,f),a.mark(h.sess.steps),this.flush(),this.passive(h)}},{from:t?.s||void 0,sound:this.soundOf(c)});if(r&&(h.base=r.base,h.free=r.free||[]),(l||s)&&h.view.enter(),this.redraw=()=>this.runHud(),h.view.xray=D.set.cb||a.n("xray")>0,h.paused=i,this.runHud(),h.view.newCloth&&this.hud.root.classList.add("late"),this.firstMv=null,a.n("first")&&!h.sess.steps&&!h.base&&o.lv.sol){const u=fi.unpackMoves(o.lv.sol)[0];this.firstMv=u,u&&h.view.showHint(u)}document.hidden&&!i&&this.pause(),this.persist(),setTimeout(()=>{this.run===a&&!a.over&&this.board(a,[],a.round+1)},60)}passive(e){const t=this.run;clearTimeout(this.fuseT),!(e.done||e.sess.state.dead||e.busy)&&(this.fuseT=window.setTimeout(()=>{if(this.play!==e||e.done||e.busy||e.paused)return;if(e.view.dragging){this.passive(e);return}const i=t.magnetMove(e.sess.state);if(i){e.gift(i);return}t.n("finish")&&this.near(e)&&e.solve().then(s=>{s&&s.length&&s.length<=3&&this.play===e&&!e.done&&!e.busy&&e.auto(s,110)})},130))}near(e){let t=0;const i=e.sess.board;for(let s=0;s<i.n;s++){const a=e.sess.state.c[s];a<Oe&&e.sess.lv.pieces[a&Ne].home&&!i.isHome(s,a)&&t++}return t<=3}runSolved(){const e=this.run,t=this.play,i=e.solved(t.moves);this.pulse(i.by),D.best.streak=Math.max(D.best.streak,e.bestStreak);const s=this.flush(!0),a=D.best.score>0&&e.score>D.best.score&&e.score-i.points<=D.best.score;this.gain(i.points,s,a?"עברת את השיא":i.clean?e.streak>1?`נקי, רצף ${e.streak}`:"פתרון נקי":""),a&&setTimeout(()=>he.solve(3),380),i.clean&&D.st.clean++,delete D.resume.run,D.resume.run={mode:"run",run:e.save(),s:null},Si(),this.checkAch(!0);const r=this.token;this.board(e),he.solve(e.streak),hi("big"),this.leaveHud();const o=this.party={armed:!1,skip:()=>t.view.skipCelebration()},l=()=>{removeEventListener("pointerdown",o.skip,!0),this.party===o&&(this.party=null)},c=()=>{l(),!(this.token!==r||this.play!==t)&&(e.wantsPick?this.pickUp(0):this.nextBoard(r,null))};setTimeout(()=>{this.party===o&&(o.armed=!0,addEventListener("pointerdown",o.skip,!0))},120),t.view.celebrate().then(c),setTimeout(()=>t.view.skipCelebration(),620)}pickUp(e,t=!1){const i=this.run,s=this.token;i.due=e;const a=i.pending?i.pending.map(Un):i.offer();for(const m of a)dd.includes(m.id)&&this.board(i,[m.id]);D.resume.run={mode:"run",run:i.save(),s:null},Si();const r=this.runTheme(i,Math.max(0,i.round-1)),o=this.runTheme(i);e<=1&&(this.stage.warm(o),he.prep(this.soundOf(o)));const l=this.play;for(l&&(this.play=null,l.dispose(!0)),this.menu?.dispose(),this.menu=null,this.hud?.root.remove(),this.hud=null,this.hudFocus=!1;this.layers.length>1;)this.pop();document.querySelectorAll(".gain").forEach(m=>m.remove()),this.accent(r);const c=this.push("",()=>{},m=>m==="back"||m==="pause"),h=kt(),u=a.length,d=h?u>3?2.1:1.85:u>3?1.3:1.45;let f=!1;this.redraw=()=>{f||this.pickUp(e)};const p=Q("div","ptitle",`<h2>${e?e===1?"עוד אחד לבחירה":`עוד ${e} לבחירה`:"בוחרים שדרוג"}</h2>`);p.dataset.inset="t",c.append(p),c.classList.toggle("light",["marble","ceramic"].includes(r.tile)),c.classList.toggle("plate",r.tile==="steel");const x=a.map((m,b)=>{const y=i.n(m.id),_=Kv(m.id,i.ups);return{id:m.id,title:m.name+(y?` ${y+1}`:""),icon:m.icon,aria:`${m.name}. ${m.text}`,note:`${m.text}${_?`<em>${Rt(_.icon)}משתלב עם ${_.name}</em>`:""}`,x:h?(u-1-b)*2:0,y:h?0:b*d,w:h?2:3,h:d,first:!b}});this.pad=h?{l:24,r:24,t:20,b:24}:{l:12,r:12,t:14,b:24};const g=this.menu=new Ls(this.stage,r,h?u*2:3,h?d:u*d,x,c,m=>{if(f)return;f=!0,he.ui("open"),he.hit(.7),hi("land",.8),D.upsUsed[m]=(D.upsUsed[m]||0)+1;const b=i.take(m,Math.max(0,e-1));i.due=b,D.resume.run={mode:"run",run:i.save(),s:null},si(),this.newUp=m,g.choose(m),this.checkAch(!0),setTimeout(()=>{if(!(this.token!==s||this.run!==i))if(this.menu===g&&(this.menu=null),g.leave(),b>0)this.pickUp(b,!0);else{for(;this.layers.length>1;)this.pop();this.nextBoard(s,null,!1,!0)}},this.stage.reduced?120:300)});this.insets(),(l||t)&&g.enter(),this.focusFirst()}tool(e){const t=this.run,i=this.play;if(!t||!i||i.done||i.busy||i.paused||!t.toolsLeft[e])return;if(this.leaveHud(),e!==this.pickTool&&this.dropTool(),e==="freeze"){t.useTool(e),he.quench(),this.flush(),this.hud?.upd();return}if(e==="guide"){i.solve().then(r=>{if(!(i.paused||i.busy)){if(!r||this.play!==i||i.done||!t.toolsLeft.guide){r===null&&Gt("מכאן אין פתרון. כדאי לבטל מהלך");return}t.useTool(e),this.flush(),this.hud?.upd(),i.auto(r.slice(0,3),190).then(()=>this.play===i&&!i.done&&this.passive(i))}});return}if(this.pickTool===e){this.pickTool=null,i.view.select(null),this.hud?.upd();return}this.pickTool=e;let s=-1;this.hud?.upd();const a=["key","pad"].includes(document.documentElement.dataset.in||"");i.view.select(r=>{const o=i.sess.state.c.slice();if(o[r]>=Oe)return;const l=(u,d)=>{this.pickTool=null,i.view.select(null),t.useTool(e),t.board=new fi(i.sess.lv),he.lift(),hi("land"),i.rebase(u,d),t.lv=i.sess.lv,t.board=i.sess.board,this.flush(),this.hud?.upd()};if(e==="lift"){l(o,o[r]&Ne);return}if(s<0){s=r,i.view.mark(r),he.hit(.4);return}if(s===r)return;const c=o[s];o[s]=o[r],o[r]=c;let h=-1;for(const u of o)u<Oe&&!i.sess.lv.pieces[u&Ne].key&&(h=Math.max(h,u&Ne));l(o,h)},a)}endRun(e=!1){const t=this.run;if(this.ended===t)return;this.ended=t;const i=this.play;this.stage.warm(ii(D.set.theme)),i&&(i.done=!0,i.view.enabled=!1,i.view.select(null)),this.pickTool=null,he.energy=0;const s=D.best.score,a=D.best.round;D.best={score:Math.max(s,t.score),round:Math.max(a,t.round),streak:Math.max(D.best.streak,t.bestStreak),ups:t.score>s?t.ups.slice():D.best.ups},delete D.resume.run,D.st.tiles+=t.tiles,si(),this.nextRun||this.prepRun();const r=this.nearly(t,i,s,a),o=this.checkAch(!0,!0);for(;this.layers.length>1;)this.pop();he.burn(),hi("big"),this.leaveHud();const l=this.token,c=()=>{this.token===l&&this.run===t&&this.showEnd(t,s,r,o)};e||this.stage.reduced?c():(this.darkTo=1,setTimeout(c,620))}showEnd(e,t,i,s){const a=this.push("",()=>this.home()),r=Q("div","veil"),o=Q("div","fin"),l=e.score>t&&e.score>0;l&&setTimeout(()=>he.solve(2),650);const c=Q("div","score num","0");this.shown=0,this.countTo(c,e.score);const h=Q("div","rowf");h.append(rt("btn flat","לתפריט",null,()=>{he.ui("back"),this.home()})),e.round>0&&h.append(rt("btn flat","שיתוף",null,()=>{he.ui("ok"),this.share(`עוד הזזה, "עוד אחד"
${gt(e.score)} נקודות, ${e.round===1?"לוח אחד":`${e.round} לוחות`}, ${Wi(e.elapsed*1e3)}
${_r}`)})),o.append(c,...l||t?[Q("div","best",l?"שיא חדש":`השיא: <span class="num">${gt(t)}</span>`)]:[],Q("div","facts",`<span><b class="num">${e.round}</b>לוחות</span><span><b class="num">${e.clean}</b>נקיים</span><span><b class="num">${Wi(e.elapsed*1e3)}</b>זמן</span>`),...e.ups.length?[this.built(e.ups)]:[],...s.length?[this.news(s)]:[],Q("div","near",i),rt("btn main","עוד אחד",null,()=>{he.ui("ok"),this.startRun()},!0),h),r.append(o),a.append(r),this.focusFirst()}built(e){const t=Q("div","chips");for(const i of new Set(e)){const s=Un(i),a=e.filter(o=>o===i).length;if(!s||i==="double")continue;const r=Q("div","chip up",Rt(s.icon)+(a>1?`<b class="num">${a}</b>`:""));r.setAttribute("role","img"),r.setAttribute("aria-label",s.name+(a>1?` ${a}`:"")),r.title=s.name,t.append(r)}return t}nearly(e,t,i,s){const a=[];if(t&&!t.sess.solved){let o=0;const l=t.sess.board;for(let c=0;c<l.n;c++){const h=t.sess.state.c[c];h<Oe&&t.sess.lv.pieces[h&Ne].home&&!l.isHome(c,h)&&o++}o&&o<=4&&a.push([o*.06,o===1?"אריח אחד בלבד היה חסר ללוח הזה":`${o} אריחים היו חסרים ללוח הזה`])}e.score<i&&a.push([1-e.score/i,`עוד ${gt(i-e.score)} נקודות והיה שיא`]),e.round<s&&a.push([(s-e.round)/s+.05,s-e.round===1?"לוח אחד היה חסר לשיא הלוחות":`${s-e.round} לוחות היו חסרים לשיא הלוחות`]);const r=3-e.round%3;a.push([r*.14,r===1?"לוח אחד לפני השדרוג הבא":`${r} לוחות לפני השדרוג הבא`]);for(const o of ts)if(!D.ach[o.id]){const l=o.at(D)/o.goal;l>=.7&&l<1&&a.push([1-l+.1,`הישג קרוב: "${o.name}", ${gt(o.at(D))} מתוך ${gt(o.goal)}`])}return a.sort((o,l)=>o[0]-l[0]).filter((o,l,c)=>!o[1].startsWith("הישג")||c.findIndex(h=>h[1].startsWith("הישג"))===l).slice(0,2).map(o=>o[1]).join("<br>")}runHud(){const e=this.run,t=this.play;this.hudFocus=!1,this.hud?.root.remove();const i=Q("div"),s=Q("div","runtop");s.dataset.inset="a";const a=Q("div","clock",'<i></i><div class="m"></div><div class="t"></div>'),r=Q("div","sc num"),o=Q("div","rd"),l=Q("div","chips"),c=rt("key","הפסקה","pause",()=>this.pause());kt()?s.append(c,o,a,r,l):s.append(a,c,r,o,l);for(const v of e.mods)l.append(Q("div","chip",Rt({ice:"snow",flip:"swap",lock:"key",fuse:"flame",gate:"gate"}[v])+gb[v]));const h=[...new Set(e.ups)].filter(v=>v!=="double"&&!(v in e.toolsLeft)),u=kt()?innerHeight<=480?Math.max(3,8-2*e.mods.length):99:Math.max(2,Math.floor((innerWidth-28-e.mods.length*108)/42)),d=h.length>u;if(d&&(h.includes("sprint")&&h.push(...h.splice(h.indexOf("sprint"),1)),h.splice(0,h.length-u+1)),d){const v=Q("div","chip up",`<span class="num">+${new Set(e.ups.filter(M=>M!=="double"&&!(M in e.toolsLeft))).size-h.length}</span>`);v.dataset.u="more",l.append(v)}for(const v of h){const M=Q("div","chip up"+(v===this.newUp?" new":""),Rt(Un(v).icon));M.title=Un(v).name,M.dataset.u=v,v==="sprint"&&M.append(Q("b","num")),l.append(M)}const f=Q("div","hud b");f.dataset.inset="b";const p=(v,M,A)=>{const E=rt("key",v,M,A);return E.append(Q("small","",v)),E},x=p("ביטול","undo",()=>this.undo());x.dataset.first="1";const g=p("מהתחלה","restart",()=>this.restart());f.append(g,x);const m={};for(const v of Object.keys(e.toolsLeft)){const M=Un(v),A=p(M.name,M.icon,()=>this.tool(v));A.append(Q("b")),m[v]=A,f.append(A)}i.append(s,f),this.tip(i),this.layers[0].el.prepend(i);const b=a.querySelector("i"),y=a.querySelector(".t"),_=a.querySelector(".m"),R=l.querySelector('[data-u="sprint"] b');this.clockEl=()=>{const v=Math.min(1,e.time/e.cap);v>this.clockK+.012&&(a.classList.remove("up"),a.offsetWidth,a.classList.add("up")),this.clockK=v,b.style.transform=`scaleX(${v.toFixed(4)})`,a.classList.toggle("low",e.time<10&&e.frozen<=0),a.classList.toggle("ice",e.frozen>0);const M=e.frozen>0?"ice":t.done?"":e.half;if(_.dataset.k!==M+e.quarter&&(_.dataset.k=M+e.quarter,_.innerHTML=M==="ice"?Rt("snow")+"עומד":M?Rt(Un(M).icon)+(e.quarter?"רבע מהירות":"חצי מהירות"):"",a.classList.toggle("half",!!M&&M!=="ice"),M&&M!=="ice"&&this.pulse([M])),R){const E=t.done?0:Math.max(0,Math.ceil(e.par-e.boardTime));R.textContent!==String(E)&&(R.textContent=String(E)),R.parentElement.classList.toggle("late",!E)}const A=String(Math.ceil(e.time));y.textContent!==A&&(y.textContent=A,e.time<6&&e.time>0&&e.frozen<=0&&!t.paused&&!t.done&&he.tick(!0))};const w=()=>{this.countTo(r,e.score),o.innerHTML=`לוח <span class="num">${e.round+(t.done?0:1)}</span><small${t.moves>e.cleanMax?' class="off"':""}>מהלכים <span class="num" dir="ltr">${t.moves}/${e.cleanMax}</span></small>${e.streak?`<small class="stk"><b>רצף <span class="num">${e.streak}</span></b></small>`:""}`,r.classList.toggle("rec",D.best.score>0&&e.score>D.best.score),x.toggleAttribute("disabled",!t.sess.canUndo),g.toggleAttribute("disabled",!t.sess.steps);for(const A in m)m[A].querySelector("b").textContent=String(e.toolsLeft[A]),m[A].toggleAttribute("disabled",!e.toolsLeft[A]),m[A].classList.toggle("on",this.pickTool===A);const v=this.pickTool==="swap"?"בוחרים שני אריחים להחלפה":this.pickTool==="lift"?"בוחרים אריח להוצאה":"";let M=i.querySelector(".ask");v?(M||i.append(M=Q("div","tip ask")),M.textContent=v):M?.remove(),this.clockEl()};this.newUp="",this.hud={root:i,upd:w},w(),this.pad={l:12,r:12,t:12,b:12},this.insets()}countTo(e,t){if((t<this.shown||this.stage.reduced)&&(this.shown=t),cancelAnimationFrame(this.countRaf),e.textContent=gt(Math.round(this.shown)),this.shown>=t)return;const i=this.shown,s=performance.now(),a=r=>{const o=Math.min(1,Math.max(0,r-s)/420);this.shown=o<1?i+(t-i)*(1-(1-o)**3):t,e.textContent=gt(Math.round(this.shown)),o<1&&(this.countRaf=requestAnimationFrame(a))};this.countRaf=requestAnimationFrame(a)}clock(e){e=Math.min(e,.5);const t=this.play;if(!t||document.hidden)return;t.tick(e),!t.paused&&!t.done&&(D.st.ms+=e*1e3),this.mode==="classic"&&!t.done&&!t.paused&&(this.hud?.upd(),this.raceTick());const i=this.run;if(i&&!t.done&&!t.paused&&this.layers.length===1&&!document.hidden){const s=i.tick(e);this.flush(),this.clockEl?.(),s||this.endRun()}}tick(e){const t=this.run,i=this.play;let s=0;if(t&&i&&!i.done&&!t.over&&t.time<10&&t.frozen<=0){const l=this.stage.reduced?.5:.5+.5*Math.cos((1-t.time%1)*Math.PI*2);s=Math.min(1,.3+(1-t.time/10)*.45+l*.25)}t?.over&&this.darkTo&&(s=this.heat);const a=1-Math.exp(-e*9),r=Math.abs(s-this.heat)<.004?s:this.heat+(s-this.heat)*a,o=Math.abs(this.darkTo-this.dark)<.004?this.darkTo:this.dark+(this.darkTo-this.dark)*a;r===this.heat&&o===this.dark||(this.heat=r,this.dark=o,this.stage.mood(r,o),i?.view.ember(r*(1-o)))}flush(e=!1){const t=this.run;if(!t)return 0;let i=0,s=-1,a=0;const r=[];for(const o of t.events){const l=yb[o.why||""]||o.why;l&&r.push(l),o.t==="time"&&(o.why==="נשמה שנייה"?(this.popAt("נשמה שנייה: 20 שניות",null),hi("big")):o.cell!==void 0?(a+=o.v,s=s<0||o.why==="הביתה"||o.why==="פינה"?o.cell:s):i+=o.v)}return t.events=[],s>=0&&!e&&(a+=i,i=0),s>=0&&a>=.3&&this.popAt(`${+a.toFixed(1)}+`,s),this.pulse(r),i>=.3&&!e&&this.popAt(`${i<5?+i.toFixed(1):Math.round(i)}+ שניות`,null,!1,-1),this.hud?.upd(),i}gain(e,t,i){const s=this.play.view,a=Q("div","gain",`<b class="num">+${gt(e)}</b><div>${i?`<span class="n">${i}</span>`:""}${t>=1?`<span><bdi class="num">+${Math.round(t)}</bdi> שניות</span>`:""}</div>`);yr().append(a);const r=this.stage.toScreen(0,.3,-(s.h/2+It)).y,o=a.offsetHeight,l=Math.max(0,...[...document.querySelectorAll(".runtop .key,.runtop .rd,.runtop .chip")].map(d=>d.getBoundingClientRect().bottom)),c=!kt()&&r-l>=o+4,h=this.stage.toScreen(0,.4,0),u=kt()?document.querySelector(".runtop")?.getBoundingClientRect():null;if(u&&u.width>=a.offsetWidth*.8&&innerHeight-u.bottom>o+30){a.style.left=Math.min(u.left+u.width/2,innerWidth-a.offsetWidth/2-8)+"px",a.style.top=u.bottom+o/2+18+"px",setTimeout(()=>a.remove(),1150);return}a.style.left=h.x+"px",a.style.top=(c?r-o/2-Math.min(10,(r-l-o)/2):h.y)+"px",c||a.classList.add("over"),setTimeout(()=>a.remove(),c?1150:800)}pulse(e){const t=this.hud?.root;if(!t)return;const i=new Set(e.map(s=>t.querySelector(`[data-u="${s}"]`)||(this.run?.n(s)?t.querySelector('[data-u="more"]'):null)));for(const s of i)s&&(s.classList.remove("new","beat"),s.offsetWidth,s.classList.add("beat"))}popAt(e,t,i=!1,s=0){const a=Q("div","pop",e.replace(/^([\d.]+)([+-])/,'<span class="num">$2$1</span>')),r=this.play?.view;let o=innerWidth/2,l=innerHeight/2;if(r&&t!==null){const c=this.stage.toScreen(r.cx(t),.4,r.cz(t));o=c.x,l=c.y-Math.abs(this.stage.toScreen(r.cx(t),.4,r.cz(t)-.42).y-c.y)}else if(r){const c=this.stage.toScreen(0,.4,s*(r.h/2+It));o=c.x,l=Math.max(40,c.y),s<0&&!kt()&&(l=Math.max(l,58+Math.max(0,...[...document.querySelectorAll(".runtop .chip")].map(h=>h.getBoundingClientRect().bottom))))}i&&a.classList.add("big"),a.style.left=o+"px",a.style.top=l+"px",yr().append(a),setTimeout(()=>a.remove(),1e3)}async daily(){const e=nn(),t=D.resume.daily,i=t&&t.day===e?t:null;this.clear();const s=this.token,a=await Ds({t:"daily",day:e});if(this.token!==s)return;this.mode="daily",this.cur={day:e},this.after=()=>this.home();const r=Mn[{plain:0,ice:2,flip:5,lock:4,fuse:6,gate:7,rail:3,mix:1}[a.kind]];this.accent(r),this.song(r);const o=this.play=new ha(this.stage,a.lv,r,{changed:()=>this.hud?.upd(),burnt:()=>this.burnt(),solved:()=>{const l=D.daily[e],c=o.stars;D.daily[e]={s:Math.max(c,l?.s||0),m:Math.min(o.moves,l?.m??1e9),ms:Math.min(o.sess.ms,l?.ms??1e9)},delete D.resume.daily,si(),this.celebrate(()=>this.dailySheet({s:c,m:o.moves,ms:o.sess.ms}))}},{from:i?.s,sound:D.set.sound==="auto"?void 0:this.soundOf(r)});o.hints=i?.hints||0,this.push("",()=>this.pause()),this.redraw=()=>this.buildHud("יומי",new Date(e+"T12:00").toLocaleDateString("he-IL",{day:"numeric",month:"long"})+", "+Vo[a.kind],!0,null),this.redraw(),D.daily[e]&&!i&&(o.base=D.daily[e].m,o.peek(2e9,!0,!0),this.dailySheet(D.daily[e]))}dailySheet(e){const t=this.play,i=String(this.cur.day),s=new Date(i+"T12:00");s.setDate(s.getDate()-6);const a=Q("div","month week");for(let o=0;o<7;o++){const l=nn(s),c=D.daily[l];a.append(Q("div","day"+(c?" on":"")+(l===i?" now":""),`<i class="dn">${"אבגדהוש"[s.getDay()]}</i>${c?Wo(c.s):`<span class="num">${s.getDate()}</span>`}`)),s.setDate(s.getDate()+1)}const r=rt("btn flat","שיתוף","share",()=>{he.ui("ok"),this.share(`עוד הזזה, ${i.split("-").reverse().join(".")}
${"★".repeat(e.s)}${"☆".repeat(3-e.s)} ${e.m} מהלכים, ${Wi(e.ms)}
${_r}`)});this.sheetWin(e.s,`<b class="num">${e.m}</b> מהלכים, <b class="num">${Wi(e.ms)}</b>. הכי קצר: <b class="num">${t.opt}</b>`,"עוד אחד",()=>void this.startRun(!!D.resume.run),()=>{t.unpeek(!1),t.base=0,t.restart()},()=>this.home(),"",[a,Q("div","next",`מחר: ${Vo[Vl(nn(s))]}`)],r)}share(e){navigator.share&&matchMedia("(pointer: coarse)").matches?navigator.share({text:e}).catch(()=>{}):(navigator.clipboard?.writeText(e)||Promise.reject()).then(()=>Gt("התוצאה הועתקה"),()=>Gt("לא ניתן להעתיק מכאן"))}classicMenu(){this.clear(),this.redraw=()=>this.classicMenu();const e=ii(D.set.theme);this.accent(e),this.song(e);const t=()=>this.home(),i=this.push("",t),s=this.head("קלאסי",t);s.dataset.inset="t",i.append(s);const a=[[3,3],[4,3],[4,4],[5,4]],r=D.resume.classic,o=[],l=kt(),c=p=>!!D.classic[a[p].join("x")]?.ghost,h=c(0)||c(1),u=c(2)||c(3),d=h||l&&u?2:1;a.forEach(([p,x],g)=>{const m=D.classic[`${p}x${x}`],b=l?3-g:1-g%2,y=l?0:Math.floor(g/2)*d;o.push({id:`${p}x${x}`,title:`⁦${p}×${x}⁩`,sub:m?`שיא ${Wi(m.ms)}`:"עוד אין שיא",icon:`${p}x${x}`,x:b,y,w:1,h:1,first:g===1&&!r}),m?.ghost&&o.push({id:`r${p}x${x}`,title:"מרוץ",sub:`⁦${p}×${x}⁩ מול השיא`,icon:"ghost",x:b,y:y+1,w:1,h:1})});let f=l?d:d+(u?2:1);r&&(o.push({id:"res",title:"ממשיכים",sub:`⁦${r.s.lv.w}×${r.s.lv.h}⁩, ${Wi(r.s.ms)}`,icon:"play",x:0,y:f,w:2,h:1,first:!0}),f++),this.pad={l:18,r:18,t:14,b:22},this.menu=new Ls(this.stage,e,l?4:2,f,o,i,p=>{if(he.ui("open"),p==="res")this.classic(0,0,!1,!0);else{const x=p[0]==="r",[g,m]=p.replace("r","").split("x").map(Number);this.classic(g,m,x)}}),this.insets(),this.focusFirst()}async classic(e,t,i,s=!1){const a=s?D.resume.classic:null,r=D.classic[`${e}x${t}`];this.clear();const o=this.token;a&&(e=a.s.lv.w,t=a.s.lv.h,i=!!a.race);const l=D.classic[`${e}x${t}`]||r,c=i?l?.ghost?.save:null,h=a?a.s.lv:c?c.lv:await Ds({t:"classic",w:e,h:t,seed:Math.random()*2**31|0});if(this.token!==o)return;delete D.resume.classic,this.mode="classic",this.cur={race:i},this.after=()=>this.classicMenu();const u=ii(D.set.theme);this.accent(u),this.song(u);const d=this.play=new ha(this.stage,h,u,{changed:()=>this.hud?.upd(),burnt:()=>{},solved:()=>{this.raceBars();const f=`${e}x${t}`,p=D.classic[f],x=d.sess.ms,g=!d.hints&&(!p||x<p.ms),m=!d.hints&&(!p||d.moves<p.moves);i&&l&&!d.hints&&x<l.ms&&D.st.races++,d.hints||(D.classic[f]={ms:g?x:p.ms,msMoves:g?d.moves:p.msMoves,moves:Math.min(d.moves,p?.moves??1e9),ghost:g?{save:d.sess.save()}:p?.ghost}),delete D.resume.classic,si(),this.celebrate(()=>this.sheetWin(null,`<b class="num">${Wi(x)}</b>, <b class="num">${d.moves}</b> מהלכים<br>${d.hints?"עם רמז, לכן לא נרשם שיא":i&&l?x<l.ms?`הקדמת את השיא ב-${((l.ms-x)/1e3).toFixed(1)} שניות`:`השיא הקדים ב-${((x-l.ms)/1e3).toFixed(1)} שניות`:g&&p?"שיא זמן חדש":m&&p?"שיא מהלכים חדש":p?`השיא: ${Wi(p.ms)}`:"השיא הראשון שלך כאן"}`,i?"מרוץ נוסף":"עוד לוח",()=>void this.classic(e,t,i),i?null:D.classic[f]?.ghost?()=>void this.classic(e,t,!0):()=>d.restart(),()=>this.classicMenu(),"",[],void 0,!i&&D.classic[f]?.ghost?"מרוץ":""))}},{from:a?.s,sound:this.soundOf(u)});if(d.hints=a?.hints||0,this.ghost=null,c){const f=Q("canvas");this.ghost={s:new Sn(c.lv),view:f,i:0,groups:c.log.split("/"),at:c.at}}this.push("",()=>this.pause()),this.redraw=()=>{if(this.buildHud(i?"מרוץ":`<span class="num">${e}×${t}</span>`,"",!1,null),this.ghost){const f=this.ghost.view;f.className="goal";const p=kt()?Math.max(30,innerHeight*.045):21;f.width=e*40,f.height=t*40,f.style.width=e*p+"px",f.style.height=t*p+"px";const x=Q("div","gh");x.append(f),this.hud.root.querySelector(".hud.a").append(x);const g=Q("div","race",'<div class="me"><span>הלוח שלך</span><i><u></u></i></div><div class="gh2"><span>השיא</span><i><u></u></i></div>');kt()?x.append(g):(this.hud.root.querySelector(".tip")?.remove(),g.dataset.inset="b",this.hud.root.append(g)),this.drawGhost(),this.insets()}},this.redraw()}raceBars(){const e=this.ghost,t=this.play,i=this.hud?.root.querySelector(".race");if(!e||!t||!i)return;const s=r=>{let o=0,l=0;return r.state.c.forEach((c,h)=>{c<Oe&&(l++,r.board.isHome(h,c)&&o++)}),o/l},a=e.i>=e.groups.length;i.querySelector(".me u").style.width=`${s(t.sess)*100}%`,i.querySelector(".gh2 u").style.width=`${s(e.s)*100}%`,a&&!i.classList.contains("end")&&(i.classList.add("end"),i.querySelector(".gh2 span").textContent="השיא סיים",t.done||he.ui("move"))}raceTick(){const e=this.ghost,t=this.play;if(!e||!t)return;let i=!1;for(;e.i<e.groups.length&&e.at[e.i]<=t.sess.ms&&t.started;)e.s.push(fi.unpackMoves(e.groups[e.i])),e.i++,i=!0;i&&this.drawGhost(),this.raceBars()}drawGhost(){const e=this.ghost,t=e.view.getContext("2d"),{w:i}=e.s.lv;t.fillStyle="#0a0706",t.fillRect(0,0,400,400),t.textAlign="center",t.textBaseline="middle",t.font='900 24px "Frank Ruhl Libre Variable"',e.s.state.c.forEach((s,a)=>{if(s===Dt)return;const r=a%i*40,o=Math.floor(a/i)*40,l=e.s.board.isHome(a,s);t.fillStyle=l?"#e9b765":"#4b382a",t.beginPath(),t.roundRect(r+2,o+2,36,36,6),t.fill(),t.fillStyle=l?"#21140a":"#d8c6ab",t.fillText(String((s&Ne)+1),r+20,o+22)})}async calm(e=!1,t=null){const i=e?D.resume.calm:void 0,s=this.play&&this.mode==="calm"?this.play:null;s&&(this.play=null,s.dispose(!0)),this.clear();const a=this.token,r=i?i.pic||null:t||(D.st.calm%2?null:this.openPics()[D.st.calm%this.openPics().length]),o=i?i.s.lv:await Ds({t:"classic",w:r&&Fv.includes(r)?3:4,h:!r&&D.st.calm%3===2?4:3,seed:Math.random()*2**31|0});if(this.token!==a)return;delete D.resume.calm,this.mode="calm",this.cur={pic:r},this.after=()=>this.home();const l=r?Mn[1]:ii(D.set.theme);this.accent(l),this.song(l);const c=r?this.pic(r,o.w,o.h):null,h=this.play=new ha(this.stage,o,l,{changed:()=>this.hud?.upd(),burnt:()=>{},solved:()=>{D.st.calm++;const u="pic:"+r,d=r?D.known[u]=(D.known[u]||0)+1:0;delete D.resume.calm,si(),this.celebrate(()=>this.sheetWin(null,r?d>1?`הרכבת אותה <b class="num">${d}</b> פעמים`:"ממוסגרת מעכשיו באוסף":`<b class="num">${gt(D.st.calm)}</b> לוחות בנחת עד עכשיו`,"עוד לוח",()=>void this.calm(),null,()=>this.home(),r?`<h2>${Oo.find(f=>f.id===r).name}</h2>`:""))}},{from:i?.s,pic:c,labels:!c,ghosts:!c,sound:this.soundOf(l)});h.hints=1,s&&h.view.enter(),this.push("",()=>this.pause()),this.redraw=()=>this.buildHud("רגוע","",!1,c),this.redraw()}openPics(){return Oo.filter((e,t)=>t<4||!!D.levels[`1-${t}`]).map(e=>e.id)}news(e){return Q("div","news",e.map(t=>`<span>${Rt("trophy")}${t}</span>`).join(""))}checkAch(e=!1,t=!1){const i=ts.filter(o=>!D.ach[o.id]&&o.at(D)>=o.goal);for(const o of i)D.ach[o.id]=Date.now();const s=o=>("mat"in o?"snd:":"thm:")+o.id,a=[...Ps,...Vh].filter(o=>o.how);D.seen.some(o=>!o.includes(":"))&&(D.seen=a.filter(o=>D.seen.includes(o.id)&&o.test(D)).map(s));const r=a.filter(o=>!D.seen.includes(s(o))&&o.test(D));for(const o of r)D.seen.push(s(o));if(i.length||r.length){Si();const o=[];if(i.length&&o.push(`הישג: ${i.map(l=>l.name).slice(0,2).join(", ")}`),r.length)for(const[l,c,h]of[[!1,"חומר חדש","חומרים חדשים"],[!0,"צליל חדש","צלילים חדשים"]]){const u=r.filter(d=>"mat"in d===l);u.length&&o.push(`${u.length>1?h:c}: ${u.map(d=>d.name).slice(0,2).join(", ")}`)}if(t)return o;o.forEach((l,c)=>this.toasts.push(window.setTimeout(()=>{Gt(l,2600),document.getElementById("toast").dataset.news="1"},(e?this.run&&!this.menu?1250:0:500)+c*2900)))}return[]}pageBase(e,t){this.clear();const i=ii(D.set.theme);this.accent(i),this.stage.setTheme(i);const s=this.push("",t);this.menu=new Ls(this.stage,i,4,3,[],s,()=>{}).bare(),s.append(Q("div","back"),this.head(e,t));const a=Q("div","page"),r=Q("div","col");return a.append(r),s.append(a),r}themeLeft(e){const t=Ps.findIndex(r=>r.id===e),i=ks(D,t),s=D.best.round,a=4+t*2;return!i&&!s?"":i/10>=s/a?`<b><bdi class="num">${i}/10</bdi> שלבים</b>`:`<b><bdi class="num">${s}/${a}</bdi> לוחות</b>`}collection(e=this.tab){if(this.tab=e,e==="mat"&&this.sw.size<Ps.length){for(const s of Ps)this.swatch(ii(s.id));this.stage.baker.trim()}const t=this.pageBase("אוסף",()=>this.home());this.redraw=null;const i=Q("div","tabs");for(const[s,a]of[["mat","חומרים"],["pic","תמונות"],["snd","צלילים"],["ach","הישגים"],["st","סטטיסטיקה"]])i.append(rt("btn"+(s===e?" on":""),a,null,()=>{he.ui("move"),this.collection(s)},s===e));if(t.append(i),e==="ach"){const s=ts.filter(l=>D.ach[l.id]).length;t.append(Q("div","res",`<b class="num">${s}</b> מתוך <b class="num">${ts.length}</b>`));const a=l=>l.at(D)/l.goal,r=ts.filter(l=>!D.ach[l.id]).sort((l,c)=>a(c)-a(l)),o=r.filter(l=>a(l)>0).slice(0,3);o.length&&s&&t.append(Q("div","part","הכי קרובים"));for(const l of[...o,...ts.filter(c=>D.ach[c.id]),...r.filter(c=>!o.includes(c))]){o.length&&s&&l===ts.find(d=>D.ach[d.id])&&t.append(Q("div","part","הושגו")),s&&l===r.find(d=>!o.includes(d))&&t.append(Q("div","part","בהמשך"));const c=!!D.ach[l.id],h=Math.min(l.goal,l.at(D)),u=Q("div","f line"+(c?" got":""),`<div class="ico">${Rt(l.icon)}</div><div class="tx"><b>${l.name}</b><span>${l.text}</span>${c||l.goal===1?"":`<div class="bar"><i style="width:${100*h/l.goal}%"></i></div>`}</div>${c?Rt("check"):l.goal>1?`<div class="val num">${gt(h)}/${gt(l.goal)}</div>`:""}`);u.tabIndex=-1,t.append(u)}}if(e==="mat"){t.append(Q("div","res","החומר שנבחר משמש בתפריטים, בקלאסי וברגוע, וכל ריצה מתחילה בו"));const s=Q("div","swatches");for(const a of Ps){const r=a.test(D),o=Q("button","f swatch"+(D.set.theme===a.id?" on":"")+(r?"":" no"),"");o.append(this.swatch(ii(a.id)),Q("span","",a.name)),r||o.append(Q("small","",a.how+this.themeLeft(a.id)),Q("i","lk",Rt("lock"))),o.addEventListener("click",()=>{if(!r){he.blocked(),Gt(a.how);return}D.set.theme=a.id,Si(),this.song(ii(a.id)),he.hit(.8),this.collection("mat")}),s.append(o)}t.append(s)}if(e==="pic"){t.append(Q("div","res","בוחרים תמונה ומרכיבים אותה בנחת"));const s=Q("div","swatches"),a=this.openPics();Oo.forEach((r,o)=>{const l=a.includes(r.id),c=Q("button","f swatch"+(l?"":" no"));c.addEventListener("click",()=>{if(!l){he.blocked(),Gt(`נפתחת בעולם תמונה, שלב ${o+1}`);return}he.ui("open"),this.calm(!1,r.id)});const h=Zh(r.id,1,1,220);D.known["pic:"+r.id]&&c.classList.add("hung"),c.append(h,Q("span","",r.name)),l||c.append(Q("small","",`עולם תמונה, שלב ${o+1}`),Q("i","lk",Rt("lock"))),s.append(c)}),t.append(s)}if(e==="snd")for(const s of Vh){const a=s.test(D),r=D.set.sound===s.id,o=Q("button","f line"+(r?" got":""),`<div class="ico">${Rt(a?"sound":"lock")}</div><div class="tx"><b>${s.name}</b>${a?"":`<span>${s.how}</span><div class="bar"><i style="width:${100*D.st.moves/s.goal}%"></i></div>`}</div>${a?"":`<div class="val num">${gt(D.st.moves)}/${gt(s.goal)}</div>`}`);o.addEventListener("click",()=>{if(!a){he.blocked(),Gt(s.how);return}D.set.sound=s.id,Si(),he.setMaterial(this.soundOf(ii(D.set.theme))),he.hit(.9),this.collection("snd")}),t.append(o)}if(e==="st"){const s=D.st,a=[["לוחות שנפתרו",gt(s.solved)],["מהלכים",gt(s.moves)],["זמן משחק",`⁧${_b(s.ms)}⁩`],["כוכבים",`${Bn(D)}/480`],["ריצות",gt(s.runs)],["שיא ניקוד",gt(D.best.score)],["הכי הרבה לוחות בריצה",gt(D.best.round)],["רצף נקי ארוך",gt(D.best.streak)],...["3x3","4x3","4x4","5x4"].filter(r=>D.classic[r]).map(r=>[`קלאסי ⁦${r.replace("x","×")}⁩`,`⁧${Wi(D.classic[r].ms)}, ${D.classic[r].moves} מהלכים⁩`]),["אתגרים יומיים",gt(Object.keys(D.daily).length)],["החלקות על קרח",gt(s.glides)],["מנעולים שנפתחו",gt(s.locks)],["היפוכים",gt(s.flips)],["פתילים שכובו",gt(s.quench)],["מעברים בשער",gt(s.gates)],["ביטולי מהלך",gt(s.undos)],["רמזים",gt(s.hints)]];for(const[r,o]of a){const l=Q("div","f line",`<div class="tx"><b>${r}</b></div><div class="val num">${o}</div>`);if(l.tabIndex=-1,t.append(l),r==="שיא ניקוד"&&D.best.ups?.length){const c=Q("div","f line",'<div class="tx"><b>השדרוגים בשיא</b></div>');c.tabIndex=-1,c.append(this.built(D.best.ups)),t.append(c)}r==="אתגרים יומיים"&&t.append(this.month())}}this.focusFirst()}month(){const e=Q("div","f month");e.tabIndex=-1;const t=new Date(nn()+"T12:00");t.setDate(t.getDate()-t.getDay()-28);for(const i of["א","ב","ג","ד","ה","ו","ש"])e.append(Q("i","dn",i));for(let i=0;i<35;i++){const s=nn(t),a=D.daily[s];e.append(Q("div","day"+(a?" on":"")+(s>nn()?" next":"")+(s===nn()?" now":""),`<span class="num">${t.getDate()}</span>${a?Wo(a.s):""}`)),t.setDate(t.getDate()+1)}return e}swatch(e){let t=this.sw.get(e.id);t||(t=this.stage.swatch(e),this.sw.set(e.id,t));const i=Q("canvas");return i.width=t.width,i.height=t.height,i.getContext("2d").drawImage(t,0,0),i}settings(){const e=this.pageBase("הגדרות",()=>{si(),this.home()});this.redraw=null;const t=D.set,i=()=>{this.applySettings(),Si()},s=(d,f,p="")=>{const x=Q("button","f line"+(t[d]?" on":""),`<div class="tx"><b>${f}</b>${p?`<span>${p}</span>`:""}</div><div class="sw"></div>`);return x.setAttribute("role","switch"),x.setAttribute("aria-checked",String(t[d])),x.addEventListener("click",()=>{t[d]=!t[d],x.classList.toggle("on",t[d]),x.setAttribute("aria-checked",String(t[d])),i(),he.ui("move"),d==="haptics"&&hi("land")}),x},a=(d,f)=>{const p=Q("button","f line","");p.dataset.adj="1";const x=()=>p.innerHTML=`<div class="tx"><b>${f}</b><div class="bar"><i style="width:${t[d]*100}%"></i></div></div><div class="val num">${Math.round(t[d]*100)}</div>`,g=m=>{t[d]=Math.max(.1,Math.min(1,Math.round(m*10)/10)),x(),i(),d==="sfxVol"&&he.hit(.6)};return p.addEventListener("adj",m=>g(t[d]+.1*m.detail)),p.addEventListener("click",m=>{const b=p.querySelector(".bar").getBoundingClientRect();m.detail&&m.clientX?g((b.right-m.clientX)/b.width):g(t[d]>=1?.1:t[d]+.1)}),x(),p},r=(d,f,p,x)=>{const g=Q("button","f line");g.dataset.adj="1";const m=()=>g.innerHTML=`<div class="tx"><b>${d}</b></div><div class="val">${f.find(y=>y[0]===p())?.[1]}</div>`,b=y=>{const _=f.findIndex(R=>R[0]===p());x(f[(_+y+f.length)%f.length][0]),m(),i(),he.ui("move")};return g.addEventListener("adj",y=>b(y.detail)),g.addEventListener("click",()=>b(1)),m(),g},o=s("sfx","צלילים");if(o.dataset.first="1",e.append(o,a("sfxVol","עוצמת צלילים"),s("music","מוזיקה"),a("musicVol","עוצמת מוזיקה"),r("סגנון המוזיקה",[["-1","לפי החומר"],...Mn.filter((d,f)=>Ps[f].test(D)).map(d=>[String(d.music),d.name])],()=>String(t.song),d=>{t.song=+d,this.song(ii(t.theme))}),s("haptics","רטט"),s("reduced","הפחתת תנועה","בלי החלקות מסך, ניצוצות ורעידות"),s("cb","סימון ברור לעיוורי צבעים","אריחים שבמקום מקבלים מסגרת מוארת"),r("איכות תצוגה",[["auto","אוטומטית"],["high","גבוהה"],["mid","בינונית"],["low","חסכונית"]],()=>t.quality,d=>{t.quality=d})),us()!=="android"){const d=Q("button","f line",`<div class="tx"><b>מסך מלא</b></div>${Rt("full")}`);d.addEventListener("click",()=>this.fullscreen()),e.append(d)}const l=Q("button","f line",`<div class="tx"><b>העברת התקדמות</b><span>קוד שמעביר הכול למכשיר אחר</span></div>${Rt("box")}`);l.addEventListener("click",()=>this.transfer());const c=Q("button","f line",'<div class="tx"><b>איך משחקים בכל שלט</b></div>');c.addEventListener("click",()=>this.controls());const h=Q("button","f line",'<div class="tx"><b>מחיקת ההתקדמות</b></div>');h.addEventListener("click",()=>this.confirm("למחוק את כל ההתקדמות?","מחיקה",()=>{tb(),this.home()}));const u=Q("button","f line",`<div class="tx"><b>גרסה <span class="num" style="color:inherit;font:inherit">${Bl}</span></b><span>כל הגרסאות להורדה</span></div>${Rt("download")}`);u.addEventListener("click",()=>eu(_r+"download/")),e.append(c,l,u,h),this.focusFirst()}confirm(e,t,i){const s=()=>{this.pop(),this.focusFirst()},a=this.push("",s),r=Q("div","veil"),o=Q("div","panel");o.append(Q("h2","",e),rt("btn main","ביטול",null,s,!0),rt("btn",t,null,()=>{this.pop(),i()})),r.append(o),a.append(r),this.focusFirst()}controls(){const e=()=>{this.pop(),this.focusFirst()},t=this.push("",e),i=Q("div","veil"),s=Q("div","panel");s.append(Q("h2","","שליטה"));for(const[a,r]of[["מגע ועכבר","גוררים אריח, או נוגעים באריח באותה שורה או עמודה של הרווח וכל הרצף זז"],["מקלדת",'חצים מזיזים. <span class="ltr">Z</span> ביטול, <span class="ltr">H</span> רמז, <span class="ltr">R</span> מהתחלה, <span class="ltr">Tab</span> רווח הבא, <span class="ltr">Esc</span> הפסקה'],["שלט משחק",'חצים או סטיק מזיזים. ריבוע ביטול, משולש רמז, <span class="ltr">R1</span> רווח הבא, <span class="ltr">Options</span> הפסקה'],["שלט טלוויזיה","חצים מזיזים. אישור עובר לרווח הבא או לכפתורים, לחיצה ארוכה תמיד לכפתורים, חזרה להפסקה"]])s.append(Q("div","line",`<div class="tx"><b>${a}</b><span>${r}</span></div>`));s.append(rt("btn main","הבנתי",null,e,!0)),i.append(s),t.append(i),this.focusFirst()}transfer(){const e=()=>{this.pop(),this.focusFirst()},t=this.push("",e),i=Q("div","veil"),s=Q("div","panel menu"),a=Q("textarea");a.value=qh(),a.readOnly=!1,a.setAttribute("aria-label","קוד התקדמות"),s.append(Q("h2","","העברת התקדמות"),Q("p","res",'מעתיקים את הקוד, ובמכשיר השני מדביקים כאן ולוחצים "טעינה"'),a),s.append(rt("btn main","העתקה",null,()=>{(navigator.clipboard?.writeText(a.value)||Promise.reject()).then(()=>Gt("הקוד הועתק"),()=>{a.select(),Gt("מסמנים ומעתיקים את הקוד")})},!0),rt("btn","שמירה לקובץ","download",()=>{const r=Q("a");r.href=URL.createObjectURL(new Blob([qh()],{type:"text/plain"})),r.download="od-hazaza.txt",r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),4e3)}),rt("btn","טעינה מקובץ","box",()=>{const r=Q("input");r.type="file",r.accept=".txt,text/plain",r.onchange=()=>r.files?.[0]?.text().then(o=>{a.value=o,Gt('הקובץ נקרא. עכשיו לוחצים "טעינה"')}),r.click()}),rt("btn","טעינה","check",()=>{const r=a.value;if(!/^\s*ODH1\./.test(r)){Gt("זה לא קוד של עוד הזזה");return}this.confirm("להחליף את ההתקדמות במכשיר הזה?","החלפה",()=>{eb(r)?(this.applySettings(),this.home(),Gt("ההתקדמות נטענה")):Gt("הקוד לא שלם. כדאי להעתיק אותו שוב")})}),rt("btn flat","סגירה",null,e)),i.append(s),t.append(i),this.focusFirst()}boot(){const e=t=>{console.warn(t),D.resume={},delete D.active,this.run=null,si(),this.home()};try{this.wake()?.catch(e)}catch(t){e(t)}}wake(){const e=D.active,t=e&&D.resume[e];if(!t){this.home();return}if(t.mode==="journey")ss(t.w)?this.level(t.w,t.l,t):this.home();else{if(t.mode==="run")return this.startRun(!0).then(()=>{this.play&&this.layers.length===1&&!this.play.done&&this.pause()});if(t.mode==="daily"){if(t.day===nn())return this.daily();this.home()}else return t.mode==="classic"?this.classic(0,0,!1,!0).then(()=>this.pause()):this.calm(!0)}}}document.documentElement.dataset.in="touch";(async()=>{jv(),await bv();try{const n=new wb(document.getElementById("gl"));window.__oh={app:n,audio:he,get P(){return D}},n.boot()}catch(n){console.error(n),document.getElementById("ui").innerHTML='<div style="position:absolute;inset:0;display:grid;place-items:center;padding:30px;text-align:center;font-size:20px">המשחק צריך תצוגה עם WebGL 2. כדאי לנסות דפדפן מעודכן או את גרסת ההורדה.</div>'}})();export{fi as B,ub as S,Ab as c,Rb as d,Eb as r};
