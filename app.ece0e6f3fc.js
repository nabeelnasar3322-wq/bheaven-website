/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var fs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ms={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Vp=0,fu=1,Wp=2;var Hs=1,Xp=2,Xn=3,gs=0,di=1,Vt=2,ks=0,jn=1,ji=2,mu=3,gu=4,jp=5;var Vs=100,qp=101,Yp=102,Zp=103,Kp=104,Jp=200,$p=201,Qp=202,ef=203,_u=204,vu=205,tf=206,rf=207,sf=208,nf=209,af=210,of=211,lf=212,cf=213,hf=214,Ml=0,Sl=1,bl=2,bn=3,Tl=4,El=5,wl=6,Al=7,yu=0,uf=1,df=2,qi=0,xu=1,Mu=2,Su=3,Ja=4,bu=5,Tu=6,Eu=7;var wu=300,Ws=301,qn=302,nc=303,ac=304,Tn=1e3,vr=1001,Rl=1002,ai=1003,pf=1004;var $a=1005;var Ri=1006,oc=1007;var Wr=1008;var Di=1009,Au=1010,Ru=1011,Yn=1012,lc=1013,cr=1014,Yi=1015,Ii=1016,cc=1017,hc=1018,Xs=1020,Cu=35902,Pu=35899,Lu=1021,Iu=1022,hr=1023,Br=1026,Xr=1027,uc=1028,dc=1029,_s=1030,pc=1031;var fc=1033,Qa=33776,eo=33777,to=33778,io=33779,mc=35840,gc=35841,_c=35842,vc=35843,yc=36196,xc=37492,Mc=37496,Sc=37488,bc=37489,ro=37490,Tc=37491,Ec=37808,wc=37809,Ac=37810,Rc=37811,Cc=37812,Pc=37813,Lc=37814,Ic=37815,Dc=37816,Nc=37817,Uc=37818,Oc=37819,Fc=37820,Bc=37821,zc=36492,Gc=36494,Hc=36495,kc=36283,Vc=36284,so=36285,Wc=36286;var xa=2300,Cl=2301,yl=2302,eu=2303,tu=2400,iu=2401,ru=2402;var ff=3200;var Xc=0,mf=1,jr="",wi="srgb",Ma="srgb-linear",Sa="linear",Mt="srgb";var xl=7680;var gf=519,_f=512,vf=513,yf=514,Du=515,xf=516,Mf=517,Nu=518,Uu=519,Ou=35044,Fu=35048;var Bu="300 es",Vi=2e3,En=2001;function Eg(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function wg(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function ba(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Sf(){let r=ba("canvas");return r.style.display="block",r}var rp={},wn=null;function Ta(...r){let e="THREE."+r.shift();wn?wn("log",e,...r):console.log(e,...r)}function bf(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function je(...r){r=bf(r);let e="THREE."+r.shift();if(wn)wn("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function qe(...r){r=bf(r);let e="THREE."+r.shift();if(wn)wn("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function ga(...r){let e=r.join(" ");e in rp||(rp[e]=!0,je(...r))}function Tf(r,e,t){return new Promise(function(i,s){function n(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:s();break;case r.TIMEOUT_EXPIRED:setTimeout(n,t);break;default:i()}}setTimeout(n,t)})}var Ef={[Ml]:Ml,[bl]:wl,[Tl]:Tl,[bn]:El,[Sl]:Sl,[wl]:bl,[Al]:Al,[El]:bn},or=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let n=s.indexOf(t);n!==-1&&s.splice(n,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let n=0,a=s.length;n<a;n++)s[n].call(this,e);e.target=null}}},mi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sp=1234567,Mn=Math.PI/180,An=180/Math.PI;function qr(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mi[r&255]+mi[r>>8&255]+mi[r>>16&255]+mi[r>>24&255]+"-"+mi[e&255]+mi[e>>8&255]+"-"+mi[e>>16&15|64]+mi[e>>24&255]+"-"+mi[t&63|128]+mi[t>>8&255]+"-"+mi[t>>16&255]+mi[t>>24&255]+mi[i&255]+mi[i>>8&255]+mi[i>>16&255]+mi[i>>24&255]).toLowerCase()}function st(r,e,t){return Math.max(e,Math.min(t,r))}function zu(r,e){return(r%e+e)%e}function Ag(r,e,t,i,s){return i+(r-e)*(s-i)/(t-e)}function Rg(r,e,t){return r!==e?(t-r)/(e-r):0}function _a(r,e,t){return(1-t)*r+t*e}function Cg(r,e,t,i){return _a(r,e,1-Math.exp(-t*i))}function Pg(r,e=1){return e-Math.abs(zu(r,e*2)-e)}function Lg(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Ig(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Dg(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Ng(r,e){return r+Math.random()*(e-r)}function Ug(r){return r*(.5-Math.random())}function Og(r){r!==void 0&&(sp=r);let e=sp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Fg(r){return r*Mn}function Bg(r){return r*An}function zg(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function Gg(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Gu(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Hg(r,e,t,i,s){let n=Math.cos,a=Math.sin,o=n(t/2),l=a(t/2),c=n((e+i)/2),h=a((e+i)/2),p=n((e-i)/2),d=a((e-i)/2),u=n((i-e)/2),f=a((i-e)/2);switch(s){case"XYX":r.set(o*h,l*p,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*p,o*c);break;case"ZXZ":r.set(l*p,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*f,l*u,o*c);break;case"YXY":r.set(l*u,o*h,l*f,o*c);break;case"ZYZ":r.set(l*f,l*u,o*h,o*c);break;default:je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jc(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hu(r,e){if(e.constructor===Float32Array)return r;let t=jc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function ku(r,e){if(e.constructor===Float32Array)return r;let t=jc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var ur={DEG2RAD:Mn,RAD2DEG:An,generateUUID:qr,clamp:st,euclideanModulo:zu,mapLinear:Ag,inverseLerp:Rg,lerp:_a,damp:Cg,pingpong:Pg,smoothstep:Lg,smootherstep:Ig,randInt:Dg,randFloat:Ng,randFloatSpread:Ug,seededRandom:Og,degToRad:Fg,radToDeg:Bg,isPowerOfTwo:zg,ceilPowerOfTwo:Gg,floorPowerOfTwo:Gu,setQuaternionFromProperEuler:Hg,normalize:ku,denormalize:Hu},J=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),n=this.x-e.x,a=this.y-e.y;return this.x=n*i-a*s+e.x,this.y=n*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,n,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],p=i[s+3],d=n[a+0],u=n[a+1],f=n[a+2],_=n[a+3];if(p!==_||l!==d||c!==u||h!==f){let m=l*d+c*u+h*f+p*_;m<0&&(d=-d,u=-u,f=-f,_=-_,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,o=Math.sin(o*y)/M,l=l*g+d*o,c=c*g+u*o,h=h*g+f*o,p=p*g+_*o}else{l=l*g+d*o,c=c*g+u*o,h=h*g+f*o,p=p*g+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=y,c*=y,h*=y,p*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,n,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],p=n[a],d=n[a+1],u=n[a+2],f=n[a+3];return e[t]=o*f+h*p+l*u-c*d,e[t+1]=l*f+h*d+c*p-o*u,e[t+2]=c*f+h*u+o*d-l*p,e[t+3]=h*f-o*p-l*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,n=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),p=o(n/2),d=l(i/2),u=l(s/2),f=l(n/2);switch(a){case"XYZ":this._x=d*h*p+c*u*f,this._y=c*u*p-d*h*f,this._z=c*h*f+d*u*p,this._w=c*h*p-d*u*f;break;case"YXZ":this._x=d*h*p+c*u*f,this._y=c*u*p-d*h*f,this._z=c*h*f-d*u*p,this._w=c*h*p+d*u*f;break;case"ZXY":this._x=d*h*p-c*u*f,this._y=c*u*p+d*h*f,this._z=c*h*f+d*u*p,this._w=c*h*p-d*u*f;break;case"ZYX":this._x=d*h*p-c*u*f,this._y=c*u*p+d*h*f,this._z=c*h*f-d*u*p,this._w=c*h*p+d*u*f;break;case"YZX":this._x=d*h*p+c*u*f,this._y=c*u*p+d*h*f,this._z=c*h*f-d*u*p,this._w=c*h*p-d*u*f;break;case"XZY":this._x=d*h*p-c*u*f,this._y=c*u*p-d*h*f,this._z=c*h*f+d*u*p,this._w=c*h*p+d*u*f;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],n=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],d=i+o+p;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(n-c)*u,this._z=(a-s)*u}else if(i>o&&i>p){let u=2*Math.sqrt(1+i-o-p);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(n+c)/u}else if(o>p){let u=2*Math.sqrt(1+o-i-p);this._w=(n-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+p-i-o);this._w=(a-s)/u,this._x=(n+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,n=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-n*l,this._y=s*h+a*l+n*o-i*c,this._z=n*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-n*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,n=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,n=-n,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+n*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+n*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),n*Math.sin(t),n*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(np.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(np.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6]*s,this.y=n[1]*t+n[4]*i+n[7]*s,this.z=n[2]*t+n[5]*i+n[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,n=e.elements,a=1/(n[3]*t+n[7]*i+n[11]*s+n[15]);return this.x=(n[0]*t+n[4]*i+n[8]*s+n[12])*a,this.y=(n[1]*t+n[5]*i+n[9]*s+n[13])*a,this.z=(n[2]*t+n[6]*i+n[10]*s+n[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,n=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-n*s),p=2*(n*i-a*t);return this.x=t+l*c+a*p-o*h,this.y=i+l*h+o*c-n*p,this.z=s+l*p+n*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*s,this.y=n[1]*t+n[5]*i+n[9]*s,this.z=n[2]*t+n[6]*i+n[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,n=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-n*o,this.y=n*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ch.copy(this).projectOnVector(e),this.sub(Ch)}reflect(e){return this.sub(Ch.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ch=new R,np=new oi,tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,n,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,n,a,o,l,c)}set(e,t,i,s,n,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=n,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,n=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],p=i[7],d=i[2],u=i[5],f=i[8],_=s[0],m=s[3],g=s[6],y=s[1],M=s[4],x=s[7],w=s[2],E=s[5],v=s[8];return n[0]=a*_+o*y+l*w,n[3]=a*m+o*M+l*E,n[6]=a*g+o*x+l*v,n[1]=c*_+h*y+p*w,n[4]=c*m+h*M+p*E,n[7]=c*g+h*x+p*v,n[2]=d*_+u*y+f*w,n[5]=d*m+u*M+f*E,n[8]=d*g+u*x+f*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],n=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*n*h+i*o*l+s*n*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],n=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,d=o*l-h*n,u=c*n-a*l,f=t*p+i*d+s*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/f;return e[0]=p*_,e[1]=(s*c-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*n-o*t)*_,e[6]=u*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*n)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,n,a,o){let l=Math.cos(n),c=Math.sin(n);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ga("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ph.makeScale(e,t)),this}rotate(e){return ga("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ph.makeRotation(-e)),this}translate(e,t){return ga("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ph.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ph=new tt,ap=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),op=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kg(){let r={enabled:!0,workingColorSpace:Ma,spaces:{},convert:function(s,n,a){return this.enabled===!1||n===a||!n||!a||(this.spaces[n].transfer===Mt&&(s.r=Fr(s.r),s.g=Fr(s.g),s.b=Fr(s.b)),this.spaces[n].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[n].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(s.r=Sn(s.r),s.g=Sn(s.g),s.b=Sn(s.b))),s},workingToColorSpace:function(s,n){return this.convert(s,this.workingColorSpace,n)},colorSpaceToWorking:function(s,n){return this.convert(s,n,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jr?Sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,n=this.workingColorSpace){return s.fromArray(this.spaces[n].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,n,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Ma]:{primaries:e,whitePoint:i,transfer:Sa,toXYZ:ap,fromXYZ:op,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wi},outputColorSpaceConfig:{drawingBufferColorSpace:wi}},[wi]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:ap,fromXYZ:op,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wi}}}),r}var lt=kg();function Fr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Sn(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var rn,Pl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{rn===void 0&&(rn=ba("canvas")),rn.width=e.width,rn.height=e.height;let s=rn.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=rn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ba("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),n=s.data;for(let a=0;a<n.length;a++)n[a]=Fr(n[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Fr(t[i]/255)*255):t[i]=Fr(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vg=0,Rn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=qr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let n;if(Array.isArray(s)){n=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?n.push(Lh(s[a].image)):n.push(Lh(s[a]))}else n=Lh(s);i.url=n}return t||(e.images[this.uuid]=i),i}};function Lh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Pl.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var Wg=0,Ih=new R,Ai=class r extends or{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=vr,s=vr,n=Ri,a=Wr,o=hr,l=Di,c=r.DEFAULT_ANISOTROPY,h=jr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=qr(),this.name="",this.source=new Rn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=n,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new J(0,0),this.repeat=new J(1,1),this.center=new J(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ih).x}get height(){return this.source.getSize(Ih).y}get depth(){return this.source.getSize(Ih).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tn:e.x=e.x-Math.floor(e.x);break;case vr:e.x=e.x<0?0:1;break;case Rl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tn:e.y=e.y-Math.floor(e.y);break;case vr:e.y=e.y<0?0:1;break;case Rl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ai.DEFAULT_IMAGE=null,Ai.DEFAULT_MAPPING=wu,Ai.DEFAULT_ANISOTROPY=1;var vt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,n=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*n,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*n,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*n,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*n,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,n,a=e.elements,o=a[0],l=a[4],c=a[8],h=a[1],p=a[5],d=a[9],u=a[2],f=a[6],_=a[10];if(Math.abs(l-h)<.01&&Math.abs(c-u)<.01&&Math.abs(d-f)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+u)<.1&&Math.abs(d+f)<.1&&Math.abs(o+p+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(o+1)/2,y=(p+1)/2,M=(_+1)/2,x=(l+h)/4,w=(c+u)/4,E=(d+f)/4;return g>y&&g>M?g<.01?(i=0,s=.707106781,n=.707106781):(i=Math.sqrt(g),s=x/i,n=w/i):y>M?y<.01?(i=.707106781,s=0,n=.707106781):(s=Math.sqrt(y),i=x/s,n=E/s):M<.01?(i=.707106781,s=.707106781,n=0):(n=Math.sqrt(M),i=w/n,s=E/n),this.set(i,s,n,t),this}let m=Math.sqrt((f-d)*(f-d)+(c-u)*(c-u)+(h-l)*(h-l));return Math.abs(m)<.001&&(m=1),this.x=(f-d)/m,this.y=(c-u)/m,this.z=(h-l)/m,this.w=Math.acos((o+p+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ll=class extends or{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ri,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let s=i.count;for(let n=0;n<s;n++)this.textures[n]=new Ai({width:e,height:t,depth:i.depth}),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ri,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,n=this.textures.length;s<n;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Rn(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ci=class extends Ll{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ea=class extends Ai{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ai,this.minFilter=ai,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Il=class extends Ai{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ai,this.minFilter=ai,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Qe=class r{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,n,a,o,l,c,h,p,d,u,f,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,n,a,o,l,c,h,p,d,u,f,_,m)}set(e,t,i,s,n,a,o,l,c,h,p,d,u,f,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=n,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=p,g[14]=d,g[3]=u,g[7]=f,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/sn.setFromMatrixColumn(e,0).length(),n=1/sn.setFromMatrixColumn(e,1).length(),a=1/sn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*n,t[5]=i[5]*n,t[6]=i[6]*n,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,n=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(n),p=Math.sin(n);if(e.order==="XYZ"){let d=a*h,u=a*p,f=o*h,_=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=u+f*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=f+u*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,u=l*p,f=c*h,_=c*p;t[0]=d+_*o,t[4]=f*o-u,t[8]=a*c,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=u*o-f,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,u=l*p,f=c*h,_=c*p;t[0]=d-_*o,t[4]=-a*p,t[8]=f+u*o,t[1]=u+f*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,u=a*p,f=o*h,_=o*p;t[0]=l*h,t[4]=f*c-u,t[8]=d*c+_,t[1]=l*p,t[5]=_*c+d,t[9]=u*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,u=a*c,f=o*l,_=o*c;t[0]=l*h,t[4]=_-d*p,t[8]=f*p+u,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*p+f,t[10]=d-_*p}else if(e.order==="XZY"){let d=a*l,u=a*c,f=o*l,_=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=d*p+_,t[5]=a*h,t[9]=u*p-f,t[2]=f*p-u,t[6]=o*h,t[10]=_*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xg,e,jg)}lookAt(e,t,i){let s=this.elements;return Ui.subVectors(e,t),Ui.lengthSq()===0&&(Ui.z=1),Ui.normalize(),is.crossVectors(i,Ui),is.lengthSq()===0&&(Math.abs(i.z)===1?Ui.x+=1e-4:Ui.z+=1e-4,Ui.normalize(),is.crossVectors(i,Ui)),is.normalize(),ko.crossVectors(Ui,is),s[0]=is.x,s[4]=ko.x,s[8]=Ui.x,s[1]=is.y,s[5]=ko.y,s[9]=Ui.y,s[2]=is.z,s[6]=ko.z,s[10]=Ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,n=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],p=i[5],d=i[9],u=i[13],f=i[2],_=i[6],m=i[10],g=i[14],y=i[3],M=i[7],x=i[11],w=i[15],E=s[0],v=s[4],b=s[8],P=s[12],C=s[1],D=s[5],U=s[9],H=s[13],I=s[2],k=s[6],q=s[10],X=s[14],Q=s[3],j=s[7],Y=s[11],te=s[15];return n[0]=a*E+o*C+l*I+c*Q,n[4]=a*v+o*D+l*k+c*j,n[8]=a*b+o*U+l*q+c*Y,n[12]=a*P+o*H+l*X+c*te,n[1]=h*E+p*C+d*I+u*Q,n[5]=h*v+p*D+d*k+u*j,n[9]=h*b+p*U+d*q+u*Y,n[13]=h*P+p*H+d*X+u*te,n[2]=f*E+_*C+m*I+g*Q,n[6]=f*v+_*D+m*k+g*j,n[10]=f*b+_*U+m*q+g*Y,n[14]=f*P+_*H+m*X+g*te,n[3]=y*E+M*C+x*I+w*Q,n[7]=y*v+M*D+x*k+w*j,n[11]=y*b+M*U+x*q+w*Y,n[15]=y*P+M*H+x*X+w*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],n=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],d=e[10],u=e[14],f=e[3],_=e[7],m=e[11],g=e[15],y=l*u-c*d,M=o*u-c*p,x=o*d-l*p,w=a*u-c*h,E=a*d-l*h,v=a*p-o*h;return t*(_*y-m*M+g*x)-i*(f*y-m*w+g*E)+s*(f*M-_*w+g*v)-n*(f*x-_*E+m*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],n=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(n*h-o*l)+s*(n*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],n=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],d=e[10],u=e[11],f=e[12],_=e[13],m=e[14],g=e[15],y=t*o-i*a,M=t*l-s*a,x=t*c-n*a,w=i*l-s*o,E=i*c-n*o,v=s*c-n*l,b=h*_-p*f,P=h*m-d*f,C=h*g-u*f,D=p*m-d*_,U=p*g-u*_,H=d*g-u*m,I=y*H-M*U+x*D+w*C-E*P+v*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/I;return e[0]=(o*H-l*U+c*D)*k,e[1]=(s*U-i*H-n*D)*k,e[2]=(_*v-m*E+g*w)*k,e[3]=(d*E-p*v-u*w)*k,e[4]=(l*C-a*H-c*P)*k,e[5]=(t*H-s*C+n*P)*k,e[6]=(m*x-f*v-g*M)*k,e[7]=(h*v-d*x+u*M)*k,e[8]=(a*U-o*C+c*b)*k,e[9]=(i*C-t*U-n*b)*k,e[10]=(f*E-_*x+g*y)*k,e[11]=(p*x-h*E-u*y)*k,e[12]=(o*P-a*D-l*b)*k,e[13]=(t*D-i*P+s*b)*k,e[14]=(_*M-f*w-m*y)*k,e[15]=(h*w-p*M+d*y)*k,this}scale(e){let t=this.elements,i=e.x,s=e.y,n=e.z;return t[0]*=i,t[4]*=s,t[8]*=n,t[1]*=i,t[5]*=s,t[9]*=n,t[2]*=i,t[6]*=s,t[10]*=n,t[3]*=i,t[7]*=s,t[11]*=n,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),n=1-i,a=e.x,o=e.y,l=e.z,c=n*a,h=n*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,n*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,n,a){return this.set(1,i,n,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,n=t._x,a=t._y,o=t._z,l=t._w,c=n+n,h=a+a,p=o+o,d=n*c,u=n*h,f=n*p,_=a*h,m=a*p,g=o*p,y=l*c,M=l*h,x=l*p,w=i.x,E=i.y,v=i.z;return s[0]=(1-(_+g))*w,s[1]=(u+x)*w,s[2]=(f-M)*w,s[3]=0,s[4]=(u-x)*E,s[5]=(1-(d+g))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(f+M)*v,s[9]=(m-y)*v,s[10]=(1-(d+_))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let n=this.determinantAffine();if(n===0)return i.set(1,1,1),t.identity(),this;let a=sn.set(s[0],s[1],s[2]).length(),o=sn.set(s[4],s[5],s[6]).length(),l=sn.set(s[8],s[9],s[10]).length();n<0&&(a=-a),sr.copy(this);let c=1/a,h=1/o,p=1/l;return sr.elements[0]*=c,sr.elements[1]*=c,sr.elements[2]*=c,sr.elements[4]*=h,sr.elements[5]*=h,sr.elements[6]*=h,sr.elements[8]*=p,sr.elements[9]*=p,sr.elements[10]*=p,t.setFromRotationMatrix(sr),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,n,a,o=Vi,l=!1){let c=this.elements,h=2*n/(t-e),p=2*n/(i-s),d=(t+e)/(t-e),u=(i+s)/(i-s),f,_;if(l)f=n/(a-n),_=a*n/(a-n);else if(o===Vi)f=-(a+n)/(a-n),_=-2*a*n/(a-n);else if(o===En)f=-a/(a-n),_=-a*n/(a-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,n,a,o=Vi,l=!1){let c=this.elements,h=2/(t-e),p=2/(i-s),d=-(t+e)/(t-e),u=-(i+s)/(i-s),f,_;if(l)f=1/(a-n),_=a/(a-n);else if(o===Vi)f=-2/(a-n),_=-(a+n)/(a-n);else if(o===En)f=-1/(a-n),_=-n/(a-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},sn=new R,sr=new Qe,Xg=new R(0,0,0),jg=new R(1,1,1),is=new R,ko=new R,Ui=new R,lp=new Qe,cp=new oi,zr=class r{constructor(e=0,t=0,i=0,s=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,n=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,n)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,n),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-st(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,n)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-h,u),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return lp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cp.setFromEuler(this),this.setFromQuaternion(cp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zr.DEFAULT_ORDER="XYZ";var Cn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qg=0,hp=new R,nn=new oi,Ir=new Qe,Vo=new R,aa=new R,Yg=new R,Zg=new oi,up=new R(1,0,0),dp=new R(0,1,0),pp=new R(0,0,1),fp={type:"added"},Kg={type:"removed"},an={type:"childadded",child:null},Dh={type:"childremoved",child:null},Yt=class r extends or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new R,t=new zr,i=new oi,s=new R(1,1,1);function n(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(n),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new tt}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return nn.setFromAxisAngle(e,t),this.quaternion.multiply(nn),this}rotateOnWorldAxis(e,t){return nn.setFromAxisAngle(e,t),this.quaternion.premultiply(nn),this}rotateX(e){return this.rotateOnAxis(up,e)}rotateY(e){return this.rotateOnAxis(dp,e)}rotateZ(e){return this.rotateOnAxis(pp,e)}translateOnAxis(e,t){return hp.copy(e).applyQuaternion(this.quaternion),this.position.add(hp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(up,e)}translateY(e){return this.translateOnAxis(dp,e)}translateZ(e){return this.translateOnAxis(pp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ir.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Vo.copy(e):Vo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ir.lookAt(aa,Vo,this.up):Ir.lookAt(Vo,aa,this.up),this.quaternion.setFromRotationMatrix(Ir),s&&(Ir.extractRotation(s.matrixWorld),nn.setFromRotationMatrix(Ir),this.quaternion.premultiply(nn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fp),an.child=e,this.dispatchEvent(an),an.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kg),Dh.child=e,this.dispatchEvent(Dh),Dh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ir.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ir.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ir),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fp),an.child=e,this.dispatchEvent(an),an.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let n=this.children[i].getObjectByProperty(e,t);if(n!==void 0)return n}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let n=0,a=s.length;n<a;n++)s[n].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,e,Yg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,Zg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,n=this.matrix.elements;n[12]+=t-n[0]*t-n[4]*i-n[8]*s,n[13]+=i-n[1]*t-n[5]*i-n[9]*s,n[14]+=s-n[2]*t-n[6]*i-n[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=n(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];n(e.shapes,p)}else n(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(n(e.materials,this.material[l]));s.material=o}else s.material=n(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(n(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),d=a(e.skeletons),u=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),f.length>0&&(i.nodes=f)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Yt.DEFAULT_UP=new R(0,1,0),Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bt=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jg={type:"move"},Pn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,n=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=h.position.distanceTo(p.position),u=.02,f=.005;c.inputState.pinching&&d>u+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(n=t.getPose(e.gripSpace,i),n!==null&&(l.matrix.fromArray(n.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,n.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(n.linearVelocity)):l.hasLinearVelocity=!1,n.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(n.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&n!==null&&(s=n),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=n!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new bt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},Wo={h:0,s:0,l:0};function Nh(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=lt.workingColorSpace){if(e=zu(e,1),t=st(t,0,1),i=st(i,0,1),t===0)this.r=this.g=this.b=i;else{let n=i<=.5?i*(1+t):i+t-i*t,a=2*i-n;this.r=Nh(a,n,e+1/3),this.g=Nh(a,n,e),this.b=Nh(a,n,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=wi){function i(n){n!==void 0&&parseFloat(n)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let n,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,t);if(n=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(n[4]),this.setRGB(Math.min(100,parseFloat(n[1]))/100,Math.min(100,parseFloat(n[2]))/100,Math.min(100,parseFloat(n[3]))/100,t);break;case"hsl":case"hsla":if(n=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=s[1],a=n.length;if(a===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(n,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wi){let i=wf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fr(e.r),this.g=Fr(e.g),this.b=Fr(e.b),this}copyLinearToSRGB(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wi){return lt.workingToColorSpace(gi.copy(this),e),Math.round(st(gi.r*255,0,255))*65536+Math.round(st(gi.g*255,0,255))*256+Math.round(st(gi.b*255,0,255))}getHexString(e=wi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(gi.copy(this),t);let i=gi.r,s=gi.g,n=gi.b,a=Math.max(i,s,n),o=Math.min(i,s,n),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-n)/p+(s<n?6:0);break;case s:l=(n-i)/p+2;break;case n:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(gi.copy(this),t),e.r=gi.r,e.g=gi.g,e.b=gi.b,e}getStyle(e=wi){lt.workingToColorSpace(gi.copy(this),e);let t=gi.r,i=gi.g,s=gi.b;return e!==wi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL(Wo);let i=_a(rs.h,Wo.h,t),s=_a(rs.s,Wo.s,t),n=_a(rs.l,Wo.l,t);return this.setHSL(i,s,n),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,n=e.elements;return this.r=n[0]*t+n[3]*i+n[6]*s,this.g=n[1]*t+n[4]*i+n[7]*s,this.b=n[2]*t+n[5]*i+n[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gi=new ke;ke.NAMES=wf;var wa=class r{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ln=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zr,this.environmentIntensity=1,this.environmentRotation=new zr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},nr=new R,Dr=new R,Uh=new R,Nr=new R,on=new R,ln=new R,mp=new R,Oh=new R,Fh=new R,Bh=new R,zh=new vt,Gh=new vt,Hh=new vt,_r=class r{constructor(e=new R,t=new R,i=new R){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),nr.subVectors(e,t),s.cross(nr);let n=s.lengthSq();return n>0?s.multiplyScalar(1/Math.sqrt(n)):s.set(0,0,0)}static getBarycoord(e,t,i,s,n){nr.subVectors(s,t),Dr.subVectors(i,t),Uh.subVectors(e,t);let a=nr.dot(nr),o=nr.dot(Dr),l=nr.dot(Uh),c=Dr.dot(Dr),h=Dr.dot(Uh),p=a*c-o*o;if(p===0)return n.set(0,0,0),null;let d=1/p,u=(c*l-o*h)*d,f=(a*h-o*l)*d;return n.set(1-u-f,f,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Nr)===null?!1:Nr.x>=0&&Nr.y>=0&&Nr.x+Nr.y<=1}static getInterpolation(e,t,i,s,n,a,o,l){return this.getBarycoord(e,t,i,s,Nr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Nr.x),l.addScaledVector(a,Nr.y),l.addScaledVector(o,Nr.z),l)}static getInterpolatedAttribute(e,t,i,s,n,a){return zh.setScalar(0),Gh.setScalar(0),Hh.setScalar(0),zh.fromBufferAttribute(e,t),Gh.fromBufferAttribute(e,i),Hh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(zh,n.x),a.addScaledVector(Gh,n.y),a.addScaledVector(Hh,n.z),a}static isFrontFacing(e,t,i,s){return nr.subVectors(i,t),Dr.subVectors(e,t),nr.cross(Dr).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return nr.subVectors(this.c,this.b),Dr.subVectors(this.a,this.b),nr.cross(Dr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,n){return r.getInterpolation(e,this.a,this.b,this.c,t,i,s,n)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,n=this.c,a,o;on.subVectors(s,i),ln.subVectors(n,i),Oh.subVectors(e,i);let l=on.dot(Oh),c=ln.dot(Oh);if(l<=0&&c<=0)return t.copy(i);Fh.subVectors(e,s);let h=on.dot(Fh),p=ln.dot(Fh);if(h>=0&&p<=h)return t.copy(s);let d=l*p-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(on,a);Bh.subVectors(e,n);let u=on.dot(Bh),f=ln.dot(Bh);if(f>=0&&u<=f)return t.copy(n);let _=u*c-l*f;if(_<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(ln,o);let m=h*f-u*p;if(m<=0&&p-h>=0&&u-f>=0)return mp.subVectors(n,s),o=(p-h)/(p-h+(u-f)),t.copy(s).addScaledVector(mp,o);let g=1/(m+_+d);return a=_*g,o=d*g,t.copy(i).addScaledVector(on,a).addScaledVector(ln,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wi=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ar.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ar.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ar.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let n=i.getAttribute("position");if(t===!0&&n!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=n.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ar):ar.fromBufferAttribute(n,a),ar.applyMatrix4(e.matrixWorld),this.expandByPoint(ar);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xo.copy(i.boundingBox)),Xo.applyMatrix4(e.matrixWorld),this.union(Xo)}let s=e.children;for(let n=0,a=s.length;n<a;n++)this.expandByObject(s[n],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ar),ar.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oa),jo.subVectors(this.max,oa),cn.subVectors(e.a,oa),hn.subVectors(e.b,oa),un.subVectors(e.c,oa),ss.subVectors(hn,cn),ns.subVectors(un,hn),Ls.subVectors(cn,un);let t=[0,-ss.z,ss.y,0,-ns.z,ns.y,0,-Ls.z,Ls.y,ss.z,0,-ss.x,ns.z,0,-ns.x,Ls.z,0,-Ls.x,-ss.y,ss.x,0,-ns.y,ns.x,0,-Ls.y,Ls.x,0];return!kh(t,cn,hn,un,jo)||(t=[1,0,0,0,1,0,0,0,1],!kh(t,cn,hn,un,jo))?!1:(qo.crossVectors(ss,ns),t=[qo.x,qo.y,qo.z],kh(t,cn,hn,un,jo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ar).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ar).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ur),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ur=[new R,new R,new R,new R,new R,new R,new R,new R],ar=new R,Xo=new Wi,cn=new R,hn=new R,un=new R,ss=new R,ns=new R,Ls=new R,oa=new R,jo=new R,qo=new R,Is=new R;function kh(r,e,t,i,s){for(let n=0,a=r.length-3;n<=a;n+=3){Is.fromArray(r,n);let o=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),l=e.dot(Is),c=t.dot(Is),h=i.dot(Is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var KM=$g();function $g(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let n=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,n[l]=c|h}for(let l=1024;l<2048;++l)n[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:n,exponentTable:a,offsetTable:o}}var Jt=new R,Yo=new J,Qg=0,hi=class extends or{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ou,this.updateRanges=[],this.gpuType=Yi,this.version=0,this._normalizationScale=e!==void 0?jc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,n=this.itemSize;s<n;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Yo.fromBufferAttribute(this,t),Yo.applyMatrix3(e),this.setXY(t,Yo.x,Yo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=n,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ku(e,this.array)}};var Aa=class extends hi{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ra=class extends hi{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ne=class extends hi{constructor(e,t,i){super(new Float32Array(e),t,i)}},e0=new Wi,la=new R,Vh=new R,Xi=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):e0.setFromPoints(e).getCenter(i);let s=0;for(let n=0,a=e.length;n<a;n++)s=Math.max(s,i.distanceToSquared(e[n]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;la.subVectors(e,this.center);let t=la.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(la,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(la.copy(e.center).add(Vh)),this.expandByPoint(la.copy(e.center).sub(Vh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},t0=0,ki=new Qe,Wh=new Yt,dn=new R,Oi=new Wi,ca=new Wi,ni=new R,ut=class r extends or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Eg(e)?Ra:Aa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let n=new tt().getNormalMatrix(e);i.applyNormalMatrix(n),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ki.makeRotationFromQuaternion(e),this.applyMatrix4(ki),this}rotateX(e){return ki.makeRotationX(e),this.applyMatrix4(ki),this}rotateY(e){return ki.makeRotationY(e),this.applyMatrix4(ki),this}rotateZ(e){return ki.makeRotationZ(e),this.applyMatrix4(ki),this}translate(e,t,i){return ki.makeTranslation(e,t,i),this.applyMatrix4(ki),this}scale(e,t,i){return ki.makeScale(e,t,i),this.applyMatrix4(ki),this}lookAt(e){return Wh.lookAt(e),Wh.updateMatrix(),this.applyMatrix4(Wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dn).negate(),this.translate(dn.x,dn.y,dn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,n=e.length;s<n;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ne(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let n=e[s];t.setXYZ(s,n.x,n.y,n.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let n=t[i];Oi.setFromBufferAttribute(n),this.morphTargetsRelative?(ni.addVectors(this.boundingBox.min,Oi.min),this.boundingBox.expandByPoint(ni),ni.addVectors(this.boundingBox.max,Oi.max),this.boundingBox.expandByPoint(ni)):(this.boundingBox.expandByPoint(Oi.min),this.boundingBox.expandByPoint(Oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let i=this.boundingSphere.center;if(Oi.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){let o=t[n];ca.setFromBufferAttribute(o),this.morphTargetsRelative?(ni.addVectors(Oi.min,ca.min),Oi.expandByPoint(ni),ni.addVectors(Oi.max,ca.max),Oi.expandByPoint(ni)):(Oi.expandByPoint(ca.min),Oi.expandByPoint(ca.max))}Oi.getCenter(i);let s=0;for(let n=0,a=e.count;n<a;n++)ni.fromBufferAttribute(e,n),s=Math.max(s,i.distanceToSquared(ni));if(t)for(let n=0,a=t.length;n<a;n++){let o=t[n],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ni.fromBufferAttribute(o,c),l&&(dn.fromBufferAttribute(e,c),ni.add(dn)),s=Math.max(s,i.distanceToSquared(ni))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,n=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new hi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new R,l[P]=new R;let h=new R,p=new R,d=new R,u=new J,f=new J,_=new J,m=new R,g=new R;function y(P,C,D){c[P]=c[C]=c[D]=1,h.fromBufferAttribute(i,P),p.fromBufferAttribute(i,C),d.fromBufferAttribute(i,D),u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,C),_.fromBufferAttribute(n,D),p.sub(h),d.sub(h),f.sub(u),_.sub(u);let U=1/(f.x*_.y-_.x*f.y);isFinite(U)&&(m.copy(p).multiplyScalar(_.y).addScaledVector(d,-f.y).multiplyScalar(U),g.copy(d).multiplyScalar(f.x).addScaledVector(p,-_.x).multiplyScalar(U),o[P].add(m),o[C].add(m),o[D].add(m),l[P].add(g),l[C].add(g),l[D].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,C=M.length;P<C;++P){let D=M[P],U=D.start,H=D.count;for(let I=U,k=U+H;I<k;I+=3)y(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let x=new R,w=new R,E=new R,v=new R;function b(P){E.fromBufferAttribute(s,P),v.copy(E);let C=o[P];x.copy(C),x.sub(E.multiplyScalar(E.dot(C))).normalize(),w.crossVectors(v,C);let D=w.dot(l[P])<0?-1:1;a.setXYZW(P,x.x,x.y,x.z,D)}for(let P=0,C=i.count;P<C;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new hi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new R,n=new R,a=new R,o=new R,l=new R,c=new R,h=new R,p=new R;if(e)for(let d=0,u=e.count;d<u;d+=3){let f=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,f),n.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,n),p.subVectors(s,n),h.cross(p),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),n.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,n),p.subVectors(s,n),h.cross(p),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ni.fromBufferAttribute(e,t),ni.normalize(),e.setXYZ(t,ni.x,ni.y,ni.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,d=new c.constructor(l.length*h),u=0,f=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*h;for(let g=0;g<h;g++)d[f++]=c[u++]}return new hi(d,h,p)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let n=this.morphAttributes;for(let o in n){let l=[],c=n[o];for(let h=0,p=c.length;h<p;h++){let d=c[h],u=e(d,i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},n=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,d=c.length;p<d;p++){let u=c[p];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,n=!0)}n&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let n=e.morphAttributes;for(let c in n){let h=[],p=n[c];for(let d=0,u=p.length;d<u;d++)h.push(p[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ca=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ou,this.updateRanges=[],this.version=0,this.uuid=qr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,n=this.stride;s<n;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function gp(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=qr()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var Ei=new R,In=class r{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?jc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Ei.fromBufferAttribute(this,t),Ei.applyMatrix4(e),this.setXYZ(t,Ei.x,Ei.y,Ei.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ei.fromBufferAttribute(this,t),Ei.applyNormalMatrix(e),this.setXYZ(t,Ei.x,Ei.y,Ei.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ei.fromBufferAttribute(this,t),Ei.transformDirection(e),this.setXYZ(t,Ei.x,Ei.y,Ei.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=n,this}clone(e){if(e===void 0){Ta("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)t.push(this.data.array[s+n])}return new hi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ta("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)t.push(this.data.array[s+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ku(e,this.data.array)}},Xh=new R,i0=new R,r0=new tt,ci=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Xh.subVectors(i,t).cross(i0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Xh),n=this.normal.dot(s);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/n;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||r0.getNormalMatrix(e),s=this.coplanarPoint(Xh).applyMatrix4(e),n=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},s0=0,xr=class extends or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=qr(),this.name="",this.type="Material",this.blending=jn,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_u,this.blendDst=vu,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=bn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xl,this.stencilZFail=xl,this.stencilZPass=xl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(n=>n.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(n){let a=[];for(let o in n){let l=n[o];delete l.metadata,a.push(l)}return a}if(t){let n=s(e.textures),a=s(e.images);n.length>0&&(i.textures=n),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ci().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new J().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new J().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let n=0;n!==s;++n)i[n]=t[n].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Gr=class extends xr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pn,ha=new R,fn=new R,mn=new R,gn=new J,ua=new J,Af=new Qe,Zo=new R,da=new R,Ko=new R,_p=new J,jh=new J,vp=new J,cs=class extends Yt{constructor(e=new Gr){if(super(),this.isSprite=!0,this.type="Sprite",pn===void 0){pn=new ut;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ca(t,5);pn.setIndex([0,1,2,0,2,3]),pn.setAttribute("position",new In(i,3,0,!1)),pn.setAttribute("uv",new In(i,2,3,!1))}this.geometry=pn,this.material=e,this.center=new J(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fn.setFromMatrixScale(this.matrixWorld),Af.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),mn.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fn.multiplyScalar(-mn.z);let i=this.material.rotation,s,n;i!==0&&(n=Math.cos(i),s=Math.sin(i));let a=this.center;Jo(Zo.set(-.5,-.5,0),mn,a,fn,s,n),Jo(da.set(.5,-.5,0),mn,a,fn,s,n),Jo(Ko.set(.5,.5,0),mn,a,fn,s,n),_p.set(0,0),jh.set(1,0),vp.set(1,1);let o=e.ray.intersectTriangle(Zo,da,Ko,!1,ha);if(o===null&&(Jo(da.set(-.5,.5,0),mn,a,fn,s,n),jh.set(0,1),o=e.ray.intersectTriangle(Zo,Ko,da,!1,ha),o===null))return;let l=e.ray.origin.distanceTo(ha);l<e.near||l>e.far||t.push({distance:l,point:ha.clone(),uv:_r.getInterpolation(ha,Zo,da,Ko,_p,jh,vp,new J),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Jo(r,e,t,i,s,n){gn.subVectors(r,t).addScalar(.5).multiply(i),s!==void 0?(ua.x=n*gn.x-s*gn.y,ua.y=s*gn.x+n*gn.y):ua.copy(gn),r.copy(e),r.x+=ua.x,r.y+=ua.y,r.applyMatrix4(Af)}var JM=new R,$M=new R;var Or=new R,qh=new R,$o=new R,Qo=new R,Mr=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Or)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Or.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Or.copy(this.origin).addScaledVector(this.direction,t),Or.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){qh.copy(e).add(t).multiplyScalar(.5),$o.copy(t).sub(e).normalize(),Qo.copy(this.origin).sub(qh);let n=e.distanceTo(t)*.5,a=-this.direction.dot($o),o=Qo.dot(this.direction),l=-Qo.dot($o),c=Qo.lengthSq(),h=Math.abs(1-a*a),p,d,u,f;if(h>0)if(p=a*l-o,d=a*o-l,f=n*h,p>=0)if(d>=-f)if(d<=f){let _=1/h;p*=_,d*=_,u=p*(p+a*d+2*o)+d*(a*p+d+2*l)+c}else d=n,p=Math.max(0,-(a*d+o)),u=-p*p+d*(d+2*l)+c;else d=-n,p=Math.max(0,-(a*d+o)),u=-p*p+d*(d+2*l)+c;else d<=-f?(p=Math.max(0,-(-a*n+o)),d=p>0?-n:Math.min(Math.max(-n,-l),n),u=-p*p+d*(d+2*l)+c):d<=f?(p=0,d=Math.min(Math.max(-n,-l),n),u=d*(d+2*l)+c):(p=Math.max(0,-(a*n+o)),d=p>0?n:Math.min(Math.max(-n,-l),n),u=-p*p+d*(d+2*l)+c);else d=a>0?-n:n,p=Math.max(0,-(a*d+o)),u=-p*p+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(qh).addScaledVector($o,d),u}intersectSphere(e,t){if(e.radius<0)return null;Or.subVectors(e.center,this.origin);let i=Or.dot(this.direction),s=Or.dot(Or)-i*i,n=e.radius*e.radius;if(s>n)return null;let a=Math.sqrt(n-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,n,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(n=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(n=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||n>s||((n>i||isNaN(i))&&(i=n),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Or)!==null}intersectTriangle(e,t,i,s,n){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=e.x-a.x,d=e.y-a.y,u=e.z-a.z,f=t.x-a.x,_=t.y-a.y,m=t.z-a.z,g=i.x-a.x,y=i.y-a.y,M=i.z-a.z,x=Math.abs(l),w=Math.abs(c),E=Math.abs(h),v,b,P,C,D,U,H,I,k,q,X,Q;if(x>=w&&x>=E?(P=l,U=p,k=f,Q=g,l>=0?(v=c,b=h,C=d,D=u,H=_,I=m,q=y,X=M):(v=h,b=c,C=u,D=d,H=m,I=_,q=M,X=y)):w>=E?(P=c,U=d,k=_,Q=y,c>=0?(v=h,b=l,C=u,D=p,H=m,I=f,q=M,X=g):(v=l,b=h,C=p,D=u,H=f,I=m,q=g,X=M)):(P=h,U=u,k=m,Q=M,h>=0?(v=l,b=c,C=p,D=d,H=f,I=_,q=g,X=y):(v=c,b=l,C=d,D=p,H=_,I=f,q=y,X=g)),P===0)return null;let j=v/P,Y=b/P,te=1/P,Oe=C-j*U,Ze=D-Y*U,K=H-j*k,fe=I-Y*k,Ce=q-j*Q,Ge=X-Y*Q,he=Ce*fe-Ge*K,Pe=Oe*Ge-Ze*Ce,_t=K*Ze-fe*Oe;if(s){if(he<0||Pe<0||_t<0)return null}else if((he<0||Pe<0||_t<0)&&(he>0||Pe>0||_t>0))return null;let Ve=he+Pe+_t;if(Ve===0)return null;let Je=te*(he*U+Pe*k+_t*Q);return(Ve>0?Je<0:Je>0)?null:this.at(Je/Ve,n)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gt=class extends xr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zr,this.combine=yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yp=new Qe,Ds=new Mr,el=new Xi,xp=new R,tl=new R,il=new R,rl=new R,Yh=new R,sl=new R,Mp=new R,nl=new R,Ye=class extends Yt{constructor(e=new ut,t=new Gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,n=i.length;s<n;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,n=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(n&&o){sl.set(0,0,0);for(let l=0,c=n.length;l<c;l++){let h=o[l],p=n[l];h!==0&&(Yh.fromBufferAttribute(p,e),a?sl.addScaledVector(Yh,h):sl.addScaledVector(Yh.sub(t),h))}t.add(sl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,n=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),el.copy(i.boundingSphere),el.applyMatrix4(n),Ds.copy(e.ray).recast(e.near),!(el.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(el,xp)===null||Ds.origin.distanceToSquared(xp)>(e.far-e.near)**2))&&(yp.copy(n).invert(),Ds.copy(e.ray).applyMatrix4(yp),!(i.boundingBox!==null&&Ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ds)))}_computeIntersections(e,t,i){let s,n=this.geometry,a=this.material,o=n.index,l=n.attributes.position,c=n.attributes.uv,h=n.attributes.uv1,p=n.attributes.normal,d=n.groups,u=n.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,_=d.length;f<_;f++){let m=d[f],g=a[m.materialIndex],y=Math.max(m.start,u.start),M=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let x=y,w=M;x<w;x+=3){let E=o.getX(x),v=o.getX(x+1),b=o.getX(x+2);s=al(this,g,e,i,c,h,p,E,v,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let f=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let m=f,g=_;m<g;m+=3){let y=o.getX(m),M=o.getX(m+1),x=o.getX(m+2);s=al(this,a,e,i,c,h,p,y,M,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,_=d.length;f<_;f++){let m=d[f],g=a[m.materialIndex],y=Math.max(m.start,u.start),M=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let x=y,w=M;x<w;x+=3){let E=x,v=x+1,b=x+2;s=al(this,g,e,i,c,h,p,E,v,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let f=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let m=f,g=_;m<g;m+=3){let y=m,M=m+1,x=m+2;s=al(this,a,e,i,c,h,p,y,M,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function n0(r,e,t,i,s,n,a,o){let l;if(e.side===di?l=i.intersectTriangle(a,n,s,!0,o):l=i.intersectTriangle(s,n,a,e.side===gs,o),l===null)return null;nl.copy(o),nl.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(nl);return c<t.near||c>t.far?null:{distance:c,point:nl.clone(),object:r}}function al(r,e,t,i,s,n,a,o,l,c){r.getVertexPosition(o,tl),r.getVertexPosition(l,il),r.getVertexPosition(c,rl);let h=n0(r,e,t,i,tl,il,rl,Mp);if(h){let p=new R;_r.getBarycoord(Mp,tl,il,rl,p),s&&(h.uv=_r.getInterpolatedAttribute(s,o,l,c,p,new J)),n&&(h.uv1=_r.getInterpolatedAttribute(n,o,l,c,p,new J)),a&&(h.normal=_r.getInterpolatedAttribute(a,o,l,c,p,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new R,materialIndex:0};_r.getNormal(tl,il,rl,d.normal),h.face=d,h.barycoord=p}return h}var QM=new vt,eS=new vt,tS=new vt,iS=new vt,rS=new Qe,sS=new R,nS=new Xi,aS=new Qe,oS=new Mr;var Pa=class extends Ai{constructor(e=null,t=1,i=1,s,n,a,o,l,c=ai,h=ai,p,d){super(null,a,o,l,c,h,s,n,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lS=new Qe,cS=new Qe;var Dn=class extends hi{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_n=new Qe,Sp=new Qe,ol=[],bp=new Wi,a0=new Qe,pa=new Ye,fa=new Xi,Nn=class extends Ye{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Dn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,a0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_n),bp.copy(e.boundingBox).applyMatrix4(_n),this.boundingBox.union(bp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_n),fa.copy(e.boundingSphere).applyMatrix4(_n),this.boundingSphere.union(fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,n=i.length+1,a=e*n+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(pa.geometry=this.geometry,pa.material=this.material,pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(i),e.ray.intersectsSphere(fa)!==!1))for(let n=0;n<s;n++){this.getMatrixAt(n,_n),Sp.multiplyMatrices(i,_n),pa.matrixWorld=Sp,pa.raycast(e,ol);for(let a=0,o=ol.length;a<o;a++){let l=ol[a];l.instanceId=n,l.object=this,t.push(l)}ol.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Dn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Pa(new Float32Array(s*this.count),s,this.count,uc,Yi));let n=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return n[l]=o,n.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ns=new Xi,o0=new J(.5,.5),ll=new R,Hr=class{constructor(e=new ci,t=new ci,i=new ci,s=new ci,n=new ci,a=new ci){this.planes=[e,t,i,s,n,a]}set(e,t,i,s,n,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(n),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Vi,i=!1){let s=this.planes,n=e.elements,a=n[0],o=n[1],l=n[2],c=n[3],h=n[4],p=n[5],d=n[6],u=n[7],f=n[8],_=n[9],m=n[10],g=n[11],y=n[12],M=n[13],x=n[14],w=n[15];if(s[0].setComponents(c-a,u-h,g-f,w-y).normalize(),s[1].setComponents(c+a,u+h,g+f,w+y).normalize(),s[2].setComponents(c+o,u+p,g+_,w+M).normalize(),s[3].setComponents(c-o,u-p,g-_,w-M).normalize(),i)s[4].setComponents(l,d,m,x).normalize(),s[5].setComponents(c-l,u-d,g-m,w-x).normalize();else if(s[4].setComponents(c-l,u-d,g-m,w-x).normalize(),t===Vi)s[5].setComponents(c+l,u+d,g+m,w+x).normalize();else if(t===En)s[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(e){Ns.center.set(0,0,0);let t=o0.distanceTo(e.center);return Ns.radius=.7071067811865476+t,Ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let n=0;n<6;n++)if(t[n].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ll.x=s.normal.x>0?e.max.x:e.min.x,ll.y=s.normal.y>0?e.max.y:e.min.y,ll.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ll)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tp=new Qe,La=class r{constructor(){this.coordinateSystem=Vi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let n=t[s];Tp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),i[s]===void 0&&(i[s]=new Hr),i[s].setFromProjectionMatrix(Tp,n.coordinateSystem,n.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Hr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new r().copy(this)}};var su=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,s){let n=this.pool,a=this.list;this.index>=n.length&&n.push({start:-1,count:-1,z:-1,index:-1});let o=n[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=s}reset(){this.list.length=0,this.index=0}},hS=new Qe,uS=new ke(1,1,1),dS=new Hr,pS=new La,fS=new Wi,mS=new Xi,gS=new R,_S=new R,vS=new R,yS=new R,xS=new su,MS=new Ye;var SS=new R,bS=new R,TS=new Qe,ES=new Mr,wS=new Xi,AS=new R,RS=new R;var CS=new R,PS=new R;var Us=class extends xr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ep=new Qe,nu=new Mr,cl=new Xi,hl=new R,Os=class extends Yt{constructor(e=new ut,t=new Us){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,n=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),cl.copy(i.boundingSphere),cl.applyMatrix4(s),cl.radius+=n,e.ray.intersectsSphere(cl)===!1)return;Ep.copy(s).invert(),nu.copy(e.ray).applyMatrix4(Ep);let o=n/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let p=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let u=p,f=d;u<f;u++){let _=c.getX(u);hl.fromBufferAttribute(h,_),wp(hl,_,l,s,e,t,this)}}else{let p=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let u=p,f=d;u<f;u++)hl.fromBufferAttribute(h,u),wp(hl,u,l,s,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,n=i.length;s<n;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function wp(r,e,t,i,s,n,a){let o=nu.distanceSqToPoint(r);if(o<t){let l=new R;nu.closestPointToPoint(r,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;n.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ia=class extends Ai{constructor(e=[],t=Ws,i,s,n,a,o,l,c,h){super(e,t,i,s,n,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Da=class extends Ai{constructor(e,t,i,s,n,a,o,l,c){super(e,t,i,s,n,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var kr=class extends Ai{constructor(e,t,i=cr,s,n,a,o=ai,l=ai,c,h=Br,p=1){if(h!==Br&&h!==Xr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,s,n,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Na=class extends kr{constructor(e,t=cr,i=Ws,s,n,a=ai,o=ai,l,c=Br){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,i,s,n,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ua=class extends Ai{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Nt=class r extends ut{constructor(e=1,t=1,i=1,s=1,n=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:n,depthSegments:a};let o=this;s=Math.floor(s),n=Math.floor(n),a=Math.floor(a);let l=[],c=[],h=[],p=[],d=0,u=0;f("z","y","x",-1,-1,i,t,e,a,n,0),f("z","y","x",1,-1,i,t,-e,a,n,1),f("x","z","y",1,1,e,i,t,s,a,2),f("x","z","y",1,-1,e,i,-t,s,a,3),f("x","y","z",1,-1,e,t,i,s,n,4),f("x","y","z",-1,-1,e,t,-i,s,n,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(p,2));function f(_,m,g,y,M,x,w,E,v,b,P){let C=x/v,D=w/b,U=x/2,H=w/2,I=E/2,k=v+1,q=b+1,X=0,Q=0,j=new R;for(let Y=0;Y<q;Y++){let te=Y*D-H;for(let Oe=0;Oe<k;Oe++){let Ze=Oe*C-U;j[_]=Ze*y,j[m]=te*M,j[g]=I,c.push(j.x,j.y,j.z),j[_]=0,j[m]=0,j[g]=E>0?1:-1,h.push(j.x,j.y,j.z),p.push(Oe/v),p.push(1-Y/b),X+=1}}for(let Y=0;Y<b;Y++)for(let te=0;te<v;te++){let Oe=d+te+k*Y,Ze=d+te+k*(Y+1),K=d+(te+1)+k*(Y+1),fe=d+(te+1)+k*Y;l.push(Oe,Ze,fe),l.push(Ze,K,fe),Q+=6}o.addGroup(u,Q,P),u+=Q,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Dl=class r extends ut{constructor(e=1,t=1,i=4,s=8,n=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:n},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),n=Math.max(1,Math.floor(n));let a=[],o=[],l=[],c=[],h=t/2,p=Math.PI/2*e,d=t,u=2*p+d,f=i*2+n,_=s+1,m=new R,g=new R;for(let y=0;y<=f;y++){let M=0,x=0,w=0,E=0;if(y<=i){let P=y/i,C=P*Math.PI/2;x=-h-e*Math.cos(C),w=e*Math.sin(C),E=-e*Math.cos(C),M=P*p}else if(y<=i+n){let P=(y-i)/n;x=-h+P*t,w=e,E=0,M=p+P*d}else{let P=(y-i-n)/i,C=P*Math.PI/2;x=h+e*Math.sin(C),w=e*Math.cos(C),E=e*Math.sin(C),M=p+d+P*p}let v=Math.max(0,Math.min(1,M/u)),b=0;y===0?b=.5/s:y===f&&(b=-.5/s);for(let P=0;P<=s;P++){let C=P/s,D=C*Math.PI*2,U=Math.sin(D),H=Math.cos(D);g.x=-w*H,g.y=x,g.z=w*U,o.push(g.x,g.y,g.z),m.set(-w*H,E,w*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+b,v)}if(y>0){let P=(y-1)*_;for(let C=0;C<s;C++){let D=P+C,U=P+C+1,H=y*_+C,I=y*_+C+1;a.push(D,U,H),a.push(U,I,H)}}}this.setIndex(a),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Un=class r extends ut{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let n=[],a=[],o=[],l=[],c=new R,h=new J;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=t;p++,d+=3){let u=i+p/t*s;c.x=e*Math.cos(u),c.y=e*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)n.push(p,p+1,0);this.setIndex(n),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(o,3)),this.setAttribute("uv",new Ne(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ht=class r extends ut{constructor(e=1,t=1,i=1,s=32,n=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:n,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),n=Math.floor(n);let h=[],p=[],d=[],u=[],f=0,_=[],m=i/2,g=0;y(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ne(p,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(u,2));function y(){let x=new R,w=new R,E=0,v=(t-e)/i;for(let b=0;b<=n;b++){let P=[],C=b/n,D=C*(t-e)+e;for(let U=0;U<=s;U++){let H=U/s,I=H*l+o,k=Math.sin(I),q=Math.cos(I);w.x=D*k,w.y=-C*i+m,w.z=D*q,p.push(w.x,w.y,w.z),x.set(k,v,q).normalize(),d.push(x.x,x.y,x.z),u.push(H,1-C),P.push(f++)}_.push(P)}for(let b=0;b<s;b++)for(let P=0;P<n;P++){let C=_[P][b],D=_[P+1][b],U=_[P+1][b+1],H=_[P][b+1];(e>0||P!==0)&&(h.push(C,D,H),E+=3),(t>0||P!==n-1)&&(h.push(D,U,H),E+=3)}c.addGroup(g,E,0),g+=E}function M(x){let w=f,E=new J,v=new R,b=0,P=x===!0?e:t,C=x===!0?1:-1;for(let U=1;U<=s;U++)p.push(0,m*C,0),d.push(0,C,0),u.push(.5,.5),f++;let D=f;for(let U=0;U<=s;U++){let H=U/s*l+o,I=Math.cos(H),k=Math.sin(H);v.x=P*k,v.y=m*C,v.z=P*I,p.push(v.x,v.y,v.z),d.push(0,C,0),E.x=I*.5+.5,E.y=k*.5*C+.5,u.push(E.x,E.y),f++}for(let U=0;U<s;U++){let H=w+U,I=D+U;x===!0?h.push(I,I+1,H):h.push(I+1,I,H),b+=3}c.addGroup(g,b,x===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fs=class r extends Ht{constructor(e=1,t=1,i=32,s=1,n=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,n,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:n,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},hs=class r extends ut{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let n=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Ne(n,3)),this.setAttribute("normal",new Ne(n.slice(),3)),this.setAttribute("uv",new Ne(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new R,x=new R,w=new R;for(let E=0;E<t.length;E+=3)u(t[E+0],M),u(t[E+1],x),u(t[E+2],w),l(M,x,w,y)}function l(y,M,x,w){let E=w+1,v=[];for(let b=0;b<=E;b++){v[b]=[];let P=y.clone().lerp(x,b/E),C=M.clone().lerp(x,b/E),D=E-b;for(let U=0;U<=D;U++)U===0&&b===E?v[b][U]=P:v[b][U]=P.clone().lerp(C,U/D)}for(let b=0;b<E;b++)for(let P=0;P<2*(E-b)-1;P++){let C=Math.floor(P/2);P%2===0?(d(v[b][C+1]),d(v[b+1][C]),d(v[b][C])):(d(v[b][C+1]),d(v[b+1][C+1]),d(v[b+1][C]))}}function c(y){let M=new R;for(let x=0;x<n.length;x+=3)M.x=n[x+0],M.y=n[x+1],M.z=n[x+2],M.normalize().multiplyScalar(y),n[x+0]=M.x,n[x+1]=M.y,n[x+2]=M.z}function h(){let y=new R;for(let M=0;M<n.length;M+=3){y.x=n[M+0],y.y=n[M+1],y.z=n[M+2];let x=m(y)/2/Math.PI+.5,w=g(y)/Math.PI+.5;a.push(x,1-w)}f(),p()}function p(){for(let y=0;y<a.length;y+=6){let M=a[y+0],x=a[y+2],w=a[y+4],E=Math.max(M,x,w),v=Math.min(M,x,w);E>.9&&v<.1&&(M<.2&&(a[y+0]+=1),x<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function d(y){n.push(y.x,y.y,y.z)}function u(y,M){let x=y*3;M.x=e[x+0],M.y=e[x+1],M.z=e[x+2]}function f(){let y=new R,M=new R,x=new R,w=new R,E=new J,v=new J,b=new J;for(let P=0,C=0;P<n.length;P+=9,C+=6){y.set(n[P+0],n[P+1],n[P+2]),M.set(n[P+3],n[P+4],n[P+5]),x.set(n[P+6],n[P+7],n[P+8]),E.set(a[C+0],a[C+1]),v.set(a[C+2],a[C+3]),b.set(a[C+4],a[C+5]),w.copy(y).add(M).add(x).divideScalar(3);let D=m(w);_(E,C+0,y,D),_(v,C+2,M,D),_(b,C+4,x,D)}}function _(y,M,x,w){w<0&&y.x===1&&(a[M]=y.x-1),x.x===0&&x.z===0&&(a[M]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.detail)}},Nl=class r extends hs{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,n=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(n,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ul=new R,dl=new R,Zh=new R,pl=new _r,Ul=class extends ut{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Mn*t),n=e.getIndex(),a=e.getAttribute("position"),o=n?n.count:a.count,l=[0,0,0],c=["a","b","c"],h=new Array(3),p=new Map,d=[];for(let u=0;u<o;u+=3){n?(l[0]=n.getX(u),l[1]=n.getX(u+1),l[2]=n.getX(u+2)):(l[0]=u,l[1]=u+1,l[2]=u+2);let{a:f,b:_,c:m}=pl;if(f.fromBufferAttribute(a,l[0]),_.fromBufferAttribute(a,l[1]),m.fromBufferAttribute(a,l[2]),pl.getNormal(Zh),h[0]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,h[1]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,h[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let g=0;g<3;g++){let y=(g+1)%3,M=h[g],x=h[y],w=pl[c[g]],E=pl[c[y]],v=`${M}_${x}`,b=`${x}_${M}`,P=p.get(b);P?(Zh.dot(P.normal)<=s&&(d.push(w.x,w.y,w.z),d.push(E.x,E.y,E.z)),p.set(b,null)):p.has(v)||p.set(v,{index0:l[g],index1:l[y],normal:Zh.clone()})}}for(let u of p.values())if(u){let{index0:f,index1:_}=u;ul.fromBufferAttribute(a,f),dl.fromBufferAttribute(a,_),d.push(ul.x,ul.y,ul.z),d.push(dl.x,dl.y,dl.z)}this.setAttribute("position",new Ne(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),n=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),n+=i.distanceTo(s),t.push(n),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,n=i.length,a;t?a=t:a=e*i[n-1];let o=0,l=n-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(n-1);let h=i[s],p=i[s+1]-h,d=(a-h)/p;return(s+d)/(n-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let n=this.getPoint(i),a=this.getPoint(s),o=t||(n.isVector2?new J:new R);return o.copy(a).sub(n).normalize(),o}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new R,s=[],n=[],a=[],o=new R,l=new Qe;for(let u=0;u<=e;u++){let f=u/e;s[u]=this.getTangentAt(f,new R)}n[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),n[0].crossVectors(s[0],o),a[0].crossVectors(s[0],n[0]);for(let u=1;u<=e;u++){if(n[u]=n[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(st(s[u-1].dot(s[u]),-1,1));n[u].applyMatrix4(l.makeRotationAxis(o,f))}a[u].crossVectors(s[u],n[u])}if(t===!0){let u=Math.acos(st(n[0].dot(n[e]),-1,1));u/=e,s[0].dot(o.crossVectors(n[0],n[e]))>0&&(u=-u);for(let f=1;f<=e;f++)n[f].applyMatrix4(l.makeRotationAxis(s[f],u*f)),a[f].crossVectors(s[f],n[f])}return{tangents:s,normals:n,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},On=class extends Bi{constructor(e=0,t=0,i=1,s=1,n=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=n,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new J){let i=t,s=Math.PI*2,n=this.aEndAngle-this.aStartAngle,a=Math.abs(n)<Number.EPSILON;for(;n<0;)n+=s;for(;n>s;)n-=s;n<Number.EPSILON&&(a?n=0:n=s),this.aClockwise===!0&&!a&&(n===s?n=-s:n=n-s);let o=this.aStartAngle+e*n,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*p+this.aX,c=d*p+u*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ol=class extends On{constructor(e,t,i,s,n,a){super(e,t,i,i,s,n,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Vu(){let r=0,e=0,t=0,i=0;function s(n,a,o,l){r=n,e=o,t=-3*n+3*a-2*o-l,i=2*n-2*a+o+l}return{initCatmullRom:function(n,a,o,l,c){s(a,o,c*(o-n),c*(l-a))},initNonuniformCatmullRom:function(n,a,o,l,c,h,p){let d=(a-n)/c-(o-n)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+p)+(l-o)/p;d*=h,u*=h,s(a,o,d,u)},calc:function(n){let a=n*n,o=a*n;return r+e*n+t*a+i*o}}}var Ap=new R,Rp=new R,Kh=new Vu,Jh=new Vu,$h=new Vu,us=class extends Bi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new R){let i=t,s=this.points,n=s.length,a=(n-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/n)+1)*n:l===0&&o===n-1&&(o=n-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%n]:(Rp.subVectors(s[0],s[1]).add(s[0]),c=Rp);let p=s[o%n],d=s[(o+1)%n];if(this.closed||o+2<n?h=s[(o+2)%n]:(Ap.subVectors(s[n-1],s[n-2]).add(s[n-1]),h=Ap),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(p),u),_=Math.pow(p.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);_<1e-4&&(_=1),f<1e-4&&(f=_),m<1e-4&&(m=_),Kh.initNonuniformCatmullRom(c.x,p.x,d.x,h.x,f,_,m),Jh.initNonuniformCatmullRom(c.y,p.y,d.y,h.y,f,_,m),$h.initNonuniformCatmullRom(c.z,p.z,d.z,h.z,f,_,m)}else this.curveType==="catmullrom"&&(Kh.initCatmullRom(c.x,p.x,d.x,h.x,this.tension),Jh.initCatmullRom(c.y,p.y,d.y,h.y,this.tension),$h.initCatmullRom(c.z,p.z,d.z,h.z,this.tension));return i.set(Kh.calc(l),Jh.calc(l),$h.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cp(r,e,t,i,s){let n=(i-e)*.5,a=(s-t)*.5,o=r*r,l=r*o;return(2*t-2*i+n+a)*l+(-3*t+3*i-2*n-a)*o+n*r+t}function l0(r,e){let t=1-r;return t*t*e}function c0(r,e){return 2*(1-r)*r*e}function h0(r,e){return r*r*e}function va(r,e,t,i){return l0(r,e)+c0(r,t)+h0(r,i)}function u0(r,e){let t=1-r;return t*t*t*e}function d0(r,e){let t=1-r;return 3*t*t*r*e}function p0(r,e){return 3*(1-r)*r*r*e}function f0(r,e){return r*r*r*e}function ya(r,e,t,i,s){return u0(r,e)+d0(r,t)+p0(r,i)+f0(r,s)}var Oa=class extends Bi{constructor(e=new J,t=new J,i=new J,s=new J){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new J){let i=t,s=this.v0,n=this.v1,a=this.v2,o=this.v3;return i.set(ya(e,s.x,n.x,a.x,o.x),ya(e,s.y,n.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fl=class extends Bi{constructor(e=new R,t=new R,i=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new R){let i=t,s=this.v0,n=this.v1,a=this.v2,o=this.v3;return i.set(ya(e,s.x,n.x,a.x,o.x),ya(e,s.y,n.y,a.y,o.y),ya(e,s.z,n.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fa=class extends Bi{constructor(e=new J,t=new J){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new J){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bl=class extends Bi{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends Bi{constructor(e=new J,t=new J,i=new J){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new J){let i=t,s=this.v0,n=this.v1,a=this.v2;return i.set(va(e,s.x,n.x,a.x),va(e,s.y,n.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends Bi{constructor(e=new R,t=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new R){let i=t,s=this.v0,n=this.v1,a=this.v2;return i.set(va(e,s.x,n.x,a.x),va(e,s.y,n.y,a.y),va(e,s.z,n.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends Bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new J){let i=t,s=this.points,n=(s.length-1)*e,a=Math.floor(n),o=n-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(Cp(o,l.x,c.x,h.x,p.x),Cp(o,l.y,c.y,h.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new J().fromArray(s))}return this}},zl=Object.freeze({__proto__:null,ArcCurve:Ol,CatmullRomCurve3:us,CubicBezierCurve:Oa,CubicBezierCurve3:Fl,EllipseCurve:On,LineCurve:Fa,LineCurve3:Bl,QuadraticBezierCurve:Ba,QuadraticBezierCurve3:za,SplineCurve:Ga}),Gl=class extends Bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),n=0;for(;n<s.length;){if(s[n]>=i){let a=s[n]-i,o=this.curves[n],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}n++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,n=this.curves;s<n.length;s++){let a=n[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new zl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Sr=class extends Gl{constructor(e){super(),this.type="Path",this.currentPoint=new J,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Fa(this.currentPoint.clone(),new J(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let n=new Ba(this.currentPoint.clone(),new J(e,t),new J(i,s));return this.curves.push(n),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,n,a){let o=new Oa(this.currentPoint.clone(),new J(e,t),new J(i,s),new J(n,a));return this.curves.push(o),this.currentPoint.set(n,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ga(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,n,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,n,a),this}absarc(e,t,i,s,n,a){return this.absellipse(e,t,i,i,s,n,a),this}ellipse(e,t,i,s,n,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,n,a,o,l),this}absellipse(e,t,i,s,n,a,o,l){let c=new On(e,t,i,s,n,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},lr=class extends Sr{constructor(e){super(e),this.uuid=qr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Sr().fromJSON(s))}return this}};function m0(r,e,t=2){let i=e&&e.length,s=i?e[0]*t:r.length,n=Rf(r,0,s,t,!0),a=[];if(!n||n.next===n.prev)return a;let o,l,c;if(i&&(n=x0(r,e,n,t)),r.length>80*t){o=r[0],l=r[1];let h=o,p=l;for(let d=t;d<s;d+=t){let u=r[d],f=r[d+1];u<o&&(o=u),f<l&&(l=f),u>h&&(h=u),f>p&&(p=f)}c=Math.max(h-o,p-l),c=c!==0?32767/c:0}return Ha(n,a,t,o,l,c,0),a}function Rf(r,e,t,i,s){let n;if(s===L0(r,e,t,i)>0)for(let a=e;a<t;a+=i)n=Pp(a/i|0,r[a],r[a+1],n);else for(let a=t-i;a>=e;a-=i)n=Pp(a/i|0,r[a],r[a+1],n);return n&&Fn(n,n.next)&&(Va(n),n=n.next),n}function Bs(r,e){if(!r)return r;e||(e=r);let t=r,i;do if(i=!1,!t.steiner&&(Fn(t,t.next)||zt(t.prev,t,t.next)===0)){if(Va(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ha(r,e,t,i,s,n,a){if(!r)return;!a&&n&&E0(r,i,s,n);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(n?_0(r,i,s,n):g0(r)){e.push(l.i,r.i,c.i),Va(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=v0(Bs(r),e),Ha(r,e,t,i,s,n,2)):a===2&&y0(r,e,t,i,s,n):Ha(Bs(r),e,t,i,s,n,1);break}}}function g0(r){let e=r.prev,t=r,i=r.next;if(zt(e,t,i)>=0)return!1;let s=e.x,n=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,n,a),p=Math.min(o,l,c),d=Math.max(s,n,a),u=Math.max(o,l,c),f=i.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=p&&f.y<=u&&ma(s,o,n,l,a,c,f.x,f.y)&&zt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function _0(r,e,t,i){let s=r.prev,n=r,a=r.next;if(zt(s,n,a)>=0)return!1;let o=s.x,l=n.x,c=a.x,h=s.y,p=n.y,d=a.y,u=Math.min(o,l,c),f=Math.min(h,p,d),_=Math.max(o,l,c),m=Math.max(h,p,d),g=au(u,f,e,t,i),y=au(_,m,e,t,i),M=r.prevZ,x=r.nextZ;for(;M&&M.z>=g&&x&&x.z<=y;){if(M.x>=u&&M.x<=_&&M.y>=f&&M.y<=m&&M!==s&&M!==a&&ma(o,h,l,p,c,d,M.x,M.y)&&zt(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=u&&x.x<=_&&x.y>=f&&x.y<=m&&x!==s&&x!==a&&ma(o,h,l,p,c,d,x.x,x.y)&&zt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=g;){if(M.x>=u&&M.x<=_&&M.y>=f&&M.y<=m&&M!==s&&M!==a&&ma(o,h,l,p,c,d,M.x,M.y)&&zt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=y;){if(x.x>=u&&x.x<=_&&x.y>=f&&x.y<=m&&x!==s&&x!==a&&ma(o,h,l,p,c,d,x.x,x.y)&&zt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function v0(r,e){let t=r;do{let i=t.prev,s=t.next.next;!Fn(i,s)&&Pf(i,t,t.next,s)&&ka(i,s)&&ka(s,i)&&(e.push(i.i,t.i,s.i),Va(t),Va(t.next),t=r=s),t=t.next}while(t!==r);return Bs(t)}function y0(r,e,t,i,s,n){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&R0(a,o)){let l=Lf(a,o);a=Bs(a,a.next),l=Bs(l,l.next),Ha(a,e,t,i,s,n,0),Ha(l,e,t,i,s,n,0);return}o=o.next}a=a.next}while(a!==r)}function x0(r,e,t,i){let s=[];for(let n=0,a=e.length;n<a;n++){let o=e[n]*i,l=n<a-1?e[n+1]*i:r.length,c=Rf(r,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(A0(c))}s.sort(M0);for(let n=0;n<s.length;n++)t=S0(s[n],t);return t}function M0(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let i=(r.next.y-r.y)/(r.next.x-r.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function S0(r,e){let t=b0(r,e);if(!t)return e;let i=Lf(t,r);return Bs(i,i.next),Bs(t,t.next)}function b0(r,e){let t=e,i=r.x,s=r.y,n=-1/0,a;if(Fn(r,t))return t;do{if(Fn(r,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=i&&p>n&&(n=p,a=t.x<t.next.x?t:t.next,p===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Cf(s<c?i:n,s,l,c,s<c?n:i,s,t.x,t.y)){let p=Math.abs(s-t.y)/(i-t.x);ka(t,r)&&(p<h||p===h&&(t.x>a.x||t.x===a.x&&T0(a,t)))&&(a=t,h=p)}t=t.next}while(t!==o);return a}function T0(r,e){return zt(r.prev,r,e.prev)<0&&zt(e.next,r,r.next)<0}function E0(r,e,t,i){let s=r;do s.z===0&&(s.z=au(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==r);s.prevZ.nextZ=null,s.prevZ=null,w0(s)}function w0(r){let e,t=1;do{let i=r,s;r=null;let n=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),n?n.nextZ=s:r=s,s.prevZ=n,n=s;i=a}n.nextZ=null,t*=2}while(e>1);return r}function au(r,e,t,i,s){return r=(r-t)*s|0,e=(e-i)*s|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function A0(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Cf(r,e,t,i,s,n,a,o){return(s-a)*(e-o)>=(r-a)*(n-o)&&(r-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(n-o)>=(s-a)*(i-o)}function ma(r,e,t,i,s,n,a,o){return!(r===a&&e===o)&&Cf(r,e,t,i,s,n,a,o)}function R0(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!C0(r,e)&&(ka(r,e)&&ka(e,r)&&P0(r,e)&&(zt(r.prev,r,e.prev)||zt(r,e.prev,e))||Fn(r,e)&&zt(r.prev,r,r.next)>0&&zt(e.prev,e,e.next)>0)}function zt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Fn(r,e){return r.x===e.x&&r.y===e.y}function Pf(r,e,t,i){let s=ml(zt(r,e,t)),n=ml(zt(r,e,i)),a=ml(zt(t,i,r)),o=ml(zt(t,i,e));return!!(s!==n&&a!==o||s===0&&fl(r,t,e)||n===0&&fl(r,i,e)||a===0&&fl(t,r,i)||o===0&&fl(t,e,i))}function fl(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function ml(r){return r>0?1:r<0?-1:0}function C0(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Pf(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function ka(r,e){return zt(r.prev,r,r.next)<0?zt(r,e,r.next)>=0&&zt(r,r.prev,e)>=0:zt(r,e,r.prev)<0||zt(r,r.next,e)<0}function P0(r,e){let t=r,i=!1,s=(r.x+e.x)/2,n=(r.y+e.y)/2;do t.y>n!=t.next.y>n&&t.next.y!==t.y&&s<(t.next.x-t.x)*(n-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==r);return i}function Lf(r,e){let t=ou(r.i,r.x,r.y),i=ou(e.i,e.x,e.y),s=r.next,n=e.prev;return r.next=e,e.prev=r,t.next=s,s.prev=t,i.next=t,t.prev=i,n.next=i,i.prev=n,i}function Pp(r,e,t,i){let s=ou(r,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Va(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function ou(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function L0(r,e,t,i){let s=0;for(let n=e,a=t-i;n<t;n+=i)s+=(r[a]-r[n])*(r[n+1]+r[a+1]),a=n;return s}var lu=class{static triangulate(e,t,i=2){return m0(e,t,i)}},yr=class r{static area(e){let t=e.length,i=0;for(let s=t-1,n=0;n<t;s=n++)i+=e[s].x*e[n].y-e[n].x*e[s].y;return i*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],s=[],n=[];Lp(e),Ip(i,e);let a=e.length;t.forEach(Lp);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Ip(i,t[l]);let o=lu.triangulate(i,s);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function Lp(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Ip(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var br=class r extends ut{constructor(e=new lr([new J(.5,.5),new J(-.5,.5),new J(-.5,-.5),new J(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],n=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ne(s,3)),this.setAttribute("uv",new Ne(n,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:u-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:I0,M,x=!1,w,E,v,b;if(g){M=g.getSpacedPoints(h),x=!0,d=!1;let ie=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,ie),E=new R,v=new R,b=new R}d||(m=0,u=0,f=0,_=0);let P=o.extractPoints(c),C=P.shape,D=P.holes;if(!yr.isClockWise(C)){C=C.reverse();for(let ie=0,le=D.length;ie<le;ie++){let ue=D[ie];yr.isClockWise(ue)&&(D[ie]=ue.reverse())}}function U(ie){let le=10000000000000001e-36,ue=ie[0];for(let be=1;be<=ie.length;be++){let we=be%ie.length,De=ie[we],et=De.x-ue.x,it=De.y-ue.y,ct=et*et+it*it,dt=Math.max(Math.abs(De.x),Math.abs(De.y),Math.abs(ue.x),Math.abs(ue.y)),Pt=le*dt*dt;if(ct<=Pt){ie.splice(we,1),be--;continue}ue=De}}U(C),D.forEach(U);let H=D.length,I=C;for(let ie=0;ie<H;ie++){let le=D[ie];C=C.concat(le)}function k(ie,le,ue){return le||qe("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(le,ue)}let q=C.length;function X(ie,le,ue){let be,we,De,et=ie.x-le.x,it=ie.y-le.y,ct=ue.x-ie.x,dt=ue.y-ie.y,Pt=et*et+it*it,O=et*dt-it*ct;if(Math.abs(O)>Number.EPSILON){let Rt=Math.sqrt(Pt),Et=Math.sqrt(ct*ct+dt*dt),wt=le.x-it/Rt,pe=le.y+et/Rt,qt=ue.x-dt/Et,We=ue.y+ct/Et,$e=((qt-wt)*dt-(We-pe)*ct)/(et*dt-it*ct);be=wt+et*$e-ie.x,we=pe+it*$e-ie.y;let A=be*be+we*we;if(A<=2)return new J(be,we);De=Math.sqrt(A/2)}else{let Rt=!1;et>Number.EPSILON?ct>Number.EPSILON&&(Rt=!0):et<-Number.EPSILON?ct<-Number.EPSILON&&(Rt=!0):Math.sign(it)===Math.sign(dt)&&(Rt=!0),Rt?(be=-it,we=et,De=Math.sqrt(Pt)):(be=et,we=it,De=Math.sqrt(Pt/2))}return new J(be/De,we/De)}let Q=[];for(let ie=0,le=I.length,ue=le-1,be=ie+1;ie<le;ie++,ue++,be++)ue===le&&(ue=0),be===le&&(be=0),Q[ie]=X(I[ie],I[ue],I[be]);let j=[],Y,te=Q.concat();for(let ie=0,le=H;ie<le;ie++){let ue=D[ie];Y=[];for(let be=0,we=ue.length,De=we-1,et=be+1;be<we;be++,De++,et++)De===we&&(De=0),et===we&&(et=0),Y[be]=X(ue[be],ue[De],ue[et]);j.push(Y),te=te.concat(Y)}let Oe;if(m===0)Oe=yr.triangulateShape(I,D);else{let ie=[],le=[];for(let ue=0;ue<m;ue++){let be=ue/m,we=u*Math.cos(be*Math.PI/2),De=f*Math.sin(be*Math.PI/2)+_;for(let et=0,it=I.length;et<it;et++){let ct=k(I[et],Q[et],De);he(ct.x,ct.y,-we),be===0&&ie.push(ct)}for(let et=0,it=H;et<it;et++){let ct=D[et];Y=j[et];let dt=[];for(let Pt=0,O=ct.length;Pt<O;Pt++){let Rt=k(ct[Pt],Y[Pt],De);he(Rt.x,Rt.y,-we),be===0&&dt.push(Rt)}be===0&&le.push(dt)}}Oe=yr.triangulateShape(ie,le)}let Ze=Oe.length,K=f+_;for(let ie=0;ie<q;ie++){let le=d?k(C[ie],te[ie],K):C[ie];x?(v.copy(w.normals[0]).multiplyScalar(le.x),E.copy(w.binormals[0]).multiplyScalar(le.y),b.copy(M[0]).add(v).add(E),he(b.x,b.y,b.z)):he(le.x,le.y,0)}for(let ie=1;ie<=h;ie++)for(let le=0;le<q;le++){let ue=d?k(C[le],te[le],K):C[le];x?(v.copy(w.normals[ie]).multiplyScalar(ue.x),E.copy(w.binormals[ie]).multiplyScalar(ue.y),b.copy(M[ie]).add(v).add(E),he(b.x,b.y,b.z)):he(ue.x,ue.y,p/h*ie)}for(let ie=m-1;ie>=0;ie--){let le=ie/m,ue=u*Math.cos(le*Math.PI/2),be=f*Math.sin(le*Math.PI/2)+_;for(let we=0,De=I.length;we<De;we++){let et=k(I[we],Q[we],be);he(et.x,et.y,p+ue)}for(let we=0,De=D.length;we<De;we++){let et=D[we];Y=j[we];for(let it=0,ct=et.length;it<ct;it++){let dt=k(et[it],Y[it],be);x?he(dt.x,dt.y+M[h-1].y,M[h-1].x+ue):he(dt.x,dt.y,p+ue)}}}fe(),Ce();function fe(){let ie=s.length/3;if(d){let le=0,ue=q*le;for(let be=0;be<Ze;be++){let we=Oe[be];Pe(we[2]+ue,we[1]+ue,we[0]+ue)}le=h+m*2,ue=q*le;for(let be=0;be<Ze;be++){let we=Oe[be];Pe(we[0]+ue,we[1]+ue,we[2]+ue)}}else{for(let le=0;le<Ze;le++){let ue=Oe[le];Pe(ue[2],ue[1],ue[0])}for(let le=0;le<Ze;le++){let ue=Oe[le];Pe(ue[0]+q*h,ue[1]+q*h,ue[2]+q*h)}}i.addGroup(ie,s.length/3-ie,0)}function Ce(){let ie=s.length/3,le=0;Ge(I,le),le+=I.length;for(let ue=0,be=D.length;ue<be;ue++){let we=D[ue];Ge(we,le),le+=we.length}i.addGroup(ie,s.length/3-ie,1)}function Ge(ie,le){let ue=ie.length;for(;--ue>=0;){let be=ue,we=ue-1;we<0&&(we=ie.length-1);for(let De=0,et=h+m*2;De<et;De++){let it=q*De,ct=q*(De+1),dt=le+be+it,Pt=le+we+it,O=le+we+ct,Rt=le+be+ct;_t(dt,Pt,O,Rt)}}}function he(ie,le,ue){l.push(ie),l.push(le),l.push(ue)}function Pe(ie,le,ue){Ve(ie),Ve(le),Ve(ue);let be=s.length/3,we=y.generateTopUV(i,s,be-3,be-2,be-1);Je(we[0]),Je(we[1]),Je(we[2])}function _t(ie,le,ue,be){Ve(ie),Ve(le),Ve(be),Ve(le),Ve(ue),Ve(be);let we=s.length/3,De=y.generateSideWallUV(i,s,we-6,we-3,we-2,we-1);Je(De[0]),Je(De[1]),Je(De[3]),Je(De[1]),Je(De[2]),Je(De[3])}function Ve(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function Je(ie){n.push(ie.x),n.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return D0(t,i,e)}static fromJSON(e,t){let i=[];for(let n=0,a=e.shapes.length;n<a;n++){let o=t[e.shapes[n]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new zl[s.type]().fromJSON(s)),new r(i,e.options)}},I0={generateTopUV:function(r,e,t,i,s){let n=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new J(n,a),new J(o,l),new J(c,h)]},generateSideWallUV:function(r,e,t,i,s,n){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],p=e[i*3+2],d=e[s*3],u=e[s*3+1],f=e[s*3+2],_=e[n*3],m=e[n*3+1],g=e[n*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new J(a,1-l),new J(c,1-p),new J(d,1-f),new J(_,1-g)]:[new J(o,1-l),new J(h,1-p),new J(u,1-f),new J(m,1-g)]}};function D0(r,e,t){if(t.shapes=[],Array.isArray(r))for(let i=0,s=r.length;i<s;i++){let n=r[i];t.shapes.push(n.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Hl=class r extends hs{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,n,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Bn=class r extends ut{constructor(e=[new J(0,-.5),new J(.5,0),new J(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=st(s,0,Math.PI*2);let n=[],a=[],o=[],l=[],c=[],h=1/t,p=new R,d=new J,u=new R,f=new R,_=new R,m=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,u.x=g*1,u.y=-m,u.z=g*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,u.x=g*1,u.y=-m,u.z=g*0,f.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(f)}for(let y=0;y<=t;y++){let M=i+y*h*s,x=Math.sin(M),w=Math.cos(M);for(let E=0;E<=e.length-1;E++){p.x=e[E].x*x,p.y=e[E].y,p.z=e[E].x*w,a.push(p.x,p.y,p.z),d.x=y/t,d.y=E/(e.length-1),o.push(d.x,d.y);let v=l[3*E+0]*x,b=l[3*E+1],P=l[3*E+0]*w;c.push(v,b,P)}}for(let y=0;y<t;y++)for(let M=0;M<e.length-1;M++){let x=M+y*e.length,w=x,E=x+e.length,v=x+e.length+1,b=x+1;n.push(w,E,b),n.push(v,b,E)}this.setIndex(n),this.setAttribute("position",new Ne(a,3)),this.setAttribute("uv",new Ne(o,2)),this.setAttribute("normal",new Ne(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},zs=class r extends hs{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Pi=class r extends ut{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let n=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,p=e/o,d=t/l,u=[],f=[],_=[],m=[];for(let g=0;g<h;g++){let y=g*d-a;for(let M=0;M<c;M++){let x=M*p-n;f.push(x,-y,0),_.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let M=y+c*g,x=y+c*(g+1),w=y+1+c*(g+1),E=y+1+c*g;u.push(M,x,E),u.push(x,w,E)}this.setIndex(u),this.setAttribute("position",new Ne(f,3)),this.setAttribute("normal",new Ne(_,3)),this.setAttribute("uv",new Ne(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},zn=class r extends ut{constructor(e=.5,t=1,i=32,s=1,n=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:n,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],p=e,d=(t-e)/s,u=new R,f=new J;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){let g=n+m/i*a;u.x=p*Math.cos(g),u.y=p*Math.sin(g),l.push(u.x,u.y,u.z),c.push(0,0,1),f.x=(u.x/t+1)/2,f.y=(u.y/t+1)/2,h.push(f.x,f.y)}p+=d}for(let _=0;_<s;_++){let m=_*(i+1);for(let g=0;g<i;g++){let y=g+m,M=y,x=y+i+1,w=y+i+2,E=y+1;o.push(M,x,E),o.push(x,w,E)}}this.setIndex(o),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Vr=class r extends ut{constructor(e=new lr([new J(0,.5),new J(-.5,-.5),new J(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],n=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ne(s,3)),this.setAttribute("normal",new Ne(n,3)),this.setAttribute("uv",new Ne(a,2));function c(h){let p=s.length/3,d=h.extractPoints(t),u=d.shape,f=d.holes;yr.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,g=f.length;m<g;m++){let y=f[m];yr.isClockWise(y)===!0&&(f[m]=y.reverse())}let _=yr.triangulateShape(u,f);for(let m=0,g=f.length;m<g;m++){let y=f[m];u=u.concat(y)}for(let m=0,g=u.length;m<g;m++){let y=u[m];s.push(y.x,y.y,0),n.push(0,0,1),a.push(y.x,y.y)}for(let m=0,g=_.length;m<g;m++){let y=_[m],M=y[0]+p,x=y[1]+p,w=y[2]+p;i.push(M,x,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return N0(t,e)}static fromJSON(e,t){let i=[];for(let s=0,n=e.shapes.length;s<n;s++){let a=t[e.shapes[s]];i.push(a)}return new r(i,e.curveSegments)}};function N0(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,i=r.length;t<i;t++){let s=r[t];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e}var ui=class r extends ut{constructor(e=1,t=32,i=16,s=0,n=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:n,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new R,d=new R,u=[],f=[],_=[],m=[];for(let g=0;g<=i;g++){let y=[],M=g/i,x=a+M*o,w=e*Math.cos(x),E=Math.sqrt(e*e-w*w),v=0;g===0&&a===0?v=.5/t:g===i&&l===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){let P=b/t,C=s+P*n;p.x=-E*Math.cos(C),p.y=w,p.z=E*Math.sin(C),f.push(p.x,p.y,p.z),d.copy(p).normalize(),_.push(d.x,d.y,d.z),m.push(P+v,1-M),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let M=h[g][y+1],x=h[g][y],w=h[g+1][y],E=h[g+1][y+1];(g!==0||a>0)&&u.push(M,x,E),(g!==i-1||l<Math.PI)&&u.push(x,w,E)}this.setIndex(u),this.setAttribute("position",new Ne(f,3)),this.setAttribute("normal",new Ne(_,3)),this.setAttribute("uv",new Ne(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},kl=class r extends hs{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Gs=class r extends ut{constructor(e=1,t=.4,i=12,s=48,n=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:n,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],p=[],d=new R,u=new R,f=new R;for(let _=0;_<=i;_++){let m=a+_/i*o;for(let g=0;g<=s;g++){let y=g/s*n;u.x=(e+t*Math.cos(m))*Math.cos(y),u.y=(e+t*Math.cos(m))*Math.sin(y),u.z=t*Math.sin(m),c.push(u.x,u.y,u.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),f.subVectors(u,d).normalize(),h.push(f.x,f.y,f.z),p.push(g/s),p.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,y=(s+1)*(_-1)+m-1,M=(s+1)*(_-1)+m,x=(s+1)*_+m;l.push(g,y,x),l.push(y,M,x)}this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Vl=class r extends ut{constructor(e=1,t=.4,i=64,s=8,n=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:s,p:n,q:a},i=Math.floor(i),s=Math.floor(s);let o=[],l=[],c=[],h=[],p=new R,d=new R,u=new R,f=new R,_=new R,m=new R,g=new R;for(let M=0;M<=i;++M){let x=M/i*n*Math.PI*2;y(x,n,a,e,u),y(x+.01,n,a,e,f),m.subVectors(f,u),g.addVectors(f,u),_.crossVectors(m,g),g.crossVectors(_,m),_.normalize(),g.normalize();for(let w=0;w<=s;++w){let E=w/s*Math.PI*2,v=-t*Math.cos(E),b=t*Math.sin(E);p.x=u.x+(v*g.x+b*_.x),p.y=u.y+(v*g.y+b*_.y),p.z=u.z+(v*g.z+b*_.z),l.push(p.x,p.y,p.z),d.subVectors(p,u).normalize(),c.push(d.x,d.y,d.z),h.push(M/i),h.push(w/s)}}for(let M=1;M<=i;M++)for(let x=1;x<=s;x++){let w=(s+1)*(M-1)+(x-1),E=(s+1)*M+(x-1),v=(s+1)*M+x,b=(s+1)*(M-1)+x;o.push(w,E,b),o.push(E,v,b)}this.setIndex(o),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(h,2));function y(M,x,w,E,v){let b=Math.cos(M),P=Math.sin(M),C=w/x*M,D=Math.cos(C);v.x=E*(2+D)*.5*b,v.y=E*(2+D)*P*.5,v.z=E*Math.sin(C)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Gn=class r extends ut{constructor(e=new za(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,i=1,s=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:n};let a=e.computeFrenetFrames(t,n);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,l=new R,c=new J,h=new R,p=[],d=[],u=[],f=[];_(),this.setIndex(f),this.setAttribute("position",new Ne(p,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(u,2));function _(){for(let M=0;M<t;M++)m(M);m(n===!1?t:0),y(),g()}function m(M){h=e.getPointAt(M/t,h);let x=a.normals[M],w=a.binormals[M];for(let E=0;E<=s;E++){let v=E/s*Math.PI*2,b=Math.sin(v),P=-Math.cos(v);l.x=P*x.x+b*w.x,l.y=P*x.y+b*w.y,l.z=P*x.z+b*w.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,p.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=t;M++)for(let x=1;x<=s;x++){let w=(s+1)*(M-1)+(x-1),E=(s+1)*M+(x-1),v=(s+1)*M+x,b=(s+1)*(M-1)+x;f.push(w,E,b),f.push(E,v,b)}}function y(){for(let M=0;M<=t;M++)for(let x=0;x<=s;x++)c.x=M/t,c.y=x/s,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new zl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Wl=class extends ut{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,s=new R,n=new R;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let p=l[c],d=p.start,u=p.count;for(let f=d,_=d+u;f<_;f+=3)for(let m=0;m<3;m++){let g=o.getX(f+m),y=o.getX(f+(m+1)%3);s.fromBufferAttribute(a,g),n.fromBufferAttribute(a,y),Dp(s,n,i)===!0&&(t.push(s.x,s.y,s.z),t.push(n.x,n.y,n.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,p=3*o+(c+1)%3;s.fromBufferAttribute(a,h),n.fromBufferAttribute(a,p),Dp(s,n,i)===!0&&(t.push(s.x,s.y,s.z),t.push(n.x,n.y,n.z))}}this.setAttribute("position",new Ne(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Dp(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}var LS=Object.freeze({__proto__:null,BoxGeometry:Nt,CapsuleGeometry:Dl,CircleGeometry:Un,ConeGeometry:Fs,CylinderGeometry:Ht,DodecahedronGeometry:Nl,EdgesGeometry:Ul,ExtrudeGeometry:br,IcosahedronGeometry:Hl,LatheGeometry:Bn,OctahedronGeometry:zs,PlaneGeometry:Pi,PolyhedronGeometry:hs,RingGeometry:zn,ShapeGeometry:Vr,SphereGeometry:ui,TetrahedronGeometry:kl,TorusGeometry:Gs,TorusKnotGeometry:Vl,TubeGeometry:Gn,WireframeGeometry:Wl});function js(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let s=r[t][i];if(Np(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Np(s[0])){let n=[];for(let a=0,o=s.length;a<o;a++)n[a]=s[a].clone();e[t][i]=n}else e[t][i]=s.slice();else e[t][i]=s}}return e}function vi(r){let e={};for(let t=0;t<r.length;t++){let i=js(r[t]);for(let s in i)e[s]=i[s]}return e}function Np(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function U0(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Wu(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var qc={clone:js,merge:vi},O0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,F0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Li=class extends xr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=O0,this.fragmentShader=F0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=U0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let n=this.uniforms[s].value;n&&n.isTexture?t.uniforms[s]={type:"t",value:n.toJSON(e).uuid}:n&&n.isColor?t.uniforms[s]={type:"c",value:n.getHex()}:n&&n.isVector2?t.uniforms[s]={type:"v2",value:n.toArray()}:n&&n.isVector3?t.uniforms[s]={type:"v3",value:n.toArray()}:n&&n.isVector4?t.uniforms[s]={type:"v4",value:n.toArray()}:n&&n.isMatrix3?t.uniforms[s]={type:"m3",value:n.toArray()}:n&&n.isMatrix4?t.uniforms[s]={type:"m4",value:n.toArray()}:t.uniforms[s]={value:n}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ke().setHex(s.value);break;case"v2":this.uniforms[i].value=new J().fromArray(s.value);break;case"v3":this.uniforms[i].value=new R().fromArray(s.value);break;case"v4":this.uniforms[i].value=new vt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Qe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Xl=class extends Li{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kt=class extends xr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xc,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var jl=class extends xr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ql=class extends xr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vn(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function gl(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var ds=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],n=t[i-1];i:{e:{let a;t:{r:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<n)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(n=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=n)){let o=t[1];e<o&&(i=2,n=o);for(let l=i-2;;){if(n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=n,n=t[--i-1],e>=n)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],n=t[i-1],n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,n,s)}return this.interpolate_(i,n,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,n=e*s;for(let a=0;a!==s;++a)t[a]=i[n+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yl=class extends ds{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tu,endingEnd:tu}}intervalChanged_(e,t,i){let s=this.parameterPositions,n=e-2,a=e+1,o=s[n],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case iu:n=e,o=2*t-i;break;case ru:n=s.length-2,o=t+s[n]-s[n+1];break;default:n=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case iu:a=e,l=2*i-t;break;case ru:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=n*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,u=this._weightNext,f=(i-t)/(s-t),_=f*f,m=_*f,g=-d*m+2*d*_-d*f,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*f+1,M=(-1-u)*m+(1.5+u)*_+.5*f,x=u*m-u*_;for(let w=0;w!==o;++w)n[w]=g*a[h+w]+y*a[c+w]+M*a[l+w]+x*a[p+w];return n}},Zl=class extends ds{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),p=1-h;for(let d=0;d!==o;++d)n[d]=a[c+d]*p+a[l+d]*h;return n}},Kl=class extends ds{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Jl=class extends ds{interpolate_(e,t,i,s){let n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let f=(i-t)/(s-t),_=1-f;for(let m=0;m!==o;++m)n[m]=a[c+m]*_+a[l+m]*f;return n}let d=o*2,u=e-1;for(let f=0;f!==o;++f){let _=a[c+f],m=a[l+f],g=u*d+f*2,y=p[g],M=p[g+1],x=e*d+f*2,w=h[x],E=h[x+1],v=z0(i,t,y,w,s);n[f]=If(v,_,M,E,m)}return n}};function If(r,e,t,i,s){let n=1-r;return n*n*n*e+3*n*n*r*t+3*n*r*r*i+r*r*r*s}function B0(r,e,t,i,s){let n=1-r;return 3*n*n*(t-e)+6*n*r*(i-t)+3*r*r*(s-i)}function z0(r,e,t,i,s){let n=(r-e)/(s-e);for(let a=0;a<8;a++){let o=If(n,e,t,i,s)-r;if(Math.abs(o)<1e-10)break;let l=B0(n,e,t,i,s);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-o/l))}return n}var Fi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vn(t,this.TimeBufferType),this.values=vn(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:vn(e.times,Array),values:vn(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),gl(e.settings)&&(i.settings={inTangents:vn(e.settings.inTangents,Array),outTangents:vn(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Jl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xa:t=this.InterpolantFactoryMethodDiscrete;break;case Cl:t=this.InterpolantFactoryMethodLinear;break;case yl:t=this.InterpolantFactoryMethodSmooth;break;case eu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xa;case this.InterpolantFactoryMethodLinear:return Cl;case this.InterpolantFactoryMethodSmooth:return yl;case this.InterpolantFactoryMethodBezier:return eu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;gl(this.settings)&&(Up(this.settings.inTangents,e),Up(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;gl(this.settings)&&(Op(this.settings.inTangents,e),Op(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,n=0,a=s-1;for(;n!==s&&i[n]<e;)++n;for(;a!==-1&&i[a]>t;)--a;if(++a,n!==0||a!==s){n>=a&&(a=Math.max(a,1),n=a-1);let o=this.getValueSize();this.times=i.slice(n,a),this.values=this.values.slice(n*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,n=i.length;n===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==n;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&wg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===yl,n=e.length-1,a=1;for(let o=1;o<n;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*i,d=p-i,u=p+i;for(let f=0;f!==i;++f){let _=t[p+f];if(_!==t[d+f]||_!==t[u+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*i,d=a*i;for(let u=0;u!==i;++u)t[d+u]=t[p+u]}++a}}if(n>0){e[a]=e[n];for(let o=n*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,gl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Up(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]+=e}function Op(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]*=e}Fi.prototype.ValueTypeName="",Fi.prototype.TimeBufferType=Float32Array,Fi.prototype.ValueBufferType=Float32Array,Fi.prototype.DefaultInterpolation=Cl;var os=class extends Fi{constructor(e,t,i){super(e,t,i)}};os.prototype.ValueTypeName="bool",os.prototype.ValueBufferType=Array,os.prototype.DefaultInterpolation=xa,os.prototype.InterpolantFactoryMethodLinear=void 0,os.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends Fi{constructor(e,t,i,s){super(e,t,i,s)}};$l.prototype.ValueTypeName="color";var Ql=class extends Fi{constructor(e,t,i,s){super(e,t,i,s)}};Ql.prototype.ValueTypeName="number";var ec=class extends ds{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)oi.slerpFlat(n,0,a,c-o,a,c,l);return n}},Wa=class extends Fi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ec(this.times,this.values,this.getValueSize(),e)}};Wa.prototype.ValueTypeName="quaternion",Wa.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Fi{constructor(e,t,i){super(e,t,i)}};ls.prototype.ValueTypeName="string",ls.prototype.ValueBufferType=Array,ls.prototype.DefaultInterpolation=xa,ls.prototype.InterpolantFactoryMethodLinear=void 0,ls.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends Fi{constructor(e,t,i,s){super(e,t,i,s)}};tc.prototype.ValueTypeName="vector";var ic=class{constructor(e,t,i){let s=this,n=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,n===!1&&s.onStart!==void 0&&s.onStart(h,a,o),n=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(n=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=c.length;p<d;p+=2){let u=c[p],f=c[p+1];if(u.global&&(u.lastIndex=0),u.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Df=new ic,rc=class{constructor(e){this.manager=e!==void 0?e:Df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,n){i.load(e,s,t,n)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};rc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hn=class extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},kn=class extends Hn{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Qh=new Qe,Fp=new R,Bp=new R,Xa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new J(512,512),this.mapType=Di,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hr,this._frameExtents=new J(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Fp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fp),Bp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Qh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Qh,e.coordinateSystem,e.reversedDepth);let n=this._frameExtents,a=s?s.z/n.x:1,o=s?s.w/n.y:1,l=s?s.x/n.x:0,c=s?s.y/n.y:0;e.coordinateSystem===En||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Qh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_l=new R,vl=new oi,gr=new R,Vn=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_l,vl,gr),gr.x===1&&gr.y===1&&gr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_l,vl,gr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(_l,vl,gr),gr.x===1&&gr.y===1&&gr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_l,vl,gr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},as=new R,zp=new J,Gp=new J,_i=class extends Vn{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=An*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return An*2*Math.atan(Math.tan(Mn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,t){return this.getViewBounds(e,zp,Gp),t.subVectors(Gp,zp)}setViewOffset(e,t,i,s,n,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mn*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,n=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;n+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(n+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var cu=class extends Xa{constructor(){super(new _i(90,1,.5,500)),this.isPointLightShadow=!0}},ja=class extends Hn{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new cu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},qa=class extends Vn{constructor(e=-1,t=1,i=1,s=-1,n=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=n,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,n,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,n=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=c*this.view.offsetX,a=n+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(n,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hu=class extends Xa{constructor(){super(new qa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ya=class extends Hn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new hu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var IS=new Qe,DS=new Qe,NS=new Qe;var yn=-90,xn=1,ps=class extends Yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _i(yn,xn,e,t);s.layers=this.layers,this.add(s);let n=new _i(yn,xn,e,t);n.layers=this.layers,this.add(n);let a=new _i(yn,xn,e,t);a.layers=this.layers,this.add(a);let o=new _i(yn,xn,e,t);o.layers=this.layers,this.add(o);let l=new _i(yn,xn,e,t);l.layers=this.layers,this.add(l);let c=new _i(yn,xn,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,n,a,o,l]=t;for(let c of t)this.remove(c);if(e===Vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===En)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[n,a,o,l,c,h]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,d,u),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},sc=class extends _i{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var US=new R,OS=new oi,FS=new R,BS=new R,zS=new R;var GS=new R,HS=new oi,kS=new R,VS=new R;var Xu="\\[\\]\\.:\\/",G0=new RegExp("["+Xu+"]","g"),ju="[^"+Xu+"]",H0="[^"+Xu.replace("\\.","")+"]",k0=/((?:WC+[\/:])*)/.source.replace("WC",ju),V0=/(WCOD+)?/.source.replace("WCOD",H0),W0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ju),X0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ju),j0=new RegExp("^"+k0+V0+W0+X0+"$"),q0=["material","materials","bones","map"],uu=class{constructor(e,t,i){let s=i||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,n=i.length;s!==n;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Dt=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(G0,"")}static parseTrackName(e){let t=j0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let n=i.nodeName.substring(s+1);q0.indexOf(n)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=n)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(n){for(let a=0;a<n.length;a++){let o=n[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,n=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[n]!==void 0&&(n=e.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=n}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=uu,Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray],Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var WS=new Float32Array(1);var Hp=new Qe,Za=class{constructor(e,t,i=0,s=1/0){this.ray=new Mr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Cn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hp),this}intersectObject(e,t=!0,i=[]){return du(e,this,i,t),i.sort(kp),i}intersectObjects(e,t=!0,i=[]){for(let s=0,n=e.length;s<n;s++)du(e[s],this,i,t);return i.sort(kp),i}};function kp(r,e){return r.distance-e.distance}function du(r,e,t,i){let s=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let n=r.children;for(let a=0,o=n.length;a<o;a++)du(n[a],e,t,!0)}}var Wn=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=st(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(st(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var pu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let n=this.elements;return n[0]=e,n[2]=t,n[1]=i,n[3]=s,this}},XS=new J;var jS=new R,qS=new R,YS=new R,ZS=new R,KS=new R,JS=new R,$S=new R;var QS=new R;var eb=new R,tb=new Qe,ib=new Qe;var rb=new R,sb=new ke,nb=new ke;var ab=new R,ob=new R,lb=new R;var cb=new R,hb=new Vn;var ub=new Wi;var db=new R;var Ka=class extends or{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function qu(r,e,t,i){let s=Y0(i);switch(t){case Lu:return r*e;case uc:return r*e/s.components*s.byteLength;case dc:return r*e/s.components*s.byteLength;case _s:return r*e*2/s.components*s.byteLength;case pc:return r*e*2/s.components*s.byteLength;case Iu:return r*e*3/s.components*s.byteLength;case hr:return r*e*4/s.components*s.byteLength;case fc:return r*e*4/s.components*s.byteLength;case Qa:case eo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case to:case io:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case gc:case vc:return Math.max(r,16)*Math.max(e,8)/4;case mc:case _c:return Math.max(r,8)*Math.max(e,8)/2;case yc:case xc:case Sc:case bc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Mc:case ro:case Tc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case wc:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Lc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Dc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case zc:case Gc:case Hc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case kc:case Vc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case so:case Wc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Y0(r){switch(r){case Di:case Au:return{byteLength:1,components:1};case Yn:case Ru:case Ii:return{byteLength:2,components:1};case cc:case hc:return{byteLength:2,components:4};case cr:case lc:case Yi:return{byteLength:4,components:1};case Cu:case Pu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function tm(){let r=null,e=!1,t=null,i=null;function s(n,a){i=r.requestAnimationFrame(s),t(n,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(s),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(n){t=n},setContext:function(n){r=n}}}function Q0(r){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,p=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=r.HALF_FLOAT:u=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=r.SHORT;else if(c instanceof Uint32Array)u=r.UNSIGNED_INT;else if(c instanceof Int32Array)u=r.INT;else if(c instanceof Int8Array)u=r.BYTE;else if(c instanceof Uint8Array)u=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let h=l.array,p=l.updateRanges;if(r.bindBuffer(c,o),p.length===0)r.bufferSubData(c,0,h);else{p.sort((u,f)=>u.start-f.start);let d=0;for(let u=1;u<p.length;u++){let f=p[d],_=p[u];_.start<=f.start+f.count+1?f.count=Math.max(f.count,_.start+_.count-f.start):(++d,p[d]=_)}p.length=d+1;for(let u=0,f=p.length;u<f;u++){let _=p[u];r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:n,update:a}}var e_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t_=`#ifdef USE_ALPHAHASH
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
#endif`,i_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,o_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l_=`#ifdef USE_BATCHING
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
#endif`,c_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,h_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,u_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p_=`#ifdef USE_IRIDESCENCE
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
#endif`,f_=`#ifdef USE_BUMPMAP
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
#endif`,m_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,g_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,__=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,x_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,M_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,S_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,b_=`#define PI 3.141592653589793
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
} // validated`,T_=`vec3 transformedNormal = objectNormal;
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
#endif`,E_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,R_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C_="gl_FragColor = linearToOutputTexel( gl_FragColor );",P_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,L_=`#ifdef USE_ENVMAP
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
#endif`,I_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,D_=`#ifdef USE_ENVMAP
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
#endif`,N_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U_=`#ifdef USE_ENVMAP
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
#endif`,O_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,H_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,W_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,X_=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,j_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,K_=`PhysicalMaterial material;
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
#endif`,J_=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$_=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Q_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,ev=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,iv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,av=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ov=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cv=`#if defined( USE_POINTS_UV )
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
#endif`,hv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pv=`#if defined( USE_MORPHCOLORS )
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
#endif`,fv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mv=`#ifdef USE_MORPHTARGETS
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
#endif`,gv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_v=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sv=`#ifdef USE_NORMALMAP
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
#endif`,bv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ev=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Av=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Iv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ov=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bv=`float getShadowMask() {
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
}`,zv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gv=`#ifdef USE_SKINNING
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
#endif`,Hv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kv=`#ifdef USE_SKINNING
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
#endif`,Vv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qv=`#ifdef USE_TRANSMISSION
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
#endif`,Yv=`#ifdef USE_TRANSMISSION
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
#endif`,Zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$v=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e1=`uniform sampler2D t2D;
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`#include <common>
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
}`,a1=`#if DEPTH_PACKING == 3200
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
}`,o1=`#define DISTANCE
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
}`,l1=`#define DISTANCE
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`uniform float scale;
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
}`,d1=`uniform vec3 diffuse;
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
}`,p1=`#include <common>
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
}`,f1=`uniform vec3 diffuse;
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
}`,m1=`#define LAMBERT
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
}`,g1=`#define LAMBERT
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
}`,_1=`#define MATCAP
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
}`,v1=`#define MATCAP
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
}`,y1=`#define NORMAL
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
}`,x1=`#define NORMAL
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
}`,M1=`#define PHONG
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
}`,S1=`#define PHONG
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
}`,b1=`#define STANDARD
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
}`,T1=`#define STANDARD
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
}`,E1=`#define TOON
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
}`,w1=`#define TOON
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
}`,A1=`uniform float size;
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
}`,R1=`uniform vec3 diffuse;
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
}`,C1=`#include <common>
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
}`,P1=`uniform vec3 color;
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
}`,L1=`uniform float rotation;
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
}`,I1=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:e_,alphahash_pars_fragment:t_,alphamap_fragment:i_,alphamap_pars_fragment:r_,alphatest_fragment:s_,alphatest_pars_fragment:n_,aomap_fragment:a_,aomap_pars_fragment:o_,batching_pars_vertex:l_,batching_vertex:c_,begin_vertex:h_,beginnormal_vertex:u_,bsdfs:d_,iridescence_fragment:p_,bumpmap_pars_fragment:f_,clipping_planes_fragment:m_,clipping_planes_pars_fragment:g_,clipping_planes_pars_vertex:__,clipping_planes_vertex:v_,color_fragment:y_,color_pars_fragment:x_,color_pars_vertex:M_,color_vertex:S_,common:b_,defaultnormal_vertex:T_,displacementmap_pars_vertex:E_,displacementmap_vertex:w_,emissivemap_fragment:A_,emissivemap_pars_fragment:R_,colorspace_fragment:C_,colorspace_pars_fragment:P_,envmap_fragment:L_,envmap_common_pars_fragment:I_,envmap_pars_fragment:D_,envmap_pars_vertex:N_,envmap_physical_pars_fragment:X_,envmap_vertex:U_,fog_vertex:O_,fog_pars_vertex:F_,fog_fragment:B_,fog_pars_fragment:z_,gradientmap_pars_fragment:G_,lightmap_pars_fragment:H_,lights_lambert_fragment:k_,lights_lambert_pars_fragment:V_,lights_pars_begin:W_,lights_toon_fragment:j_,lights_toon_pars_fragment:q_,lights_phong_fragment:Y_,lights_phong_pars_fragment:Z_,lights_physical_fragment:K_,lights_physical_pars_fragment:J_,lights_fragment_begin:$_,lights_fragment_maps:Q_,lights_fragment_end:ev,lightprobes_pars_fragment:tv,logdepthbuf_fragment:iv,logdepthbuf_pars_fragment:rv,logdepthbuf_pars_vertex:sv,logdepthbuf_vertex:nv,map_fragment:av,map_pars_fragment:ov,map_particle_fragment:lv,map_particle_pars_fragment:cv,metalnessmap_fragment:hv,metalnessmap_pars_fragment:uv,morphinstance_vertex:dv,morphcolor_vertex:pv,morphnormal_vertex:fv,morphtarget_pars_vertex:mv,morphtarget_vertex:gv,normal_fragment_begin:_v,normal_fragment_maps:vv,normal_pars_fragment:yv,normal_pars_vertex:xv,normal_vertex:Mv,normalmap_pars_fragment:Sv,clearcoat_normal_fragment_begin:bv,clearcoat_normal_fragment_maps:Tv,clearcoat_pars_fragment:Ev,iridescence_pars_fragment:wv,opaque_fragment:Av,packing:Rv,premultiplied_alpha_fragment:Cv,project_vertex:Pv,dithering_fragment:Lv,dithering_pars_fragment:Iv,roughnessmap_fragment:Dv,roughnessmap_pars_fragment:Nv,shadowmap_pars_fragment:Uv,shadowmap_pars_vertex:Ov,shadowmap_vertex:Fv,shadowmask_pars_fragment:Bv,skinbase_vertex:zv,skinning_pars_vertex:Gv,skinning_vertex:Hv,skinnormal_vertex:kv,specularmap_fragment:Vv,specularmap_pars_fragment:Wv,tonemapping_fragment:Xv,tonemapping_pars_fragment:jv,transmission_fragment:qv,transmission_pars_fragment:Yv,uv_pars_fragment:Zv,uv_pars_vertex:Kv,uv_vertex:Jv,worldpos_vertex:$v,background_vert:Qv,background_frag:e1,backgroundCube_vert:t1,backgroundCube_frag:i1,cube_vert:r1,cube_frag:s1,depth_vert:n1,depth_frag:a1,distance_vert:o1,distance_frag:l1,equirect_vert:c1,equirect_frag:h1,linedashed_vert:u1,linedashed_frag:d1,meshbasic_vert:p1,meshbasic_frag:f1,meshlambert_vert:m1,meshlambert_frag:g1,meshmatcap_vert:_1,meshmatcap_frag:v1,meshnormal_vert:y1,meshnormal_frag:x1,meshphong_vert:M1,meshphong_frag:S1,meshphysical_vert:b1,meshphysical_frag:T1,meshtoon_vert:E1,meshtoon_frag:w1,points_vert:A1,points_frag:R1,shadow_vert:C1,shadow_frag:P1,sprite_vert:L1,sprite_frag:I1},Me={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new J(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new J(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Er={basic:{uniforms:vi([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:vi([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:vi([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:vi([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:vi([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new ke(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:vi([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:vi([Me.points,Me.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:vi([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:vi([Me.common,Me.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:vi([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:vi([Me.sprite,Me.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:vi([Me.common,Me.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:vi([Me.lights,Me.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Er.physical={uniforms:vi([Er.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new J(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new J},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new J},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Yc={r:0,b:0,g:0},D1=new Qe,im=new tt;im.set(-1,0,0,0,1,0,0,0,1);function N1(r,e,t,i,s,n){let a=new ke(0),o=s===!0?0:1,l,c,h=null,p=0,d=null;function u(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let x=y.backgroundBlurriness>0;M=e.get(M,x)}return M}function f(y){let M=!1,x=u(y);x===null?m(a,o):x&&x.isColor&&(m(x,1),M=!0);let w=r.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,n):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,n),(r.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(y,M){let x=u(M);x&&x.isCubeTexture?(c===void 0&&(c=new Ye(new Nt(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:js(Er.backgroundCube.uniforms),vertexShader:Er.backgroundCube.vertexShader,fragmentShader:Er.backgroundCube.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(D1.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(im),c.material.toneMapped=lt.getTransfer(x.colorSpace)!==Mt,(h!==x||p!==x.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,h=x,p=x.version,d=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ye(new Pi(2,2),new Li({name:"BackgroundMaterial",uniforms:js(Er.background.uniforms),vertexShader:Er.background.vertexShader,fragmentShader:Er.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=lt.getTransfer(x.colorSpace)!==Mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||p!==x.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,h=x,p=x.version,d=r.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,M){y.getRGB(Yc,Wu(r)),t.buffers.color.setClear(Yc.r,Yc.g,Yc.b,M,n)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:f,addToRenderList:_,dispose:g}}function U1(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},s=d(null),n=s,a=!1;function o(D,U,H,I,k){let q=!1,X=p(D,I,H,U);n!==X&&(n=X,c(n.object)),q=u(D,I,H,k),q&&f(D,I,H,k),k!==null&&e.update(k,r.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,x(D,U,H,I),k!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return r.createVertexArray()}function c(D){return r.bindVertexArray(D)}function h(D){return r.deleteVertexArray(D)}function p(D,U,H,I){let k=I.wireframe===!0,q=i[U.id];q===void 0&&(q={},i[U.id]=q);let X=D.isInstancedMesh===!0?D.id:0,Q=q[X];Q===void 0&&(Q={},q[X]=Q);let j=Q[H.id];j===void 0&&(j={},Q[H.id]=j);let Y=j[k];return Y===void 0&&(Y=d(l()),j[k]=Y),Y}function d(D){let U=[],H=[],I=[];for(let k=0;k<t;k++)U[k]=0,H[k]=0,I[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:H,attributeDivisors:I,object:D,attributes:{},index:null}}function u(D,U,H,I){let k=n.attributes,q=U.attributes,X=0,Q=H.getAttributes();for(let j in Q)if(Q[j].location>=0){let Y=k[j],te=q[j];if(te===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(te=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(te=D.instanceColor)),Y===void 0||Y.attribute!==te||te&&Y.data!==te.data)return!0;X++}return n.attributesNum!==X||n.index!==I}function f(D,U,H,I){let k={},q=U.attributes,X=0,Q=H.getAttributes();for(let j in Q)if(Q[j].location>=0){let Y=q[j];Y===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor));let te={};te.attribute=Y,Y&&Y.data&&(te.data=Y.data),k[j]=te,X++}n.attributes=k,n.attributesNum=X,n.index=I}function _(){let D=n.newAttributes;for(let U=0,H=D.length;U<H;U++)D[U]=0}function m(D){g(D,0)}function g(D,U){let H=n.newAttributes,I=n.enabledAttributes,k=n.attributeDivisors;H[D]=1,I[D]===0&&(r.enableVertexAttribArray(D),I[D]=1),k[D]!==U&&(r.vertexAttribDivisor(D,U),k[D]=U)}function y(){let D=n.newAttributes,U=n.enabledAttributes;for(let H=0,I=U.length;H<I;H++)U[H]!==D[H]&&(r.disableVertexAttribArray(H),U[H]=0)}function M(D,U,H,I,k,q,X){X===!0?r.vertexAttribIPointer(D,U,H,k,q):r.vertexAttribPointer(D,U,H,I,k,q)}function x(D,U,H,I){_();let k=I.attributes,q=H.getAttributes(),X=U.defaultAttributeValues;for(let Q in q){let j=q[Q];if(j.location>=0){let Y=k[Q];if(Y===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor)),Y!==void 0){let te=Y.normalized,Oe=Y.itemSize,Ze=e.get(Y);if(Ze===void 0)continue;let K=Ze.buffer,fe=Ze.type,Ce=Ze.bytesPerElement,Ge=fe===r.INT||fe===r.UNSIGNED_INT||Y.gpuType===lc;if(Y.isInterleavedBufferAttribute){let he=Y.data,Pe=he.isInterleavedBuffer===!0?he.stride:he.itemSize,_t=Y.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Ve=0;Ve<j.locationSize;Ve++)g(j.location+Ve,he.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ve=0;Ve<j.locationSize;Ve++)m(j.location+Ve);r.bindBuffer(r.ARRAY_BUFFER,K);for(let Ve=0;Ve<j.locationSize;Ve++)M(j.location+Ve,Oe/j.locationSize,fe,te,Pe*Ce,(_t+Oe/j.locationSize*Ve)*Ce,Ge)}else{if(Y.isInstancedBufferAttribute){for(let he=0;he<j.locationSize;he++)g(j.location+he,Y.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let he=0;he<j.locationSize;he++)m(j.location+he);r.bindBuffer(r.ARRAY_BUFFER,K);for(let he=0;he<j.locationSize;he++)M(j.location+he,Oe/j.locationSize,fe,te,Oe*Ce,Oe/j.locationSize*he*Ce,Ge)}}else if(X!==void 0){let te=X[Q];if(te!==void 0)switch(te.length){case 2:r.vertexAttrib2fv(j.location,te);break;case 3:r.vertexAttrib3fv(j.location,te);break;case 4:r.vertexAttrib4fv(j.location,te);break;default:r.vertexAttrib1fv(j.location,te)}}}}y()}function w(){P();for(let D in i){let U=i[D];for(let H in U){let I=U[H];for(let k in I){let q=I[k];for(let X in q)h(q[X].object),delete q[X];delete I[k]}}delete i[D]}}function E(D){if(i[D.id]===void 0)return;let U=i[D.id];for(let H in U){let I=U[H];for(let k in I){let q=I[k];for(let X in q)h(q[X].object),delete q[X];delete I[k]}}delete i[D.id]}function v(D){for(let U in i){let H=i[U];for(let I in H){let k=H[I];if(k[D.id]===void 0)continue;let q=k[D.id];for(let X in q)h(q[X].object),delete q[X];delete k[D.id]}}}function b(D){for(let U in i){let H=i[U],I=D.isInstancedMesh===!0?D.id:0,k=H[I];if(k!==void 0){for(let q in k){let X=k[q];for(let Q in X)h(X[Q].object),delete X[Q];delete k[q]}delete H[I],Object.keys(H).length===0&&delete i[U]}}}function P(){C(),a=!0,n!==s&&(n=s,c(n.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function O1(r,e,t){let i;function s(l){i=l}function n(l,c){r.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let d=0;d<h;d++)p+=c[d];t.update(p,i,1)}this.setMode=s,this.render=n,this.renderInstances=a,this.renderMultiDraw=o}function F1(r,e,t,i){let s;function n(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==hr&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let b=v===Ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Di&&v!==Yi&&!b&&i.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(je("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),f=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=r.getParameter(r.MAX_SAMPLES),E=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:f,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:x,maxSamples:w,samples:E}}function B1(r){let e=this,t=null,i=0,s=!1,n=!1,a=new ci,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let u=p.length!==0||d||i!==0||s;return s=d,i=p.length,u},this.beginShadows=function(){n=!0,h(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(p,d){t=h(p,d,0)},this.setState=function(p,d,u){let f=p.clippingPlanes,_=p.clipIntersection,m=p.clipShadows,g=r.get(p);if(!s||f===null||f.length===0||n&&!m)n?h(null):c();else{let y=n?0:i,M=y*4,x=g.clippingState||null;l.value=x,x=h(f,d,M,u);for(let w=0;w!==M;++w)x[w]=t[w];g.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(p,d,u,f){let _=p!==null?p.length:0,m=null;if(_!==0){if(m=l.value,f!==!0||m===null){let g=u+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,x=u;M!==_;++M,x+=4)a.copy(p[M]).applyMatrix4(y,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var qs=class extends Ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ia(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nt(5,5,5),n=new Li({name:"CubemapFromEquirect",uniforms:js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:di,blending:ks});n.uniforms.tEquirect.value=t;let a=new Ye(s,n),o=t.minFilter;return t.minFilter===Wr&&(t.minFilter=Ri),new ps(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let n=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(n)}},Nf=256,z1=3,G1=20,rm=256,sm=16,H1=3,k1=new R,V1=new ke,Kn=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ps(1,10,null),this._boxMesh=new Ye(new Nt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,n={}){let{size:a=256,position:o=k1}=n,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,f=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(V1));let m=new ps(i,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=f,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ff(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Nf,Gu(e))}_fromTexture(e,t){e.mapping===Ws||e.mapping===qn?this._setSize(e.image.length===0?Nf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Uf(e,!1,!1),i=Math.log2(e)-z1;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Uf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,n=this._cubeCamera;s.material=i,n.renderTarget=e,n.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),n.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ws||e.mapping===qn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ff()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Of()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=W1(),this._integrationMaterial=X1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(t/sm);for(let a=0;a<=i;a++){let o=r.lodToRoughness(a,i);if(a>i-H1)n.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(rm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=j1());let i=this._blurMaterial,s=i.uniforms,n=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=n.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(n,0,i)}};function Uf(r,e,t){return new qs(r,{minFilter:Wr,generateMipmaps:e,type:Ii,colorSpace:Ma,depthBuffer:t})}function oo(r,e,t){return new Li({name:r,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:di,blending:ks,depthTest:!1,depthWrite:!1})}function W1(){return oo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rm}u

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
	`)}function X1(){return oo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sm}},`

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
	`)}function j1(){return oo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${G1}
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
	`)}function Of(){return oo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ff(){return oo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function q1(r){let e=new WeakMap,t=new WeakMap,i=null;function s(d,u=!1){return d==null?null:u?a(d):n(d)}function n(d){if(d&&d.isTexture){let u=d.mapping;if(u===nc||u===ac)if(e.has(d)){let f=e.get(d).texture;return o(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let _=new qs(f.height);return _.fromEquirectangularTexture(r,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,f=u===nc||u===ac,_=u===Ws||u===qn;if(f||_){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Kn(r)),m=f?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return f&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new Kn(r)),m=f?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,u){return u===nc?d.mapping=Ws:u===ac&&(d.mapping=qn),d}function l(d){let u=0,f=6;for(let _=0;_<f;_++)d[_]!==void 0&&u++;return u===f}function c(d){let u=d.target;u.removeEventListener("dispose",c);let f=e.get(u);f!==void 0&&(e.delete(u),f.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let f=t.get(u);f!==void 0&&(t.delete(u),f.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function Y1(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=r.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ga("WebGLRenderer: "+i+" extension not supported."),s}}}function Z1(r,e,t,i){let s={},n=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function o(f){l(f.target)}function l(f){f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id],a.unregister(f);let _=n.get(f);_&&(e.remove(_),n.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function c(f,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(f){let _=f.attributes;for(let m in _)e.update(_[m],r.ARRAY_BUFFER)}function p(f){let _=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let y=_!==null?_.array.length:m.array.length/3-1,M=m.count>=65535?Ra:Aa,x=new M(Math.ceil(y/3)*6,1),w=x.array;if(_!==null){let v=_.array;g=_.version;for(let b=0,P=0;b<y;b+=3){let C=v[b+0],D=v[b+1],U=v[b+2];w[P++]=C,w[P++]=D,w[P++]=D,w[P++]=U,w[P++]=U,w[P++]=C}}else{g=m.version;for(let v=0,b=0;v<y;v+=3){let P=v+0,C=v+1,D=v+2;w[b++]=P,w[b++]=C,w[b++]=C,w[b++]=D,w[b++]=D,w[b++]=P}}x.version=g;let E=n.get(f);E&&e.remove(E),n.set(f,x)}function d(f){let _=n.get(f);if(_){let m=f.index;m!==null&&_.version<m.version&&p(f)}else p(f);return n.get(f)}function u(){for(let f in s){let _=s[f].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function K1(r,e,t){let i;function s(p){i=p}let n,a;function o(p){n=p.type,a=p.bytesPerElement}function l(p,d){r.drawElements(i,d,n,p*a),t.update(d,i,1)}function c(p,d,u){u!==0&&(r.drawElementsInstanced(i,d,n,p*a,u),t.update(d,i,u))}function h(p,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,n,p,0,u);let f=0;for(let _=0;_<u;_++)f+=d[_];t.update(f,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function J1(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(n,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(n/3);break;case r.LINES:t.lines+=o*(n/2);break;case r.LINE_STRIP:t.lines+=o*(n-1);break;case r.LINE_LOOP:t.lines+=o*n;break;case r.POINTS:t.points+=o*n;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function $1(r,e,t){let i=new WeakMap,s=new vt;function n(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==p){let u=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",u)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],x=0;f===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let w=o.attributes.position.count*x,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let v=new Float32Array(w*E*4*p),b=new Ea(v,w,E,p);b.type=Yi,b.needsUpdate=!0;let P=x*4;for(let C=0;C<p;C++){let D=g[C],U=y[C],H=M[C],I=w*E*4*C;for(let k=0;k<D.count;k++){let q=k*P;f===!0&&(s.fromBufferAttribute(D,k),v[I+q+0]=s.x,v[I+q+1]=s.y,v[I+q+2]=s.z,v[I+q+3]=0),_===!0&&(s.fromBufferAttribute(U,k),v[I+q+4]=s.x,v[I+q+5]=s.y,v[I+q+6]=s.z,v[I+q+7]=0),m===!0&&(s.fromBufferAttribute(H,k),v[I+q+8]=s.x,v[I+q+9]=s.y,v[I+q+10]=s.z,v[I+q+11]=H.itemSize===4?s.w:1)}}d={count:p,texture:b,size:new J(w,E)},i.set(o,d),o.addEventListener("dispose",u)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let f=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(r,"morphTargetBaseInfluence",f),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:n}}function Q1(r,e,t,i,s){let n=new WeakMap;function a(c){let h=s.render.frame,p=c.geometry,d=e.get(c,p);if(n.get(d)!==h&&(e.update(d),n.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),n.get(c)!==h&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),n.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;n.get(u)!==h&&(u.update(),n.set(u,h))}return d}function o(){n=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var ey={[xu]:"LINEAR_TONE_MAPPING",[Mu]:"REINHARD_TONE_MAPPING",[Su]:"CINEON_TONE_MAPPING",[Ja]:"ACES_FILMIC_TONE_MAPPING",[Tu]:"AGX_TONE_MAPPING",[Eu]:"NEUTRAL_TONE_MAPPING",[bu]:"CUSTOM_TONE_MAPPING"};function ty(r,e,t,i,s,n){let a=new Ci(e,t,{type:r,depthBuffer:s,stencilBuffer:n,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ut;h.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ne([0,2,0,0,2,0],2));let p=new Xl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ye(h,p),u=new qa(-1,1,1,-1,0,1),f=null,_=null,m=!1,g,y=null,M=[],x=!1;this.setSize=function(w,E){a.setSize(w,E),o!==null&&o.setSize(w,E),l!==null&&l.setSize(w,E);for(let v=0;v<M.length;v++){let b=M[v];b.setSize&&b.setSize(w,E)}},this.setEffects=function(w){M=w,x=M.length>0&&M[0].isRenderPass===!0;let E=a.width,v=a.height;M.length>0&&o===null&&(o=new Ci(E,v,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),l=new Ci(E,v,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&M.some(P=>P.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new kr(E,v),n===!0&&(c.format=Xr,c.type=Xs)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let P=0;P<M.length;P++){let C=M[P];C.setSize&&C.setSize(E,v),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,E){if(m||w.toneMapping===qi&&M.length===0)return!1;if(y=E,E!==null){let v=E.width,b=E.height;(a.width!==v||a.height!==b)&&this.setSize(v,b)}return x===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=qi,!0},this.hasRenderPass=function(){return x},this.end=function(w,E){w.toneMapping=g,m=!0;let v=a,b=o;for(let P=0;P<M.length;P++){let C=M[P];C.enabled!==!1&&(C.render(w,b,v,E),C.needsSwap!==!1&&(v=b,b=b===o?l:o))}if(f!==w.outputColorSpace||_!==w.toneMapping){f=w.outputColorSpace,_=w.toneMapping,p.defines={},lt.getTransfer(f)===Mt&&(p.defines.SRGB_TRANSFER="");let P=ey[_];P&&(p.defines[P]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,w.setRenderTarget(y),w.render(d,u),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var nm=new Ai,am=new kr(1,1),om=new Na(1),lm=new Ea,cm=new Il,hm=new Ia,Bf=[],zf=[],Gf=new Float32Array(16),Hf=new Float32Array(9),kf=new Float32Array(4);function Jn(r,e,t){let i=r[0];if(i<=0||i>0)return r;let s=e*t,n=Bf[s];if(n===void 0&&(n=new Float32Array(s),Bf[s]=n),e!==0){i.toArray(n,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(n,o)}return n}function Qt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function ei(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Jc(r,e){let t=zf[e];t===void 0&&(t=new Int32Array(e),zf[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function iy(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function ry(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;r.uniform2fv(this.addr,e),ei(t,e)}}function sy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;r.uniform3fv(this.addr,e),ei(t,e)}}function ny(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;r.uniform4fv(this.addr,e),ei(t,e)}}function ay(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),ei(t,e)}else{if(Qt(t,i))return;kf.set(i),r.uniformMatrix2fv(this.addr,!1,kf),ei(t,i)}}function oy(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),ei(t,e)}else{if(Qt(t,i))return;Hf.set(i),r.uniformMatrix3fv(this.addr,!1,Hf),ei(t,i)}}function ly(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),ei(t,e)}else{if(Qt(t,i))return;Gf.set(i),r.uniformMatrix4fv(this.addr,!1,Gf),ei(t,i)}}function cy(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function hy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;r.uniform2iv(this.addr,e),ei(t,e)}}function uy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;r.uniform3iv(this.addr,e),ei(t,e)}}function dy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;r.uniform4iv(this.addr,e),ei(t,e)}}function py(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function fy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;r.uniform2uiv(this.addr,e),ei(t,e)}}function my(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;r.uniform3uiv(this.addr,e),ei(t,e)}}function gy(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;r.uniform4uiv(this.addr,e),ei(t,e)}}function $c(r){return r.version===0&&(r.compareFunction=Uu,r.needsUpdate=!0),r}function _y(r,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s);let n;this.type===r.SAMPLER_2D_SHADOW?n=$c(am):n=nm,t.setTexture2D(e||n,s)}function vy(r,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||cm,s)}function yy(r,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s);let n;this.type===r.SAMPLER_CUBE_SHADOW?n=$c(om):n=hm,t.setTextureCube(e||n,s)}function xy(r,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(r.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||lm,s)}function My(r){switch(r){case 5126:return iy;case 35664:return ry;case 35665:return sy;case 35666:return ny;case 35674:return ay;case 35675:return oy;case 35676:return ly;case 5124:case 35670:return cy;case 35667:case 35671:return hy;case 35668:case 35672:return uy;case 35669:case 35673:return dy;case 5125:return py;case 36294:return fy;case 36295:return my;case 36296:return gy;case 35678:case 36198:case 36298:case 36306:case 35682:return _y;case 35679:case 36299:case 36307:return vy;case 35680:case 36300:case 36308:case 36293:return yy;case 36289:case 36303:case 36311:case 36292:return xy}}function Sy(r,e){r.uniform1fv(this.addr,e)}function by(r,e){let t=Jn(e,this.size,2);r.uniform2fv(this.addr,t)}function Ty(r,e){let t=Jn(e,this.size,3);r.uniform3fv(this.addr,t)}function Ey(r,e){let t=Jn(e,this.size,4);r.uniform4fv(this.addr,t)}function wy(r,e){let t=Jn(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Ay(r,e){let t=Jn(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Ry(r,e){let t=Jn(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Cy(r,e){r.uniform1iv(this.addr,e)}function Py(r,e){r.uniform2iv(this.addr,e)}function Ly(r,e){r.uniform3iv(this.addr,e)}function Iy(r,e){r.uniform4iv(this.addr,e)}function Dy(r,e){r.uniform1uiv(this.addr,e)}function Ny(r,e){r.uniform2uiv(this.addr,e)}function Uy(r,e){r.uniform3uiv(this.addr,e)}function Oy(r,e){r.uniform4uiv(this.addr,e)}function Fy(r,e,t){let i=this.cache,s=e.length,n=Jc(t,s);Qt(i,n)||(r.uniform1iv(this.addr,n),ei(i,n));let a;this.type===r.SAMPLER_2D_SHADOW?a=$c(am):a=nm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,n[o])}function By(r,e,t){let i=this.cache,s=e.length,n=Jc(t,s);Qt(i,n)||(r.uniform1iv(this.addr,n),ei(i,n));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||cm,n[a])}function zy(r,e,t){let i=this.cache,s=e.length,n=Jc(t,s);Qt(i,n)||(r.uniform1iv(this.addr,n),ei(i,n));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=$c(om):a=hm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,n[o])}function Gy(r,e,t){let i=this.cache,s=e.length,n=Jc(t,s);Qt(i,n)||(r.uniform1iv(this.addr,n),ei(i,n));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||lm,n[a])}function Hy(r){switch(r){case 5126:return Sy;case 35664:return by;case 35665:return Ty;case 35666:return Ey;case 35674:return wy;case 35675:return Ay;case 35676:return Ry;case 5124:case 35670:return Cy;case 35667:case 35671:return Py;case 35668:case 35672:return Ly;case 35669:case 35673:return Iy;case 5125:return Dy;case 36294:return Ny;case 36295:return Uy;case 36296:return Oy;case 35678:case 36198:case 36298:case 36306:case 35682:return Fy;case 35679:case 36299:case 36307:return By;case 35680:case 36300:case 36308:case 36293:return zy;case 36289:case 36303:case 36311:case 36292:return Gy}}var Ku=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=My(t.type)}},Ju=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hy(t.type)}},$u=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let n=0,a=s.length;n!==a;++n){let o=s[n];o.setValue(e,t[o.id],i)}}},Yu=/(\w+)(\])?(\[|\.)?/g;function Vf(r,e){r.seq.push(e),r.map[e.id]=e}function ky(r,e,t){let i=r.name,s=i.length;for(Yu.lastIndex=0;;){let n=Yu.exec(i),a=Yu.lastIndex,o=n[1],l=n[2]==="]",c=n[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Vf(t,c===void 0?new Ku(o,r,e):new Ju(o,r,e));break}else{let h=t.map[o];h===void 0&&(h=new $u(o),Vf(t,h)),t=h}}}var Zn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);ky(o,l,this)}let s=[],n=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):n.push(a);s.length>0&&(this.seq=s.concat(n))}setValue(e,t,i,s){let n=this.map[t];n!==void 0&&n.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let n=0,a=t.length;n!==a;++n){let o=t[n],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,n=e.length;s!==n;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Wf(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var Vy=37297,Wy=0;function Xy(r,e){let t=r.split(`
`),i=[],s=Math.max(e-6,0),n=Math.min(e+6,t.length);for(let a=s;a<n;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Xf=new tt;function jy(r){lt._getMatrix(Xf,lt.workingColorSpace,r);let e=`mat3( ${Xf.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(r)){case Sa:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function jf(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let n=/ERROR: 0:(\d+)/.exec(s);if(n){let a=parseInt(n[1]);return t.toUpperCase()+`

`+s+`

`+Xy(r.getShaderSource(e),a)}else return s}function qy(r,e){let t=jy(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Yy={[xu]:"Linear",[Mu]:"Reinhard",[Su]:"Cineon",[Ja]:"ACESFilmic",[Tu]:"AgX",[Eu]:"Neutral",[bu]:"Custom"};function Zy(r,e){let t=Yy[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zc=new R;function Ky(){lt.getLuminanceCoefficients(Zc);let r=Zc.x.toFixed(4),e=Zc.y.toFixed(4),t=Zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jy(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function $y(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Qy(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let n=r.getActiveAttrib(e,s),a=n.name,o=1;n.type===r.FLOAT_MAT2&&(o=2),n.type===r.FLOAT_MAT3&&(o=3),n.type===r.FLOAT_MAT4&&(o=4),t[a]={type:n.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function ao(r){return r!==""}function qf(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Yf(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qu(r){return r.replace(ex,tx)}function tx(r,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qu(t)}var ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zf(r){return r.replace(ix,rx)}function rx(r,e,t,i){let s="";for(let n=parseInt(e);n<parseInt(t);n++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return s}function Kf(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var sx={[Hs]:"SHADOWMAP_TYPE_PCF",[Xn]:"SHADOWMAP_TYPE_VSM"};function nx(r){return sx[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ax={[qn]:"ENVMAP_MODE_REFRACTION"};function ox(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":ax[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var lx={[yu]:"ENVMAP_BLENDING_MULTIPLY",[uf]:"ENVMAP_BLENDING_MIX",[df]:"ENVMAP_BLENDING_ADD"};function cx(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":lx[r.combine]||"ENVMAP_BLENDING_NONE"}function hx(r,e,t,i){let s=r.getContext(),n=t.defines,a=t.vertexShader,o=t.fragmentShader,l=nx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ox(t),p=cx(t),d=Jy(t),u=$y(n),f=s.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(ao).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(ao).join(`
`),m.length>0&&(m+=`
`)):(_=[Kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),m=[Kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?nt.tonemapping_pars_fragment:"",t.toneMapping!==qi?Zy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,qy("linearToOutputTexel",t.outputColorSpace),Ky(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ao).join(`
`)),a=Qu(a),a=qf(a,t),a=Yf(a,t),o=Qu(o),o=qf(o,t),o=Yf(o,t),a=Zf(a),o=Zf(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+_+a,M=g+m+o,x=Wf(s,s.VERTEX_SHADER,y),w=Wf(s,s.FRAGMENT_SHADER,M);s.attachShader(f,x),s.attachShader(f,w),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function E(C){if(r.debug.checkShaderErrors){let D=s.getProgramInfoLog(f)||"",U=s.getShaderInfoLog(x)||"",H=s.getShaderInfoLog(w)||"",I=D.trim(),k=U.trim(),q=H.trim(),X=!0,Q=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(X=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(s,f,x,w);else{let j=jf(s,x,"vertex"),Y=jf(s,w,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+j+`
`+Y)}else I!==""?je("WebGLProgram: Program Info Log:",I):(k===""||q==="")&&(Q=!1);Q&&(C.diagnostics={runnable:X,programLog:I,vertexShader:{log:k,prefix:_},fragmentShader:{log:q,prefix:m}})}s.deleteShader(x),s.deleteShader(w),v=new Zn(s,f),b=Qy(s,f)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(f,Vy)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wy++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=x,this.fragmentShader=w,this}var ux=0,ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new td(e),t.set(e,i)),i}},td=class{constructor(e){this.id=ux++,this.code=e,this.usedTimes=0}};function dx(r){return r===_s||r===ro||r===so}function px(r,e,t,i,s,n){let a=new Cn,o=new ed,l=new Set,c=[],h=new Map,p=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function f(v,b,P,C,D,U){let H=C.fog,I=D.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,X=e.get(v.envMap||k,q),Q=d[v.type],j=i.precision;v.precision!==null&&(j=i.getMaxPrecision(v.precision),j!==v.precision&&je("WebGLProgram.getParameters:",v.precision,"not supported, using",j,"instead."));let Y=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,te=Y!==void 0?Y.length:0,Oe=0;I.morphAttributes.position!==void 0&&(Oe=1),I.morphAttributes.normal!==void 0&&(Oe=2),I.morphAttributes.color!==void 0&&(Oe=3);let Ze,K,fe,Ce;if(Q){let Ae=Er[Q];Ze=Ae.vertexShader,K=Ae.fragmentShader}else{Ze=v.vertexShader,K=v.fragmentShader;let Ae=o.getVertexShaderStage(v),Lt=o.getFragmentShaderStage(v);o.update(v,Ae,Lt),fe=Ae.id,Ce=Lt.id}let Ge=r.getRenderTarget(),he=r.state.buffers.depth.getReversed(),Pe=D.isInstancedMesh===!0,_t=D.isBatchedMesh===!0,Ve=!!v.map,Je=!!v.matcap,ie=!!X,le=ie&&X.isPMREMTexture===!0,ue=!!v.aoMap,be=!!v.lightMap,we=!!v.bumpMap&&v.wireframe===!1,De=!!v.normalMap,et=!!v.displacementMap,it=!!v.emissiveMap,ct=!!v.metalnessMap,dt=!!v.roughnessMap,Pt=v.anisotropy>0,O=v.clearcoat>0,Rt=v.diffuseRoughness>0,Et=v.dispersion>0,wt=v.retroreflectivity>0,pe=v.iridescence>0,qt=v.sheen>0,We=v.transmission>0,$e=Pt&&!!v.anisotropyMap,A=O&&!!v.clearcoatMap,S=O&&!!v.clearcoatNormalMap,G=O&&!!v.clearcoatRoughnessMap,re=Rt&&!!v.diffuseRoughnessMap,Z=pe&&!!v.iridescenceMap,ye=pe&&!!v.iridescenceThicknessMap,me=qt&&!!v.sheenColorMap,F=qt&&!!v.sheenRoughnessMap,$=!!v.specularMap,Te=!!v.specularColorMap,L=!!v.specularIntensityMap,W=We&&!!v.transmissionMap,ee=We&&!!v.thicknessMap,oe=!!v.gradientMap,ge=!!v.alphaMap,de=v.alphaTest>0,Be=!!v.alphaHash,_e=!!v.extensions,Ie=qi;v.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(Ie=r.toneMapping);let Ke=le?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,ht={shaderID:Q,shaderType:v.type,shaderName:v.name,vertexShader:Ze,fragmentShader:K,defines:v.defines,customVertexShaderID:fe,customFragmentShaderID:Ce,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:j,batching:_t,batchingColor:_t&&D._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&D.instanceColor!==null,instancingMorph:Pe&&D.morphTexture!==null,outputColorSpace:Ge===null?r.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ve,matcap:Je,envMap:ie,envMapMode:ie&&X.mapping,envMapPMREM:le,envMapMaxLod:le?Ke.length-1:null,envMapSize:le?Ke[0].width:null,aoMap:ue,lightMap:be,bumpMap:we,normalMap:De,displacementMap:et,emissiveMap:it,normalMapObjectSpace:De&&v.normalMapType===mf,normalMapTangentSpace:De&&v.normalMapType===Xc,packedNormalMap:De&&v.normalMapType===Xc&&dx(v.normalMap.format),metalnessMap:ct,roughnessMap:dt,anisotropy:Pt,anisotropyMap:$e,clearcoat:O,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:G,diffuseRoughness:Rt,diffuseRoughnessMap:re,dispersion:Et,retroreflection:wt,iridescence:pe,iridescenceMap:Z,iridescenceThicknessMap:ye,sheen:qt,sheenColorMap:me,sheenRoughnessMap:F,specularMap:$,specularColorMap:Te,specularIntensityMap:L,transmission:We,transmissionMap:W,thicknessMap:ee,gradientMap:oe,opaque:v.transparent===!1&&v.blending===jn&&v.alphaToCoverage===!1,alphaMap:ge,alphaTest:de,alphaHash:Be,combine:v.combine,mapUv:Ve&&u(v.map.channel),aoMapUv:ue&&u(v.aoMap.channel),lightMapUv:be&&u(v.lightMap.channel),bumpMapUv:we&&u(v.bumpMap.channel),normalMapUv:De&&u(v.normalMap.channel),displacementMapUv:et&&u(v.displacementMap.channel),emissiveMapUv:it&&u(v.emissiveMap.channel),metalnessMapUv:ct&&u(v.metalnessMap.channel),roughnessMapUv:dt&&u(v.roughnessMap.channel),anisotropyMapUv:$e&&u(v.anisotropyMap.channel),clearcoatMapUv:A&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:me&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:F&&u(v.sheenRoughnessMap.channel),specularMapUv:$&&u(v.specularMap.channel),specularColorMapUv:Te&&u(v.specularColorMap.channel),specularIntensityMapUv:L&&u(v.specularIntensityMap.channel),transmissionMapUv:W&&u(v.transmissionMap.channel),thicknessMapUv:ee&&u(v.thicknessMap.channel),alphaMapUv:ge&&u(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(De||Pt),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(Ve||ge),fog:!!H,useFog:v.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&De===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:he,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:Oe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:U.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ie,decodeVideoTexture:Ve&&v.map.isVideoTexture===!0&&lt.getTransfer(v.map.colorSpace)===Mt,decodeVideoTextureEmissive:it&&v.emissiveMap.isVideoTexture===!0&&lt.getTransfer(v.emissiveMap.colorSpace)===Mt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Vt,flipSided:v.side===di,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:_e&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&v.extensions.multiDraw===!0||_t)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function _(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)b.push(P),b.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(m(b,v),g(b,v),b.push(r.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function m(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function g(v,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let b=d[v.type],P;if(b){let C=Er[b];P=qc.clone(C.uniforms)}else P=v.uniforms;return P}function M(v,b){let P=h.get(b);return P!==void 0?++P.usedTimes:(P=new hx(r,b,v,s),c.push(P),h.set(b,P)),P}function x(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function E(){o.dispose()}return{getParameters:f,getProgramCacheKey:_,getUniforms:y,acquireProgram:M,releaseProgram:x,releaseShaderCache:w,programs:c,dispose:E}}function fx(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function s(a,o,l){r.get(a)[o]=l}function n(){r=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:n}}function mx(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Jf(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function $f(){let r=[],e=0,t=[],i=[],s=[];function n(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,f,_,m,g){let y=r[e];return y===void 0?(y={id:d.id,object:d,geometry:u,material:f,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},r[e]=y):(y.id=d.id,y.object=d,y.geometry=u,y.material=f,y.materialVariant=a(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=m,y.group=g),e++,y}function l(d,u,f,_,m,g,y){y.reversedDepth===!0&&(m=-m);let M=o(d,u,f,_,m,g);f.transmission>0?i.push(M):f.transparent===!0?s.push(M):t.push(M)}function c(d,u,f,_,m,g){let y=o(d,u,f,_,m,g);f.transmission>0?i.unshift(y):f.transparent===!0?s.unshift(y):t.unshift(y)}function h(d,u){t.length>1&&t.sort(d||mx),i.length>1&&i.sort(u||Jf),s.length>1&&s.sort(u||Jf)}function p(){for(let d=e,u=r.length;d<u;d++){let f=r[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:n,push:l,unshift:c,finish:p,sort:h}}function gx(){let r=new WeakMap;function e(i,s){let n=r.get(i),a;return n===void 0?(a=new $f,r.set(i,[a])):s>=n.length?(a=new $f,n.push(a)):a=n[s],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function _x(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new ke};break;case"SpotLight":t={position:new R,direction:new R,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new R,halfWidth:new R,halfHeight:new R};break}return r[e.id]=t,t}}}function vx(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var yx=0;function xx(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Mx(r){let e=new _x,t=vx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new R);let s=new R,n=new Qe,a=new Qe;function o(c){let h=0,p=0,d=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let u=0,f=0,_=0,m=0,g=0,y=0,M=0,x=0,w=0,E=0,v=0,b=0,P=0,C=0;c.sort(xx);for(let U=0,H=c.length;U<H;U++){let I=c[U],k=I.color,q=I.intensity,X=I.distance,Q=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===_s?Q=I.shadow.map.texture:Q=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=k.r*q,p+=k.g*q,d+=k.b*q;else if(I.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(I.sh.coefficients[j],q);C++}else if(I.isSunLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,te=t.get(I);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[f]=te,i.sunShadowMap[f]=Q;let Oe=Y.getViewportCount();for(let Ze=0;Ze<Oe;Ze++)i.sunShadowMatrix[_+Ze]=Y.getMatrix(Ze),i.sunShadowCascade[_+Ze]=Y._cascadeData[Ze];_+=Oe,f++}i.sun[u]=j,u++}else if(I.isDirectionalLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,te=t.get(I);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,i.directionalShadow[m]=te,i.directionalShadowMap[m]=Q,i.directionalShadowMatrix[m]=I.shadow.matrix,w++}i.directional[m]=j,m++}else if(I.isSpotLight){let j=e.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(k).multiplyScalar(q),j.distance=X,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,i.spot[y]=j;let Y=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,Y.updateMatrices(I),I.castShadow&&P++),i.spotLightMatrix[y]=Y.matrix,I.castShadow){let te=t.get(I);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,i.spotShadow[y]=te,i.spotShadowMap[y]=Q,v++}y++}else if(I.isRectAreaLight){let j=e.get(I);j.color.copy(k).multiplyScalar(q),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),i.rectArea[M]=j,M++}else if(I.isPointLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let Y=I.shadow,te=t.get(I);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,te.shadowCameraNear=Y.camera.near,te.shadowCameraFar=Y.camera.far,i.pointShadow[g]=te,i.pointShadowMap[g]=Q,i.pointShadowMatrix[g]=I.shadow.matrix,E++}i.point[g]=j,g++}else if(I.isHemisphereLight){let j=e.get(I);j.skyColor.copy(I.color).multiplyScalar(q),j.groundColor.copy(I.groundColor).multiplyScalar(q),i.hemi[x]=j,x++}}M>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=d;let D=i.hash;(D.sunLength!==u||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==y||D.rectAreaLength!==M||D.hemiLength!==x||D.numSunShadows!==f||D.numDirectionalShadows!==w||D.numPointShadows!==E||D.numSpotShadows!==v||D.numSpotMaps!==b||D.numLightProbes!==C)&&(i.sun.length=u,i.directional.length=m,i.spot.length=y,i.rectArea.length=M,i.point.length=g,i.hemi.length=x,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+b-P,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=C,D.sunLength=u,D.directionalLength=m,D.pointLength=g,D.spotLength=y,D.rectAreaLength=M,D.hemiLength=x,D.numSunShadows=f,D.numDirectionalShadows=w,D.numPointShadows=E,D.numSpotShadows=v,D.numSpotMaps=b,D.numLightProbes=C,i.version=yx++)}function l(c,h){let p=0,d=0,u=0,f=0,_=0,m=0,g=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let x=c[y];if(x.isSunLight){let w=i.sun[p];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(g),p++}else if(x.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),d++}else if(x.isSpotLight){let w=i.spot[f];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),f++}else if(x.isRectAreaLight){let w=i.rectArea[_];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(g),a.identity(),n.copy(x.matrixWorld),n.premultiply(g),a.extractRotation(n),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(x.isPointLight){let w=i.point[u];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(g),u++}else if(x.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Qf(r){let e=new Mx(r),t=[],i=[],s=[];function n(p){h.camera=p,t.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){i.push(p)}function l(){e.setup(t),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Sx(r){let e=new WeakMap;function t(s,n=0){let a=e.get(s),o;return a===void 0?(o=new Qf(r),e.set(s,[o])):n>=a.length?(o=new Qf(r),a.push(o)):o=a[n],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tx=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ex=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],wx=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],em=new Qe,no=new R,Zu=new R;function Ax(r,e,t){let i=new Hr,s=new J,n=new J,a=new vt,o=new jl,l=new ql,c={},h=t.maxTextureSize,p={[gs]:di,[di]:gs,[Vt]:Vt},d=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new J},radius:{value:4}},vertexShader:bx,fragmentShader:Tx}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let f=new ut;f.setAttribute("position",new hi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ye(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hs;let g=this.type;this.render=function(E,v,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Xp&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hs);let P=r.getRenderTarget(),C=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),U=r.state;U.setBlending(ks),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let H=g!==this.type;H&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(k=>k.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,k=E.length;I<k;I++){let q=E[I],X=q.shadow;if(X===void 0){je("WebGLShadowMap:",q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let Q=X.getFrameExtents();s.multiply(Q),n.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(n.x=Math.floor(h/Q.x),s.x=n.x*Q.x,X.mapSize.x=n.x),s.y>h&&(n.y=Math.floor(h/Q.y),s.y=n.y*Q.y,X.mapSize.y=n.y));let j=r.state.buffers.depth.getReversed();if(X.camera._reversedDepth=j,X.map===null||H===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Xn){if(q.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Ci(s.x,s.y,{format:_s,type:Ii,minFilter:Ri,magFilter:Ri,generateMipmaps:!1}),X.map.texture.name=q.name+".shadowMap",X.map.depthTexture=new kr(s.x,s.y,Yi),X.map.depthTexture.name=q.name+".shadowMapDepth",X.map.depthTexture.format=Br,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=ai,X.map.depthTexture.magFilter=ai}else q.isPointLight?(X.map=new qs(s.x),X.map.depthTexture=new Na(s.x,cr)):(X.map=new Ci(s.x,s.y),X.map.depthTexture=new kr(s.x,s.y,cr)),X.map.depthTexture.name=q.name+".shadowMap",X.map.depthTexture.format=Br,this.type===Hs?(X.map.depthTexture.compareFunction=j?Nu:Du,X.map.depthTexture.minFilter=Ri,X.map.depthTexture.magFilter=Ri):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=ai,X.map.depthTexture.magFilter=ai);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let Y=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();q.isPointLight!==!0&&X.updateMatrices(q,b);let te=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:b.layers;for(let Oe=0;Oe<Y;Oe++){let Ze=X.getCamera(Oe);if(q.isPointLight){let K=X.camera,fe=X.matrix,Ce=q.distance||K.far;Ce!==K.far&&(K.far=Ce,K.updateProjectionMatrix()),no.setFromMatrixPosition(q.matrixWorld),K.position.copy(no),Zu.copy(K.position),Zu.add(Ex[Oe]),K.up.copy(wx[Oe]),K.lookAt(Zu),K.updateMatrixWorld(),fe.makeTranslation(-no.x,-no.y,-no.z),em.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),X._frustum.setFromProjectionMatrix(em,K.coordinateSystem,K.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)r.setRenderTarget(X.map,Oe),r.clear();else{Oe===0&&(r.setRenderTarget(X.map),r.clear());let K=X.getViewport(Oe);a.set(n.x*K.x,n.y*K.y,n.x*K.z,n.y*K.w),U.viewport(a)}i=X.getFrustum(Oe),x(v,b,Ze,q,te,this.type)}X.isPointLightShadow!==!0&&this.type===Xn&&y(X,b),X.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(P,C,D)};function y(E,v){let b=e.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ci(s.x,s.y,{format:_s,type:Ii}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(v,null,b,d,_,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(v,null,b,u,_,null)}function M(E,v,b,P){let C=null,D=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)C=D;else if(C=b.isPointLight===!0?l:o,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let U=C.uuid,H=v.uuid,I=c[U];I===void 0&&(I={},c[U]=I);let k=I[H];k===void 0&&(k=C.clone(),I[H]=k,v.addEventListener("dispose",w)),C=k}if(C.visible=v.visible,C.wireframe=v.wireframe,P===Xn?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:p[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=r.properties.get(C);U.light=b}return C}function x(E,v,b,P,C,D){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===Xn)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let H=e.update(E),I=E.material;if(Array.isArray(I)){let k=H.groups;for(let q=0,X=k.length;q<X;q++){let Q=k[q],j=I[Q.materialIndex];if(j&&j.visible){let Y=M(E,j,P,D);E.onBeforeShadow(r,E,v,b,H,Y,Q),r.renderBufferDirect(b,null,H,Y,E,Q),E.onAfterShadow(r,E,v,b,H,Y,Q)}}}else if(I.visible){let k=M(E,I,P,D);E.onBeforeShadow(r,E,v,b,H,k,null),r.renderBufferDirect(b,null,H,k,E,null),E.onAfterShadow(r,E,v,b,H,k,null)}}let U=E.children;for(let H=0,I=U.length;H<I;H++)x(U[H],v,b,P,C,D)}function w(E){E.target.removeEventListener("dispose",w);for(let v in c){let b=c[v],P=E.target.uuid;P in b&&(b[P].dispose(),delete b[P])}}}function Rx(r,e){function t(){let L=!1,W=new vt,ee=null,oe=new vt(0,0,0,0);return{setMask:function(ge){ee!==ge&&!L&&(r.colorMask(ge,ge,ge,ge),ee=ge)},setLocked:function(ge){L=ge},setClear:function(ge,de,Be,_e,Ie){Ie===!0&&(ge*=_e,de*=_e,Be*=_e),W.set(ge,de,Be,_e),oe.equals(W)===!1&&(r.clearColor(ge,de,Be,_e),oe.copy(W))},reset:function(){L=!1,ee=null,oe.set(-1,0,0,0)}}}function i(){let L=!1,W=!1,ee=null,oe=null,ge=null;return{setReversed:function(de){if(W!==de){let Be=e.get("EXT_clip_control");de?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),W=de;let _e=ge;ge=null,this.setClear(_e)}},getReversed:function(){return W},setTest:function(de){de?he(r.DEPTH_TEST):Pe(r.DEPTH_TEST)},setMask:function(de){ee!==de&&!L&&(r.depthMask(de),ee=de)},setFunc:function(de){if(W&&(de=Ef[de]),oe!==de){switch(de){case Ml:r.depthFunc(r.NEVER);break;case Sl:r.depthFunc(r.ALWAYS);break;case bl:r.depthFunc(r.LESS);break;case bn:r.depthFunc(r.LEQUAL);break;case Tl:r.depthFunc(r.EQUAL);break;case El:r.depthFunc(r.GEQUAL);break;case wl:r.depthFunc(r.GREATER);break;case Al:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}oe=de}},setLocked:function(de){L=de},setClear:function(de){ge!==de&&(ge=de,W&&(de=1-de),r.clearDepth(de))},reset:function(){L=!1,ee=null,oe=null,ge=null,W=!1}}}function s(){let L=!1,W=null,ee=null,oe=null,ge=null,de=null,Be=null,_e=null,Ie=null;return{setTest:function(Ke){L||(Ke?he(r.STENCIL_TEST):Pe(r.STENCIL_TEST))},setMask:function(Ke){W!==Ke&&!L&&(r.stencilMask(Ke),W=Ke)},setFunc:function(Ke,ht,Ae){(ee!==Ke||oe!==ht||ge!==Ae)&&(r.stencilFunc(Ke,ht,Ae),ee=Ke,oe=ht,ge=Ae)},setOp:function(Ke,ht,Ae){(de!==Ke||Be!==ht||_e!==Ae)&&(r.stencilOp(Ke,ht,Ae),de=Ke,Be=ht,_e=Ae)},setLocked:function(Ke){L=Ke},setClear:function(Ke){Ie!==Ke&&(r.clearStencil(Ke),Ie=Ke)},reset:function(){L=!1,W=null,ee=null,oe=null,ge=null,de=null,Be=null,_e=null,Ie=null}}}let n=new t,a=new i,o=new s,l={},c=new WeakMap,h={},p={},d={},u=new WeakMap,f=[],_=null,m=!1,g=null,y=null,M=null,x=null,w=null,E=null,v=null,b=new ke(0,0,0),P=0,C=!1,D=null,U=null,H=null,I=null,k=null,q=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,Q=0,j=r.getParameter(r.VERSION);j.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(j)[1]),X=Q>=1):j.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),X=Q>=2);let Y=null,te={},Oe=r.getParameter(r.SCISSOR_BOX),Ze=r.getParameter(r.VIEWPORT),K=new vt().fromArray(Oe),fe=new vt().fromArray(Ze);function Ce(L,W,ee,oe){let ge=new Uint8Array(4),de=r.createTexture();r.bindTexture(L,de),r.texParameteri(L,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(L,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Be=0;Be<ee;Be++)L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY?r.texImage3D(W,0,r.RGBA,1,1,oe,0,r.RGBA,r.UNSIGNED_BYTE,ge):r.texImage2D(W+Be,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ge);return de}let Ge={};Ge[r.TEXTURE_2D]=Ce(r.TEXTURE_2D,r.TEXTURE_2D,1),Ge[r.TEXTURE_CUBE_MAP]=Ce(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[r.TEXTURE_2D_ARRAY]=Ce(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ge[r.TEXTURE_3D]=Ce(r.TEXTURE_3D,r.TEXTURE_3D,1,1),n.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(r.DEPTH_TEST),a.setFunc(bn),we(!1),De(fu),he(r.CULL_FACE),ue(ks);function he(L){h[L]!==!0&&(r.enable(L),h[L]=!0)}function Pe(L){h[L]!==!1&&(r.disable(L),h[L]=!1)}function _t(L,W){return d[L]!==W?(r.bindFramebuffer(L,W),d[L]=W,L===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=W),L===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=W),!0):!1}function Ve(L,W){let ee=f,oe=!1;if(L){ee=u.get(W),ee===void 0&&(ee=[],u.set(W,ee));let ge=L.textures;if(ee.length!==ge.length||ee[0]!==r.COLOR_ATTACHMENT0){for(let de=0,Be=ge.length;de<Be;de++)ee[de]=r.COLOR_ATTACHMENT0+de;ee.length=ge.length,oe=!0}}else ee[0]!==r.BACK&&(ee[0]=r.BACK,oe=!0);oe&&r.drawBuffers(ee)}function Je(L){return _!==L?(r.useProgram(L),_=L,!0):!1}let ie={[Vs]:r.FUNC_ADD,[qp]:r.FUNC_SUBTRACT,[Yp]:r.FUNC_REVERSE_SUBTRACT};ie[Zp]=r.MIN,ie[Kp]=r.MAX;let le={[Jp]:r.ZERO,[$p]:r.ONE,[Qp]:r.SRC_COLOR,[_u]:r.SRC_ALPHA,[af]:r.SRC_ALPHA_SATURATE,[sf]:r.DST_COLOR,[tf]:r.DST_ALPHA,[ef]:r.ONE_MINUS_SRC_COLOR,[vu]:r.ONE_MINUS_SRC_ALPHA,[nf]:r.ONE_MINUS_DST_COLOR,[rf]:r.ONE_MINUS_DST_ALPHA,[of]:r.CONSTANT_COLOR,[lf]:r.ONE_MINUS_CONSTANT_COLOR,[cf]:r.CONSTANT_ALPHA,[hf]:r.ONE_MINUS_CONSTANT_ALPHA};function ue(L,W,ee,oe,ge,de,Be,_e,Ie,Ke){if(L===ks){m===!0&&(Pe(r.BLEND),m=!1);return}if(m===!1&&(he(r.BLEND),m=!0),L!==jp){if(L!==g||Ke!==C){if((y!==Vs||w!==Vs)&&(r.blendEquation(r.FUNC_ADD),y=Vs,w=Vs),Ke)switch(L){case jn:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ji:r.blendFunc(r.ONE,r.ONE);break;case mu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case gu:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:qe("WebGLState: Invalid blending: ",L);break}else switch(L){case jn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ji:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case mu:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gu:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",L);break}M=null,x=null,E=null,v=null,b.set(0,0,0),P=0,g=L,C=Ke}return}ge=ge||W,de=de||ee,Be=Be||oe,(W!==y||ge!==w)&&(r.blendEquationSeparate(ie[W],ie[ge]),y=W,w=ge),(ee!==M||oe!==x||de!==E||Be!==v)&&(r.blendFuncSeparate(le[ee],le[oe],le[de],le[Be]),M=ee,x=oe,E=de,v=Be),(_e.equals(b)===!1||Ie!==P)&&(r.blendColor(_e.r,_e.g,_e.b,Ie),b.copy(_e),P=Ie),g=L,C=!1}function be(L,W){L.side===Vt?Pe(r.CULL_FACE):he(r.CULL_FACE);let ee=L.side===di;W&&(ee=!ee),we(ee),L.blending===jn&&L.transparent===!1?ue(ks):ue(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),n.setMask(L.colorWrite);let oe=L.stencilWrite;o.setTest(oe),oe&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),it(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?he(r.SAMPLE_ALPHA_TO_COVERAGE):Pe(r.SAMPLE_ALPHA_TO_COVERAGE)}function we(L){D!==L&&(L?r.frontFace(r.CW):r.frontFace(r.CCW),D=L)}function De(L){L!==Vp?(he(r.CULL_FACE),L!==U&&(L===fu?r.cullFace(r.BACK):L===Wp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Pe(r.CULL_FACE),U=L}function et(L){L!==H&&(X&&r.lineWidth(L),H=L)}function it(L,W,ee){L?(he(r.POLYGON_OFFSET_FILL),(I!==W||k!==ee)&&(I=W,k=ee,a.getReversed()&&(W=-W,ee=-ee),r.polygonOffset(W,ee))):Pe(r.POLYGON_OFFSET_FILL)}function ct(L){L?he(r.SCISSOR_TEST):Pe(r.SCISSOR_TEST)}function dt(L){L===void 0&&(L=r.TEXTURE0+q-1),Y!==L&&(r.activeTexture(L),Y=L)}function Pt(L,W,ee){ee===void 0&&(Y===null?ee=r.TEXTURE0+q-1:ee=Y);let oe=te[ee];oe===void 0&&(oe={type:void 0,texture:void 0},te[ee]=oe),(oe.type!==L||oe.texture!==W)&&(Y!==ee&&(r.activeTexture(ee),Y=ee),r.bindTexture(L,W||Ge[L]),oe.type=L,oe.texture=W)}function O(){let L=te[Y];L!==void 0&&L.type!==void 0&&(r.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Rt(){try{r.compressedTexImage2D(...arguments)}catch(L){qe("WebGLState:",L)}}function Et(){try{r.compressedTexImage3D(...arguments)}catch(L){qe("WebGLState:",L)}}function wt(){try{r.texSubImage2D(...arguments)}catch(L){qe("WebGLState:",L)}}function pe(){try{r.texSubImage3D(...arguments)}catch(L){qe("WebGLState:",L)}}function qt(){try{r.compressedTexSubImage2D(...arguments)}catch(L){qe("WebGLState:",L)}}function We(){try{r.compressedTexSubImage3D(...arguments)}catch(L){qe("WebGLState:",L)}}function $e(){try{r.texStorage2D(...arguments)}catch(L){qe("WebGLState:",L)}}function A(){try{r.texStorage3D(...arguments)}catch(L){qe("WebGLState:",L)}}function S(){try{r.texImage2D(...arguments)}catch(L){qe("WebGLState:",L)}}function G(){try{r.texImage3D(...arguments)}catch(L){qe("WebGLState:",L)}}function re(L){return p[L]!==void 0?p[L]:r.getParameter(L)}function Z(L,W){p[L]!==W&&(r.pixelStorei(L,W),p[L]=W)}function ye(L){K.equals(L)===!1&&(r.scissor(L.x,L.y,L.z,L.w),K.copy(L))}function me(L){fe.equals(L)===!1&&(r.viewport(L.x,L.y,L.z,L.w),fe.copy(L))}function F(L,W){let ee=c.get(W);ee===void 0&&(ee=new WeakMap,c.set(W,ee));let oe=ee.get(L);oe===void 0&&(oe=r.getUniformBlockIndex(W,L.name),r.uniformBlockBinding(W,oe,oe),ee.set(L,oe))}function $(L,W,ee){let oe=c.get(W).get(L);l[oe]!==ee&&(r.bindBufferBase(r.UNIFORM_BUFFER,oe,ee),l[oe]=ee)}function Te(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},p={},Y=null,te={},d={},l={},u=new WeakMap,f=[],_=null,m=!1,g=null,y=null,M=null,x=null,w=null,E=null,v=null,b=new ke(0,0,0),P=0,C=!1,D=null,U=null,H=null,I=null,k=null,K.set(0,0,r.canvas.width,r.canvas.height),fe.set(0,0,r.canvas.width,r.canvas.height),n.reset(),a.reset(),o.reset()}return{buffers:{color:n,depth:a,stencil:o},enable:he,disable:Pe,bindFramebuffer:_t,drawBuffers:Ve,useProgram:Je,setBlending:ue,setMaterial:be,setFlipSided:we,setCullFace:De,setLineWidth:et,setPolygonOffset:it,setScissorTest:ct,activeTexture:dt,bindTexture:Pt,unbindTexture:O,compressedTexImage2D:Rt,compressedTexImage3D:Et,texImage2D:S,texImage3D:G,pixelStorei:Z,getParameter:re,updateUBOMapping:F,uniformBlockBinding:$,texStorage2D:$e,texStorage3D:A,texSubImage2D:wt,texSubImage3D:pe,compressedTexSubImage2D:qt,compressedTexSubImage3D:We,scissor:ye,viewport:me,reset:Te}}function Cx(r,e,t,i,s,n,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new J,h=new WeakMap,p=new Set,d,u=new WeakMap,f=new Set,_=new FinalizationRegistry(A=>f.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,S){return m?new OffscreenCanvas(A,S):ba("canvas")}function y(A,S,G){let re=1,Z=$e(A);if((Z.width>G||Z.height>G)&&(re=G/Math.max(Z.width,Z.height)),re<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ye=Math.floor(re*Z.width),me=Math.floor(re*Z.height);d===void 0&&(d=g(ye,me));let F=S?g(ye,me):d;return F.width=ye,F.height=me,F.getContext("2d").drawImage(A,0,0,ye,me),je("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+ye+"x"+me+")."),F}else return"data"in A&&je("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),A;return A}function M(A){return A.generateMipmaps}function x(A){r.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?r.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function E(A,S,G,re,Z,ye=!1){if(A!==null){if(r[A]!==void 0)return r[A];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let me;re&&(me=e.get("EXT_texture_norm16"),me||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let F=S;if(S===r.RED&&(G===r.FLOAT&&(F=r.R32F),G===r.HALF_FLOAT&&(F=r.R16F),G===r.UNSIGNED_BYTE&&(F=r.R8),G===r.UNSIGNED_SHORT&&me&&(F=me.R16_EXT),G===r.SHORT&&me&&(F=me.R16_SNORM_EXT)),S===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(F=r.R8UI),G===r.UNSIGNED_SHORT&&(F=r.R16UI),G===r.UNSIGNED_INT&&(F=r.R32UI),G===r.BYTE&&(F=r.R8I),G===r.SHORT&&(F=r.R16I),G===r.INT&&(F=r.R32I)),S===r.RG&&(G===r.FLOAT&&(F=r.RG32F),G===r.HALF_FLOAT&&(F=r.RG16F),G===r.UNSIGNED_BYTE&&(F=r.RG8),G===r.UNSIGNED_SHORT&&me&&(F=me.RG16_EXT),G===r.SHORT&&me&&(F=me.RG16_SNORM_EXT)),S===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(F=r.RG8UI),G===r.UNSIGNED_SHORT&&(F=r.RG16UI),G===r.UNSIGNED_INT&&(F=r.RG32UI),G===r.BYTE&&(F=r.RG8I),G===r.SHORT&&(F=r.RG16I),G===r.INT&&(F=r.RG32I)),S===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(F=r.RGB8UI),G===r.UNSIGNED_SHORT&&(F=r.RGB16UI),G===r.UNSIGNED_INT&&(F=r.RGB32UI),G===r.BYTE&&(F=r.RGB8I),G===r.SHORT&&(F=r.RGB16I),G===r.INT&&(F=r.RGB32I)),S===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(F=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(F=r.RGBA16UI),G===r.UNSIGNED_INT&&(F=r.RGBA32UI),G===r.BYTE&&(F=r.RGBA8I),G===r.SHORT&&(F=r.RGBA16I),G===r.INT&&(F=r.RGBA32I)),S===r.RGB&&(G===r.UNSIGNED_SHORT&&me&&(F=me.RGB16_EXT),G===r.SHORT&&me&&(F=me.RGB16_SNORM_EXT),G===r.UNSIGNED_INT_5_9_9_9_REV&&(F=r.RGB9_E5),G===r.UNSIGNED_INT_10F_11F_11F_REV&&(F=r.R11F_G11F_B10F)),S===r.RGBA){let $=ye?Sa:lt.getTransfer(Z);G===r.FLOAT&&(F=r.RGBA32F),G===r.HALF_FLOAT&&(F=r.RGBA16F),G===r.UNSIGNED_BYTE&&(F=$===Mt?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT&&me&&(F=me.RGBA16_EXT),G===r.SHORT&&me&&(F=me.RGBA16_SNORM_EXT),G===r.UNSIGNED_SHORT_4_4_4_4&&(F=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(F=r.RGB5_A1)}return(F===r.R16F||F===r.R32F||F===r.RG16F||F===r.RG32F||F===r.RGBA16F||F===r.RGBA32F)&&e.get("EXT_color_buffer_float"),F}function v(A,S){let G;return A?S===null||S===cr||S===Xs?G=r.DEPTH24_STENCIL8:S===Yi?G=r.DEPTH32F_STENCIL8:S===Yn&&(G=r.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===cr||S===Xs?G=r.DEPTH_COMPONENT24:S===Yi?G=r.DEPTH_COMPONENT32F:S===Yn&&(G=r.DEPTH_COMPONENT16),G}function b(A,S){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==ai&&A.minFilter!==Ri?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function P(A){let S=new WeakRef(A);i.get(A).__ref=S,f.add(S),_.register(A,S,S)}function C(A){let S=i.get(A).__ref;S!==void 0&&(f.delete(S),_.unregister(S))}function D(A){H(A.target)}function U(A){I(A.target)}function H(A){A.removeEventListener("dispose",D),C(A),q(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&p.delete(A)}function I(A){A.removeEventListener("dispose",U),C(A),Q(A)}function k(){for(let A of f){let S=A.deref();S!==void 0&&(S.isRenderTarget===!0?I(S):H(S))}f.clear(),p.clear()}function q(A){let S=i.get(A);if(S.__webglInit===void 0)return;let G=A.source,re=u.get(G);if(re){let Z=re[S.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&X(A),Object.keys(re).length===0&&u.delete(G)}i.remove(A)}function X(A){let S=i.get(A);r.deleteTexture(S.__webglTexture);let G=A.source,re=u.get(G);delete re[S.__cacheKey],a.memory.textures--}function Q(A){let S=i.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();let G=A.depthTexture;if(G&&G.renderTarget===A&&H(G),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let ye=0;ye<S.__webglFramebuffer[Z].length;ye++)r.deleteFramebuffer(S.__webglFramebuffer[Z][ye]);else r.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)r.deleteFramebuffer(S.__webglFramebuffer[Z]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let re=A.textures;for(let Z=0,ye=re.length;Z<ye;Z++){let me=i.get(re[Z]);me.__webglTexture&&(r.deleteTexture(me.__webglTexture),a.memory.textures--),i.remove(re[Z])}i.remove(A)}let j=0;function Y(){j=0}function te(){return j}function Oe(A){j=A}function Ze(){let A=j;return A>=s.maxTextures&&je("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,A}function K(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function fe(A,S){let G=i.get(A);if(A.isVideoTexture&&qt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){let re=A.image;if(re===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{be(G,A,S);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+S)}function Ce(A,S){let G=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){be(G,A,S);return}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+S)}function Ge(A,S){let G=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){be(G,A,S);return}t.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+S)}function he(A,S){let G=i.get(A);if(A.version>0&&G.__version!==A.version){we(G,A,S);return}t.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+S)}let Pe={[Tn]:r.REPEAT,[vr]:r.CLAMP_TO_EDGE,[Rl]:r.MIRRORED_REPEAT},_t={[ai]:r.NEAREST,[pf]:r.NEAREST_MIPMAP_NEAREST,[$a]:r.NEAREST_MIPMAP_LINEAR,[Ri]:r.LINEAR,[oc]:r.LINEAR_MIPMAP_NEAREST,[Wr]:r.LINEAR_MIPMAP_LINEAR},Ve={[_f]:r.NEVER,[Uu]:r.ALWAYS,[vf]:r.LESS,[Du]:r.LEQUAL,[yf]:r.EQUAL,[Nu]:r.GEQUAL,[xf]:r.GREATER,[Mf]:r.NOTEQUAL};function Je(A,S){if(S.type===Yi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Ri||S.magFilter===oc||S.magFilter===$a||S.magFilter===Wr||S.minFilter===Ri||S.minFilter===oc||S.minFilter===$a||S.minFilter===Wr)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(A,r.TEXTURE_WRAP_S,Pe[S.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,Pe[S.wrapT]),(A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY)&&r.texParameteri(A,r.TEXTURE_WRAP_R,Pe[S.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,_t[S.magFilter]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,_t[S.minFilter]),S.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,Ve[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ai||S.minFilter!==$a&&S.minFilter!==Wr||S.type===Yi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");r.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function ie(A,S){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",D),P(S));let re=S.source,Z=u.get(re);Z===void 0&&(Z={},u.set(re,Z));let ye=K(S);if(ye!==A.__cacheKey){Z[ye]===void 0&&(Z[ye]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Z[ye].usedTimes++;let me=Z[A.__cacheKey];me!==void 0&&(Z[A.__cacheKey].usedTimes--,me.usedTimes===0&&X(S)),A.__cacheKey=ye,A.__webglTexture=Z[ye].texture}return G}function le(A,S,G){return Math.floor(Math.floor(A/G)/S)}function ue(A,S,G,re){let Z=A.updateRanges;if(Z.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,S.width,S.height,G,re,S.data);else{Z.sort((Te,L)=>Te.start-L.start);let ye=0;for(let Te=1;Te<Z.length;Te++){let L=Z[ye],W=Z[Te],ee=L.start+L.count,oe=le(W.start,S.width,4),ge=le(L.start,S.width,4);W.start<=ee+1&&oe===ge&&le(W.start+W.count-1,S.width,4)===oe?L.count=Math.max(L.count,W.start+W.count-L.start):(++ye,Z[ye]=W)}Z.length=ye+1;let me=t.getParameter(r.UNPACK_ROW_LENGTH),F=t.getParameter(r.UNPACK_SKIP_PIXELS),$=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,S.width);for(let Te=0,L=Z.length;Te<L;Te++){let W=Z[Te],ee=Math.floor(W.start/4),oe=Math.ceil(W.count/4),ge=ee%S.width,de=Math.floor(ee/S.width),Be=oe;t.pixelStorei(r.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(r.UNPACK_SKIP_ROWS,de),t.texSubImage2D(r.TEXTURE_2D,0,ge,de,Be,1,G,re,S.data)}A.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,me),t.pixelStorei(r.UNPACK_SKIP_PIXELS,F),t.pixelStorei(r.UNPACK_SKIP_ROWS,$)}}function be(A,S,G){let re=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(re=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(re=r.TEXTURE_3D);let Z=ie(A,S),ye=S.source;t.bindTexture(re,A.__webglTexture,r.TEXTURE0+G);let me=i.get(ye);if(ye.version!==me.__version||Z===!0){if(t.activeTexture(r.TEXTURE0+G),!(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)){let _e=lt.getPrimaries(lt.workingColorSpace),Ie=S.colorSpace===jr?null:lt.getPrimaries(S.colorSpace),Ke=S.colorSpace===jr||_e===Ie?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}t.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment);let F=y(S.image,!1,s.maxTextureSize);F=We(S,F);let $=n.convert(S.format,S.colorSpace),Te=n.convert(S.type),L=E(S.internalFormat,$,Te,S.normalized,S.colorSpace,S.isVideoTexture);Je(re,S);let W,ee=S.mipmaps,oe=S.isVideoTexture!==!0,ge=me.__version===void 0||Z===!0,de=ye.dataReady,Be=b(S,F);if(S.isDepthTexture)L=v(S.format===Xr,S.type),ge&&(oe?t.texStorage2D(r.TEXTURE_2D,1,L,F.width,F.height):t.texImage2D(r.TEXTURE_2D,0,L,F.width,F.height,0,$,Te,null));else if(S.isDataTexture)if(ee.length>0){oe&&ge&&t.texStorage2D(r.TEXTURE_2D,Be,L,ee[0].width,ee[0].height);for(let _e=0,Ie=ee.length;_e<Ie;_e++)W=ee[_e],oe?de&&t.texSubImage2D(r.TEXTURE_2D,_e,0,0,W.width,W.height,$,Te,W.data):t.texImage2D(r.TEXTURE_2D,_e,L,W.width,W.height,0,$,Te,W.data);S.generateMipmaps=!1}else oe?(ge&&t.texStorage2D(r.TEXTURE_2D,Be,L,F.width,F.height),de&&ue(S,F,$,Te)):t.texImage2D(r.TEXTURE_2D,0,L,F.width,F.height,0,$,Te,F.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){oe&&ge&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Be,L,ee[0].width,ee[0].height,F.depth);for(let _e=0,Ie=ee.length;_e<Ie;_e++)if(W=ee[_e],S.format!==hr)if($!==null)if(oe){if(de)if(S.layerUpdates.size>0){let Ke=qu(W.width,W.height,S.format,S.type);for(let ht of S.layerUpdates){let Ae=W.data.subarray(ht*Ke/W.data.BYTES_PER_ELEMENT,(ht+1)*Ke/W.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,_e,0,0,ht,W.width,W.height,1,$,Ae)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,_e,0,0,0,W.width,W.height,F.depth,$,W.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,_e,L,W.width,W.height,F.depth,0,W.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?de&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,_e,0,0,0,W.width,W.height,F.depth,$,Te,W.data):t.texImage3D(r.TEXTURE_2D_ARRAY,_e,L,W.width,W.height,F.depth,0,$,Te,W.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{oe&&ge&&t.texStorage2D(r.TEXTURE_2D,Be,L,ee[0].width,ee[0].height);for(let _e=0,Ie=ee.length;_e<Ie;_e++)W=ee[_e],S.format!==hr?$!==null?oe?de&&t.compressedTexSubImage2D(r.TEXTURE_2D,_e,0,0,W.width,W.height,$,W.data):t.compressedTexImage2D(r.TEXTURE_2D,_e,L,W.width,W.height,0,W.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?de&&t.texSubImage2D(r.TEXTURE_2D,_e,0,0,W.width,W.height,$,Te,W.data):t.texImage2D(r.TEXTURE_2D,_e,L,W.width,W.height,0,$,Te,W.data)}else if(S.isDataArrayTexture)if(oe){if(ge&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Be,L,F.width,F.height,F.depth),de)if(S.layerUpdates.size>0){let _e=qu(F.width,F.height,S.format,S.type);for(let Ie of S.layerUpdates){let Ke=F.data.subarray(Ie*_e/F.data.BYTES_PER_ELEMENT,(Ie+1)*_e/F.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ie,F.width,F.height,1,$,Te,Ke)}S.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,$,Te,F.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,L,F.width,F.height,F.depth,0,$,Te,F.data);else if(S.isData3DTexture)oe?(ge&&t.texStorage3D(r.TEXTURE_3D,Be,L,F.width,F.height,F.depth),de&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,$,Te,F.data)):t.texImage3D(r.TEXTURE_3D,0,L,F.width,F.height,F.depth,0,$,Te,F.data);else if(S.isFramebufferTexture){if(ge)if(oe)t.texStorage2D(r.TEXTURE_2D,Be,L,F.width,F.height);else{let _e=F.width,Ie=F.height;for(let Ke=0;Ke<Be;Ke++)t.texImage2D(r.TEXTURE_2D,Ke,L,_e,Ie,0,$,Te,null),_e>>=1,Ie>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in r){let _e=r.canvas;if(_e.hasAttribute("layoutsubtree")||_e.setAttribute("layoutsubtree","true"),F.parentNode!==_e){_e.appendChild(F),p.add(S),_e.onpaint=Ie=>{let Ke=Ie.changedElements;for(let ht of p)Ke.includes(ht.image)&&(ht.needsUpdate=!0)},_e.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,F);else{let Ie=r.RGBA,Ke=r.RGBA,ht=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Ie,Ke,ht,F)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ee.length>0){if(oe&&ge){let _e=$e(ee[0]);t.texStorage2D(r.TEXTURE_2D,Be,L,_e.width,_e.height)}for(let _e=0,Ie=ee.length;_e<Ie;_e++)W=ee[_e],oe?de&&t.texSubImage2D(r.TEXTURE_2D,_e,0,0,$,Te,W):t.texImage2D(r.TEXTURE_2D,_e,L,$,Te,W);S.generateMipmaps=!1}else if(oe){if(ge){let _e=$e(F);t.texStorage2D(r.TEXTURE_2D,Be,L,_e.width,_e.height)}de&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,$,Te,F)}else t.texImage2D(r.TEXTURE_2D,0,L,$,Te,F);M(S)&&S.mipmapsAutoUpdate===!0&&x(re),me.__version=ye.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function we(A,S,G){if(S.image.length!==6)return;let re=ie(A,S),Z=S.source;t.bindTexture(r.TEXTURE_CUBE_MAP,A.__webglTexture,r.TEXTURE0+G);let ye=i.get(Z);if(Z.version!==ye.__version||re===!0){t.activeTexture(r.TEXTURE0+G);let me=lt.getPrimaries(lt.workingColorSpace),F=S.colorSpace===jr?null:lt.getPrimaries(S.colorSpace),$=S.colorSpace===jr||me===F?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let Te=S.isCompressedTexture||S.image[0].isCompressedTexture,L=S.image[0]&&S.image[0].isDataTexture,W=[];for(let Ae=0;Ae<6;Ae++)!Te&&!L?W[Ae]=y(S.image[Ae],!0,s.maxCubemapSize):W[Ae]=L?S.image[Ae].image:S.image[Ae],W[Ae]=We(S,W[Ae]);let ee=W[0],oe=n.convert(S.format,S.colorSpace),ge=n.convert(S.type),de=E(S.internalFormat,oe,ge,S.normalized,S.colorSpace),Be=S.isVideoTexture!==!0,_e=ye.__version===void 0||re===!0,Ie=Z.dataReady,Ke=b(S,ee);Je(r.TEXTURE_CUBE_MAP,S);let ht;if(S.isDepthTexture){if(de=v(S.format===Xr,S.type),_e)if(Be)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,de,ee.width,ee.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,de,ee.width,ee.height,0,oe,ge,null)}else if(Te){Be&&_e&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ke,de,ee.width,ee.height);for(let Ae=0;Ae<6;Ae++){ht=W[Ae].mipmaps;for(let Lt=0;Lt<ht.length;Lt++){let Ft=ht[Lt];S.format!==hr?oe!==null?Be?Ie&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Lt,0,0,Ft.width,Ft.height,oe,Ft.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Lt,de,Ft.width,Ft.height,0,Ft.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?Ie&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Lt,0,0,Ft.width,Ft.height,oe,ge,Ft.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Lt,de,Ft.width,Ft.height,0,oe,ge,Ft.data)}}}else{if(ht=S.mipmaps,Be&&_e){ht.length>0&&Ke++;let Ae=$e(W[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ke,de,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(L){Be?Ie&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,W[Ae].width,W[Ae].height,oe,ge,W[Ae].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,de,W[Ae].width,W[Ae].height,0,oe,ge,W[Ae].data);for(let Lt=0;Lt<ht.length;Lt++){let Ft=ht[Lt].image[Ae].image;Be?Ie&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Lt+1,0,0,Ft.width,Ft.height,oe,ge,Ft.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Lt+1,de,Ft.width,Ft.height,0,oe,ge,Ft.data)}}else{Be?Ie&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,oe,ge,W[Ae]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,de,oe,ge,W[Ae]);for(let Lt=0;Lt<ht.length;Lt++){let Ft=ht[Lt];Be?Ie&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Lt+1,0,0,oe,ge,Ft.image[Ae]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Lt+1,de,oe,ge,Ft.image[Ae])}}}M(S)&&S.mipmapsAutoUpdate===!0&&x(r.TEXTURE_CUBE_MAP),ye.__version=Z.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function De(A,S,G,re,Z,ye){let me=n.convert(G.format,G.colorSpace),F=n.convert(G.type),$=E(G.internalFormat,me,F,G.normalized,G.colorSpace),Te=i.get(S),L=i.get(G);if(L.__renderTarget=S,!Te.__hasExternalTextures){let W=Math.max(1,S.width>>ye),ee=Math.max(1,S.height>>ye);Z===r.TEXTURE_3D||Z===r.TEXTURE_2D_ARRAY?t.texImage3D(Z,ye,$,W,ee,S.depth,0,me,F,null):t.texImage2D(Z,ye,$,W,ee,0,me,F,null)}t.bindFramebuffer(r.FRAMEBUFFER,A),pe(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,re,Z,L.__webglTexture,0,wt(S)):(Z===r.TEXTURE_2D||Z>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,re,Z,L.__webglTexture,ye),t.bindFramebuffer(r.FRAMEBUFFER,null)}function et(A,S,G){if(r.bindRenderbuffer(r.RENDERBUFFER,A),S.depthBuffer){let re=S.depthTexture,Z=re&&re.isDepthTexture?re.type:null,ye=v(S.stencilBuffer,Z),me=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;pe(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,wt(S),ye,S.width,S.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,wt(S),ye,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,ye,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,me,r.RENDERBUFFER,A)}else{let re=S.textures;for(let Z=0;Z<re.length;Z++){let ye=re[Z],me=n.convert(ye.format,ye.colorSpace),F=n.convert(ye.type),$=E(ye.internalFormat,me,F,ye.normalized,ye.colorSpace);pe(S)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,wt(S),$,S.width,S.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,wt(S),$,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,$,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function it(A,S,G){let re=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=i.get(S.depthTexture);Z.__renderTarget=S;let ye=re?S.depthTexture.image[0]:S.depthTexture.image;(!Z.__webglTexture||ye.width!==S.width||ye.height!==S.height)&&(ye.width=S.width,ye.height=S.height,S.depthTexture.needsUpdate=!0),re?he(S.depthTexture,0):fe(S.depthTexture,0);let me=Z.__webglTexture,F=wt(S),$=re?r.TEXTURE_CUBE_MAP_POSITIVE_X+G:r.TEXTURE_2D,Te=S.depthTexture.format===Xr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(S.depthTexture.format===Br)pe(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Te,$,me,0,F):r.framebufferTexture2D(r.FRAMEBUFFER,Te,$,me,0);else if(S.depthTexture.format===Xr)pe(S)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Te,$,me,0,F):r.framebufferTexture2D(r.FRAMEBUFFER,Te,$,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ct(A){let S=i.get(A),G=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let re=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),re){let Z=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,re.removeEventListener("dispose",Z)};re.addEventListener("dispose",Z),S.__depthDisposeCallback=Z}S.__boundDepthTexture=re}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(G)for(let re=0;re<6;re++)it(S.__webglFramebuffer[re],A,re);else A.texture.mipmaps.length>0?it(S.__webglFramebuffer[0],A,0):it(S.__webglFramebuffer,A,0);else if(G){S.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[re]),S.__webglDepthbuffer[re]===void 0)S.__webglDepthbuffer[re]=r.createRenderbuffer(),et(S.__webglDepthbuffer[re],A,!1);else{let Z=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ye=S.__webglDepthbuffer[re];r.bindRenderbuffer(r.RENDERBUFFER,ye),r.framebufferRenderbuffer(r.FRAMEBUFFER,Z,r.RENDERBUFFER,ye)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),et(S.__webglDepthbuffer,A,!1);else{let re=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Z),r.framebufferRenderbuffer(r.FRAMEBUFFER,re,r.RENDERBUFFER,Z)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function dt(A,S,G){let re=i.get(A);S!==void 0&&De(re.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&ct(A)}function Pt(A){let S=A.texture,G=i.get(A),re=i.get(S);A.addEventListener("dispose",U),P(A);let Z=A.textures,ye=A.isWebGLCubeRenderTarget===!0,me=Z.length>1;if(me||(re.__webglTexture===void 0&&(re.__webglTexture=r.createTexture()),re.__version=S.version,a.memory.textures++),ye){G.__webglFramebuffer=[];for(let F=0;F<6;F++)if(S.mipmaps.length>0){G.__webglFramebuffer[F]=[];for(let $=0;$<S.mipmaps.length;$++)G.__webglFramebuffer[F][$]=r.createFramebuffer()}else G.__webglFramebuffer[F]=r.createFramebuffer()}else{if(S.mipmaps.length>0){G.__webglFramebuffer=[];for(let F=0;F<S.mipmaps.length;F++)G.__webglFramebuffer[F]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(me)for(let F=0,$=Z.length;F<$;F++){let Te=i.get(Z[F]);Te.__webglTexture===void 0&&(Te.__webglTexture=r.createTexture(),a.memory.textures++)}if(A.samples>0&&pe(A)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let F=0;F<Z.length;F++){let $=Z[F];G.__webglColorRenderbuffer[F]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[F]);let Te=n.convert($.format,$.colorSpace),L=n.convert($.type),W=E($.internalFormat,Te,L,$.normalized,$.colorSpace,A.isXRRenderTarget===!0),ee=wt(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,ee,W,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+F,r.RENDERBUFFER,G.__webglColorRenderbuffer[F])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),et(G.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ye){t.bindTexture(r.TEXTURE_CUBE_MAP,re.__webglTexture),Je(r.TEXTURE_CUBE_MAP,S);for(let F=0;F<6;F++)if(S.mipmaps.length>0)for(let $=0;$<S.mipmaps.length;$++)De(G.__webglFramebuffer[F][$],A,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+F,$);else De(G.__webglFramebuffer[F],A,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);M(S)?x(r.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(me){for(let F=0,$=Z.length;F<$;F++){let Te=Z[F],L=i.get(Te),W=r.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(W=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(W,L.__webglTexture),Je(W,Te),De(G.__webglFramebuffer,A,Te,r.COLOR_ATTACHMENT0+F,W,0),M(Te)&&x(W)}t.unbindTexture()}else{let F=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(F=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(F,re.__webglTexture),Je(F,S),S.mipmaps.length>0)for(let $=0;$<S.mipmaps.length;$++)De(G.__webglFramebuffer[$],A,S,r.COLOR_ATTACHMENT0,F,$);else De(G.__webglFramebuffer,A,S,r.COLOR_ATTACHMENT0,F,0);M(S)?x(F):S.mipmaps.length>0&&r.texParameteri(F,r.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&ct(A)}function O(A){let S=A.textures;for(let G=0,re=S.length;G<re;G++){let Z=S[G];if(M(Z)&&Z.mipmapsAutoUpdate===!0){let ye=w(A),me=i.get(Z).__webglTexture;t.bindTexture(ye,me),x(ye),t.unbindTexture()}}}let Rt=[];function Et(A){if(A.samples>0){if(pe(A)===!1){let S=A.textures,G=A.width,re=A.height,Z=r.COLOR_BUFFER_BIT,ye=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,me=i.get(A),F=S.length>1;if(F)for(let $=0;$<S.length;$++)t.bindFramebuffer(r.FRAMEBUFFER,me.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,me.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let $=0;$<S.length;$++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Z|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Z|=r.STENCIL_BUFFER_BIT)),F){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,me.__webglColorRenderbuffer[$]);let Te=i.get(S[$]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Te,0)}r.blitFramebuffer(0,0,G,re,0,0,G,re,Z,r.NEAREST),l===!0&&(Rt.length=0,Rt.push(r.COLOR_ATTACHMENT0+$),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Rt.push(ye),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Rt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),F)for(let $=0;$<S.length;$++){t.bindFramebuffer(r.FRAMEBUFFER,me.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.RENDERBUFFER,me.__webglColorRenderbuffer[$]);let Te=i.get(S[$]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,me.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.TEXTURE_2D,Te,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let S=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function wt(A){return Math.min(s.maxSamples,A.samples)}function pe(A){let S=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function qt(A){let S=a.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function We(A,S){let G=A.colorSpace,re=A.format,Z=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==Ma&&G!==jr&&(lt.getTransfer(G)===Mt?(re!==hr||Z!==Di)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",G)),S}function $e(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ze,this.resetTextureUnits=Y,this.getTextureUnits=te,this.setTextureUnits=Oe,this.setTexture2D=fe,this.setTexture2DArray=Ce,this.setTexture3D=Ge,this.setTextureCube=he,this.rebindTextures=dt,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=De,this.useMultisampledRTT=pe,this.dispose=k}function Px(r,e){function t(i,s=jr){let n,a=lt.getTransfer(s);if(i===Di)return r.UNSIGNED_BYTE;if(i===cc)return r.UNSIGNED_SHORT_4_4_4_4;if(i===hc)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Cu)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Pu)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Au)return r.BYTE;if(i===Ru)return r.SHORT;if(i===Yn)return r.UNSIGNED_SHORT;if(i===lc)return r.INT;if(i===cr)return r.UNSIGNED_INT;if(i===Yi)return r.FLOAT;if(i===Ii)return r.HALF_FLOAT;if(i===Lu)return r.ALPHA;if(i===Iu)return r.RGB;if(i===hr)return r.RGBA;if(i===Br)return r.DEPTH_COMPONENT;if(i===Xr)return r.DEPTH_STENCIL;if(i===uc)return r.RED;if(i===dc)return r.RED_INTEGER;if(i===_s)return r.RG;if(i===pc)return r.RG_INTEGER;if(i===fc)return r.RGBA_INTEGER;if(i===Qa||i===eo||i===to||i===io)if(a===Mt)if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(i===Qa)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===eo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===to)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===io)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=e.get("WEBGL_compressed_texture_s3tc"),n!==null){if(i===Qa)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===eo)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===to)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===io)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===mc||i===gc||i===_c||i===vc)if(n=e.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(i===mc)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gc)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_c)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vc)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yc||i===xc||i===Mc||i===Sc||i===bc||i===ro||i===Tc)if(n=e.get("WEBGL_compressed_texture_etc"),n!==null){if(i===yc||i===xc)return a===Mt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(i===Mc)return a===Mt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(i===Sc)return n.COMPRESSED_R11_EAC;if(i===bc)return n.COMPRESSED_SIGNED_R11_EAC;if(i===ro)return n.COMPRESSED_RG11_EAC;if(i===Tc)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ec||i===wc||i===Ac||i===Rc||i===Cc||i===Pc||i===Lc||i===Ic||i===Dc||i===Nc||i===Uc||i===Oc||i===Fc||i===Bc)if(n=e.get("WEBGL_compressed_texture_astc"),n!==null){if(i===Ec)return a===Mt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wc)return a===Mt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ac)return a===Mt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rc)return a===Mt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cc)return a===Mt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pc)return a===Mt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Lc)return a===Mt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ic)return a===Mt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dc)return a===Mt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nc)return a===Mt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Uc)return a===Mt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Oc)return a===Mt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fc)return a===Mt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bc)return a===Mt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zc||i===Gc||i===Hc)if(n=e.get("EXT_texture_compression_bptc"),n!==null){if(i===zc)return a===Mt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gc)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hc)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kc||i===Vc||i===so||i===Wc)if(n=e.get("EXT_texture_compression_rgtc"),n!==null){if(i===kc)return n.COMPRESSED_RED_RGTC1_EXT;if(i===Vc)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===so)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wc)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xs?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}var Lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ix=`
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

}`,id=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ua(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Li({vertexShader:Lx,fragmentShader:Ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new Pi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rd=class extends or{constructor(e,t){super();let i=this,s=null,n=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,d=null,u=null,f=null,_=typeof XRWebGLBinding<"u",m=new id,g={},y=t.getContextAttributes(),M=null,x=null,w=[],E=[],v=new J,b=null,P=null,C=new _i;C.viewport=new vt;let D=new _i;D.viewport=new vt;let U=[C,D],H=new sc,I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let fe=w[K];return fe===void 0&&(fe=new Pn,w[K]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(K){let fe=w[K];return fe===void 0&&(fe=new Pn,w[K]=fe),fe.getGripSpace()},this.getHand=function(K){let fe=w[K];return fe===void 0&&(fe=new Pn,w[K]=fe),fe.getHandSpace()};function q(K){let fe=E.indexOf(K.inputSource);if(fe===-1)return;let Ce=w[fe];Ce!==void 0&&(Ce.update(K.inputSource,K.frame,c||a),Ce.dispatchEvent({type:K.type,data:K.inputSource}))}function X(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",Q);for(let K=0;K<w.length;K++){let fe=E[K];fe!==null&&(E[K]=null,w[K].disconnect(fe))}I=null,k=null,m.reset();for(let K in g)delete g[K];if(e.setRenderTarget(M),u=null,d=null,p=null,s=null,x=null,Ze.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(v.width,v.height,!1),P!==null){let K=P.camera;K.fov=P.fov,K.zoom=P.zoom,K.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){n=K,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",X),s.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Ce=null,Ge=null;y.depth&&(Ge=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=y.stencil?Xr:Br,Ce=y.stencil?Xs:cr);let he={colorFormat:t.RGBA8,depthFormat:Ge,scaleFactor:n};p=this.getBinding(),d=p.createProjectionLayer(he),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Ci(d.textureWidth,d.textureHeight,{format:hr,type:Di,depthTexture:new kr(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let fe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:n};u=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new Ci(u.framebufferWidth,u.framebufferHeight,{format:hr,type:Di,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ze.setContext(s),Ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(K){for(let fe=0;fe<K.removed.length;fe++){let Ce=K.removed[fe],Ge=E.indexOf(Ce);Ge>=0&&(E[Ge]=null,w[Ge].disconnect(Ce))}for(let fe=0;fe<K.added.length;fe++){let Ce=K.added[fe],Ge=E.indexOf(Ce);if(Ge===-1){for(let Pe=0;Pe<w.length;Pe++)if(Pe>=E.length){E.push(Ce),Ge=Pe;break}else if(E[Pe]===null){E[Pe]=Ce,Ge=Pe;break}if(Ge===-1)break}let he=w[Ge];he&&he.connect(Ce)}}function j(K,fe){fe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(fe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let fe=K.near,Ce=K.far;m.texture!==null&&(m.depthNear>0&&(fe=m.depthNear),m.depthFar>0&&(Ce=m.depthFar)),H.near=D.near=C.near=fe,H.far=D.far=C.far=Ce,(I!==H.near||k!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),I=H.near,k=H.far),H.layers.mask=K.layers.mask|6,C.layers.mask=H.layers.mask&-5,D.layers.mask=H.layers.mask&-3;let Ge=K.parent,he=H.cameras;j(H,Ge);for(let Pe=0;Pe<he.length;Pe++)j(he[Pe],Ge);H.projectionMatrix.copy(C.projectionMatrix),H.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&K.isPerspectiveCamera&&(P={camera:K,fov:K.fov,zoom:K.zoom}),Y(K,H,Ge)};function Y(K,fe,Ce){Ce===null?K.matrix.copy(fe.matrixWorld):(K.matrix.copy(Ce.matrixWorld),K.matrix.invert(),K.matrix.multiply(fe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(fe.projectionMatrix),K.projectionMatrixInverse.copy(fe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=An*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(K){return g[K]};let te=null;function Oe(K,fe){if(h=fe.getViewerPose(c||a),f=fe,h!==null){let Ce=h.views;u!==null&&(e.setRenderTargetFramebuffer(x,u.framebuffer),e.setRenderTarget(x));let Ge=!1;Ce.length!==H.cameras.length&&(H.cameras.length=0,Ge=!0);for(let Pe=0;Pe<Ce.length;Pe++){let _t=Ce[Pe],Ve=null;if(u!==null)Ve=u.getViewport(_t);else{let ie=p.getViewSubImage(d,_t);Ve=ie.viewport,Pe===0&&(e.setRenderTargetTextures(x,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(x))}let Je=U[Pe];Je===void 0&&(Je=new _i,Je.layers.enable(Pe),Je.viewport=new vt,U[Pe]=Je),Je.matrix.fromArray(_t.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(_t.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),Pe===0&&(H.matrix.copy(Je.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Ge===!0&&H.cameras.push(Je)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){p=i.getBinding();let Pe=p.getDepthInformation(Ce[0]);Pe&&Pe.isValid&&Pe.texture&&m.init(Pe,s.renderState)}if(he&&he.includes("camera-access")&&_){e.state.unbindTexture(),p=i.getBinding();for(let Pe=0;Pe<Ce.length;Pe++){let _t=Ce[Pe].camera;if(_t){let Ve=g[_t];Ve||(Ve=new Ua,g[_t]=Ve);let Je=p.getCameraImage(_t);Ve.sourceTexture=Je}}}}for(let Ce=0;Ce<w.length;Ce++){let Ge=E[Ce],he=w[Ce];Ge!==null&&he!==void 0&&he.update(Ge,fe,c||a)}te&&te(K,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),f=null}let Ze=new tm;Ze.setAnimationLoop(Oe),this.setAnimationLoop=function(K){te=K},this.dispose=function(){}}},Dx=new Qe,um=new tt;um.set(-1,0,0,0,1,0,0,0,1);function Nx(r,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Wu(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,M,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?n(m,g):g.isMeshLambertMaterial?(n(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(n(m,g),p(m,g)):g.isMeshPhongMaterial?(n(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(n(m,g),d(m,g),g.isMeshPhysicalMaterial&&u(m,g,x)):g.isMeshMatcapMaterial?(n(m,g),f(m,g)):g.isMeshDepthMaterial?n(m,g):g.isMeshDistanceMaterial?(n(m,g),_(m,g)):g.isMeshNormalMaterial?n(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function n(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===di&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===di&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),M=y.envMap,x=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Dx.makeRotationFromEuler(x)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(um),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function p(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===di&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ux(r,e,t,i){let s={},n={};function a(y,M){let x=M.program;i.uniformBlockBinding(y,x,s[y.id])}function o(y,M){let x=s[y.id];x===void 0&&(f(y),x=l(y),s[y.id]=x,y.addEventListener("dispose",m));let w=M.program;i.updateUBOMapping(y,w);let E=e.render.frame;n[y.id]!==E&&(c(y),n[y.id]=E)}function l(y){let M=r.createBuffer(),x=y.__size,w=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,M),r.bufferData(r.UNIFORM_BUFFER,x,w),r.bindBuffer(r.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],x=y.uniforms,w=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let E=0,v=x.length;E<v;E++){let b=x[E];if(Array.isArray(b))for(let P=0,C=b.length;P<C;P++)h(b[P],E,P,w);else h(b,E,0,w)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(y,M,x,w){if(d(y,M,x,w)===!0){let E=y.__offset,v=y.value;if(Array.isArray(v)){let b=0;for(let P=0;P<v.length;P++){let C=v[P],D=_(C,!0);p(C,y.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,y.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,E,y.__data)}}function p(y,M,x){typeof y=="number"||typeof y=="boolean"?M[x]=y:y.isMatrix3?(M[x]=y.elements[0],M[x+1]=y.elements[1],M[x+2]=y.elements[2],M[x+3]=0,M[x+4]=y.elements[3],M[x+5]=y.elements[4],M[x+6]=y.elements[5],M[x+7]=0,M[x+8]=y.elements[6],M[x+9]=y.elements[7],M[x+10]=y.elements[8],M[x+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-x),x):y.toArray(M,x)}function d(y,M,x,w){let E=y.value,v=M+"_"+x;if(Array.isArray(E)){w[v]===void 0&&(w[v]=[]);let b=w[v],P=!1;for(let C=0;C<E.length;C++)u(E[C],b,C)===!0&&(P=!0);return P}return u(E,w,v)}function u(y,M,x){if(M[x]===void 0)return typeof y=="number"||typeof y=="boolean"?M[x]=y:ArrayBuffer.isView(y)?M[x]=y.slice():M[x]=y.clone(),!0;{let w=M[x];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return M[x]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function f(y){let M=y.uniforms,x=0,w=16;for(let v=0,b=M.length;v<b;v++){let P=Array.isArray(M[v])?M[v]:[M[v]];for(let C=0,D=P.length;C<D;C++){let U=P[C],H=Array.isArray(U.value)?U.value:[U.value],I=Array.isArray(M[v])||Array.isArray(U.value),k=x;for(let X=0,Q=H.length;X<Q;X++){let j=H[X],Y=_(j,I),te=x%w,Oe=te%Y.boundary,Ze=te+Oe;x+=Oe,Ze!==0&&w-Ze<Y.storage&&(x+=w-Ze),X===0&&(k=x),x+=Y.storage}let q=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new q((x-k)/Float32Array.BYTES_PER_ELEMENT),U.__offset=k}}let E=x%w;return E>0&&(x+=w-E),y.__size=x,y.__cache={},this}function _(y,M){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=16,x.storage=48):y.isMatrix4?(x.boundary=16,x.storage=64):y.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(x.boundary=16,x.storage=y.byteLength):je("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(y){let M=y.target;M.removeEventListener("dispose",m),r.deleteBuffer(s[M.id]),delete s[M.id],delete n[M.id]}function g(){for(let y in s)r.deleteBuffer(s[y]);s={},n={}}return{bind:a,update:o,dispose:g}}var Ox=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Tr=null;function Fx(){return Tr===null&&(Tr=new Pa(Ox,16,16,_s,Ii),Tr.name="DFG_LUT",Tr.minFilter=Ri,Tr.magFilter=Ri,Tr.wrapS=vr,Tr.wrapT=vr,Tr.generateMipmaps=!1,Tr.needsUpdate=!0),Tr}var Kc=class{constructor(e={}){let{canvas:t=Sf(),context:i=null,depth:s=!0,stencil:n=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Di}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let _=u,m=new Set([fc,pc,dc]),g=new Set([Di,cr,Yn,Xs,cc,hc]),y=new Uint32Array(4),M=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},w=null,E=null,v=[],b=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,U=null,H=null,I=null,k=null;this._outputColorSpace=wi;let q=0,X=0,Q=null,j=-1,Y=null,te=new vt,Oe=new vt,Ze=null,K=new ke(0),fe=0,Ce=t.width,Ge=t.height,he=1,Pe=null,_t=null,Ve=new vt(0,0,Ce,Ge),Je=new vt(0,0,Ce,Ge),ie=!1,le=new Hr,ue=new La,be=!1,we=!1,De=new Qe,et=new R,it=new vt,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function Pt(){return Q===null?he:1}let O=i;function Rt(T,N){return t.getContext(T,N)}let Et,wt,pe,qt,We,$e,A,S,G,re,Z,ye,me,F,$,Te,L,W,ee,oe,ge,de,Be;try{let T={alpha:!0,depth:s,stencil:n,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",ht,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),O===null){let N="webgl2";if(O=Rt(N,T),O===null)throw Rt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_e()}catch(T){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),qe("WebGLRenderer: "+T.message),T}function _e(){Et=new Y1(O),Et.init(),ge=new Px(O,Et),wt=new F1(O,Et,e,ge),pe=new Rx(O,Et),wt.reversedDepthBuffer&&d&&pe.buffers.depth.setReversed(!0),H=O.createFramebuffer(),I=O.createFramebuffer(),k=O.createFramebuffer(),qt=new J1(O),We=new fx,$e=new Cx(O,Et,pe,We,wt,ge,qt),A=new q1(C),S=new Q0(O),de=new U1(O,S),G=new Z1(O,S,qt,de),re=new Q1(O,G,S,de,qt),W=new $1(O,wt,$e),$=new B1(We),Z=new px(C,A,Et,wt,de,$),ye=new Nx(C,We),me=new gx,F=new Sx(Et),L=new N1(C,A,pe,re,f,l),Te=new Ax(C,re,wt),Be=new Ux(O,qt,wt,pe),ee=new O1(O,Et,qt),oe=new K1(O,Et,qt),qt.programs=Z.programs,C.capabilities=wt,C.extensions=Et,C.properties=We,C.renderLists=me,C.shadowMap=Te,C.state=pe,C.info=qt}_!==Di&&(P=new ty(_,t.width,t.height,o,s,n));let Ie=new rd(C,O);this.xr=Ie,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=Et.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Et.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(T){T!==void 0&&(he=T,this.setSize(Ce,Ge,!1))},this.getSize=function(T){return T.set(Ce,Ge)},this.setSize=function(T,N,V=!0){if(Ie.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=T,Ge=N,t.width=Math.floor(T*he),t.height=Math.floor(N*he),V===!0&&(t.style.width=T+"px",t.style.height=N+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(Ce*he,Ge*he).floor()},this.setDrawingBufferSize=function(T,N,V){Ce=T,Ge=N,he=V,t.width=Math.floor(T*V),t.height=Math.floor(N*V),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(_===Di){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(te)},this.getViewport=function(T){return T.copy(Ve)},this.setViewport=function(T,N,V,z){T.isVector4?Ve.set(T.x,T.y,T.z,T.w):Ve.set(T,N,V,z),pe.viewport(te.copy(Ve).multiplyScalar(Pt()).round())},this.getScissor=function(T){return T.copy(Je)},this.setScissor=function(T,N,V,z){T.isVector4?Je.set(T.x,T.y,T.z,T.w):Je.set(T,N,V,z),pe.scissor(Oe.copy(Je).multiplyScalar(Pt()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(T){pe.setScissorTest(ie=T)},this.setOpaqueSort=function(T){Pe=T},this.setTransparentSort=function(T){_t=T},this.getClearColor=function(T){return T.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,V=!0){let z=0;if(T){let B=!1;if(Q!==null){let ae=Q.texture.format;B=m.has(ae)}if(B){let ae=Q.texture.type,xe=g.has(ae),ve=L.getClearColor(),Re=L.getClearAlpha(),He=ve.r,ot=ve.g,pt=ve.b;xe?(y[0]=He,y[1]=ot,y[2]=pt,y[3]=Re,O.clearBufferuiv(O.COLOR,0,y)):(M[0]=He,M[1]=ot,M[2]=pt,M[3]=Re,O.clearBufferiv(O.COLOR,0,M))}else z|=O.COLOR_BUFFER_BIT}N&&(z|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(z|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&O.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",ht,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),L.dispose(),me.dispose(),F.dispose(),$e.dispose(),We.dispose(),A.dispose(),re.dispose(),G.dispose(),de.dispose(),Be.dispose(),Z.dispose(),Ie.dispose(),Ie.removeEventListener("sessionstart",qd),Ie.removeEventListener("sessionend",Yd),As.stop()};function Ke(T){T.preventDefault(),Ta("WebGLRenderer: Context Lost."),D=!0}function ht(){Ta("WebGLRenderer: Context Restored."),D=!1;let T=qt.autoReset,N=Te.enabled,V=Te.autoUpdate,z=Te.needsUpdate,B=Te.type;_e(),qt.autoReset=T,Te.enabled=N,Te.autoUpdate=V,Te.needsUpdate=z,Te.type=B}function Ae(T){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Lt(T){let N=T.target;N.removeEventListener("dispose",Lt),Ft(N)}function Ft(T){yg(T),We.remove(T)}function yg(T){let N=We.get(T).programs;N!==void 0&&(N.forEach(function(V){Z.releaseProgram(V)}),T.isShaderMaterial&&Z.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,V,z,B,ae){N===null&&(N=ct);let xe=B.isMesh&&B.matrixWorld.determinantAffine()<0,ve=Sg(T,N,V,z,B);pe.setMaterial(z,xe);let Re=V.index,He=1;if(z.wireframe===!0){if(Re=G.getWireframeAttribute(V),Re===void 0)return;He=2}let ot=V.drawRange,pt=V.attributes.position,Le=ot.start*He,xt=(ot.start+ot.count)*He;ae!==null&&(Le=Math.max(Le,ae.start*He),xt=Math.min(xt,(ae.start+ae.count)*He)),Re!==null?(Le=Math.max(Le,0),xt=Math.min(xt,Re.count)):pt!=null&&(Le=Math.max(Le,0),xt=Math.min(xt,pt.count));let Kt=xt-Le;if(Kt<0||Kt===1/0)return;de.setup(B,z,ve,V,Re);let At,Ct=ee;if(Re!==null&&(At=S.get(Re),Ct=oe,Ct.setIndex(At)),B.isMesh)z.wireframe===!0?(pe.setLineWidth(z.wireframeLinewidth*Pt()),Ct.setMode(O.LINES)):Ct.setMode(O.TRIANGLES);else if(B.isLine){let Wt=z.linewidth;Wt===void 0&&(Wt=1),pe.setLineWidth(Wt*Pt()),B.isLineSegments?Ct.setMode(O.LINES):B.isLineLoop?Ct.setMode(O.LINE_LOOP):Ct.setMode(O.LINE_STRIP)}else B.isPoints?Ct.setMode(O.POINTS):B.isSprite&&Ct.setMode(O.TRIANGLES);if(B.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))Ct.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Wt=B._multiDrawStarts,Fe=B._multiDrawCounts,bi=B._multiDrawCount,Rs=Re?S.get(Re).bytesPerElement:1,Cs=We.get(z).currentProgram.getUniforms();for(let fi=0;fi<bi;fi++)Cs.setValue(O,"_gl_DrawID",fi),Ct.render(Wt[fi]/Rs,Fe[fi])}else if(B.isInstancedMesh)Ct.renderInstances(Le,Kt,B.count);else if(V.isInstancedBufferGeometry){let Wt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Fe=Math.min(V.instanceCount,Wt);Ct.renderInstances(Le,Kt,Fe)}else Ct.render(Le,Kt)};function jd(T,N,V,z){U!==null&&T.isNodeMaterial&&U.setObject(z,T),be===!0&&$.setState(T,V,!1),T.transparent===!0&&T.side===Vt&&T.forceSinglePass===!1?(T.side=di,T.needsUpdate=!0,na(T,N,z),T.side=gs,T.needsUpdate=!0,na(T,N,z),T.side=Vt):na(T,N,z)}this.compile=function(T,N,V=null){V===null&&(V=T),U!==null&&U.renderStart(T,N,V),E=F.get(V),E.init(N),b.push(E),V.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(E.pushLight(B),B.castShadow&&E.pushShadow(B))}),T!==V&&T.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(E.pushLight(B),B.castShadow&&E.pushShadow(B))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),we=this.localClippingEnabled,be=$.init(this.clippingPlanes,we),be===!0&&$.setGlobalState(this.clippingPlanes,N),U!==null&&Te.render(E.state.shadowsArray,V,N);let z=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ae=B.material;if(ae)if(Array.isArray(ae))for(let xe=0;xe<ae.length;xe++){let ve=ae[xe];jd(ve,V,N,B),z.add(ve)}else jd(ae,V,N,B),z.add(ae)}),E=b.pop(),U!==null&&U.renderEnd(),z},this.compileAsync=function(T,N,V=null){let z=this.compile(T,N,V);return new Promise(B=>{function ae(){if(z.forEach(function(xe){let ve=We.get(xe).currentProgram;(ve===void 0||ve.isReady())&&z.delete(xe)}),z.size===0){B(T);return}setTimeout(ae,10)}Et.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Ah=null;function xg(T){Ah&&Ah(T)}function qd(){As.stop()}function Yd(){As.start()}let As=new tm;As.setAnimationLoop(xg),typeof self<"u"&&As.setContext(self),this.setAnimationLoop=function(T){Ah=T,Ie.setAnimationLoop(T),T===null?As.stop():As.start()},Ie.addEventListener("sessionstart",qd),Ie.addEventListener("sessionend",Yd),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(T,N);let V=Ie.enabled===!0&&Ie.isPresenting===!0,z=P!==null&&(Q===null||V)&&P.begin(C,Q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Ie.enabled===!0&&Ie.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Ie.cameraAutoUpdate===!0&&Ie.updateCamera(N),N=Ie.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,N,Q),E=F.get(T,b.length),E.init(N),E.state.textureUnits=$e.getTextureUnits(),b.push(E),De.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ue.setFromArrayCamera(N):le.setFromProjectionMatrix(De,Vi,N.reversedDepth),we=this.localClippingEnabled,be=$.init(this.clippingPlanes,we),w=me.get(T,v.length),w.init(),v.push(w),this.info.render.frame++,Ie.enabled===!0&&Ie.isPresenting===!0){let ae=C.xr.getDepthSensingMesh();ae!==null&&Rh(ae,N,-1/0,C.sortObjects)}Rh(T,N,0,C.sortObjects),w.finish(),U!==null&&U.updateLights(E.state.lightsArray),C.sortObjects===!0&&w.sort(Pe,_t),dt=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,dt&&L.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),be===!0&&$.beginShadows();let B=E.state.shadowsArray;if(Te.render(B,T,N),be===!0&&$.endShadows(),(z&&P.hasRenderPass())===!1){let ae=w.opaque,xe=w.transmissive;if(E.setupLights(),N.isArrayCamera){let ve=N.cameras;if(xe.length>0)for(let Re=0,He=ve.length;Re<He;Re++){let ot=ve[Re];Kd(ae,xe,T,ot)}dt&&L.render(T);for(let Re=0,He=ve.length;Re<He;Re++){let ot=ve[Re];Zd(w,T,ot,ot.viewport)}}else xe.length>0&&Kd(ae,xe,T,N),dt&&L.render(T),Zd(w,T,N)}Q!==null&&X===0&&($e.updateMultisampleRenderTarget(Q),$e.updateRenderTargetMipmap(Q)),z&&P.end(C),T.isScene===!0&&T.onAfterRender(C,T,N),de.resetDefaultState(),j=-1,Y=null,b.pop(),b.length>0?(E=b[b.length-1],$e.setTextureUnits(E.state.textureUnits),be===!0&&$.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,U!==null&&U.renderEnd()};function Rh(T,N,V,z){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){let ae=N.isArrayCamera?ue:le;if(!T.frustumCulled||T.intersectsFrustum(ae)){z&&it.setFromMatrixPosition(T.matrixWorld).applyMatrix4(De);let xe=re.update(T),ve=T.material;ve.visible&&w.push(T,xe,ve,V,it.z,null,N)}}else if(T.isMesh||T.isLine||T.isPoints){let ae=N.isArrayCamera?ue:le;if(!T.frustumCulled||T.intersectsFrustum(ae)){let xe=re.update(T),ve=T.material;if(z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),it.copy(T.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),it.copy(xe.boundingSphere.center)),it.applyMatrix4(T.matrixWorld).applyMatrix4(De)),Array.isArray(ve)){let Re=xe.groups;for(let He=0,ot=Re.length;He<ot;He++){let pt=Re[He],Le=ve[pt.materialIndex];Le&&Le.visible&&w.push(T,xe,Le,V,it.z,pt,N)}}else ve.visible&&w.push(T,xe,ve,V,it.z,null,N)}}}let B=T.children;for(let ae=0,xe=B.length;ae<xe;ae++)Rh(B[ae],N,V,z)}function Zd(T,N,V,z){let{opaque:B,transmissive:ae,transparent:xe}=T;E.setupLightsView(V),be===!0&&$.setGlobalState(C.clippingPlanes,V),z&&pe.viewport(te.copy(z)),B.length>0&&Go(B,N,V),ae.length>0&&Go(ae,N,V),xe.length>0&&Go(xe,N,V),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Kd(T,N,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[z.id]===void 0){let pt=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[z.id]=new Ci(1,1,{generateMipmaps:!0,type:pt?Ii:Di,minFilter:Wr,samples:Math.max(4,wt.samples),stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let B=E.state.transmissionRenderTarget[z.id],ae=z.viewport||te;B.setSize(ae.z*C.transmissionResolutionScale,ae.w*C.transmissionResolutionScale);let xe=C.getRenderTarget(),ve=C.getActiveCubeFace(),Re=C.getActiveMipmapLevel();C.setRenderTarget(B),C.getClearColor(K),fe=C.getClearAlpha(),fe<1&&C.setClearColor(16777215,.5),C.clear(),dt&&L.render(V);let He=C.toneMapping;C.toneMapping=qi;let ot=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),E.setupLightsView(z),be===!0&&$.setGlobalState(C.clippingPlanes,z),Go(T,V,z),$e.updateMultisampleRenderTarget(B),$e.updateRenderTargetMipmap(B),Et.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let Le=0,xt=N.length;Le<xt;Le++){let Kt=N[Le],{object:At,geometry:Ct,material:Wt,group:Fe}=Kt;if(Wt.side===Vt&&At.layers.test(z.layers)){let bi=Wt.side;Wt.side=di,Wt.needsUpdate=!0,Jd(At,V,z,Ct,Wt,Fe),Wt.side=bi,Wt.needsUpdate=!0,pt=!0}}pt===!0&&($e.updateMultisampleRenderTarget(B),$e.updateRenderTargetMipmap(B))}C.setRenderTarget(xe,ve,Re),C.setClearColor(K,fe),ot!==void 0&&(z.viewport=ot),C.toneMapping=He}function Go(T,N,V){let z=N.isScene===!0?N.overrideMaterial:null;for(let B=0,ae=T.length;B<ae;B++){let xe=T[B],{object:ve,geometry:Re,group:He}=xe,ot=xe.material;ot.allowOverride===!0&&z!==null&&(ot=z),ve.layers.test(V.layers)&&Jd(ve,N,V,Re,ot,He)}}function Jd(T,N,V,z,B,ae){U!==null&&B.isNodeMaterial&&U.setObject(T,B),T.onBeforeRender(C,N,V,z,B,ae),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(C,N,V,z,T,ae),B.transparent===!0&&B.side===Vt&&B.forceSinglePass===!1?(B.side=di,B.needsUpdate=!0,C.renderBufferDirect(V,N,z,B,T,ae),B.side=gs,B.needsUpdate=!0,C.renderBufferDirect(V,N,z,B,T,ae),B.side=Vt):C.renderBufferDirect(V,N,z,B,T,ae),T.onAfterRender(C,N,V,z,B,ae)}function $d(T){let N=0;for(let V of T)V.texture!==null&&N++;return N}function na(T,N,V){N.isScene!==!0&&(N=ct);let z=We.get(T),B=E.state.lights,ae=E.state.shadowsArray,xe=B.state.version,ve=Z.getParameters(T,B.state,ae,N,V,E.state.lightProbeGridArray),Re=Z.getProgramCacheKey(ve),He=z.programs;z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let ot=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;z.envMap=A.get(T.envMap||z.environment,ot),z.envMapRotation=z.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,He===void 0&&(T.addEventListener("dispose",Lt),He=new Map,z.programs=He,z.programVariants=new Map);let pt=He.get(Re);if(pt!==void 0){if(z.currentProgram===pt&&z.lightsStateVersion===xe)return ep(T,ve),pt}else ve.uniforms=Z.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,V,ve),T.onBeforeCompile(ve,C),pt=Z.acquireProgram(ve,Re),He.set(Re,pt),z.uniforms=ve.uniforms;let Le=z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Le.clippingPlanes=$.uniform),ep(T,ve),z.needsLights=Tg(T),z.lightsStateVersion=xe,z.needsLights&&(Le.ambientLightColor.value=B.state.ambient,Le.lightProbe.value=B.state.probe,Le.sunLights.value=B.state.sun,Le.sunLightShadows.value=B.state.sunShadow,Le.directionalLights.value=B.state.directional,Le.directionalLightShadows.value=B.state.directionalShadow,Le.spotLights.value=B.state.spot,Le.spotLightShadows.value=B.state.spotShadow,Le.rectAreaLights.value=B.state.rectArea,Le.ltc_1.value=B.state.rectAreaLTC1,Le.ltc_2.value=B.state.rectAreaLTC2,Le.pointLights.value=B.state.point,Le.pointLightShadows.value=B.state.pointShadow,Le.hemisphereLights.value=B.state.hemi,Le.sunShadowMatrix.value=B.state.sunShadowMatrix,Le.sunShadowCascade.value=B.state.sunShadowCascade,Le.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Le.spotLightMatrix.value=B.state.spotLightMatrix,Le.spotLightMap.value=B.state.spotLightMap,Le.pointShadowMatrix.value=B.state.pointShadowMatrix),z.numLightProbeGrids=$d(E.state.lightProbeGridArray),z.currentProgram=pt,z.uniformsList=null,pt}function Mg(T,N,V,z,B){let ae=We.get(T),xe=ae.currentProgram.id+","+z+","+B,ve=ae.programVariants.get(xe);return ve===void 0?(ve=na(T,N,V),ae.programVariants.set(xe,ve)):(ae.currentProgram=ve,ae.uniformsList=null,ae.outputColorSpace=z,ae.toneMapping=B),ve}function Qd(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=Zn.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function ep(T,N){let V=We.get(T);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function Sg(T,N,V,z,B){N.isScene!==!0&&(N=ct),$e.resetTextureUnits();let ae=N.fog,xe=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,ve=Q===null?C.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:lt.workingColorSpace,Re=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,He=A.get(z.envMap||xe,Re),ot=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pt=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Le=!!V.morphAttributes.position,xt=!!V.morphAttributes.normal,Kt=!!V.morphAttributes.color,At=qi;z.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(At=C.toneMapping);let Ct=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Wt=Ct!==void 0?Ct.length:0,Fe=We.get(z),bi=E.state.lights;if(be===!0&&(we===!0||T!==Y)){let It=T===Y&&z.id===j;$.setState(z,T,It)}let Rs=!1,Cs=!1;z.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==bi.state.version||B.isBatchedMesh&&Fe.batching===!1||!B.isBatchedMesh&&Fe.batching===!0||B.isBatchedMesh&&Fe.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&Fe.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&Fe.instancing===!1||!B.isInstancedMesh&&Fe.instancing===!0||B.isSkinnedMesh&&Fe.skinning===!1||!B.isSkinnedMesh&&Fe.skinning===!0||B.isInstancedMesh&&Fe.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Fe.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Fe.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Fe.instancingMorph===!1&&B.morphTexture!==null||Fe.envMap!==He||z.fog===!0&&Fe.fog!==ae||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==$.numPlanes||Fe.numIntersection!==$.numIntersection)||Fe.vertexAlphas!==ot||Fe.vertexTangents!==pt||Fe.morphTargets!==Le||Fe.morphNormals!==xt||Fe.morphColors!==Kt||Fe.morphTargetsCount!==Wt||Fe.numLightProbeGrids!==$d(E.state.lightProbeGridArray)?Rs=!0:(Fe.outputColorSpace!==ve||Fe.toneMapping!==At)&&(Cs=!0):(Rs=!0,Fe.__version=z.version);let fi=Fe.currentProgram;(Rs===!0||Cs===!0)&&(fi=Cs===!0?Mg(z,N,B,ve,At):na(z,N,B),U&&z.isNodeMaterial&&U.onUpdateProgram(z,fi,Fe));let Ho=!1,ts=!1,Ps=!1,ft=fi.getUniforms(),li=Fe.uniforms;if(pe.useProgram(fi.program)&&(Ho=!0,ts=!0,Ps=!0),z.id!==j&&(j=z.id,ts=!0),Ho||Y!==T){pe.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ft.setValue(O,"projectionMatrix",T.projectionMatrix),ft.setValue(O,"viewMatrix",T.matrixWorldInverse);let It=ft.map.cameraPosition;It!==void 0&&It.setValue(O,et.setFromMatrixPosition(T.matrixWorld)),wt.logarithmicDepthBuffer&&ft.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ft.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),Y!==T&&(Y=T,ts=!0,Ps=!0)}if(Fe.needsLights&&(bi.state.sunShadowMap.length>0&&ft.setValue(O,"sunShadowMap",bi.state.sunShadowMap,$e),bi.state.directionalShadowMap.length>0&&ft.setValue(O,"directionalShadowMap",bi.state.directionalShadowMap,$e),bi.state.spotShadowMap.length>0&&ft.setValue(O,"spotShadowMap",bi.state.spotShadowMap,$e),bi.state.pointShadowMap.length>0&&ft.setValue(O,"pointShadowMap",bi.state.pointShadowMap,$e)),B.isSkinnedMesh){ft.setOptional(O,B,"bindMatrix"),ft.setOptional(O,B,"bindMatrixInverse");let It=B.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),ft.setValue(O,"boneTexture",It.boneTexture,$e))}B.isBatchedMesh&&(ft.setOptional(O,B,"batchingTexture"),ft.setValue(O,"batchingTexture",B._matricesTexture,$e),ft.setOptional(O,B,"batchingIdTexture"),ft.setValue(O,"batchingIdTexture",B._indirectTexture,$e),ft.setOptional(O,B,"batchingColorTexture"),B._colorsTexture!==null&&ft.setValue(O,"batchingColorTexture",B._colorsTexture,$e));let rr=V.morphAttributes;if((rr.position!==void 0||rr.normal!==void 0||rr.color!==void 0)&&W.update(B,V,fi),(ts||Fe.receiveShadow!==B.receiveShadow)&&(Fe.receiveShadow=B.receiveShadow,ft.setValue(O,"receiveShadow",B.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(li.envMapIntensity.value=N.environmentIntensity),li.dfgLUT!==void 0&&(li.dfgLUT.value=Fx()),ts){if(ft.setValue(O,"toneMappingExposure",C.toneMappingExposure),Fe.needsLights&&bg(li,Ps),ae&&z.fog===!0&&ye.refreshFogUniforms(li,ae),ye.refreshMaterialUniforms(li,z,he,Ge,E.state.transmissionRenderTarget[T.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let It=x,Ti=0;for(let Lr of E.state.lightProbeGridArray)Lr.texture!==null&&(It.textures[Ti]=Lr.texture,It.min[Ti]=Lr.boundingBox.min,It.max[Ti]=Lr.boundingBox.max,It.resolution[Ti]=Lr.resolution,Ti++);for(let Lr in It)It[Lr].length=Ti;li.probesSH.value=It.textures,li.probesMin.value=It.min,li.probesMax.value=It.max,li.probesResolution.value=It.resolution}Zn.upload(O,Qd(Fe),li,$e)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Zn.upload(O,Qd(Fe),li,$e),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ft.setValue(O,"center",B.center),ft.setValue(O,"modelViewMatrix",B.modelViewMatrix),ft.setValue(O,"normalMatrix",B.normalMatrix),ft.setValue(O,"modelMatrix",B.matrixWorld),z.uniformsGroups!==void 0){let It=z.uniformsGroups;for(let Ti=0,Lr=It.length;Ti<Lr;Ti++){let ip=It[Ti];Be.update(ip,fi),Be.bind(ip,fi)}}return fi}function bg(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function Tg(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(T,N,V){let z=We.get(T);z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),We.get(T.texture).__webglTexture=N,We.get(T.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:V,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let V=We.get(T);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,V=0){Q=T,q=N,X=V;let z=null,B=!1,ae=!1;if(T){let xe=We.get(T);if(xe.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(O.FRAMEBUFFER,xe.__webglFramebuffer),te.copy(T.viewport),Oe.copy(T.scissor),Ze=T.scissorTest,pe.viewport(te),pe.scissor(Oe),pe.setScissorTest(Ze),j=-1;return}else if(xe.__webglFramebuffer===void 0)$e.setupRenderTarget(T);else if(xe.__hasExternalTextures)$e.rebindTextures(T,We.get(T.texture).__webglTexture,We.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let He=T.depthTexture;if(xe.__boundDepthTexture!==He){if(He!==null&&We.has(He)&&(T.width!==He.image.width||T.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(T)}}let ve=T.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(ae=!0);let Re=We.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Re[N])?z=Re[N][V]:z=Re[N],B=!0):T.samples>0&&$e.useMultisampledRTT(T)===!1?z=We.get(T).__webglMultisampledFramebuffer:Array.isArray(Re)?z=Re[V]:z=Re,te.copy(T.viewport),Oe.copy(T.scissor),Ze=T.scissorTest}else te.copy(Ve).multiplyScalar(he).floor(),Oe.copy(Je).multiplyScalar(he).floor(),Ze=ie;if(V!==0&&(z=H),pe.bindFramebuffer(O.FRAMEBUFFER,z)&&pe.drawBuffers(T,z),pe.viewport(te),pe.scissor(Oe),pe.setScissorTest(Ze),B){let xe=We.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,xe.__webglTexture,V)}else if(ae){let xe=N;for(let ve=0;ve<T.textures.length;ve++){let Re=We.get(T.textures[ve]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+ve,Re.__webglTexture,V,xe)}}else if(T!==null&&V!==0){let xe=We.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xe.__webglTexture,V)}j=-1};function tp(T){let N=We.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=wt.textureFormatReadable(T.format),N.__typeReadable=wt.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,V,z,B,ae,xe,ve=0){if(!(T&&T.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=We.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xe!==void 0&&(Re=Re[xe],Array.isArray(Re)&&(Re=Re[0])),Re){pe.bindFramebuffer(O.FRAMEBUFFER,Re);try{let He=T.textures[ve],ot=He.format,pt=He.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ve);let Le=tp(He);if(Le.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-z&&V>=0&&V<=T.height-B&&O.readPixels(N,V,z,B,ge.convert(ot),ge.convert(pt),ae)}finally{let He=Q!==null?We.get(Q).__webglFramebuffer:null;pe.bindFramebuffer(O.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(T,N,V,z,B,ae,xe,ve=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=We.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xe!==void 0&&(Re=Re[xe],Array.isArray(Re)&&(Re=Re[0])),Re)if(N>=0&&N<=T.width-z&&V>=0&&V<=T.height-B){pe.bindFramebuffer(O.FRAMEBUFFER,Re);let He=T.textures[ve],ot=He.format,pt=He.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ve);let Le=tp(He);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,xt),O.bufferData(O.PIXEL_PACK_BUFFER,ae.byteLength,O.STREAM_READ),O.readPixels(N,V,z,B,ge.convert(ot),ge.convert(pt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Kt=Q!==null?We.get(Q).__webglFramebuffer:null;pe.bindFramebuffer(O.FRAMEBUFFER,Kt);let At=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Tf(O,At,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,xt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ae),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(xt),O.deleteSync(At),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,V=0){let z=Math.pow(2,-V),B=Math.floor(T.image.width*z),ae=Math.floor(T.image.height*z),xe=N!==null?N.x:0,ve=N!==null?N.y:0;$e.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,V,0,0,xe,ve,B,ae),pe.unbindTexture()},this.copyTextureToTexture=function(T,N,V=null,z=null,B=0,ae=0){let xe,ve,Re,He,ot,pt,Le,xt,Kt,At=T.isCompressedTexture?T.mipmaps[ae]:T.image;if(V!==null)xe=V.max.x-V.min.x,ve=V.max.y-V.min.y,Re=V.isBox3?V.max.z-V.min.z:1,He=V.min.x,ot=V.min.y,pt=V.isBox3?V.min.z:0;else{let ft=Math.pow(2,-B);xe=Math.floor(At.width*ft),ve=Math.floor(At.height*ft),T.isDataArrayTexture?Re=At.depth:T.isData3DTexture?Re=Math.floor(At.depth*ft):Re=1,He=0,ot=0,pt=0}z!==null?(Le=z.x,xt=z.y,Kt=z.z):(Le=0,xt=0,Kt=0);let Ct=ge.convert(N.format),Wt=ge.convert(N.type),Fe;N.isData3DTexture?($e.setTexture3D(N,0),Fe=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?($e.setTexture2DArray(N,0),Fe=O.TEXTURE_2D_ARRAY):($e.setTexture2D(N,0),Fe=O.TEXTURE_2D),pe.activeTexture(O.TEXTURE0),pe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),pe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),pe.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let bi=pe.getParameter(O.UNPACK_ROW_LENGTH),Rs=pe.getParameter(O.UNPACK_IMAGE_HEIGHT),Cs=pe.getParameter(O.UNPACK_SKIP_PIXELS),fi=pe.getParameter(O.UNPACK_SKIP_ROWS),Ho=pe.getParameter(O.UNPACK_SKIP_IMAGES);pe.pixelStorei(O.UNPACK_ROW_LENGTH,At.width),pe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,At.height),pe.pixelStorei(O.UNPACK_SKIP_PIXELS,He),pe.pixelStorei(O.UNPACK_SKIP_ROWS,ot),pe.pixelStorei(O.UNPACK_SKIP_IMAGES,pt);let ts=T.isDataArrayTexture||T.isData3DTexture,Ps=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let ft=We.get(T),li=We.get(N),rr=We.get(ft.__renderTarget),It=We.get(li.__renderTarget);pe.bindFramebuffer(O.READ_FRAMEBUFFER,rr.__webglFramebuffer),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Ti=0;Ti<Re;Ti++)ts&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,We.get(T).__webglTexture,B,pt+Ti),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,We.get(N).__webglTexture,ae,Kt+Ti)),O.blitFramebuffer(He,ot,He+xe,ot+ve,Le,xt,Le+xe,xt+ve,O.DEPTH_BUFFER_BIT,O.NEAREST);pe.bindFramebuffer(O.READ_FRAMEBUFFER,null),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(B!==0||T.isRenderTargetTexture||We.has(T)){let ft=We.get(T),li=We.get(N);pe.bindFramebuffer(O.READ_FRAMEBUFFER,I),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,k);for(let rr=0;rr<Re;rr++)ts?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ft.__webglTexture,B,pt+rr):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ft.__webglTexture,B),Ps?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,li.__webglTexture,ae,Kt+rr):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,li.__webglTexture,ae),B!==0?O.blitFramebuffer(He,ot,He+xe,ot+ve,Le,xt,Le+xe,xt+ve,O.COLOR_BUFFER_BIT,O.NEAREST):Ps?O.copyTexSubImage3D(Fe,ae,Le,xt,Kt+rr,He,ot,xe,ve):O.copyTexSubImage2D(Fe,ae,Le,xt,He,ot,xe,ve);pe.bindFramebuffer(O.READ_FRAMEBUFFER,null),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ps?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Fe,ae,Le,xt,Kt,xe,ve,Re,Ct,Wt,At.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Fe,ae,Le,xt,Kt,xe,ve,Re,Ct,At.data):O.texSubImage3D(Fe,ae,Le,xt,Kt,xe,ve,Re,Ct,Wt,At):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ae,Le,xt,xe,ve,Ct,Wt,At.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ae,Le,xt,At.width,At.height,Ct,At.data):O.texSubImage2D(O.TEXTURE_2D,ae,Le,xt,xe,ve,Ct,Wt,At);pe.pixelStorei(O.UNPACK_ROW_LENGTH,bi),pe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Rs),pe.pixelStorei(O.UNPACK_SKIP_PIXELS,Cs),pe.pixelStorei(O.UNPACK_SKIP_ROWS,fi),pe.pixelStorei(O.UNPACK_SKIP_IMAGES,Ho),ae===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(Fe),pe.unbindTexture()},this.initRenderTarget=function(T){We.get(T).__webglFramebuffer===void 0&&$e.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?$e.setTextureCube(T,0):T.isData3DTexture?$e.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?$e.setTexture2DArray(T,0):$e.setTexture2D(T,0),pe.unbindTexture()},this.resetState=function(){q=0,X=0,Q=null,pe.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var dm={type:"change"},nd={type:"start"},fm={type:"end"},Qc=new Mr,pm=new ci,zx=Math.cos(70*ur.DEG2RAD),ti=new R,Ni=2*Math.PI,yt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},sd=1e-6,eh=class extends Ka{constructor(e,t=null){super(e,t),this.state=yt.NONE,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:fs.ROTATE,MIDDLE:fs.DOLLY,RIGHT:fs.PAN},this.touches={ONE:ms.ROTATE,TWO:ms.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new oi,this._lastTargetPosition=new R,this._quat=new oi().setFromUnitVectors(e.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Wn,this._sphericalDelta=new Wn,this._scale=1,this._panOffset=new R,this._rotateStart=new J,this._rotateEnd=new J,this._rotateDelta=new J,this._panStart=new J,this._panEnd=new J,this._panDelta=new J,this._dollyStart=new J,this._dollyEnd=new J,this._dollyDelta=new J,this._dollyDirection=new R,this._mouse=new J,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Hx.bind(this),this._onPointerDown=Gx.bind(this),this._onPointerUp=kx.bind(this),this._onContextMenu=Zx.bind(this),this._onMouseWheel=Xx.bind(this),this._onKeyDown=jx.bind(this),this._onTouchStart=qx.bind(this),this._onTouchMove=Yx.bind(this),this._onMouseDown=Vx.bind(this),this._onMouseMove=Wx.bind(this),this._interceptControlDown=Kx.bind(this),this._interceptControlUp=Jx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=yt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(dm),this.update(),this.state=yt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;ti.copy(t).sub(this.target),ti.applyQuaternion(this._quat),this._spherical.setFromVector3(ti),this.autoRotate&&this.state===yt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Ni:i>Math.PI&&(i-=Ni),s<-Math.PI?s+=Ni:s>Math.PI&&(s-=Ni),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let n=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),n=a!=this._spherical.radius}if(ti.setFromSpherical(this._spherical),ti.applyQuaternion(this._quatInverse),t.copy(this.target).add(ti),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=ti.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),n=!!l}else if(this.object.isOrthographicCamera){let o=new R(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),n=l!==this.object.zoom;let c=new R(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=ti.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Qc.origin.copy(this.object.position),Qc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Qc.direction))<zx?this.object.lookAt(this.target):(pm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Qc.intersectPlane(pm,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),n=!0)}return this._scale=1,this._performCursorZoom=!1,n||this._lastPosition.distanceToSquared(this.object.position)>sd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>sd||this._lastTargetPosition.distanceToSquared(this.target)>sd?(this.dispatchEvent(dm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ni/60*this.autoRotateSpeed*e:Ni/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){ti.setFromMatrixColumn(t,0),ti.multiplyScalar(-e),this._panOffset.add(ti)}_panUp(e,t){this.screenSpacePanning===!0?ti.setFromMatrixColumn(t,1):(ti.setFromMatrixColumn(t,0),ti.crossVectors(this.object.up,ti)),ti.multiplyScalar(e),this._panOffset.add(ti)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ti.copy(s).sub(this.target);let n=ti.length();n*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*n/i.clientHeight,this.object.matrix),this._panUp(2*t*n/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,n=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(n/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ni*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ni*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ni*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ni*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ni*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ni*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,n=Math.sqrt(i*i+s*s);this._dollyStart.set(0,n)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),n=.5*(e.pageY+i.y);this._rotateEnd.set(s,n)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ni*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ni*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,n=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,n),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new J,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Gx(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Hx(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function kx(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(fm),this.state=yt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Vx(r){let e;switch(r.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case fs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=yt.DOLLY;break;case fs.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=yt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=yt.ROTATE}break;case fs.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=yt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=yt.PAN}break;default:this.state=yt.NONE}this.state!==yt.NONE&&this.dispatchEvent(nd)}function Wx(r){switch(this.state){case yt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case yt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case yt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function Xx(r){this.enabled===!1||this.enableZoom===!1||this.state!==yt.NONE||(r.preventDefault(),this.dispatchEvent(nd),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(fm))}function jx(r){this.enabled!==!1&&this._handleKeyDown(r)}function qx(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case ms.ROTATE:if(this.enableRotate===!1){this.state=yt.NONE;break}this._handleTouchStartRotate(r),this.state=yt.TOUCH_ROTATE;break;case ms.PAN:if(this.enablePan===!1){this.state=yt.NONE;break}this._handleTouchStartPan(r),this.state=yt.TOUCH_PAN;break;default:this.state=yt.NONE}break;case 2:switch(this.touches.TWO){case ms.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=yt.TOUCH_DOLLY_PAN;break;case ms.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=yt.TOUCH_DOLLY_ROTATE;break;default:this.state=yt.NONE}break;default:this.state=yt.NONE}this.state!==yt.NONE&&this.dispatchEvent(nd)}function Yx(r){switch(this._trackPointer(r),this.state){case yt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case yt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case yt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case yt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=yt.NONE}}function Zx(r){this.enabled!==!1&&r.preventDefault()}function Kx(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Jx(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var lo=class r extends Ye{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let i=this,s=t.color!==void 0?new ke(t.color):new ke(8355711),n=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||r.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new ci,p=new R,d=new R,u=new R,f=new Qe,_=new R(0,0,-1),m=new vt,g=new R,y=new R,M=new vt,x=new Qe,w=new Ci(n,a,{samples:c,type:Ii}),E=new Li({name:l.name!==void 0?l.name:"unspecified",uniforms:qc.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});E.uniforms.tDiffuse.value=w.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=x,this.material=E,this.onBeforeRender=function(v,b,P){let C=this.getReflectionCamera(P);if(d.setFromMatrixPosition(i.matrixWorld),u.setFromMatrixPosition(P.matrixWorld),f.extractRotation(i.matrixWorld),p.set(0,0,1),p.applyMatrix4(f),g.subVectors(d,u),g.dot(p)>0===!0&&this.forceUpdate===!1)return;g.reflect(p).negate(),g.add(d),f.extractRotation(P.matrixWorld),_.set(0,0,-1),_.applyMatrix4(f),_.add(u),y.subVectors(d,_),y.reflect(p).negate(),y.add(d),C.position.copy(g),C.up.set(0,1,0),C.up.applyMatrix4(f),C.up.reflect(p),C.lookAt(y),C.far=P.far,C.updateMatrixWorld(),C.projectionMatrix.copy(P.projectionMatrix),C.projectionMatrix.elements[8]*=-1,C.projectionMatrix.elements[12]*=-1,x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(C.projectionMatrix),x.multiply(C.matrixWorldInverse),x.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(p,d),h.applyMatrix4(C.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let U=C.projectionMatrix;C.isOrthographicCamera?(M.x=(Math.sign(m.x)+U.elements[8])/U.elements[0],M.y=(Math.sign(m.y)+U.elements[9])/U.elements[5],M.z=-P.far,M.w=1):(M.x=(Math.sign(m.x)+U.elements[8])/U.elements[0],M.y=(Math.sign(m.y)+U.elements[9])/U.elements[5],M.z=-1,M.w=(1+U.elements[10])/U.elements[14]),m.multiplyScalar(2/m.dot(M)),U.elements[2]=m.x,U.elements[6]=m.y,C.isOrthographicCamera?(U.elements[10]=m.z-o,U.elements[14]=m.w-1):(U.elements[10]=m.z+1-o,U.elements[14]=m.w),i.visible=!1;let H=v.getRenderTarget(),I=v.xr.enabled,k=v.shadowMap.autoUpdate;v.xr.enabled=!1,v.shadowMap.autoUpdate=!1,v.setRenderTarget(w),v.state.buffers.depth.setMask(!0),v.autoClear===!1&&v.clear(),v.render(b,C),v.xr.enabled=I,v.shadowMap.autoUpdate=k,v.setRenderTarget(H);let q=P.viewport;q!==void 0&&v.state.viewport(q),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),i.material.dispose()},this.getReflectionCamera=function(v){let b=this._reflectionCameras.get(v);return b===void 0&&(b=v.clone(),this._reflectionCameras.set(v,b)),b}}};lo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function Ys(r,e=!1){let t=r[0].index!==null,i=new Set(Object.keys(r[0].attributes)),s=new Set(Object.keys(r[0].morphAttributes)),n={},a={},o=r[0].morphTargetsRelative,l=new ut;l.morphTargetsRelative=o;let c=0;for(let h=0;h<r.length;++h){let p=r[h],d=0,u=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in p.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;n[f]===void 0&&(n[f]=[]),n[f].push(p.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in p.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[f].length!==r[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(p.morphAttributes[f]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let f;if(t)f=p.index.count;else if(p.attributes.position!==void 0)f=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,p=[];for(let d=0;d<r.length;++d){let u=r[d].index;for(let f=0;f<u.count;++f)p.push(u.getX(f)+h);h+=r[d].attributes.position.count}l.setIndex(p)}for(let h in n){let p=mm(n[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,p)}for(let h in a){let p=a[h][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<p;++d){let u=[];for(let _=0;_<a[h].length;++_)u.push(a[h][_][d]);let f=mm(u);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}}return l}function mm(r){let e,t,i,s=-1,n=0;for(let c=0;c<r.length;++c){let h=r[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;n+=h.count*t}let a=new e(n),o=new hi(a,t,i),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let p=l/t;for(let d=0,u=h.count;d<u;d++)for(let f=0;f<t;f++){let _=h.getComponent(d,f);o.setComponent(d+p,f,_)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var $x="151 366 221,119 454 221,150 355 268,118 432 262,146 220 292 .24,151 288 295,149 352 317,117 429 301,151 271 352,148 348 362,116 420 348,145 179 364 .24,151 263 402,147 352 411,115 415 393,144 142 439 .24,151 261 453,110 233 548,111 299 552,112 363 554,113 422 555,143 233 615,142 296 615,147 360 617,140 420 618,129 889 537,129 959 538,128 1025 540,129 889 576,129 959 577,128 1025 578,128 861 627,127 927 627,126 992 627,125 1056 627".split(",").map(r=>r.split(" ")),Qx="132 863 295,131 874 371,130 878 457,130 967 353,122 1017 243,133 1146 230,134 1212 298,135 1242 376".split(",").map(r=>r.split(" ")),eM="185 500 407,181 500 433,177 500 458,173 500 482,152 585 406,158 585 431,152 585 458,158 585 482,152 673 405,158 673 431,152 673 457,158 673 482,174 760 455,170 760 481,167 501 549,163 501 575,159 501 601,158 501 627,166 586 549,162 586 575,157 586 601,156 586 627,165 674 549,161 674 575,155 674 601,154 674 627,164 759 548,160 759 574,153 759 600,152 759 626".split(",").map(r=>r.split(" ")),ii=r=>{let e=r-636;return Math.abs(e)>181?Math.sign(e)*(Math.abs(e)*.0414+4.2):e*.0414},Si=r=>(r-390)*(r>390?.05:.062),ze=r=>document.getElementById(r),rt=R,ce=Math.PI,gm=7,se=()=>(gm=gm*16807%2147483647)/2147483647,at=new Kc({antialias:!0,preserveDrawingBuffer:!1});at.setPixelRatio(Math.min(devicePixelRatio,1.75));at.shadowMap.enabled=!0;at.shadowMap.type=Hs;at.toneMapping=Ja;document.body.prepend(at.domElement);var Ee=new Ln,Ue=new _i(42,1,.2,900),si=new eh(Ue,at.domElement);si.enableDamping=!0;si.maxPolarAngle=ce*.6;si.minDistance=3;si.maxDistance=95;function Tt(r,e,t,i=1,s=i,n=!0){let a=document.createElement("canvas");a.width=r,a.height=e,t(a.getContext("2d"),r,e);let o=new Da(a);return o.wrapS=o.wrapT=Tn,o.repeat.set(i,s),n&&(o.colorSpace=wi),o.anisotropy=at.capabilities.getMaxAnisotropy(),o}var tM=Tt(1024,1024,(r,e)=>{for(let t=0;t<8;t++)for(let i=-1;i<4;i++){let s=i*256+t%2*128,n=t*128,a=se()*10-5;r.fillStyle=`rgb(${212+a},${203+a},${190+a})`,r.fillRect(s,n,256,128);for(let o=0;o<14;o++)r.fillStyle=`rgba(${se()>.5?"255,250,240":"150,138,122"},${se()*.09})`,r.fillRect(s+se()*90,n+se()*128,60+se()*110,1+se()*3);r.strokeStyle="#a79c8c",r.lineWidth=2,r.strokeRect(s,n,256,128)}},1/4.8),iM=Tt(512,512,(r,e)=>{let t=["#2f86cc","#1f6fbd","#3c9bd8","#164f9c","#2a78c6","#4aa8df","#123f86"];r.fillStyle="#7fb4d8",r.fillRect(0,0,e,e);for(let i=0;i<32;i++)for(let s=0;s<32;s++)r.fillStyle=t[Math.floor(se()*se()*1.25*t.length)%t.length],r.fillRect(s*16+.6,i*16+.6,14.8,14.8)},.42),rM=Tt(256,64,(r,e,t)=>{r.fillStyle="#8fb0d6",r.fillRect(0,0,e,t);for(let i=0;i<4;i++)for(let s=0;s<16;s++)r.fillStyle=["#17398c","#1f4aa5","#122d73"][Math.floor(se()*3)],r.fillRect(s*16+1,i*16+1,14,14)}),nw=Tt(512,64,(r,e,t)=>{for(let i=0;i<16;i++)r.fillStyle=i%2?"#f2b63a":"#fbf4e4",r.fillRect(i*32,0,32,t)}),Ad=Tt(128,128,r=>{let e=r.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=e,r.fillRect(0,0,128,128)}),Rm=r=>Tt(1024,1024,(e,t)=>{e.fillStyle=r?"#000":"#dcb68d",e.fillRect(0,0,t,t);for(let i=0;i<4;i++)for(let s=0;s<4;s++){let n=s*256,a=i*256;if(r)se()>.45&&(e.fillStyle=["#ffcf8a","#e8a85c","#8a6a44"][Math.floor(se()*3)],e.fillRect(n+56,a+44,144,100));else{e.fillStyle="#e9cba6",e.fillRect(n+34,a+22,188,206),e.fillStyle="#c79f77",e.fillRect(n+48,a+36,160,178);let o=e.createLinearGradient(n,a+44,n+140,a+206);o.addColorStop(0,"#a9c4cf"),o.addColorStop(.5,"#5d7c8b"),o.addColorStop(1,"#35505f"),e.fillStyle=o,e.fillRect(n+56,a+44,144,162),e.fillStyle="#e8eef0",e.fillRect(n+126,a+44,4,162),e.strokeStyle="#4d3426",e.lineWidth=4,e.strokeRect(n+54,a+148,148,60);for(let l=0;l<4;l++){let c=n+54+l*37;e.strokeRect(c,a+148,37,60),e.beginPath(),e.moveTo(c,a+148),e.lineTo(c+37,a+208),e.moveTo(c+37,a+148),e.lineTo(c,a+208),e.stroke()}e.fillStyle="#c79f77";for(let l=0;l<3;l++)e.fillRect(n+100+l*24,a+238,10,9);e.fillStyle="#b98f68",e.fillRect(n+4,a,3,256)}}}),Xe=(r,e={})=>new kt({color:r,roughness:.7,...e}),ne={wall:Xe(15986664,{roughness:.85}),beige:Xe(14465168,{roughness:.9}),floor:Xe(16777215,{map:tM,roughness:.55}),dark:Xe(2237738,{roughness:.5}),black:Xe(921362,{roughness:.45}),white:Xe(16250353,{roughness:.6}),cloth:Xe(16052196,{roughness:.9}),rope:Xe(9143680,{roughness:.95}),steel:Xe(14014941,{metalness:1,roughness:.18}),gold:Xe(13080127,{metalness:1,roughness:.25}),leaf:Xe(4160053,{roughness:.9}),leaf2:Xe(6067776,{roughness:.9}),trunk:Xe(7163187),pot:Xe(7238522,{roughness:.6}),stone:Xe(13616824),glass:new kt({color:10470610,transparent:!0,opacity:.16,roughness:.05,metalness:.2,depthWrite:!1}),carpet:Xe(8197666,{roughness:1}),wood:Xe(9132597),teal:Xe(8374982,{roughness:.9}),rattan:Xe(8072507,{roughness:.9}),grass:Xe(7319101,{roughness:1})},Mo=new Gt({color:16769702}),Cm=new Gt({color:16763490}),mr=(r,e=!0,t=!0)=>(r.castShadow=e,r.receiveShadow=t,r),jt=(r,e,t=0,i=0,s=0,n=Ee)=>{let a=mr(new Ye(r,e));return a.position.set(t,i,s),n.add(a),a},Se=(r,e,t,i,s,n,a,o)=>jt(new Nt(r,e,t),i,s,n+e/2,a,o),Ot=(r,e,t,i,s,n,a,o,l=24)=>jt(new Ht(r,e,t,l),i,s,n+t/2,a,o),ia=(r,e,t,i=Ee)=>{let s=new Vr(r,64);s.rotateX(ce/2);let n=s.index;for(let l=0;l<n.count;l+=3){let c=n.getX(l);n.setX(l,n.getX(l+1)),n.setX(l+1,c)}let a=new Ye(s,e.clone());s.computeVertexNormals();let o=s.attributes.normal;for(let l=0;l<o.count;l++)o.setXYZ(l,0,1,0);return a.position.y=t,a.receiveShadow=!0,i.add(a),a},Jr=r=>{let e=new lr;return r.forEach(([t,i],s)=>s?e.lineTo(t,i):e.moveTo(t,i)),e.closePath(),e},fo=-.75;function So(r=0){let e=[],t=11.2+r,i=10.2+r,s=-2.6;e.push([-t,fo]);for(let n=0;n<=64;n++){let a=ce+ce*n/64;e.push([Math.cos(a)*t,s+Math.sin(a)*i])}if(e.push([t,fo]),r<=0)for(let n=0;n<=24;n++){let a=n/24;e.push([3.9-7.8*a,fo-1.35*Math.sin(ce*a)])}return e}var xs=[];for(let r=0;r<=120;r++){let e=ce*r/120,t=Math.cos(e),i=Math.sin(e),s=2/3;xs.push([34*Math.sign(t)*Math.abs(t)**s,-9+25.5*i**s])}var _m=-41,Pm=Jr([[14,_m],[40,-8.8],...xs,[-40,-8.8],[-14,_m]]);Pm.holes.push(new Sr(So().map(r=>new J(...r))));ia(Pm,ne.floor,0);var Lm=(r,e,t,i)=>{let s=Jr(So(r));return s.holes.push(new Sr(So(e||-.001).map(n=>new J(...n)))),ia(s,t,i)};Lm(.55,0,Xe(14866114,{roughness:.7}),.012);Lm(.95,.55,Xe(9406076,{roughness:.8}),.008);{let r=So(),e=[],t=[],i=[],s=0;r.push(r[0]),r.forEach((a,o)=>{o&&(s+=Math.hypot(a[0]-r[o-1][0],a[1]-r[o-1][1])),e.push(a[0],0,a[1],a[0],-.6,a[1]),t.push(s/1.6,1,s/1.6,0),o&&i.push(2*o-2,2*o-1,2*o,2*o,2*o-1,2*o+1)});let n=new ut;n.setAttribute("position",new Ne(e,3)),n.setAttribute("uv",new Ne(t,2)),n.setIndex(i),n.computeVertexNormals(),Ee.add(mr(new Ye(n,Xe(16777215,{map:rM,side:Vt,roughness:.25})),!1))}var Cr=matchMedia("(max-width:700px)").matches,Hi=new lo(new Vr(Jr(So().map(([r,e])=>[r,-e])),48),{textureWidth:Cr?512:1024,textureHeight:Cr?512:1024,multisample:2,clipBias:.002,shader:{name:"pool",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},tile:{value:null},time:{value:0},lit:{value:new ke},amb:{value:new ke(1,1,1)}},vertexShader:"uniform mat4 textureMatrix;varying vec4 vP;varying vec3 vW;void main(){vP=textureMatrix*vec4(position,1.);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`uniform sampler2D tDiffuse,tile;uniform float time;uniform vec3 lit,amb;varying vec4 vP;varying vec3 vW;
  vec2 rip(vec2 p){vec2 s=vec2(0.);float a=1.;for(int i=0;i<5;i++){float f=float(i);vec2 d=vec2(cos(f*2.4+.4),sin(f*2.4+.4));float k=2.4+f*2.1;s+=d*cos(dot(p,d)*k+time*(.8+f*.35)+f*1.7+sin(p.yx.x*.7+f)*.8)*a;a*=.78;}return s;}
  void main(){vec3 V=normalize(cameraPosition-vW);vec2 r=rip(vW.xz);
    float depth=1.25;vec2 q=vW.xz-V.xz/max(V.y,.25)*depth*.6+r*.035;
    vec3 t=texture2D(tile,q*.42).rgb;
    float ca=pow(.5+.5*sin(r.x*2.1+q.x*1.3)*sin(r.y*2.3+q.y*1.5),3.);
    vec3 body=t*amb*(.8+ca*.35)+t*lit;
    float far=smoothstep(.5,.05,V.y);
    vec4 uv=vP;uv.xy+=r*vec2(.0028,.008)*uv.w*(1.+far);
    vec3 refl=min(texture2DProj(tDiffuse,uv).rgb,vec3(4.));
    float F=.05+.95*pow(1.-max(V.y,0.),3.6);
    gl_FragColor=vec4(mix(body,refl,clamp(F,0.,.86)),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`}});Hi.material.uniforms.tile.value=iM;Hi.rotation.x=-ce/2;Hi.position.y=-.22;Ee.add(Hi);for(let r=0;r<7;r++){let e=(r+1)/8,t=3.6-7.2*e;Ot(.33,.33,.07,ne.stone,t,-.14,fo-1.35*Math.sin(ce*e)-.85),Ot(.07,.07,.3,ne.steel,t,-.42,fo-1.35*Math.sin(ce*e)-.85)}function Im(r){let e=new bt,t=Math.cos(r)*11.2,i=-2.6+Math.sin(r)*10.2;for(let s of[-.27,.27]){let n=new us([[s,0,.55],[s,.75,.4],[s,.92,.1],[s,.7,-.2],[s,-.5,-.25]].map(a=>new rt(...a)));e.add(mr(new Ye(new Gn(n,24,.024,8),ne.steel)))}e.position.set(t,0,i),e.rotation.y=Math.atan2(Math.cos(r)/11.2,Math.sin(r)/10.2),Ee.add(e)}Im(ce*1.22);Im(ce*1.76);var ri=15.4,dd=14,Bt=17.4,Ks=4.3,Pr=new bt,er=new bt;Ee.add(Pr,er);var pd=[-ri/2+.45,-2.95,2.95,ri/2-.45];pd.forEach((r,e)=>Se(e%3?.75:.9,3.15,.7,ne.wall,r,0,.35,Pr));Se(ri,Ks-3.15,.7,ne.wall,0,3.15,.35,er);for(let r of[-1,1]){for(let e of[4.9,9.3,13.7])Se(.35,3.15,.9,ne.wall,r*(ri/2-.175),0,e,Pr);Se(.35,Ks-3.15,Bt-1.1,ne.wall,r*(ri/2-.175),3.15,.7+(Bt-1.1)/2,er),Se(.05,1.05,Bt-1,ne.glass,r*(ri/2-.18),0,Bt/2,Pr)}Se(ri,.5,.4,ne.beige,0,0,Bt-.2,Pr);Se(ri,Ks-3.5,.4,ne.beige,0,3.5,Bt-.2,er);for(let[r,e]of[[-7.1,1.2],[-2.75,.9],[2.75,.9],[7.1,1.2]])Se(e,3,.4,ne.beige,r,.5,Bt-.2,Pr);for(let[r,e]of[[-4.85,3.3],[0,4.6],[4.85,3.3]])Se(e,3,.05,ne.glass,r,.5,Bt-.15,Pr);for(let r=0;r<3;r++){let e=pd[r]+.4,t=pd[r+1]-.4,i=Se(t-e,1.05,.04,ne.glass,(e+t)/2,0,.35,Pr);i.castShadow=!1}{let r=Jr([[-ri/2,0],[ri/2,0],[ri/2,Bt],[-ri/2,Bt]]),e=new Sr;e.absellipse(0,dd/2,5.7,5.7,0,2*ce),r.holes.push(e);let t=new br(r,{depth:.22,bevelEnabled:!1,curveSegments:48});t.rotateX(ce/2),jt(t,ne.wall,0,Ks,0,er);let i=new lr;for(let a=0;a<8;a++){let o=ce/8+a*ce/4,l=7.25;i[a?"lineTo":"moveTo"](Math.cos(o)*l,Math.sin(o)*l)}let s=new Sr;s.absellipse(0,0,5.8,5.8,0,2*ce),i.holes.push(s);let n=new br(i,{depth:.28,bevelEnabled:!1,curveSegments:48});n.rotateX(ce/2),jt(n,ne.dark,0,Ks+.28,dd/2,er)}Se(ri,.03,2.25,Xe(12104360),0,.002,Si(512),Pr);var sM=12,nM=Tt(512,1024,(r,e,t)=>{let i=a=>t*(1-a);r.fillStyle="#fff",r.fillRect(0,0,e,t),r.fillStyle="#000",r.strokeStyle="#fff",r.lineCap=r.lineJoin="round";let s=a=>{r.beginPath(),a(),r.closePath(),r.fill()};s(()=>{r.moveTo(70,i(.025)),r.lineTo(442,i(.025)),r.lineTo(436,i(.17)),r.bezierCurveTo(430,i(.25),340,i(.285),300,i(.255)),r.quadraticCurveTo(292,i(.215),256,i(.185)),r.quadraticCurveTo(220,i(.215),212,i(.255)),r.bezierCurveTo(172,i(.285),82,i(.25),76,i(.17))});let n=(a,o,l,c,h)=>{r.save(),r.translate(a,i(o)),r.rotate(l),r.beginPath(),r.moveTo(-c,0),r.quadraticCurveTo(0,-h*2,c,0),r.quadraticCurveTo(0,h*1.6,-c,0),r.fill(),r.restore()};n(128,.335,-.28,104,34),n(384,.335,.28,104,34),n(256,.405,0,80,24),n(0,.425,0,70,30),n(512,.425,0,70,30);for(let a of[-1,1]){let o=256+a*122;r.beginPath(),r.ellipse(o,i(.525),116,74,0,0,2*ce),r.fill(),r.lineWidth=25,r.beginPath();for(let l=0;l<=46;l++){let c=l/46,h=-a*(ce*.5+c*ce*2.1)+(a>0?ce:0),p=1-c*.78,d=o+Math.cos(h)*92*p,u=i(.525)+Math.sin(h)*54*p;l?r.lineTo(d,u):r.moveTo(d,u)}r.stroke()}n(256,.605,0,66,22),n(0,.625,0,84,24),n(512,.625,0,84,24),s(()=>{r.moveTo(256,i(.655)),r.bezierCurveTo(400,i(.665),452,i(.7),440,i(.76)),r.lineTo(400,i(.93)),r.lineTo(112,i(.93)),r.lineTo(72,i(.76)),r.bezierCurveTo(60,i(.7),112,i(.665),256,i(.655))})},sM,1,!1),bo=6.15,Dm=4.15,Ms=new bt;Ms.position.set(0,Ks+.2,dd/2);er.add(Ms);var To=Xe(16051420,{alphaMap:nM,alphaTest:.5,side:Vt,roughness:.75}),ho=Xe(13612684,{side:Vt,roughness:.9}),Eo=To.clone();Eo.color.set(15128765);var aM=9;for(let r=0;r<aM;r++){let e=1-r*.0072,t=new ui(1,120,48,0,2*ce,0,ce/2),i=new Ye(t,r?Eo:To);i.scale.set(bo*e,Dm*e,bo*e),i.castShadow=r==0,i.receiveShadow=r==0,Ms.add(i)}{let r=new Ye(new ui(1,64,24,0,2*ce,0,ce/2),ho);r.scale.set(bo*.88,Dm*.87,bo*.88),r.receiveShadow=!0,Ms.add(r),ho.emissiveMap=Tt(4,256,(e,t,i)=>{let s=e.createLinearGradient(0,i,0,0);s.addColorStop(0,"#fff"),s.addColorStop(.35,"#a77"),s.addColorStop(1,"#221"),e.fillStyle=s,e.fillRect(0,0,t,i)}),ho.emissive.set(16174962),To.emissiveMap=Eo.emissiveMap=ho.emissiveMap,To.emissive.set(15979139),Eo.emissive.set(16768133)}var Nm=new Gs(bo,.13,10,96);Nm.rotateX(ce/2);jt(Nm,ne.wall,0,.06,0,Ms);var Po=[],gh=(r,e,t,i,s,n=Ee)=>{let a=new cs(new Gr({map:Ad,color:s,transparent:!0,depthWrite:!1,blending:ji}));return a.position.set(r,e,t),a.scale.setScalar(i),n.add(a),Po.push(a),a};for(let r=0;r<16;r++){let e=r/16*2*ce,t=Math.cos(e)*6.75,i=Math.sin(e)*6.75;Se(.3,.16,.3,ne.black,t,.05,i,Ms),jt(new ui(.12,10,8),Mo,t,.32,i,Ms).castShadow=!1,gh(t,.34,i,1.5,16762222,Ms)}var oM=new Gt({transparent:!0,depthWrite:!1,blending:ji,color:11124223}),Um=new Gt({color:14673663});function Om(r,e){let t=new bt,i=.085,s=[],n=0,a=(f,_,m,g)=>s.push([n+f,_,n+m,g]),o=f=>{n+=f};a(.05,0,.05,1);{let f=(_,m,g)=>{let y=null;for(let M=0;M<=12;M++){let x=-ce/2+ce*M/12,w=[.27+Math.cos(x)*g,_+Math.sin(x)*m];y&&a(y[0],y[1],w[0],w[1]),y=w}};a(.05,.05,.27,.05),a(.05,.53,.27,.53),a(.05,.95,.25,.95),f(.29,.24,.24),f(.74,.21,.2)}o(.66),a(0,.5,.09,.5),o(.22),a(.05,0,.05,1),a(.6,0,.6,1),a(.05,.5,.6,.5),o(.88),a(.05,0,.05,1);for(let f of[.05,.5,.95])a(.05,f,.52,f);o(.72),a(0,-.1,.4,1.14),a(.4,1.14,.8,-.1),o(.9),a(0,1,.36,0),a(.36,0,.72,1),o(.95),a(.05,0,.05,1);for(let f of[.05,.5,.95])a(.05,f,.52,f);o(.8),a(.05,0,.05,1),a(.05,1,.62,0),a(.62,0,.62,1),o(.67);let l=[];for(let[f,_,m,g]of s){let y=Math.hypot(m-f,g-_),M=new Nt(y+i*.5,i,.14);M.rotateZ(Math.atan2(g-_,m-f)),M.translate((f+m)/2-n/2,(_+g)/2,0),l.push(M)}let c=Ys(l);t.add(mr(new Ye(c,ne.black)));let h=new Ye(c,Um);h.scale.set(1,1,.35),h.position.z=-.1,t.add(h);let p=Tt(1024,256,(f,_,m)=>{f.filter="blur(9px)",f.strokeStyle="#fff",f.lineWidth=22;for(let g=0;g<2;g++)for(let[y,M,x,w]of s)f.beginPath(),f.moveTo((y/n*.9+.05)*_,m*(.78-M*.5)),f.lineTo((x/n*.9+.05)*_,m*(.78-w*.5)),f.stroke()}),d=oM.clone();d.map=p,Po.push({material:d,isSign:1});let u=new Ye(new Pi(n/.9,2),d);return u.position.set(0,.56,-.16),t.add(u),t.scale.setScalar(r),e.add(t),t}{let r=Om(1.12,er);r.position.set(0,3.72,-.22),r.rotation.y=ce}for(let[r,e]of[[-4.8,2.2],[4.8,2.2],[-1.6,4],[1.6,3.4],[0,5.4],[-4.8,10.5],[4.8,10.5],[0,9.6]]){Ot(.012,.012,1.2,ne.black,r,3,e,er,6);let t=jt(new ui(.24,16,12),new kt({color:14268810,emissive:16758364,emissiveIntensity:.4}),r,2.9,e,er);t.userData.lamp=1}var Ut=(r,e,t,i=!0)=>{if(!t.length)return;let s=new Nn(r,e,t.length),n=new Yt;return t.forEach((a,o)=>{n.position.set(a[0],a[1],a[2]);let l=a[3]??1;n.scale.set(...Array.isArray(l)?l:[l,l,l]),n.rotation.set(a[5]||0,a[4]||0,0,"YXZ"),n.updateMatrix(),s.setMatrixAt(o,n.matrix)}),s.computeBoundingSphere(),Ee.add(mr(s,i)),s},Lo=[],Io=[],Es=[];function Js(r,e,t,i,s,n,a,o=0){for(let l=0;l<a;l++){let c=se()*2*ce,h=se()*2-1,p=Math.sqrt(1-h*h),d=.78+se()*.26;(se()>.4?Lo:Io).push([r+Math.cos(c)*p*i*d,e+h*s*d,t+Math.sin(c)*p*n*d,.12+se()*.11,se()*6,se()*3])}for(let l=0;l<o;l++){let c=se()*2*ce,h=se()*1.7-.7,p=Math.sqrt(Math.max(0,1-h*h));Es.push([r+Math.cos(c)*p*i*1.08,e+h*s*1.08,t+Math.sin(c)*p*n*1.08])}}function ih(r,e,t,i,s=.6,n=.5,a=5,o=.45){let l=Math.hypot(t-r,i-e),c=Math.atan2(i-e,t-r),h=Se(l,o,n+.12,ne.beige,(r+t)/2,0,(e+i)/2);h.rotation.y=-c;let p=Se(l,s*.8,n*.8,ne.leaf,(r+t)/2,o,(e+i)/2);p.rotation.y=-c;let d=Math.round(l*55);for(let u=0;u<d;u++){let f=se(),_=(se()-.5)*n*1.1;(se()>.45?Lo:Io).push([r+(t-r)*f-Math.sin(c)*_,o+s*(.15+se()*.95),e+(i-e)*f+Math.cos(c)*_,.11+se()*.09,se()*6,se()*3])}for(let u=0;u<l*a;u++){let f=se(),_=se()>.5?1:-1,m=_*n*.62;Es.push([r+(t-r)*f-Math.sin(c)*m,o+se()*s*1.1,e+(i-e)*f+Math.cos(c)*m])}}var lh=[];function fd(r,e,t=3,i=0,s=16,n=1.9){Ot(.1,.15,t,ne.trunk,r,i,e,Ee,8);for(let a=0;a<s;a++)lh.push([r,i+t,e,[n/2,n/2,n/2],a/s*2*ce+se()*.3,(se()-.35)*.9])}function Fm(r,e,t=1,i=0){if(Ot(.42*t,.3*t,(.7+i)*t,ne.pot,r,0,e),i)for(let s=0;s<18;s++)lh.push([r,(.7+i)*t,e,[.55*t,.62*t,.55*t],se()*6.3,.2+se()*.7]);else Js(r,1.25*t,e,.55*t,.55*t,.55*t,150*t,16)}function lM(r,e,t=3.6){Ot(.09,.13,t*.55,ne.trunk,r,0,e,Ee,8);for(let i=0;i<6;i++)Js(r+(se()-.5)*1.5,t*.72+(se()-.5)*.9,e+(se()-.5)*1.5,.85,.65,.85,190,14)}for(let r=6;r<xs.length-6;r+=6){let[e,t]=xs[r],[i,s]=xs[Math.min(r+6,xs.length-1)],n=.978;Math.hypot(i-e,s-t)<.4||Math.min(Math.abs(e),Math.abs(i))<12.3||ih(e*n,-9+(t+9)*n,i*n,-9+(s+9)*n,.65,.55,5)}for(let r of[-1,1])r<0&&lM(r*9.3,2.1,3.7),Js(r*8.7,.55,3.8,.7,.6,1.3,260,30),Js(r*9,.4,.9,.6,.45,.6,120,10),fd(r*9.5,12.6,3.1);var md=[];for(let r of[-1,1])for(let e=0;e<46;e++){let t=e/45,i=.15+t*2.9,s=r*(2.28-.55*Math.max(0,t-.72)*2.4+Math.sin(t*9)*.07);for(let n=0;n<13;n++){let a=se()*7,o=.13+se()*.17;(se()>.4?Lo:Io).push([s+Math.cos(a)*o,i+(se()-.5)*.1,.05+Math.sin(a)*o*.8,.1+se()*.08,se()*6,se()*3])}e%3==0&&Es.push([s+(se()-.5)*.4,i,-.2]),e%6==2&&md.push([s+(se()-.5)*.34,i,-.2,.55+se()*.6])}Fm(ii(100),Si(470),1.1);Fm(ii(1130),Si(575),1.1);var cM=Tt(256,256,(r,e)=>{r.fillStyle="#c9c8d2",r.fillRect(0,0,e,e);for(let t=0;t<5200;t++){let i=se();r.fillStyle=i>.93?"#ffffff":i>.6?"#e6e5ee":i>.3?"#b4b3be":"#96959f",r.fillRect(se()*e,se()*e,1.6,1.6)}},5,2),Rd=new kt({color:16053503,map:cM,roughness:.4,metalness:.2,side:Vt}),Bm=[],rh=[];var gd=[],vm=[],ym=[],xm=[],Cd=[],_d=[],$r=[],zm=[],ws={grey:[],white:[],dome:[]},ch=[],Gm=[],Hm=[],wo=[],Pd=[],Ld=[],_h=(r,e,t,i,s,n)=>$r.push({n:r,zone:e,x:t,z:i,y:s,kind:n,id:`t${Math.round(t*10)+500}-${Math.round(i*10)+500}`,status:"available"});for(let[r,e,t,i]of $x){let s=ii(+e),n=Si(+t),a=+(i||0);ch.push([s,.74,n,1,a]),Gm.push([s,.37,n]),Hm.push([s,.03,n,1,a]);for(let o=0;o<4;o++){let l=a+o*ce/2;ws.white.push([s+Math.sin(l)*.86,0,n+Math.cos(l)*.86,.96,l]),o%2&&rh.push([s+Math.sin(l)*.3-.1,.86,n+Math.cos(l)*.3,.82,se()*6])}Bm.push([s,.375,n,1,a]),gd.push([s+.1,.83,n,.62,se()*6]),_h(r,+e<636?"Premium":"Ultra premium",s,n,1.45,"Square table")}for(let[r,e,t]of Qx){let i=ii(+e),s=Si(+t);Ld.push([i,0,s]);for(let n=0;n<9;n++){let a=n/9*2*ce+.2;ws.white.push([i+Math.sin(a)*1.36,0,s+Math.cos(a)*1.36,1,a])}_h(r,"Premium",i,s,1.65,"Round table")}for(let[r,e,t]of eM){let i=ii(+e),s=Si(+t);wo.push([i,.74,s]),Pd.push([i,.37,s]);for(let n of[-1,1])ws.dome.push([i+n*.92,0,s,.9,n*ce/2]);_h(r,"Ultra premium, dome",i,s,1.4,"Dome table")}{let r=ii(760),e=Si(413);wo.push([r,.74,e,[1.25,1,1.5]]),Pd.push([r,.37,e]);for(let t of[-1,1])ws.dome.push([r+t*1.1,0,e,.9,t*ce/2]);_h("GM","Dome",r,e,1.4,"Reserved table")}var Ji=(r,e,t,i,s,n,a=0)=>{let o=new Nt(r,e,t);return o.rotateX(a),o.translate(i,s,n),o},Do=r=>Ys(r.map(e=>e.index?e.toNonIndexed():e)),Id=[],km=[];for(let r=0;r<=16;r++){let e=ce*r/16,t=new Nt(.035,.36,.014);t.rotateY(ce/2-e),t.translate(Math.cos(e)*.27,.63-.05*(1-Math.sin(e)),.02+Math.sin(e)*.24),Id.push(t)}Id.push(Ji(.5,.07,.46,0,.44,0));for(let r of[-.24,.24])for(let e of[-.2,.2])km.push(Ji(.032,.44,.032,r,.22,e));Ut(Do(Id),ne.rope,ws.grey);Ut(Do(km),ne.white,ws.grey);Ut(Do([Ji(.5,.09,.46,0,.42,0),Ji(.5,.5,.08,0,.7,.21,.12),Ji(.05,.22,.42,-.25,.53,0),Ji(.05,.22,.42,.25,.53,0),Ji(.04,.4,.04,-.2,.2,-.18),Ji(.04,.4,.04,.2,.2,-.18),Ji(.04,.4,.04,-.2,.2,.18),Ji(.04,.4,.04,.2,.2,.18)]),Xe(14537664,{roughness:.75}),ws.dome);{let r=new lr;r.moveTo(-.2,0),r.lineTo(-.2,.42),r.quadraticCurveTo(-.2,.55,0,.55),r.quadraticCurveTo(.2,.55,.2,.42),r.lineTo(.2,0);let e=new br(r,{depth:.05,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:2,curveSegments:6});e.rotateX(.1),e.translate(0,.44,.17);let t=new Ht(.29,.34,.45,4,1);t.rotateY(ce/4),t.translate(0,.225,0),e.deleteAttribute("uv"),t.deleteAttribute("uv"),Ut(Do([e,t]),ne.cloth,ws.white)}Ut(new Nt(.97,.03,.97),Rd,ch);{let r=new Ht(.686,.8,.76,4,1,!0);r.rotateY(ce/4),Ut(r,Rd,Bm)}Ut(new Ht(.05,.05,.72,10),ne.white,Gm);Ut(Do([Ji(.7,.05,.09,0,0,0),Ji(.09,.05,.7,0,0,0)]),ne.white,Hm);Ut(new Nt(1.15,.05,.68),ne.white,wo);Ut(new Ht(.06,.16,.72,10),ne.black,Pd);{let r=[];for(let i=0;i<=8;i++)r.push([.95+.05*(i/8)**2,.76-.7*i/8]);r.unshift([0,.77],[.93,.77]);let e=new Bn(r.map(i=>new J(...i)),72),t=e.attributes.position;for(let i=0;i<t.count;i++){let s=t.getY(i),n=Math.atan2(t.getZ(i),t.getX(i)),a=1+.05*Math.sin(n*14)*(.76-s);t.setX(i,t.getX(i)*a),t.setZ(i,t.getZ(i)*a)}e.computeVertexNormals(),Ut(e,Rd,Ld)}{let r=[],e=[],t=[],i=[],s=[],n=[];Ld.forEach(([d,,u])=>{for(let f=0;f<9;f++){let _=f/9*2*ce+.2;r.push([d+Math.sin(_)*.72,.785,u+Math.cos(_)*.72]),e.push([d+Math.sin(_+.2)*.52,.83,u+Math.cos(_+.2)*.52])}gd.push([d,.92,u,1.15,se()*6],[d+.24,.86,u+.1,.72,se()*6]),vm.push([d-.2,.85,u+.17,.66,se()*6]),xm.push([d-.12,.92,u-.27],[d+.3,.92,u-.18]);for(let f=0;f<9;f++){let _=f/9*2*ce+.2;f%2==0&&rh.push([d+Math.sin(_)*.72,.875,u+Math.cos(_)*.72,1,se()*6]);for(let m of[-.2,.2])ym.push([d+Math.sin(_+m)*.72,.787,u+Math.cos(_+m)*.72,1,_])}for(let f=0;f<3;f++){let _=f*2.09+.5;n.push([d+Math.cos(_)*.4,.83,u+Math.sin(_)*.4])}}),ch.forEach(([d,,u,,f])=>{for(let _=0;_<4;_++){let m=f+_*ce/2;r.push([d+Math.sin(m)*.32,.775,u+Math.cos(m)*.32,.85]),e.push([d+Math.sin(m+.6)*.28,.82,u+Math.cos(m+.6)*.28])}}),wo.forEach(([d,,u])=>{for(let f of[-1,1])r.push([d+f*.36,.775,u,.85]),e.push([d+f*.2,.82,u+.16])}),Ut(new Ht(.13,.09,.018,20),Xe(16777215,{roughness:.25}),r,!1),Ut(new Ht(.034,.028,.1,10),Xe(4891576,{roughness:.1,transparent:!0,opacity:.75}),e,!1);let a=Tt(256,64,(d,u,f)=>{for(let _=0;_<90;_++)d.fillStyle=`hsl(${se()*360},${se()>.75?55:6}%,${62+se()*34}%)`,d.fillRect(se()*u,0,3+se()*9,f);d.fillStyle="#17171c",d.font="italic 700 23px Montserrat,Arial",d.textAlign="center";for(let _ of[64,192])d.fillText("Happy",_,28),d.fillText("New Year",_,51)}),o=new kt({map:a,metalness:.55,roughness:.22,emissive:16777215,emissiveMap:a,emissiveIntensity:.1}),l=new kt({color:14672618,metalness:1,roughness:.12});Cd.push(o,l),Ut(new Ht(.092,.118,.165,24),o,rh),Ut(new Ht(.165,.165,.008,24),l,rh.map(d=>[d[0],d[1]-.083*(d[3]||1),d[2],d[3],0]),!1);let c=Tt(256,128,(d,u,f)=>{d.fillStyle="#14161c",d.fillRect(0,0,u,f);for(let _=0;_<14;_++)for(let m=0;m<28;m++){let g=(se()>.72?205+se()*50:40+se()*110)|0;d.fillStyle=`rgb(${g},${g},${g+8})`,d.fillRect(m*u/28+.7,_*f/14+.7,u/28-1.4,f/14-1.4)}}),h=(d,u)=>new kt({color:d,map:c,metalness:.7,roughness:.2,emissive:u,emissiveMap:c,emissiveIntensity:.35}),p=new ui(.13,28,16);Ut(p,h(16777215,11186909),gd),Ut(p,h(16762442,14259500),vm),Ut(new Nt(.014,.006,.2),l,ym,!1),Ut(new Ht(.034,.038,.24,14),new kt({color:12575477,transparent:!0,opacity:.5,roughness:.08}),xm,!1),ch.forEach(([d,,u])=>n.push([d,.8,u])),wo.forEach(([d,,u])=>n.push([d,.8,u-.12])),Ut(new Ht(.045,.038,.1,14,1,!0),new kt({color:16763274,transparent:!0,opacity:.38,roughness:.1,side:Vt,depthWrite:!1}),n,!1),n.forEach(d=>{Es.push([d[0],.815,d[2],[.38,.95,.38]]),_d.push(d)})}var Ts=new bt;Ee.add(Ts);var mo={};function hM(r,e="#fff",t="#142030"){let i=r+e;if(mo[i])return mo[i];let s=Tt(192,96,(n,a,o)=>{n.fillStyle=e,n.beginPath(),n.roundRect(10,14,a-20,o-28,34),n.fill(),n.fillStyle=t,n.font="700 50px Montserrat,Arial,sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(r,a/2,o/2+3)});return mo[i]=new Gr({map:s,toneMapped:!1,fog:!1,depthTest:!1})}var sa=new Set($r.filter(r=>r.n=="GM").map(r=>r.id)),hh=new bt;Ee.add(hh);var uM;function dM(){return uM||=new Gr({map:Tt(384,96,(r,e,t)=>{r.fillStyle="#ffb52e",r.beginPath(),r.roundRect(8,12,e-16,t-24,36),r.fill(),r.fillStyle="#1c1200",r.font="700 48px Montserrat,Arial,sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText("Reserved",e/2,t/2+3)}),toneMapped:!1,fog:!1,depthTest:!1})}{let r=$r.find(n=>n.n=="GM"),e=new Gt({color:16758062,toneMapped:!1}),t=new Ye(new Gs(1.5,.035,8,64),e);t.rotation.x=ce/2,t.position.set(r.x,.05,r.z),Ee.add(t);let i=new Gt({map:Tt(256,128,(n,a,o)=>{n.fillStyle="#ffb52e",n.fillRect(0,0,a,o),n.fillStyle="#1c1200",n.font="700 46px Montserrat,Arial",n.textAlign="center",n.fillText("Reserved",a/2,80)}),toneMapped:!1}),s=new Pi(.4,.2);Ee.userData.signs=()=>{hh.clear();for(let n of $r)if(sa.has(n.id)){let a=new bt,o=Math.hypot(n.x,n.z+3)||1,l=n.n=="GM"?0:n.kind[0]=="R"?.44:.24;a.position.set(n.x+n.x/o*l,.79,n.z+(n.z+3)/o*l),a.scale.setScalar(n.kind[0]=="R"&&n.n!="GM"?1.25:1);for(let c of[0,ce]){let h=new Ye(s,i);h.position.set(0,.11,c?-.012:.012),h.rotation.y=c,a.add(h)}hh.add(a)}}}function Dd(){Ts.clear();for(let r in mo)delete mo[r];for(let r of $r){let e=r.n=="GM",t=sa.has(r.id)?["#ffb52e","#1c1200"]:r.status=="booked"?["#ffb52e","#1c1200"]:r.status=="occupied"?["#6b7078","#c9ced4"]:r.zone.startsWith("Prem")?["#e7e9ec","#1a2430"]:r.n=="GM"?["#5b3a8c","#fff"]:["#12161c","#7fe0ff"],i=new cs(e?dM():hM(r.n,...t));if(i.position.set(r.x,r.y,r.z),i.scale.set(e?2.7:1.25,e?.68:.625,1),i.userData=r,i.renderOrder=9,Ts.add(i),r.sprite=i,!r.hit){let s=new Ye(new Ht(r.kind[0]=="R"?1.1:.62,r.kind[0]=="R"?1.1:.62,.9,10),new Gt);s.position.set(r.x,.45,r.z),s.updateMatrixWorld(),s.userData=r,r.hit=s,zm.push(s)}}}var pM=new Promise(r=>{let e=ze("fcss");e.media=="all"?r():e.addEventListener("load",()=>r())}),Vm=(...r)=>pM.then(()=>document.fonts?.load(...r));Dd();Vm("700 50px Montserrat").then(Dd).catch(()=>{});{let r=Si(125);Se(2.6,1.1,.9,ne.white,ii(626),0,r-.1),Se(1.5,.09,.6,ne.dark,ii(626),1.05,r-.1);for(let u of[-.45,.45])Ot(.2,.2,.03,ne.steel,ii(626)+u,1.14,r-.1);Se(.3,.06,.4,ne.steel,ii(626),1.14,r-.1);for(let u of[-1,1]){let f=ii(626)+u*4.6;Ot(.04,.04,1.5,ne.black,f,0,r,Ee,8);let _=Se(.5,.85,.45,ne.black,f,1.45,r);_.rotation.y=u*.25,Se(.75,.7,.75,ne.black,u*3.4+ii(626),0,r)}let e=8.6,t=4.7,i=Si(80),s=Tt(1024,512,(u,f,_)=>{let m=u.createLinearGradient(0,0,f,_);m.addColorStop(0,"#1a0f52"),m.addColorStop(.5,"#2347c8"),m.addColorStop(1,"#0c1740"),u.fillStyle=m,u.fillRect(0,0,f,_);for(let g=0;g<60;g++)u.fillStyle=`rgba(255,${190+se()*60},${120+se()*120},${se()*.5})`,u.beginPath(),u.arc(se()*f,se()*_,se()*7,0,7),u.fill();u.fillStyle="#fff",u.textAlign="center",u.font="600 118px Montserrat,Arial",u.fillText("B\xB7HE\u039BVEN",f/2,_/2+30),u.font="500 34px Montserrat,Arial",u.fillText("BY  BARCEL\xD3",f/2,_/2+92)}),n=new Gt({map:s,toneMapped:!1});n.color.setScalar(.85);let a=jt(new Pi(e-1,3.3),n,0,2.85,i+.13);a.castShadow=!1,Se(e-.9,3.4,.2,ne.black,0,1.15,i);let o=[],l=(u,f)=>{let _=new rt().subVectors(f,u),m=_.length(),g=new Ht(.022,.022,m,6);g.applyQuaternion(new oi().setFromUnitVectors(new rt(0,1,0),_.normalize())),g.translate((u.x+f.x)/2,(u.y+f.y)/2,(u.z+f.z)/2),o.push(g)},c=(u,f,_,m)=>{let g=Math.round(u.distanceTo(f)/.4),y=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([M,x])=>_.clone().multiplyScalar(M*.15).addScaledVector(m,x*.15));for(let M of y)l(u.clone().add(M),f.clone().add(M));for(let M=0;M<g;M++){let x=u.clone().lerp(f,M/g),w=u.clone().lerp(f,(M+1)/g);for(let E=0;E<4;E++)l(x.clone().add(y[E]),w.clone().add(y[(E+1)%4]))}},h=new rt(1,0,0),p=new rt(0,1,0),d=new rt(0,0,1);for(let u of[-1,1])c(new rt(u*e/2,0,i),new rt(u*e/2,t,i),h,d),c(new rt(u*e/2,t,i),new rt(u*e/2,t,i+1.6),h,p);c(new rt(-e/2,t,i),new rt(e/2,t,i),p,d),Ee.add(mr(new Ye(Ys(o),ne.steel)));for(let u=0;u<6;u++){let f=-3.5+u*1.4,_=[6966271,3842303][u%2],m=Ot(.13,.1,.32,ne.black,f,t-.5,i+.1,Ee,12);m.rotation.x=-.5,gh(f,t-.5,i+.35,1.8,_)}}{let r=ii(708)+3.6,e=Si(120);for(let t=0;t<6;t++){let i=.3+t*.55,s=1.15*(1-t/6.6);jt(new Fs(s,.95,24),ne.leaf,r,i+.45,e);for(let n=0;n<s*46;n++){let a=se()*7;Es.push([r+Math.cos(a)*s*(.98-.5*(n%5)/5),i+.05+.42*(n%5)/5*1.1,e+Math.sin(a)*s*(.98-.5*(n%5)/5)])}}jt(new zs(.17),ne.gold,r,4.15,e)}{for(let[f,_,m,g]of[[17+.7,.75,0,-21.6],[17+.7,.75,0,-38]])Se(f,_,.6,ne.beige,m,0,g);for(let f of[-1,1])Se(.6,.75,16.4,ne.beige,f*17/2,0,-29.8);let o=new Fs(Math.SQRT1_2,1.9,4,1,!0);o.rotateY(ce/4);let l=new kt({color:4156032,roughness:.06,metalness:.6,transparent:!0,opacity:.72,side:Vt}),c=jt(o,l,0,.75+1.9/2,-29.8);c.scale.set(17,1,16.4),c.castShadow=!1;let h=[],p=new rt(0,.75+1.9,-29.8),d=(f,_)=>{let m=new rt().subVectors(_,f),g=m.length(),y=new Nt(.07,g,.07);y.applyQuaternion(new oi().setFromUnitVectors(new rt(0,1,0),m.normalize())),y.translate((f.x+_.x)/2,(f.y+_.y)/2+.03,(f.z+_.z)/2),h.push(y)},u=(f,_)=>.75+1.9*(1-Math.max(Math.abs(f)/(17/2),Math.abs(_- -29.8)/(16.4/2)));for(let f of[-1,1])for(let _ of[-1,1])d(new rt(f*17/2,.75,-29.8+_*16.4/2),p);for(let f=1;f<6;f++){let _=f/6,m=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([g,y])=>new rt(g*_*17/2,.75+1.9*(1-_),-29.8+y*_*16.4/2));for(let g=0;g<4;g++)d(m[g],m[(g+1)%4])}for(let f=-5;f<=5;f++){let _=f*17/12,m=Math.abs(_)/(17/2);for(let y of[-1,1])d(new rt(_,.75,-29.8+y*16.4/2),new rt(_,u(_,-29.8+y*m*16.4/2),-29.8+y*m*16.4/2));let g=f*16.4/12;for(let y of[-1,1])d(new rt(y*17/2,.75,-29.8+g),new rt(y*m*17/2,u(y*m*17/2,-29.8+g),-29.8+g))}Ee.add(mr(new Ye(Ys(h),ne.dark))),ih(-17/2,-21.6+.75,-4.6,-21.6+.75,.5,.45,16,.35),ih(4.6,-21.6+.75,17/2,-21.6+.75,.5,.45,16,.35);for(let f of[-1,1]){ih(f*(17/2+.65),-21.6,f*(17/2+.65),-38,.4,.4,14,.4);for(let _=0;_<6;_++){let m=-22.6-_*2.9;Ot(.28,.22,.45,ne.pot,f*13.8,0,m),Js(f*13.8,.85,m,.42,.42,.42,130,30)}}for(let f of[-1,1])Se(2.9,.03,20,ne.carpet,f*11.4,.004,-30).castShadow=!1;for(let f of[-1,1])for(let _=0;_<3;_++){let m=-20.6-_*0,g=f*11.4+(_-1)*1.55;_!=1&&(Ot(.2,.22,.04,ne.gold,g,0,m),Ot(.03,.03,1,ne.gold,g,0,m,Ee,10),jt(new ui(.06,12,8),ne.gold,g,1.03,m))}}{let r=[],e=new bt,t=[16777215,14674431,10470655,16729140,13482239,16777215,8825087],i=5,s=11,n=.72,a=t.map(o=>new kt({color:o,emissive:o,emissiveIntensity:.25,roughness:.2}));a.forEach(o=>o.userData.led=1);for(let o=0;o<i;o++)for(let l=0;l<s;l++){let c=Se(n-.02,.08,n-.02,a[Math.floor(se()*t.length)],(o-(i-1)/2)*n,.03,(l-(s-1)/2)*n,e);c.castShadow=!1}Se(i*n+.3,.07,s*n+.3,ne.dark,0,0,0,e),e.position.set(ii(277),0,Si(193)),e.rotation.y=-.53,Ee.add(e),Ee.userData.led=a}var Wm=new kt({color:4947950,emissive:3105791,emissiveIntensity:.3});{let r=new bt;Ee.add(r);let e=[[150,310],[128,370],[114,430],[106,490]].map(([i,s])=>new rt(ii(i)-1.2,0,Si(s))),t=new us(e);for(let i=0;i<14;i++){let s=t.getPointAt(i/14),n=t.getPointAt((i+1)/14),a=s.clone().lerp(n,.5),o=Math.atan2(n.x-s.x,n.z-s.z),l=s.distanceTo(n)+.05,c=Se(.65,1.05,l,ne.white,a.x,0,a.z,r);c.rotation.y=o;let h=Se(.85,.05,l+.02,ne.dark,a.x,1.05,a.z,r);h.rotation.y=o;let p=Se(.04,.05,l,Wm,a.x+.38,.94,a.z,r);p.rotation.y=o,p.castShadow=!1;for(let d=0;d<4;d++){let u=[3107642,9058844,14266954,5930920,14344162],f=s.clone().lerp(n,(d+.5)/4);Ot(.035,.035,.2,Xe(u[(i+d)%5],{roughness:.15}),f.x-.14,1.1,f.z,r,8),Ot(.012,.02,.09,Xe(u[(i+d)%5],{roughness:.15}),f.x-.14,1.3,f.z,r,8)}}}{let r=Jr([[148,23],[242,65],[92,347],[20,304]].map(([t,i])=>[Math.max(ii(t),-31.5),Si(i)])),e=new br(r,{depth:.18,bevelEnabled:!1});e.rotateX(ce/2),jt(e,ne.white,0,.18,0)}{let r=(n,a)=>[ii(n),Si(a)];ia(Jr([r(1045,162),r(1133,100),r(1284,322),r(1284,405),r(1235,437)]),ne.grass,.03),ia(Jr([r(1029,174),r(1045,162),r(1235,437),r(1224,449)]),ne.stone,.035),ia(Jr([r(975,108),r(1088,34),r(1133,100),r(1029,174)]),Xe(13228524),.03);let e=(n,a,o)=>{let l=new bt;return l.position.set(ii(n),0,Si(a)),l.rotation.y=o,Ee.add(l),l},t=e(1098,150,.78);Se(5,1.08,.75,ne.black,0,0,0,t),Se(5.2,.06,.95,ne.wood,0,1.08,0,t);for(let n=0;n<5;n++)Se(.82,.72,.02,Xe(11127776),(n-2)*.95,.2,-.39,t);let i=[3107642,9058844,14266954,5930920,14344162];for(let n=0;n<34;n++){let a=Xe(i[n%5],{roughness:.15}),o=-2.3+n*.14;Ot(.035,.035,.2,a,o,1.14,.12+n%3*.09,t,8),Ot(.012,.02,.09,a,o,1.34,.12+n%3*.09,t,8)}let s=e(1233,231,-1);Se(5.4,.9,1,ne.white,0,0,0,s),Se(5.4,.04,1.05,ne.dark,0,.9,0,s);for(let n of[-2.6,0,2.6])for(let a of[-.45,.45])Ot(.025,.025,2,ne.black,n,0,a,s,8);Se(5.4,.05,1.05,ne.black,0,2,0,s);for(let n=0;n<9;n++){let a=-2.35+n*.59;Ot(.24,.2,.09,ne.steel,a,.94,n%2?.18:-.18,s),Ot(.2,.2,.04,Xe([13135916,8233786,14201948,11022890][n%4]),a,1.02,n%2?.18:-.18,s),jt(new ui(.06,8,6),Mo,a,1.9,0,s).castShadow=!1}gh(0,1.8,0,4.5,16757852,s)}{let r=(i,s,n)=>{let a=new bt;a.position.set(i,0,s),a.rotation.y=n,Ee.add(a),Se(.68,.06,1.25,ne.teal,0,.34,-.25,a);let o=Se(.68,.06,.8,ne.teal,0,.52,.62,a);o.rotation.x=-.75;for(let l of[-.33,.33])for(let c of[-.8,.35])Se(.05,.34,.05,ne.white,l,0,c,a);Se(.05,.05,1.4,ne.white,-.36,.3,-.2,a),Se(.05,.05,1.4,ne.white,.36,.3,-.2,a)};for(let i=0;i<4;i++)r(25.6+i*1.15,-16.9,0);let e=new bt;Ee.add(e),Se(.5,4,10,ne.leaf,32.6,0,-2.1);for(let i=0;i<2600;i++)(se()>.4?Lo:Io).push([32.32-se()*.1,se()*4.05,-7.1+se()*10,.13+se()*.1,se()*6,se()*3]);for(let i=0;i<120;i++)Es.push([32.2,se()*4,-7+se()*9.8]);let t=Om(.42,Ee);t.position.set(32.05,2.75,-1.4),t.rotation.y=-ce/2,t.children[0].material=new Gt({color:15922687})}{let r=Xe(8623776,{roughness:.8,side:Vt}),e=Tt(512,96,(s,n,a)=>{s.clearRect(0,0,n,a),s.fillStyle="#dfe8ec",s.textAlign="center",s.font="500 44px Montserrat,Arial",s.fillText("B\xB7HE\u039BVEN",n/2,60)}),t=new Gt({map:e,transparent:!0}),i=(s,n,a,o)=>{let l=new bt;l.position.set(s,0,n),l.rotation.y=a,Ee.add(l);for(let c=0;c<o;c++){let h=(c-(o-1)/2)*2.3;Se(2.2,.86,.75,ne.black,h,0,0,l),Se(2.26,.04,.8,ne.white,h,.86,0,l);for(let p of[-1.08,1.08])Ot(.025,.025,2.35,ne.black,h+p,0,-.36,l,8);for(let p of[-1,1]){let d=new lr;d.moveTo(-1.12,0),d.lineTo(-1.12,.42);for(let _=0;_<4;_++){let m=-1.12+_*.56;d.quadraticCurveTo(m+.28,.64,m+.56,.42)}d.lineTo(1.12,0),d.closePath();let u=jt(new Vr(d,8),r,h,2,p*.42,l);u.castShadow=!1;let f=new Ye(new Pi(1.3,.24),t);f.position.set(h,2.2,p*.435),p<0&&(f.rotation.y=ce),l.add(f)}for(let p=0;p<6;p++){let d=h-.9+p*.36;Ot(.15,.12,.07,p%2?ne.steel:ne.white,d,.9,p%2?.1:-.12,l,18),Ot(.12,.12,.035,Xe([13135916,8233786,14860394,11022890,15853263,7027234][p]),d,.965,p%2?.1:-.12,l,14)}jt(new ui(.05,8,6),Mo,h-.5,1.92,0,l).castShadow=!1,jt(new ui(.05,8,6),Mo,h+.5,1.92,0,l).castShadow=!1,gh(h,1.8,0,2.6,16764810,l)}};i(-13.4,13.45,.14,2),i(13.4,13.45,-.14,2)}{let r=Tt(256,128,(s,n,a)=>{s.fillStyle="#0f2a26",s.fillRect(0,0,n,a),s.fillStyle="#7ff0d0",s.font="700 34px Montserrat,Arial",s.textAlign="center",s.fillText("RESTROOMS",n/2,76)}),e=ii(396),t=Si(40);Ot(.04,.04,2,ne.black,e,0,t,Ee,8);let i=Se(.8,.4,.05,new Gt({map:r}),e,1.62,t);i.rotation.y=0}var fM=Rm(0),mM=Rm(1),gM=(r,e,t,i,s,n=0)=>{let a=new bt,o=(p,d)=>{let u=Xe(16777215,{map:fM.clone(),emissiveMap:mM.clone(),emissive:16777215,emissiveIntensity:0,roughness:.85});for(let f of[u.map,u.emissiveMap])f.repeat.set(Math.max(1,Math.round(p/3.6))/4,Math.round(d/3.4)/4);return u.userData.win=1,u},l=o(t,e),c=o(r,e),h=new Ye(new Nt(r,e,t),[l,l,ne.beige,ne.beige,c,c]);return h.position.set(i,n+e/2,s),a.add(h),Ee.add(a),a},tn=new bt,Kr=new bt,Ss=new bt,Zt=new bt;Ee.add(tn,Kr,Ss,Zt);var gt=-8.5,Ki=3.35,Ao=new Gt({color:16757575}),Xm=Xe(15854818,{roughness:.8}),Ro=new kt({color:15854818,emissive:16761466,emissiveIntensity:0,roughness:.8}),jm=Xe(2908278,{roughness:.12,metalness:.45}),ad=Xe(2500652,{roughness:.35}),od=Xe(3877408,{roughness:.8}),$t=Xe(13871219,{roughness:.92}),_M=Xe(8350310,{roughness:.9}),qm=Xe(16777215,{roughness:.9});qm.map=Tt(256,256,(r,e)=>{for(let t=0;t<8;t++)for(let i=-1;i<4;i++){let s=se()*18;r.fillStyle=`rgb(${150+s},${92+s},${80+s})`,r.fillRect(i*64+t%2*32,t*32,63,31)}},.5);var vM=Tt(256,256,(r,e)=>{r.fillStyle="#3f7d99",r.fillRect(0,0,e,e);for(let t=0;t<2;t++)for(let i=0;i<2;i++)r.fillStyle=["#33708c","#376f8c","#2f6985","#3a7692"][(i+t*2+(se()*2|0))%4],r.fillRect(i*128+2,t*128+2,124,124)}),yM=Tt(128,128,(r,e)=>{r.clearRect(0,0,e,e),r.strokeStyle="#4a3024",r.lineWidth=11,r.strokeRect(0,0,e,e),r.lineWidth=8,r.beginPath(),r.moveTo(64,0),r.lineTo(128,64),r.lineTo(64,128),r.lineTo(0,64),r.closePath(),r.stroke(),r.beginPath(),r.arc(64,64,26,0,7),r.stroke();for(let[t,i]of[[0,0],[128,0],[0,128],[128,128]])r.beginPath(),r.arc(t,i,30,0,7),r.stroke()}),Ym=Tt(128,128,(r,e)=>{r.fillStyle="#efe9de",r.fillRect(0,0,e,e),r.strokeStyle="#c3b8a6",r.lineWidth=7;for(let t=0;t<2;t++)for(let i=0;i<2;i++)r.beginPath(),r.arc(32+t*64,32+i*64,22,0,7),r.stroke(),r.strokeRect(t*64,i*64,64,64)}),vd=r=>Tt(256,512,(e,t,i)=>{e.fillStyle=r?"#000":"#cfa26c",e.fillRect(0,0,t,i);for(let s=0;s<2;s++){let n=s*256;if(r){(s||r>1)&&(e.fillStyle=r>1&&!s?"#8a5a2c":"#ffc77c",e.fillRect(72,n+66,112,66));continue}e.fillStyle="#debb8a",e.fillRect(22,n,212,256),e.fillStyle="#c4925c",e.fillRect(52,n+44,152,156);let a=e.createLinearGradient(66,n+58,190,n+186);a.addColorStop(0,"#9dbfcd"),a.addColorStop(.45,"#4d7c92"),a.addColorStop(1,"#27485a"),e.fillStyle=a,e.fillRect(66,n+56,124,134),e.fillStyle="#dfe6e6",e.fillRect(66,n+56,124,9),e.fillRect(124,n+56,6,90),e.fillStyle="#38241b",e.fillRect(58,n+138,140,58),e.strokeStyle="#8c6a50",e.lineWidth=3;for(let o=0;o<5;o++)e.strokeRect(62+o*27,n+142,24,50),e.beginPath(),e.arc(74+o*27,n+167,9,0,7),e.stroke();e.fillStyle="#b98450";for(let o=0;o<3;o++){let l=100+o*28,c=n+226;e.beginPath(),e.moveTo(l,c-8),e.lineTo(l+9,c),e.lineTo(l,c+8),e.lineTo(l-9,c),e.fill()}}}),xM=vd(0),MM=[vd(1),vd(2)];function sh(r,e){let t=new lr,i=(n,a)=>[n*r,a*e],s=(...n)=>t.bezierCurveTo(...n.flat());return t.moveTo(-r/2,0),t.lineTo(-r/2,e*.36),t.lineTo(-r*.455,e*.36),s(i(-.5,.52),i(-.4,.625),i(-.3,.6)),s(i(-.31,.63),i(-.27,.665),i(-.225,.655)),s(i(-.27,.8),i(-.15,.93),i(0,1)),s(i(.15,.93),i(.27,.8),i(.225,.655)),s(i(.27,.665),i(.31,.63),i(.3,.6)),s(i(.4,.625),i(.5,.52),i(.455,.36)),t.lineTo(r/2,e*.36),t.lineTo(r/2,0),t.closePath(),t}function go(r,e,t,i,s,n,a,o,l=0,c=Xm,h=.22){let p=new bt;p.position.set(e,t,i),p.rotation.y=l,r.add(p);let d=sh(s+2*a,n+a);d.holes.push(sh(s,n)),p.add(mr(new Ye(new br(d,{depth:h,bevelEnabled:!1,curveSegments:8}),c)));let u=new Ye(new Vr(sh(s,n),8),o);return u.position.z=.03,p.add(u),p}var Zm=(r,e,t)=>{let i=r.attributes.uv;for(let s=0;s<i.count;s++)i.setXY(s,i.getX(s)*e,i.getY(s)*t);return r},SM=new kt({map:yM,alphaTest:.4,side:Vt,roughness:.8}),bM=Xe(16777215,{map:vM,roughness:.1,metalness:.35}),nh=(r,e,t,i,s,n,a=0)=>{let o=jt(Zm(new Pi(r,e),Math.max(1,Math.round(r/1.1)),Math.max(1,Math.round(e/1.1))),SM,t,i+e/2,s,n);return o.rotation.y=a,o.castShadow=!1,o},_o=(r,e,t,i,s,n,a,o=1.7,l=1.7)=>jt(Zm(new Nt(r,e,t),Math.max(1,Math.round(r/o))/2,Math.max(1,Math.round(e/l))/2),bM,i,s+e/2,n,a),TM=Tt(64,256,(r,e,t)=>{let i=r.createLinearGradient(0,0,e,0);i.addColorStop(0,"rgba(255,170,60,0)"),i.addColorStop(.5,"rgba(255,200,58,1)"),i.addColorStop(1,"rgba(255,170,60,0)"),r.fillStyle=i,r.fillRect(0,0,e,t),r.globalCompositeOperation="destination-in";let s=r.createLinearGradient(0,t,0,0);s.addColorStop(0,"rgba(0,0,0,.95)"),s.addColorStop(1,"rgba(0,0,0,.25)"),r.fillStyle=s,r.fillRect(0,0,e,t)}),Km=new Gt({map:TM,transparent:!0,depthWrite:!1,blending:ji});Po.push({material:Km});var Qn=56.6,zi=Qn/9,Mm=[10,10,10,10,9,8,7,6,5],Sm=[4,4,3,2,1,0,0,0,5],wr=14;for(let r of[1,-1]){let e=r>0?Kr:Ss;e.position.set(r*13,0,-42),e.rotation.y=-r*.9041,Se(Qn+.6,-gt,wr,$t,r*Qn/2,gt,-wr/2-.3,e);for(let t=0;t<9;t++){let i=r*(t+.5)*zi,s=.3+t*.32,n=Mm[t]*Ki,a=Sm[t]*Ki,o=Mm[t]-Sm[t],l=n+Ki+.75;if(o>0){let h=u=>{let f=u.clone();return f.repeat.set(1,o/2),f},p=Xe(16777215,{map:h(xM),emissiveMap:h(MM[(t+(r>0?0:1))%2]),emissive:16777215,emissiveIntensity:0,roughness:.9});p.userData.win=1;let d=mr(new Ye(new Nt(zi,o*Ki,wr+s),[$t,$t,$t,$t,p,p]));d.position.set(i,a+o*Ki/2,(s-wr)/2),e.add(d)}if(a&&t<8&&_o(zi+.02,a,wr-1,i,0,-wr/2-.9,e),Se(zi,Ki+.75,wr+s,$t,i,n,(s-wr)/2,e),Se(zi+.1,.22,.3,$t,i,n-.1,s+.1,e),t==8){Se(zi,n,wr+s-.3,$t,i,0,(s-.3-wr)/2,e),_o(3,n-.8,.15,i,.2,s-.22,e);for(let h=1;h<5;h++)Se(.9,.14,4.4,$t,r*(Qn+.4),h*Ki,-4.5,e),nh(4.4,.95,r*(Qn+.85),h*Ki+.14,-4.5,e,ce/2);for(let h=0;h<5;h++)_o(.1,2.3,3,r*(Qn+.03),h*Ki+.3,-4.5,e)}go(e,i,n+.55,s+.01,2.5,2.75,.24,jm),nh(2.4,.85,i,n+.55,s+.14,e),nh(zi,.95,i,l,s-.15,e);let c=new Ye(new Nt(.2,Math.max(2,n-a-.6),.1),Ao);c.position.set(i+r*(zi/2-.12),a+(n-a)/2,s+.07),e.add(c);{let h=new Ye(new Pi(3.4,Math.max(2,n-a)),Km);h.position.set(i+r*(zi/2-1.2),a+(n-a)/2,s+.2),e.add(h)}if(t>3){for(let h of[-2.2,2.2])for(let p of[-1,-5.4])Se(.2,2.5,.2,od,i+h,l,s+p,e);for(let h of[-1,-5.4])Se(zi+.7,.24,.16,od,i,l+2.5,s+h,e);for(let h=0;h<9;h++)Se(.13,.2,6.4,od,i-zi/2+.2+h*.74,l+2.74,s-3,e)}}{let t=r*zi*3.1,i=11*Ki+.75,s=-5;Se(9,2.6,6,$t,r*zi*1.6,i,-8,e);for(let o of[-2.1,2.1])for(let l of[-2.1,2.1])Se(.7,4.2,.7,$t,t+o,i,s+l,e);Se(4.9,1.2,4.9,$t,t,i,s,e),Se(4.9,1,4.9,$t,t,i+3.4,s,e);let n=new Ht(3.2*1.42,2.5*1.42,.9,4);n.rotateY(ce/4),jt(n,$t,t,i+4.85,s,e);let a=new Ye(new Nt(5.6,.08,5.6),Ao);a.position.set(t,i+4.36,s),e.add(a)}}{let r=tn,e=-42;Se(27,-gt,14,$t,0,gt,e-7.2,r),Se(27,12.4*Ki,14,$t,0,0,e-7.2,r);let t=8.6,i=37,s=sh(t,7);go(r,0,i-7,e-.15,t,7,.8,jm,0,Ro,.4),_o(t,i-4.4,.2,0,3.6,e-.12,r);for(let n of[-1,1]){Se(.8,i-4.6,.4,Ro,n*(t/2+.4),0,e,r);let a=Ym.clone();a.repeat.set(1,24);let o=Xe(16777215,{map:a});Se(1,i-8,.35,o,n*(t/2+1.5),0,e,r)}for(let n of[-1,1])_o(5.6,4*Ki,.2,n*10,0,e-.1,r);for(let n=0;n<4;n++){let a=(n-1.5)*2.1;Se(1.8,2.9,.12,ne.white,a,0,e+.1,r);for(let o of[-.4,.4])Se(.74,2.5,.06,ne.steel,a+o,.05,e+.18,r)}}var uh=[];function Jm(r,e,t,i,s,n,a,o,l){let c=Tt(t,i,s),h=new Gt({map:c,transparent:!0,toneMapped:!1,alphaTest:.02});h.name="logo";let p=new Ye(new Pi(r,e),h);return p.position.set(a,o,l),p.name="Sign "+(uh.length+1),n.add(p),uh.push([h,c,s]),p}Jm(11.5,4.6,1024,410,(r,e,t)=>{r.clearRect(0,0,e,t),r.fillStyle="#fff",r.textAlign="center",r.font='700 275px "Zilla Slab",Rockwell,serif',r.fillText("Barcel\xF3",e/2,238),r.font='700 74px "Zilla Slab",Rockwell,serif',r.fillText("HOTELS & RESORTS",e/2,352,860)},tn,0,39.6,-41.9);Jm(9.6,3.12,1260,410,(r,e,t)=>{r.clearRect(0,0,e,t),r.fillStyle="#fff",r.textAlign="center",r.direction="rtl",r.font='700 138px "Noto Kufi Arabic",Tahoma,sans-serif',r.fillText("\u0628\u0631\u0633\u064A\u0644\u0648 \u0627\u0644\u062C\u062F\u0627\u0641",e/2,150,1180),r.direction="ltr",r.font='700 200px "Zilla Slab",Rockwell,serif',r.fillText("Barcel\xF3 Al Jaddaf",e/2,365,1220)},Zt,0,-.98,Bt+.06);{let r=()=>{for(let[e,t,i]of uh)i(t.image.getContext("2d"),t.image.width,t.image.height),t.needsUpdate=!0};Promise.all(['700 50px "Zilla Slab"','700 50px "Noto Kufi Arabic"'].map((e,t)=>Vm(e,t?"\u0628\u0631\u0633\u064A\u0644\u0648":"B"))).then(r).catch(()=>{})}{let r=[],e=[0];for(let u=0;u<xs.length;u++)r.push(xs[u]);r.unshift([40,-8.8]),r.push([-40,-8.8]);for(let u=1;u<r.length;u++)e.push(e[u-1]+Math.hypot(r[u][0]-r[u-1][0],r[u][1]-r[u-1][1]));let t=u=>{let f=1;for(;f<e.length-1&&e[f]<u;)f++;let _=(u-e[f-1])/(e[f]-e[f-1]||1),m=r[f-1],g=r[f],y=Math.hypot(g[0]-m[0],g[1]-m[1])||1;return{x:m[0]+(g[0]-m[0])*_,z:m[1]+(g[1]-m[1])*_,nx:(g[1]-m[1])/y,nz:-(g[0]-m[0])/y}},i=[],s=(u,f,_,m,g=0)=>{let y=[u.x+u.nx*g,u.z+u.nz*g],M=[f.x+f.nx*g,f.z+f.nz*g];i.push(y[0],m,y[1],M[0],m,M[1],y[0],_,y[1],M[0],m,M[1],M[0],_,M[1],y[0],_,y[1])},n=e[e.length-1],a=160,o=[];for(let u=0;u<a;u++)s(t(n*u/a),t(n*(u+1)/a),gt,.35);let l=u=>{let f=new ut;f.setAttribute("position",new Ne(i.splice(0),3)),f.computeVertexNormals();let _=u.clone();_.side=Vt;let m=mr(new Ye(f,_));return Zt.add(m),m};l($t);for(let u=0;u<a;u++)s(t(n*u/a),t(n*(u+1)/a),gt,gt+1,.08);l(ad);let c=Math.round(n/6.4);for(let u=0;u<c;u++){let f=t(n*(u+.5)/c),_=t(n*u/c),m=Math.atan2(f.nx,f.nz),g=n/c;if(Math.abs(_.x)>12){let y=Se(1.5,1.35,.45,$t,_.x,0,_.z,Zt);y.rotation.y=Math.atan2(_.nx,_.nz)}Math.abs(f.x)>12&&nh(g-1.3,1.05,f.x,.3,f.z,Zt,m)}let h=0;for(let u=0;u<n;u+=.2)t(u).x>0&&(h=u);let p=new kt({color:9071176,emissive:16757850,emissiveIntensity:0,roughness:1});p.name="archWarm";let d=Xe(3812130,{roughness:1});for(let u of[-1,1])for(let f=0;f<6;f++){let _=t(h+u*(16.6+f*7.1)),m=f==0;go(Zt,_.x+_.nx*.02,gt,_.z+_.nz*.02,m?5.4:4.8,m?6.3:5.9,.42,m?p:f%2?_M:d,Math.atan2(_.nx,_.nz),Ro,.3);let g=[_.nz,-_.nx];for(let y=-1;y<2;y++)Js(_.x+_.nx*1.5+g[0]*y*1.7,gt+.45,_.z+_.nz*1.5+g[1]*y*1.7,.95,.5,.55,90)}Se(ri,-gt,3.6,$t,0,gt,Bt-1.8,Zt);for(let u of[-1,1]){Se(4.4,-gt+1.6,3,$t,u*(ri/2+2.2),gt,Bt-2.3,Zt),Se(4.5,1,3.1,ad,u*(ri/2+2.2),gt,Bt-2.3,Zt);let f=Ym.clone();f.repeat.set(.7,.7),go(Zt,u*(ri/2+2.2),gt+1,Bt-.78,1.9,5.6,.25,Xe(16777215,{map:f}),0,Xm,.12),Se(4.2,1,.2,ad,u*5.4,gt,Bt+.05,Zt);let _=new Ye(new Nt(4.4,.1,.12),Ao);_.position.set(u*(ri/2+2.2),1.55,Bt-.75),Zt.add(_)}{let u=new Ye(new Nt(ri,.1,.12),Ao);u.position.set(0,Ks-.05,Bt+.05),Zt.add(u)}go(Zt,0,gt+.1,Bt+.02,5.6,5.6,.42,p,0,Ro,.35);for(let u of[-1.15,0,1.15])Se(1.05,2.6,.1,ne.dark,u,gt+.75,Bt+.08,Zt);for(let u of[-1.15,0,1.15])Se(.85,2.2,.06,p,u,gt+.95,Bt+.13,Zt);for(let u=0;u<4;u++)Se(6-u*.2,.17,.4*(4-u),ne.stone,0,gt+u*.17,Bt+.35+.2*(4-u),Zt)}Zt.name="Street front";tn.name="Hotel tower";Kr.name="Hotel wing east";Ss.name="Hotel wing west";var $m=gM(14,54,12.5,88,17.5,-14),EM=Tt(128,128,(r,e,t)=>{r.fillStyle="#fff",r.fillRect(0,0,e,t),r.fillStyle="#8d97ad";for(let i=0;i<e;i+=16)r.fillRect(i,0,5,t);r.fillStyle="#6f7a94";for(let i=0;i<t;i+=32)r.fillRect(0,i,e,5)},2,5),Qm=new Gt({color:9414844,map:EM,vertexColors:!0,fog:!1}),Nd=new Gr({map:Ad,color:8361983,transparent:!0,depthWrite:!1,blending:ji,fog:!1}),Ud=Nd.clone();Ud.color.set(16771524);var Ar=new bt;Ee.add(Ar);var yd=new Gt({color:10335430,fog:!1}),eg=new Us({color:16766874,size:1.5,sizeAttenuation:!1,fog:!1,transparent:!0});{let r=[];for(let h=0;h<140;h++){let p=-.35+3.7*se(),d=430+se()*60,u=18+se()**2*16,f=7+se()*12,_=new Ye(new Nt(f,u,f),yd);_.position.set(Math.cos(p)*d,u/2-16,Math.sin(p)*d),_.rotation.y=-p,Ar.add(_);for(let m=0;m<u/5;m++)r.push(Math.cos(p)*(d-f),se()*u-16,Math.sin(p)*(d-f)+(se()-.5)*f)}let e=68*ce/180,t=-10.6+Math.sin(e)*430,i=-8+Math.cos(e)*430,s=112/828,n=0,a=[],o=(h,p,d,u,f=0,_=0,m=12)=>{let g=new Ht(h*s,p*s,(u-d)*s,m);g.translate(f*s,n+(d+u)/2*s,_*s);let y=g.attributes.normal,M=g.attributes.uv,x=new Float32Array(y.count*3);for(let w=0;w<y.count;w++){let E=.42+.58*Math.max(0,-y.getX(w)*.35-y.getZ(w)*.93)+(M.getY(w)>.99?.35:0);x.set([E,E,E],w*3)}g.setAttribute("color",new hi(x,3)),a.push(g)};for(let h=0;h<3;h++)for(let p=0;p<9;p++){let d=h*2*ce/3+.5,u=52-p*5.3,f=110+(p*3+h)*18.2;o(9.2-p*.35,9.2-p*.35,-250,f,Math.cos(d)*u,Math.sin(d)*u)}o(12.5,14,-250,606),o(7.5,10,600,650),o(4.6,6.5,645,705),o(2.6,3.6,700,765),o(.7,2,760,828);let l=new Ye(Ys(a),Qm);l.position.set(t,0,i),l.name="Burj Khalifa",Ar.add(l);{let h=new cs(Nd);h.position.set(t+4,52,i+2),h.scale.set(95,190,1),Ar.add(h);let p=new cs(Ud);p.position.set(t-3,112,i-1),p.scale.set(17,17,1),Ar.add(p)}for(let h=0;h<260;h++){let p=se()**1.2*600,d=se()*2*ce,u=(p<500?30*(1-p/640):9)*s;r.push(t+Math.cos(d)*u-3.5*Math.sin(e),p*s,i+Math.sin(d)*u-3.5*Math.cos(e))}for(let[h,p,d]of[[-3.6,17,6],[-2.3,15,7],[-1.1,8,6],[1.2,18,6],[2.4,12,7],[3.7,15,6],[-5.2,10,8],[5.2,11,8]]){let u=e-h*ce/180,f=new Ye(new Nt(d,p+20,d),yd);f.position.set(-10.6+Math.sin(u)*440,p/2-10,-8+Math.cos(u)*440),f.rotation.y=e,Ar.add(f)}let c=new ut;c.setAttribute("position",new Ne(r,3)),Ar.add(new Os(c,eg))}var wM=Xe(4869458,{roughness:.95});{let r=new Ye(new Un(520,48),Xe(12168083,{roughness:1}));r.rotation.x=-ce/2,r.position.y=gt-.12,r.receiveShadow=!0,Ee.add(r);{let t=[];for(let s=0;s<=40;s++){let n=ce*s/40;t.push([Math.cos(n)*52,-8+Math.sin(n)*33.5])}let i=ia(Jr(t),qm,gt+.02);i.name="Pavement"}let e=Se(190,.04,13,wM,0,gt-.03,32.5);e.castShadow=!1;for(let t=-14;t<15;t++)Se(3,.02,.16,ne.white,t*6.5,gt+.02,32.5).castShadow=!1;for(let t=-40;t<41;t++)Se(1.2,.2,.3,t%2?ne.white:ne.black,t*1.22,gt,25.9).castShadow=!1;for(let t of[-1,1]){for(let i=0;i<5;i++)Js(t*(4.7+i*1.1),gt+.5,Bt+1.6,.75,.55,.6,120,8);fd(t*6.1,Bt+1.7,3.6,gt,16,1.7);for(let i=0;i<4;i++)fd(t*(30+i*9),23.6-i*2.2,5.5,gt,16,2.3)}[[13.4],[9.2],[-9.2],[-13.4]].forEach(([t],i)=>{Ot(.06,.09,17,ne.steel,t,gt,21.6,Ee,10),Se(.7,1,.7,ne.stone,t,gt,21.6);let s=Tt(96,64,(o,l,c)=>{i==0?(o.fillStyle="#fff",o.fillRect(0,0,l,c),o.fillStyle="#00732f",o.fillRect(0,0,l,21),o.fillStyle="#111",o.fillRect(0,43,l,21),o.fillStyle="#d1121f",o.fillRect(0,0,26,c)):i==1?(o.fillStyle="#c60b1e",o.fillRect(0,0,l,c),o.fillStyle="#ffc400",o.fillRect(0,16,l,32)):(o.fillStyle="#fff",o.fillRect(0,0,l,c),o.fillStyle="#33414f",o.font="600 13px Arial",o.fillText("BARCEL\xD3",16,37))}),n=new Pi(1.8,1.15,12,1),a=n.attributes.position;for(let o=0;o<a.count;o++)a.setZ(o,Math.sin(a.getX(o)*3.2)*.13);n.computeVertexNormals(),jt(n,Xe(16777215,{map:s,side:Vt}),t+.95,7.7,21.6)})}{let r=new kt({color:15330548,metalness:1,roughness:.045}),e=new kt({color:15774761,metalness:1,roughness:.09}),t=new kt({color:12089930,metalness:1,roughness:.1});Cd.push(r,e,t),Ee.userData.balls=[],Ee.userData.loons=[];let i=new ui(1,40,28),s=(c,h,p,d,u)=>{let f=jt(i,c,h,p,d);return f.scale.setScalar(u),f.userData.lamp0=1,f};[[-7.4,-4,.42],[-6.5,-4.9,.5],[-5.4,-4.2,.36],[-1.6,-8.9,.62],[1.4,-5.6,.5],[4.6,-9.3,.44],[6.6,-5.4,.52],[7.5,-6.1,.4],[3,-3.1,.3],[-3.2,-10.6,.36],[8.9,-3.4,.34]].forEach(([c,h,p])=>Ee.userData.balls.push(s(r,c,-.22+p*.72,h,p))),[[12.6,1.5,-3.2,.3],[12.7,1.25,-6.6,.3],[11.9,1.05,-5.4,.24],[13.2,1.45,-9.4,.3],[-12.2,1.7,-5.2,.42],[-12.6,1.3,-7.3,.28],[4.95,1.5,.75,.4],[-4.95,1.45,.75,.36],[-10.6,1.9,1.1,.42]].forEach(([c,h,p,d])=>{let u=s(e,c,h,p,d);u.scale.y=d*.96,Ee.userData.loons.push(u);let f=Ot(.004,.004,h-d,ne.steel,c,0,p,Ee,5);f.castShadow=!1});for(let c of[-1,1])s(r,c*9.7,.92,1.05,.92),s(r,c*9,1.98,1.2,.3),s(r,c*9.45,2.12,1.3,.26),s(e,c*10.6,.32,.5,.32);for(let c of[-1,1])[[0,.62,.62,0],[.75,.5,.5,1],[-.55,.42,.42,2],[.25,1.55,.55,1],[-.4,1.4,.36,0],[.05,2.4,.42,0],[.5,2.25,.3,2],[-.2,3.05,.3,1],[.2,3.4,.22,0],[1.2,.95,.3,0],[.8,1.35,.26,2]].forEach(([h,p,d,u])=>s([r,e,t][u],c*(4.75+h*.8),p,-18.6+(d<.35?.45:0),d));[[-3.6,.22],[-4.4,.16],[-5.6,.24],[-6.3,.15],[3.6,.2],[4.6,.15],[5.5,.23],[6.4,.17],[-.9,.15],[1,.14]].forEach(([c,h],p)=>s(p%3?e:r,c,h,.86,h)),md.length&&Ut(new ui(.12,20,14),r,md,!1);let n=[];for(let[c,h]of[[-6.9,-3.4],[-1.9,1.9],[3.4,6.9]])for(let p=c;p<=h;p+=.2)n.push([p+(se()-.5)*.09,0,.58+se()*.26,[1,.55+se()*1.1,1]]);Ut((()=>{let c=new Ht(.035,.035,.2,10);return c.translate(0,.1,0),c})(),new kt({color:16773592,emissive:16753479,emissiveIntensity:.28,roughness:.6}),n,!1),n.forEach(c=>{let h=.2*c[3][1]+.035;Es.push([c[0],h,c[2],[.36,.9,.36]]),_d.push([c[0],h-.05,c[2]])});let a=new ut;a.setAttribute("position",new Ne(_d.flatMap(c=>[c[0],.86,c[2]]),3));let o=new Us({map:Ad,color:16756816,size:.75,transparent:!0,depthWrite:!1,blending:ji});Po.push({material:o}),Ee.add(new Os(a,o));let l=Tt(64,256,(c,h,p)=>{let d=c.createLinearGradient(0,0,0,p);d.addColorStop(0,"#fff"),d.addColorStop(1,"#000"),c.fillStyle=d,c.fillRect(0,0,h,p)});Ee.userData.beams=[],[[-3.5,8016639],[-1.2,3116287],[1.2,16732080],[3.5,3116287]].forEach(([c,h],p)=>{let d=new Ht(.05,.55,4.6,24,1,!0);d.translate(0,-2.3,0);let u=new Gt({map:l,color:h,transparent:!0,depthWrite:!1,blending:ji,side:Vt}),f=new Ye(d,u);f.position.set(c,4.3,-19),f.userData.i=p,Ee.add(f),Ee.userData.beams.push(f)})}{let r=new ut;r.setAttribute("position",new Ne([0,-1,0,.55,0,.12,0,1,0,0,-1,0,0,1,0,-.55,0,.12,-1,0,.1,0,.5,0,1,0,.1,-1,0,.1,1,0,.1,0,-.5,0],3)),r.computeVertexNormals();let e=ne.leaf.clone(),t=ne.leaf2.clone();e.side=t.side=Vt,Ut(r,e,Lo),Ut(r,t,Io);let i=new ut,s=[];for(let o=0;o<9;o++){let l=o/9,c=(o+1)/9,h=d=>.75*d-1.15*d*d,p=d=>.16*Math.sin(ce*Math.min(1,d*.9+.08))+.01;for(let d of[-1,1])s.push(l*2,h(l),0,c*2,h(c),0,l*2+.2,h(l)-.12,d*p(l)*2,c*2,h(c),0,c*2+.2,h(c)-.12,d*p(c)*2,l*2+.2,h(l)-.12,d*p(l)*2)}i.setAttribute("position",new Ne(s,3)),i.computeVertexNormals();let n=new Nn(i,e,lh.length),a=new Yt;lh.forEach((o,l)=>{a.position.set(o[0],o[1],o[2]),a.rotation.set(0,o[4],o[5],"YXZ"),a.scale.set(...o[3]),a.updateMatrix(),n.setMatrixAt(l,a.matrix)}),n.computeBoundingSphere(),Ee.add(mr(n))}var aw=Ut(new zs(.035),Cm,Es,!1),uo={top:{value:new ke},mid:{value:new ke},hor:{value:new ke},sun:{value:new rt},sc:{value:new ke},cloud:{value:0}},vh=new Ye(new ui(700,48,32),new Li({side:di,depthWrite:!1,uniforms:uo,vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,mid,hor,sun,sc;uniform float cloud;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p*=2.1;a*=.5;}return s;}
 void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,mid,smoothstep(0.,.22,y));c=mix(c,top,smoothstep(.15,.8,y));float s=max(dot(v,normalize(sun)),0.);c+=sc*(pow(s,6.)*.22+pow(s,220.)*.9);
 float k=smoothstep(.52,.8,fb(v.xz/(y+.18)*1.5+3.))*smoothstep(.02,.2,y);c=mix(c,vec3(1.)*max(max(c.r,c.g),c.b)*1.12,k*cloud);gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));vh.renderOrder=-1;Ee.add(vh);var Qi=new Ya(16777215,3);Qi.castShadow=!0;Qi.shadow.mapSize.set(Cr?2048:4096,Cr?2048:4096);Object.assign(Qi.shadow.camera,{left:-36,right:36,top:36,bottom:-36,near:5,far:150});Qi.shadow.bias=-4e-4;Qi.shadow.normalBias=.035;Ee.add(Qi,Qi.target);Qi.target.position.set(0,0,-8);var ah=new kn(16777215,10061943,1);Ee.add(ah);var Zi=(r,e,t,i,s)=>{let n=new ja(r,0,s,1.6);return n.position.set(e,t,i),Ee.add(n),n},AM=[[Zi(16760696,0,3.2,3.5,16),34],[Zi(16760696,0,3.2,10.5,16),30],[Zi(9063935,0,4.2,-17,26),70],[Zi(15327487,0,3.4,-6.5,20),13],[Zi(16769981,-19,5.5,2,24),62],[Zi(16769981,20,5.5,4,24),62],[Zi(16769981,23,5,-9,22),50],[Zi(16769981,-20,5,-9,22),44],[Zi(16758629,0,5,-30,26),34],[Zi(16757850,0,-4,24,26),70],[Zi(16757850,-24,-4,22,30),60],[Zi(16757850,24,-4,22,30),60]],tg=new Kn(at),ld={},RM=(r,e,t=1)=>r.set(e).multiplyScalar(t),CM={day:{top:[3112912,1],mid:[8371692,1.05],hor:[14281974,1.1],sc:[16774104,1.4],dir:[38,46,22],cloud:.85,sun:[16773336,3.3],hemi:[14478591,12166794,1.05],env:.5,exp:.82,far:11124945,burj:8231605,fog:[13624046,120,520],night:0,amb:[1.05,1.08,1.1],lit:[0,0,0]},sunset:{top:[4875929,.75],mid:[12173258,.85],hor:[16754762,1.25],sc:[16751164,1.5],dir:[56,12,30],cloud:.35,sun:[16753242,1.7],hemi:[11187424,9071192,.8],env:.6,exp:.9,far:8022648,burj:9073800,fog:[14264190,120,620],night:.55,amb:[.42,.45,.62],lit:[.05,.12,.3]},night:{top:[65795,1],mid:[263434,1],hor:[1315610,1],sc:[8952268,.15],dir:[-24,46,-34],cloud:.1,sun:[13159679,.3],hemi:[8158374,3814449,.5],env:.3,exp:1.12,far:1317420,burj:12832767,fog:[526348,90,480],night:1,amb:[.1,.1,.2],lit:[.03,.055,.36]}},xd=new qs(256,{type:Ii}),$n=new ps(.3,900,xd),bm=null,Zr=0;function PM(){if(Zr==1&&$n.coordinateSystem!==at.coordinateSystem&&($n.coordinateSystem=at.coordinateSystem,$n.updateCoordinateSystem()),Zr>6){let s=tg.fromCubemap(xd.texture).texture;Cd.forEach(n=>{let a=!n.envMap;n.envMap=s,n.envMapIntensity=Od=="night"?2.1:1,a&&(n.needsUpdate=!0)}),bm?.dispose(),bm=s,Zr=0;return}let r=[Hi,Ts,tn,Kr,Ss,Zt,Ar,...Ee.userData.balls,...Ee.userData.loons],e=r.map(s=>s.visible),t=at.toneMapping,i=at.getRenderTarget();r.forEach((s,n)=>s.visible=n>1&&n<7),$n.position.set(0,1.9,-9.5),$n.updateMatrixWorld(),at.toneMapping=qi,at.setRenderTarget(xd,Zr-1),at.render(Ee,$n.children[Zr-1]),at.setRenderTarget(i),at.toneMapping=t,r.forEach((s,n)=>s.visible=e[n]),Zr++}var Md=[];Ee.traverse(r=>{for(let e of[].concat(r.material||[]))e.name=="archWarm"&&!Md.includes(e)&&Md.push(e)});var Od;function No(r){Od=r,Zr=1,at.shadowMap.needsUpdate=!0;let e=CM[r];for(let i of["top","mid","hor","sc"])RM(uo[i].value,...e[i]);if(uo.sun.value.set(...e.dir),r=="sunset"&&(uo.sun.value.y=-4),uo.cloud.value=e.cloud,Qi.position.set(...e.dir).add(Qi.target.position),Qi.color.set(e.sun[0]),Qi.intensity=e.sun[1],ah.color.set(e.hemi[0]),ah.groundColor.set(e.hemi[1]),ah.intensity=e.hemi[2],!ld[r]){let i=new Ln;i.add(vh.clone()),ld[r]=tg.fromScene(i,0,1,900).texture}Ee.environment=ld[r],Ee.environmentIntensity=e.env,at.toneMappingExposure=e.exp,yd.color.set(e.far),Qm.color.set(e.burj),eg.opacity=e.night,Nd.opacity=e.night*.42,Ud.opacity=e.night,Ee.fog=new wa(...e.fog);let t=e.night;AM.forEach(([i,s])=>i.intensity=s*t),Po.forEach(i=>i.material.opacity=i.isSign?t*.95+0:t*.8),Um.color.set(t?14673663:3356220),ho.emissiveIntensity=t*.62,To.emissiveIntensity=t*.26,Eo.emissiveIntensity=t*.62,Ee.userData.beams.forEach(i=>i.material.opacity=t*.17),Cm.color.set(t?16762458:13616544).multiplyScalar(t?1.9:1),Ao.color.set(t?16764730:13871219).multiplyScalar(t?.6+t*1.1:.95),Ro.emissiveIntensity=t*.75,Md.forEach(i=>i.emissiveIntensity=t*1.1);for(let[i]of uh)i.color.setScalar(t?1:.97);Mo.color.set(t?16769702:16117728).multiplyScalar(t?2:1),Wm.emissiveIntensity=.15+t*1.4,Ee.userData.led.forEach(i=>i.emissiveIntensity=.12+t*.9),Ee.traverse(i=>{i.userData.lamp&&(i.material.emissiveIntensity=.2+t*2.4);for(let s of[].concat(i.material||[]))s.userData?.win&&(s.emissiveIntensity=t*.2)}),Hi.material.uniforms.amb.value.setRGB(...e.amb),Hi.material.uniforms.lit.value.setRGB(...e.lit),Uo("modes","m",r),r!="night"&&Rr&&!mt.on&&Oo(!1)}var Uo=(r,e,t)=>document.querySelectorAll(`#${r} button`).forEach(i=>i.setAttribute("aria-pressed",i.dataset[e]===t));if(!window.__noMerge){Ee.updateMatrixWorld(!0);let r=[tn,Kr,Ss,Zt,Pr,er],e=new Set([Ar,Ts,vh,Hi,$m,...r]),t=(i,s)=>{let n=new Qe().copy(i.matrixWorld).invert(),a={},o=l=>{for(let c of[...l.children]){if(s&&e.has(c)||(o(c),!c.isMesh||c.isInstancedMesh||Array.isArray(c.material)||c.userData.lamp||c.userData.lamp0||c.userData.zone||c.children.length||c.material.transparent&&c.material.blending!==ji||c.material.isShaderMaterial))continue;let h=c.material.uuid+c.castShadow+c.receiveShadow;(a[h]??=[]).push(c)}};o(i);for(let l of Object.values(a)){if(l.length<2)continue;let c=l.map(p=>{let d=p.geometry.index?p.geometry.toNonIndexed():p.geometry.clone();for(let u in d.attributes)["position","normal","uv"].includes(u)||d.deleteAttribute(u);return d.attributes.uv||d.setAttribute("uv",new Ne(new Float32Array(d.attributes.position.count*2),2)),d.morphAttributes={},d.applyMatrix4(new Qe().multiplyMatrices(n,p.matrixWorld))}),h=new Ye(Ys(c),l[0].material);h.castShadow=l[0].castShadow,h.receiveShadow=l[0].receiveShadow,i.add(h),l.forEach(p=>{p.removeFromParent(),p.geometry.dispose()})}};r.forEach(i=>t(i)),t(Ee,!0)}at.shadowMap.autoUpdate=!1;var yh=Cr?26e3:8e4,vo={o:3,v:3,c:3,q:4},$s=new ut;for(let r in vo)$s.setAttribute(r,new hi(new Float32Array(yh*vo[r]),vo[r]).setUsage(Fu));$s.setAttribute("position",$s.attributes.o);for(let r=0;r<yh;r++)$s.attributes.q.setXYZW(r,-99,.1,0,0);var Sd={t:{value:0},px:{value:1}},bs=new Os($s,new Li({uniforms:Sd,transparent:!0,depthWrite:!1,blending:ji,vertexShader:`attribute vec3 o,v,c;attribute vec4 q;uniform float t,px;varying vec3 vc;varying float a;
 void main(){float age=t-q.x-q.z*.032,L=abs(q.y);float on=step(0.,age)*step(age,L);float k=age/L;bool flash=q.y<0.;
  vec3 p=o+(flash?vec3(0.):v*(1.-exp(-1.9*age))/1.9-vec3(0.,1.,0.)*(1.15*age*age+.3*age)*length(v)*.045);
  float tw=.72+.28*sin(age*38.+o.x+v.y*9.);
  a=on*(flash?sin(min(1.,k*1.15)*3.14159)*.16:(1.-k*k)*pow(.86,q.z)*mix(1.,tw,step(.45,k)));
  vc=mix(vec3(1.,.95,.85),c,flash?1.:smoothstep(0.,.12,k))*(L<1.62&&!flash?.42:1.);vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=on>0.?projectionMatrix*m:vec4(2.,2.,2.,1.);
  gl_PointSize=max(q.w*px/-m.z,flash?1.:1.6*px/760.);}`,fragmentShader:`varying vec3 vc;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;float g=exp(-d*d*3.2)-.04;if(g<=0.)discard;gl_FragColor=vec4(vc*1.75*g*a,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));bs.frustumCulled=!1;bs.visible=!1;Ee.add(bs);var ra=new kn(16777215,5588019,0);Ee.add(ra);var Rr=!1,vs=0,bd=0,Td=0,ig=0,dh=0,Xt=Math.random,ph=new ke,ea=["#ffd27a","#ffb52e","#ff4d5e","#ff5fd2","#8f6bff","#3fa9ff","#3df0c8","#7dff6a","#ffffff"];function fh(r,e,t,i,s,n,a,o,l,c,h){let p=$s.attributes,d=vs;p.o.setXYZ(d,r,e,t),p.v.setXYZ(d,i,s,n),p.c.setXYZ(d,a.r,a.g,a.b),p.q.setXYZW(d,o,l,h,c),vs=(d+1)%yh}var Zs=0,Tm=0;function LM(){if(Zs!=vs){for(let r in vo){let e=$s.attributes[r],t=vo[r];vs>Zs?e.addUpdateRange(Zs*t,(vs-Zs)*t):(e.addUpdateRange(Zs*t,(yh-Zs)*t),vs&&e.addUpdateRange(0,vs*t)),e.needsUpdate=!0}Zs=vs}}function Fd(r,e,t,i,s,n,a,o){let l=ph.set(ea[Xt()*ea.length|0]).clone(),c=ph.set(ea[Xt()*ea.length|0]).clone();o=="willow"&&(l.set("#ffc861"),c.set("#ffe3a8"));let h=Xt()*ce,p=o=="ring";for(let d=0;d<n;d++){let u=1-2*(d+.5)/n,f=d*2.39996,_=Math.sqrt(1-u*u),m=new rt(_*Math.cos(f),u,_*Math.sin(f));if(p){let x=d/n*2*ce;m.set(Math.cos(x),Math.sin(x)*Math.sin(h),Math.sin(x)*Math.cos(h))}let g=i*1.9*(p?1:d%3?.94+Xt()*.12:.52+Xt()*.1),y=d%3?l:c,M=(o=="willow"?3.3:2.1)+Xt()*.6;for(let x=0;x<a;x++)fh(r,e,t,m.x*g,m.y*g,m.z*g,y,s,M,i*(p?.034:.046)*Math.max(.4,1-x*.05),x*(o=="willow"?1.4:1))}fh(r,e,t,0,0,0,l,s,-.9,i*3.4,0),dh=Math.min(1,dh+i/70),ra.color.lerp(l,.6)}var dr={x:-10.6+Math.sin(68*ce/180)*430,z:-8+Math.cos(68*ce/180)*430,k:112/828};function rg(r){let e=ig++%46,t=e>=34,i=e<34?Math.floor(e/34*12):0,s=(n,a,o)=>{let l=(40+n*46)*dr.k,c=(34*(1-n/15)+7)*dr.k;for(let h=0;h<o;h++){let p=h/o*2*ce+a,d=Math.cos(p),u=Math.sin(p),f=ph.set(t?["#ffd27a","#ffffff","#ff6b8b"][n%3]:ea[(n+(e>>2))%ea.length]);for(let _=0;_<7;_++){let m=(_-3)*.17,g=(t?17:14)*(.8+Xt()*.35);for(let y=0;y<4;y++)fh(dr.x+d*c,l,dr.z+u*c,d*g*Math.cos(m),g*(.5+Math.sin(m)),u*g*Math.cos(m),f,r,1.25+Xt()*.35,1.15,y)}}};if(t){if(e%2==0)for(let n=0;n<13;n++)s(n,n*.4,Cr?4:6)}else s(i,e*.5,6),s(Math.max(0,i-4),-e*.5,4);if(e%3==0){let n=828*dr.k;for(let a=0;a<16;a++){let o=Xt()*2*ce,l=22+Xt()*12;for(let c=0;c<5;c++)fh(dr.x,n*.94,dr.z,Math.cos(o)*l*.28,l,Math.sin(o)*l*.28,ph.set("#ffe0a0"),r,1.7,1.3,c)}}}function sg(r,e,t,i){let s=2+Math.tan(t)*i,n=["peony","peony","ring","willow"][Xt()*4|0];Fd(Ue.position.x*.2+Math.sin(e)*i,s,Math.cos(e)*i,i*(.1+Xt()*.07),r,n=="ring"?80:Cr?120:260,Cr?7:n=="willow"?16:12,n)}function ng(r){if(Rr&&r>bd){let e=Ue.getWorldDirection(new rt),t=Math.atan2(e.x,e.z),i=ur.clamp(.36*Ue.aspect,.26,.62);sg(r,t+(Xt()*2-1)*i,.17+Xt()*.3+(e.z<-.4?.3:0),250+Xt()*110),Xt()<.55&&Fd(dr.x+(Xt()*2-1)*46,84+Xt()*62,dr.z+(Xt()*2-1)*46,14+Xt()*13,r,Cr?80:140,Cr?4:6,Xt()<.3?"ring":"peony"),bd=r+(.16+Xt()*.3)*(Ue.aspect<1?2.1:1)}if(Rr&&r>Td&&(rg(r),Td=r+.17),Rr)Tm=r+5;else if(r>Tm){bs.visible=!1,ra.intensity=0;return}LM(),Sd.t.value=r,Sd.px.value=at.domElement.height/Math.tan(Ue.fov*ce/360)/2,dh*=.965,ra.intensity+=((Rr?.1:0)+dh*.55-ra.intensity)*.09}function ag(r){r&&!mt.on&&!tr&&IM(),Oo(r)}function IM(){zo(fr[fr.length-1])}function Oo(r){if(Rr=r,ze("fw").setAttribute("aria-pressed",r),r){if(Od!="night"&&No("night"),bs.visible=!0,bd=Td=0,ig=0,yi){for(let e=0;e<9;e++)rg(9-e*.12);for(let e=0;e<6;e++)sg(8.7-e*.25,1.05+(e-2.5)*.16,.24+e%3*.09,300);Fd(dr.x,122,dr.z,16,8.6,140,5,"peony"),ng(9.2),ra.intensity=.2,bs.visible=!0}}else yi&&(bs.visible=!1)}var DM={fire:{p:[-10.6,1.7,-8],t:[.45,4.75,-2.4],f:38},street:{p:[13,-6.6,60],t:[0,5.5,0]},burj:{p:[-10.6,1.7,-8],t:[2.05,3.1,-1.1]},hotel:{p:[7,27,-39],t:[0,0,-4.5]},pool:{p:[3.4,1.75,-15],t:[-.2,2.7,2]},dome:{p:[0,15,-6.5],t:[0,0,6.9],open:1},plan:{p:[0,66,-6.02],t:[0,0,-6],open:1}},Qr=0,pi=null,xh=!1,Bd=!0,yi=matchMedia("(prefers-reduced-motion:reduce)").matches;function Mh(r){xh=r,at.shadowMap.needsUpdate=!0,er.visible=!r,ze("roof").setAttribute("aria-pressed",r),ze("roof").textContent=r?"Close roof":"Open roof"}function NM(r,e){let t=Ue.aspect,i=new rt(...r.t),s=new rt(...r.p),n=e=="pool"||e=="burj"||e=="fire"?1:Math.max(1,(e=="dome"?1.25:e=="street"?1.5:1.62)/t);return[i.clone().add(s.sub(i).multiplyScalar(Math.min(n,2.9))),i]}function Qs(r,e){pg(),ir(r!="street");let t=DM[r];Ue.fov=t.f||42,Ue.updateProjectionMatrix();let[i,s]=NM(t,r);Mh(!!t.open),Uo("views","v",r),si.maxDistance=230,r=="plan"&&(Ue.aspect<1?(s.set(1.5,0,-2.5),i.set(1.52,Math.max(100,56/Ue.aspect),-2.5)):i.set(0,i.y,s.z+.02)),e||yi?(Ue.position.copy(i),si.target.copy(s),si.update(),pi=null):pi={a:Ue.position.clone(),b:si.target.clone(),p:i,t:s,s:Qr}}ze("views").onclick=r=>{r.target.dataset.v&&(Fo(),Qs(r.target.dataset.v))};ze("modes").onclick=r=>r.target.dataset.m&&No(r.target.dataset.m);ze("roof").onclick=()=>Mh(!xh);ze("fw").onclick=()=>ag(!Rr);var ir=r=>{Bd=Ts.visible=r,ze("nums").setAttribute("aria-pressed",r)};ze("nums").onclick=()=>ir(!Bd);si.addEventListener("start",()=>{pi=null,Uo("views","v","")});var yo=new Za,Ed,en=at.domElement,UM="971506129150",ta=r=>r.zone.includes("ome"),tr=null,$i=null;{let r={},e={};$r.forEach(t=>e[t.n]=(e[t.n]||0)+1),$r.forEach(t=>{r[t.n]=(r[t.n]||0)+1,t.title="Table "+t.n,t.ref=t.n+(e[t.n]>1?` (${r[t.n]} of ${e[t.n]})`:""),t.area=ta(t)?"Inside the dome":t.kind[0]=="R"?t.x>26?"Round table on the lawn, by the buffet":"Round table by the pool":t.x>0?"Terrace edge, Burj Khalifa side":t.z>4.5?"Terrace edge, garden side":"Poolside, near the dance floor"})}var og=r=>{let e=new Ye(new zn(.88,1,56),new Gt({color:r,transparent:!0,toneMapped:!1,depthWrite:!1}));return e.rotation.x=-ce/2,e.visible=!1,Ee.add(e),e},OM=og(16777215),FM=(r,e)=>{r.visible=!!e,e&&(r.scale.setScalar(e.kind[0]=="R"?1.95:1.3),r.position.set(e.x,.06,e.z))};function lg(){Dd(),Ee.userData.signs()}var Em="";async function zd(){try{let r=await fetch("/api/tables");if(!r.ok)return;let e=(await r.json()).reserved,t=[...e].sort().join();if(t==Em)return;Em=t;for(let i of $r)i.n!="GM"&&(e.includes(i.id)?sa.add(i.id):sa.delete(i.id));lg(),tr&&ug(tr),yi&&es(Qr)}catch{}}function wm(r,e){pg(),yi?(Ue.position.copy(r),si.target.copy(e),si.update(),pi=null):pi={a:Ue.position.clone(),b:si.target.clone(),p:r,t:e,s:Qr}}function Gd(r){let e=tr;if(!e)return;Mh(!1),ir(!1),Uo("views","v",""),ze("see1").setAttribute("aria-pressed",!r),ze("see2").setAttribute("aria-pressed",r),Ue.fov=r?50:42,Ue.updateProjectionMatrix();let t=!ta(e)&&e.z>-.5&&Math.abs(e.x)>8,i=(t?new rt(Math.sign(e.x)*10.5,1.9,-12):new rt(0,1.9,ta(e)?-14:-3)).sub(new rt(e.x,1.35,e.z));ta(e)&&(i.x*=.25),i.normalize();let s=Ue.aspect<1;if(r){let n=new rt(e.x,1.35,e.z).addScaledVector(i,e.kind[0]=="R"?-.95:-.5);n.y=1.42;let a=n.clone().addScaledVector(i,6);a.y=1.3,wm(n,a)}else{let n=i.clone();n.y=0,n.normalize();let a=(e.kind[0]=="R"?4.3:ta(e)?2.5:3.1)*(s?1.35:1),o=new rt(e.x,0,e.z).addScaledVector(n,-a);o.y=e.kind[0]=="R"?2.5:2.05,wm(o,new rt(e.x,s?.45:.85,e.z))}}var cg=null;function hg(r){tr||(cg=Mi?{p:Ue.position.clone(),yaw:xi,pitch:pr}:null),tr=r,ze("card").hidden=!1,ze("send").hidden=!1,ug(r),ze("send").href=`https://wa.me/${UM}?text=${encodeURIComponent(`Hello B-Heaven, I like table ${r.ref}, ${r.area.toLowerCase()}. Is it available?`)}`,$i=null,Sh(),Gd(!1)}function ug(r){let e=sa.has(r.id);ze("pt").textContent=r.n=="GM"?"Reserved table":r.title,ze("pz").textContent=r.area+(e?". This table is already reserved.":""),ze("send").hidden=e}function Fo(){tr=null,ze("card").hidden=!0}ze("close").onclick=()=>{let r=cg;if(Fo(),ir(!0),r){let e=dg(r.yaw,r.pitch);Th([r.p],r.p.clone().add(e))}else vg()};addEventListener("keydown",r=>r.key=="Escape"&&tr&&ze("close").onclick());ze("see1").onclick=()=>Gd(!1);ze("see2").onclick=()=>Gd(!0);var xo=[0,0];function Sh(){let r=ze("tip");if(FM(OM,$i),en.style.cursor=$i?"pointer":"",!$i){r.hidden=!0;return}let e=document.createElement("b"),t=document.createElement("p");e.textContent=$i.n=="GM"?"Reserved table":$i.title,t.textContent=sa.has($i.id)?"Already reserved":$i.area,r.replaceChildren(e,t),r.hidden=!1;let i=r.getBoundingClientRect();r.style.left=Math.min(innerWidth-i.width-8,xo[0]+16)+"px",r.style.top=Math.max(8,Math.min(innerHeight-i.height-8,xo[1]+16))+"px"}function Hd(r,e){yo.setFromCamera(new J(r/innerWidth*2-1,1-e/innerHeight*2),Ue);let t=i=>xh||!ta(i.object.userData)||Mi;if(Bd){let i=yo.intersectObjects(Ts.children.filter(s=>s.visible),!1).filter(t)[0];if(i)return i.object.userData}return yo.intersectObjects(zm,!1).filter(t)[0]?.object.userData||null}en.addEventListener("pointermove",r=>{r.pointerType=="touch"||r.buttons||(xo[0]=r.clientX,xo[1]=r.clientY,$i=Hd(...xo),Sh())});en.addEventListener("pointerleave",()=>{$i=null,Sh()});var Mi=!1,xi=0,pr=0,St=null,ys=null,kd=1.68,dg=(r,e)=>new rt(Math.sin(r)*Math.cos(e),Math.sin(e),Math.cos(r)*Math.cos(e)),bh=(r,e)=>{let t=e.clone().sub(r).normalize();return[Math.atan2(t.x,t.z),Math.asin(ur.clamp(t.y,-1,1))]};function pg(){Mi=!1,St=null,Gi&&(Gi=null,wd(0)),si.enabled=!0}function fg(){let r=Ue.getWorldDirection(new rt);[xi,pr]=[Math.atan2(r.x,r.z),Math.asin(r.y)],Mi=!0,si.enabled=!1,pi=null}var BM=r=>r*r*(3-2*r);function Th(r,e,t={}){Mi||fg(),Mh(!1),Ue.fov=t.fov||(Ue.aspect<1?64:52),Ue.updateProjectionMatrix(),Uo("views","v","");let i=r[r.length-1],[s,n]=e?bh(i,e):[xi,0],a=[Ue.position.clone(),...r],o=0;for(let c=1;c<a.length;c++)o+=a[c].distanceTo(a[c-1]);if(yi||o<.02&&!e){Ue.position.copy(i),xi=s,pr=n,St=null,t.done?.();return}let l=((s-xi+ce)%(2*ce)+2*ce)%(2*ce)-ce;St={c:o>.05?new us(a,!1,"centripetal"):null,end:i,s:Qr,d:1e3*(t.time||ur.clamp(o/3.6,.9,5.5)),y0:xi,dy:l,p0:pr,p1:n,done:t.done,via:t.via,see:e}}var zM=(r,e,t=.2)=>(r/(11.2+t))**2+((e+2.6)/(10.2+t))**2<1&&e<t-.75-(Math.abs(r)<3.9?1.35*Math.sin(ce*(r+3.9)/7.8):0)||Math.abs(r)<11.2+t&&e>-2.6&&e<t-.75-(Math.abs(r)<3.9?1.35*Math.sin(ce*(r+3.9)/7.8):0),GM=(r,e)=>{let t=Math.abs(r);return e>-.15&&e<17.6&&t>7.1&&t<8.2||e>-.1&&e<.85&&t<8.1&&!(t<2.3||t>3.6&&t<6.5)?!0:e>16.6&&e<17.8&&t<8.2},Am=(r,e,t)=>-r*(e-r*13)*.7861+(t+42)*.6181,Bo=(r,e)=>{let t=Math.abs(r);return zM(r,e)||GM(r,e)||e>-9&&(t/33)**3+((e+9)/24.2)**3>1||e<-39.5||t>38||Am(1,r,e)<2&&r>10||Am(-1,r,e)<2&&r<-10||t<9.6&&e<-20.6||e>-5.6&&e<5.6&&Math.abs(r+26.5+e*.17)<.95?!1:!(t<6.4&&e<-15.6&&e>-20.6)},mh=(r,e)=>{let t=Math.ceil(Math.hypot(e[0]-r[0],e[1]-r[1])/.25);for(let i=1;i<t;i++)if(!Bo(r[0]+(e[0]-r[0])*i/t,r[1]+(e[1]-r[1])*i/t))return!1;return!0},HM=[[0,-1.35],[0,2.2],[5,-.3],[-5,-.3],[8.7,-.3],[-8.7,-.3],[12.4,-.8],[-12.4,-.8],[13,-7],[-13,-7],[9.6,-12.4],[-9.6,-12.4],[0,-14.4],[8.5,-15.2],[-8.5,-15.2],[11.6,-21],[-11.4,-21],[9.8,8],[-9.8,8],[2.9,-.7],[-2.9,-.7],[12.4,-13],[-12.4,-13]];function Vd(r,e){if(mh(r,e))return[e];let t=[r,...HM,e],i=t.length,s=Array(i).fill(1e9),n=[],a=[];for(s[0]=0;;){let l=-1;for(let c=0;c<i;c++)!n[c]&&(l<0||s[c]<s[l])&&(l=c);if(l<0||s[l]>=1e9)return[e];if(l==i-1)break;n[l]=1;for(let c=1;c<i;c++)if(!n[c]){let h=Math.hypot(t[c][0]-t[l][0],t[c][1]-t[l][1]);s[l]+h<s[c]&&mh(t[l],t[c])&&(s[c]=s[l]+h,a[c]=l)}}let o=[];for(let l=i-1;l>0;l=a[l])o.unshift(t[l]);return o}function kM(r,e,t,i){let s=[Ue.position.x,Ue.position.z],n=Ue.position.y<3&&Ue.position.y>.5,a=(n&&Bo(...s)?Vd(s,[r,e]):[[r,e]]).map(o=>new rt(o[0],kd,o[1]));if(Th(a,t||null,{...i,time:n?0:2.6}),!t&&St&&a.length){let o=a.length>1?a[a.length-2]:Ue.position,l=a[a.length-1].clone().sub(o);if(l.y=0,l.length()>.6){let[c]=bh(new rt,l);St.dy=((c-xi+ce)%(2*ce)+2*ce)%(2*ce)-ce,St.p1=-.03}}}var Gi=null,wd=r=>ze("fd").style.opacity=r;function zo(r,e={}){let t=r.at,i=Ue.position,s=Mi&&i.y>.5&&i.y<3&&Bo(i.x,i.z),n=0;if(s){let a=[[i.x,i.z],...Vd([i.x,i.z],t)];for(let o=1;o<a.length;o++)n+=Math.hypot(a[o][0]-a[o-1][0],a[o][1]-a[o-1][1])}if(s&&n<(e.far||9))return kM(...t,r.see,e);if(yi)return Th([new rt(t[0],kd,t[1])],r.see,e);St=null,Gi={s:Qr,q:r,o:e}}function VM(r){let e=r-Gi.s;if(!Gi.hit&&e>=300){Gi.hit=1;let{q:t,o:i}=Gi,s=new rt(t.at[0],kd,t.at[1]),n=t.see.clone().sub(s);n.y=0,n.normalize();let a=s.clone().addScaledVector(n,-1.5);Mi||fg(),Ue.position.copy(Bo(a.x,a.z)&&mh([a.x,a.z],t.at)?a:s),[xi,pr]=bh(s,t.see),Th([s],t.see,{...i,time:1.8})}e>=700?(Gi=null,wd(0)):wd(e<300?e/300:Math.min(1,(700-e)/340))}var Co=og(16761405);Co.scale.setScalar(.45);function mg(r,e){yo.setFromCamera(new J(r/innerWidth*2-1,1-e/innerHeight*2),Ue);let t=yo.ray.intersectPlane(new ci(new rt(0,1,0),0),new rt);return t&&t.distanceTo(Ue.position)<(Mi?32:140)&&Math.abs(t.x)<36&&t.z>-42&&t.z<18?t:null}var gg=(r,e)=>{let t=Ue.position;return wh.filter(i=>!Mi||Math.hypot(i.at[0]-t.x,i.at[1]-t.z)>1.2).sort((i,s)=>Math.hypot(i.at[0]-r,i.at[1]-e)-Math.hypot(s.at[0]-r,s.at[1]-e))[0]},Eh=()=>!ze("intro").hidden||!ze("tc").hidden;en.addEventListener("pointerdown",r=>{Ed=[r.clientX,r.clientY],ys=Mi?[r.clientX,r.clientY]:null,$i=null,Sh(),Co.visible=!1;try{en.setPointerCapture(r.pointerId)}catch{}});en.addEventListener("pointermove",r=>{if(ys&&r.buttons){if(St||Gi)return void(ys=[r.clientX,r.clientY]);mt.on&&(mt.look=1500);let e=.0042*Ue.fov/52;xi+=(r.clientX-ys[0])*e,pr=ur.clamp(pr+(r.clientY-ys[1])*e,-.9,1.1),ys=[r.clientX,r.clientY];return}if(r.pointerType!="touch"&&!r.buttons&&!Eh()&&!tr){let e=$i?null:mg(r.clientX,r.clientY),t=e&&gg(e.x,e.z);Co.visible=!!t,t&&Co.position.set(t.at[0],.07,t.at[1])}});en.addEventListener("pointerup",r=>{let e=Ed;if(ys=Ed=null,!e||Math.hypot(r.clientX-e[0],r.clientY-e[1])>7||Eh())return;let t=Hd(r.clientX,r.clientY);if(t)return hg(t);if(tr)return;let i=mg(r.clientX,r.clientY);if(i){let s=gg(i.x,i.z);s&&zo(s)}});addEventListener("keydown",r=>{if(mt.on){r.key=="Escape"&&ze("end").click();return}!Mi||Eh()||tr||St||Gi||(r.key=="ArrowLeft"&&(xi+=.12),r.key=="ArrowRight"&&(xi-=.12))});var Yr=(r,e,t)=>new rt(r,e,t),fr=[{n:"Red carpet",h:"Arrive on the red carpet",p:"Past the festive lights and down to the pool terrace.",at:[-11.4,-33],see:Yr(-9.6,1.9,-14)},{n:"Pool",h:"The pool terrace",p:"Chrome balls on the water, gold balloons above, and the dome glowing behind.",at:[-6.4,-14.7],see:Yr(1.2,2.7,0)},{n:"Pool tables",h:"Round tables by the pool",p:"Silver linen, candles, mirror balls and a party hat waiting at your seat.",at:[17.9,-10.2],see:Yr(12.6,.75,-2.6)},{n:"Dome",h:"Inside the dome",p:"Garlands at the door, warm pendant lights and open views on every side.",at:[0,1.7],see:Yr(-.5,2.15,12)},{n:"Stage view",h:"The stage across the water",p:"Purple light, the big screen and balloon towers, seen from the front of the dome.",at:[-.2,-1.5],see:Yr(0,2.5,-19)},{n:"Dance floor",h:"The dance floor",p:"Lit from below, between the pool and the poolside tables.",at:[-23.6,-15.6],see:Yr(-13.5,1,-8.2)},{n:"Burj view",h:"The Burj Khalifa view",p:"Look up at midnight. The fireworks are straight ahead.",at:[-12.6,-9.4],see:Yr(1.2,4.2,-3.4),fire:1}],wh=[...fr,{n:"Garden side tables",at:[-14.2,3.6],see:Yr(-21,.9,8)},{n:"Burj side tables",at:[11.6,3],see:Yr(17,1.1,8)}],co=["Red carpet","Pool","Stage view","Dome","Pool tables","Burj side tables","Burj view","Garden side tables","Dance floor"].map(r=>wh.find(e=>e.n==r)),WM=[-1,1].map(r=>{let e=document.createElement("button");return e.hidden=!0,e.onclick=()=>zo(e.q),ze("pl").append(e),e});function XM(){let r=Mi&&!mt.on&&!tr&&!St&&!Gi&&!Eh(),e=Ue.position,t=0;r&&co.forEach((i,s)=>{let n=a=>Math.hypot(a.at[0]-e.x,a.at[1]-e.z);n(i)<n(co[t])&&(t=s)}),WM.forEach((i,s)=>{if(i.hidden==r&&(i.hidden=!r),!r)return;let n=co[(t+(s?1:co.length-1))%co.length];i.q!=n&&(i.q=n,i.textContent=s?n.n+" \u203A":"\u2039 "+n.n)})}var mt={on:!1,i:0,t:0,auto:!0,look:0},cd=6e3;fr.forEach((r,e)=>{let t=document.createElement("span");t.innerHTML="<i><b></b></i>",ze("bars").append(t)});var _g=[...ze("bars").querySelectorAll("b")];function Wd(r){if(r<0&&(r=0),r>=fr.length)return jM();let e=fr[r];mt.on=!0,mt.i=r,mt.t=-1,document.body.classList.add("tour"),ze("tc").hidden=!1,ze("ui").hidden=!0,ze("intro").hidden=!0,document.body.classList.remove("intro"),Fo(),ir(!1),Co.visible=!1,ze("tt").textContent=e.h,ze("tp").textContent=e.p,_g.forEach((i,s)=>i.style.width=s<r?"100%":"0"),!!e.fire!==Rr&&Oo(!!e.fire),zo(e,{...{done:()=>{mt.t=0}},far:r==1?22:9})}function jM(){mt.on=!1,document.body.classList.remove("tour"),ze("tc").hidden=!0,ze("ui").hidden=!1,Rr&&Oo(!1),vg()}function vg(){Fo(),ze("ui").hidden=!1,Qs("hotel"),ir(!0)}function qM(){ze("intro").hidden=!0,document.body.classList.remove("intro"),ze("ui").hidden=!1,ir(!0),zo(fr[1])}ze("tour").onclick=()=>{mt.auto=!0,Wd(0)};ze("map").onclick=()=>{Fo(),yi||ir(!0),Qs("plan")};ze("end").onclick=()=>{mt.on=!1,document.body.classList.remove("tour"),ze("tc").hidden=!0,ze("ui").hidden=!1,Rr&&Oo(!1),ir(!0)};var hd=0;function YM(r,e){if(!ze("intro").hidden&&!yi){hd+=e;let t=Math.sin(hd*11e-5)*.33,i=Ue.aspect<1,s=i?104:62,n=i?t*.35+.05:t+.21;Ue.position.set(Math.sin(n)*s,-6.4+3*(1-Math.cos(hd*9e-5)),Math.cos(n)*s),si.target.set(0,i?-3:5.5,0)}if(Gi&&VM(r),St){let t=Math.min(1,(r-St.s)/St.d),i=BM(t);if(St.c?Ue.position.copy(St.c.getPointAt(i)):Ue.position.lerp(St.end,i),St.via){let s=ur.smoothstep(i,.6,1),[n,a]=bh(Ue.position,St.via.clone().lerp(St.see,s)),o=Math.min(1,t*5);xi=St.y0+(((n-St.y0+ce)%(2*ce)+2*ce)%(2*ce)-ce)*o,pr=St.p0+(a-St.p0)*o}else xi=St.y0+St.dy*i,pr=St.p0+(St.p1-St.p0)*i;if(t==1){let s=St.done;St=null,s?.()}}else!Gi&&mt.on&&mt.t>=0&&(mt.look>0?ys||(mt.look-=e):mt.auto&&(mt.t+=e,xi+=e*12e-6),_g[mt.i].style.width=Math.min(100,mt.t/cd/(mt.i==fr.length-1&&mt.auto?2:1)*100)+"%",mt.t>=cd&&mt.auto&&(mt.i<fr.length-1||mt.t>cd*2)&&Wd(mt.i+1));if(Mi){let t=mt.on&&fr[mt.i].fire&&mt.t>=0?34:52,i=t-Ue.fov;Math.abs(i)>.05&&(Ue.fov+=yi?i:i*Math.min(1,e*.0016),Ue.updateProjectionMatrix()),Ue.lookAt(Ue.position.clone().add(dg(xi,pr)))}}lg();zd();setInterval(()=>!document.hidden&&zd(),6e4);document.addEventListener("visibilitychange",()=>!document.hidden&&zd());window.__cam=()=>[...Ue.position.toArray(),xi,pr].map(r=>+r.toFixed(1));window.__routes=()=>{let r=[],e=wh.map(t=>t.at);for(let t of e)for(let i of e){let s=[t,...Vd(t,i)];for(let n=1;n<s.length;n++)mh(s[n-1],s[n])||r.push([s[n-1],s[n]].join(">"))}return[r.length,[...new Set(r)].slice(0,8).join(" ; "),e.map(t=>Bo(...t)).join()]};window.__t={info:$r,hit:Hd,openT:hg,project:r=>{let e=new rt(r.x,.7,r.z).project(Ue);return[(e.x+1)/2*innerWidth,(1-e.y)/2*innerHeight]}};var oh=0,po=0,th=Math.min(devicePixelRatio,1.75);function ZM(r){if(po++,oh+=r,po==45){let e=oh/po;po=oh=0,e>27&&th>.8&&(th=Math.max(.8,th*.82),at.setPixelRatio(th),Xd())}}function Xd(){Ue.aspect=innerWidth/innerHeight,Ue.updateProjectionMatrix(),at.setSize(innerWidth,innerHeight)}addEventListener("resize",Xd);Xd();function es(r){let e=Math.min(80,r-Qr);if(Qr=r,YM(r,e),yi||Ee.userData.beams.forEach(s=>{let n=r*5e-4+s.userData.i*1.7;s.rotation.set(-1.02+Math.sin(n)*.22,0,Math.sin(n*.8)*.55,"ZXY")}),yi||Ee.userData.balls.forEach((s,n)=>{s.position.y+=Math.sin(r*.0012+n)*4e-4}),yi||Ee.userData.loons.forEach((s,n)=>{s.position.x+=Math.sin(r*7e-4+n*2)*9e-4,s.position.y+=Math.cos(r*9e-4+n)*7e-4}),pi){let s=Math.min(1,(r-pi.s)/1500),n=s*s*(3-2*s);Ue.position.lerpVectors(pi.a,pi.p,n),si.target.lerpVectors(pi.b,pi.t,n),s==1&&(pi=null)}Mi||!ze("intro").hidden&&!yi||si.update(),!ze("intro").hidden&&!yi&&Ue.lookAt(si.target);let t=Ue.position,i=s=>{let n=s===Kr?1:-1,a=t.x-n*13,o=t.z+42;return-n*a*.7861+o*.6181};if(Kr.visible=i(Kr)>3.4,Ss.visible=i(Ss)>3.4,tn.visible=t.z>-41.6&&(Kr.visible||Ss.visible||t.z>-20),Zt.visible=!0,t.y<gt+1?t.y=gt+1:t.y<.5&&t.z<16.5&&Math.abs(t.x)<34&&t.z>-41&&(t.y=.5),$m.visible=t.x<40&&t.y<45,Ar.visible=t.y<50,hh.children.forEach(s=>s.rotation.y=Math.atan2(t.x-s.position.x,t.z-s.position.z)),Ts.children.forEach(s=>{let n=s.position.distanceTo(t),a=ur.clamp(n*.034,.55,1.75),o=s.userData.n=="GM";s.scale.set(o?a*2.1:a,o?a*.525:a/2,1),s.visible=(xh||!s.userData.zone.includes("ome")||Mi)&&(!Mi||n<15)}),yi||(Hi.material.uniforms.time.value=r/1e3,bs.visible&&ng(r/1e3)),Zr&&!window.__stub)do PM();while(Zr&&window.__all);XM(),at.render(Ee,Ue),!document.hidden&&e&&ZM(e)}No("night");ir(!1);Qs("street",!0);var ud=new URLSearchParams(location.search);window.__fire=(r,e)=>{let t=100;No("night"),ag(!0),ir(!1),Qs(e||"fire",!0);let i=at.render;for(at.render=()=>{};t<100+r;)t+=1/30,es(t*1e3);at.render=i,es(t*1e3)};location.hash=="#fireworks"&&setTimeout(()=>{mt.auto=!1,Wd(fr.length-1)},300);window.__places=wh.map(r=>r.at);window.__draw=()=>es(1234);window.__fly=()=>{pi&&(Ue.position.copy(pi.p),si.target.copy(pi.t),pi=null)};window.__shot=(r,e,t=!0)=>(No(e),ir(t),Qs(r,!0),es(1234),[at.info.render.calls,at.info.render.triangles]);window.__run=(r,e=Qr)=>{window.__stub=1;let t=at.render;at.render=()=>{};for(let i=e;i<e+r;i+=33)es(i);at.render=t,window.__stub=0,es(Qr+1)};(async()=>{if(ud.has("still"))window.__all=1;else{let e=n=>new Promise(a=>setTimeout(a,n)),t=Hi.visible,i=at.compileAsync(Ee,Ue);at.setRenderTarget(Hi.getRenderTarget()),Hi.visible=!1;let s=at.compileAsync(Ee,Ue);Hi.visible=t,at.setRenderTarget(null),await Promise.race([Promise.all([i,s]).catch(()=>{}),e(12e3)])}ze("go1").onclick=ze("tour").onclick,ze("go2").onclick=qM,es(performance.now()),po=oh=0;let r=ze("load");r.style.opacity=0,r.style.pointerEvents="none",setTimeout(()=>r.remove(),ud.has("still")?0:650),ze("st").textContent="",window.__ready=1,ud.has("still")||(at.setAnimationLoop(es),want&&ze(want).click())})();
