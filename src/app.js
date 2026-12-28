import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {Reflector} from 'three/addons/objects/Reflector.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

/* ------------------------------------------------------------------ layout
   Table positions are read off the seating plan (pixels, 1290 x 680).
   X() and Z() turn plan pixels into metres. z = 0 is the pavilion front;
   the pool and the hotel are at negative z. Outside the pavilion the plan is
   widened by 4.2 m, because the real pool is wider than the pavilion. */
const T = `151 366 221,119 454 221,150 355 268,118 432 262,146 220 292 .24,151 288 295,149 352 317,117 429 301,151 271 352,148 348 362,116 420 348,145 179 364 .24,151 263 402,147 352 411,115 415 393,144 142 439 .24,151 261 453,110 233 548,111 299 552,112 363 554,113 422 555,143 233 615,142 296 615,147 360 617,140 420 618,129 889 537,129 959 538,128 1025 540,129 889 576,129 959 577,128 1025 578,128 861 627,127 927 627,126 992 627,125 1056 627`.split(',').map(s=>s.split(' '));
const R = `132 863 295,131 874 371,130 878 457,130 967 353,122 1017 243,133 1146 230,134 1212 298,135 1242 376`.split(',').map(s=>s.split(' '));
const D = `185 500 407,181 500 433,177 500 458,173 500 482,152 585 406,158 585 431,152 585 458,158 585 482,152 673 405,158 673 431,152 673 457,158 673 482,174 760 455,170 760 481,167 501 549,163 501 575,159 501 601,158 501 627,166 586 549,162 586 575,157 586 601,156 586 627,165 674 549,161 674 575,155 674 601,154 674 627,164 759 548,160 759 574,153 759 600,152 759 626`.split(',').map(s=>s.split(' '));
const X = px => { const d = px-636; return Math.abs(d)>181 ? Math.sign(d)*(Math.abs(d)*.0414+4.2) : d*.0414; };
const Z = py => (py-390)*(py>390 ? .05 : .062);

const $ = i => document.getElementById(i), V3 = THREE.Vector3, PI = Math.PI;
let seed = 7; const rnd = () => (seed = (seed*16807)%2147483647)/2147483647;

const renderer = new THREE.WebGLRenderer({antialias:true, preserveDrawingBuffer:false});
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
document.body.prepend(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(42, 1, .2, 900);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; controls.maxPolarAngle = PI*.6; controls.minDistance = 3; controls.maxDistance = 95;

/* ---------------------------------------------------------------- textures */
function tex(w,h,draw,rx=1,ry=rx,srgb=true){
  const c = document.createElement('canvas'); c.width=w; c.height=h; draw(c.getContext('2d'),w,h);
  const t = new THREE.CanvasTexture(c); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(rx,ry);
  if(srgb) t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=renderer.capabilities.getMaxAnisotropy(); return t;
}
const paving = tex(1024,1024,(g,w)=>{ // 4 x 8 porcelain slabs, running bond
  for(let r=0;r<8;r++)for(let c=-1;c<4;c++){
    const x=c*256+(r%2)*128,y=r*128,v=rnd()*10-5; g.fillStyle=`rgb(${212+v},${203+v},${190+v})`; g.fillRect(x,y,256,128);
    for(let i=0;i<14;i++){g.fillStyle=`rgba(${rnd()>.5?'255,250,240':'150,138,122'},${rnd()*.09})`;g.fillRect(x+rnd()*90,y+rnd()*128,60+rnd()*110,1+rnd()*3);}
    g.strokeStyle='#a79c8c';g.lineWidth=2;g.strokeRect(x,y,256,128);
  }},1/4.8);
const mosaic = tex(512,512,(g,w)=>{const c=['#2f86cc','#1f6fbd','#3c9bd8','#164f9c','#2a78c6','#4aa8df','#123f86'];
  g.fillStyle='#7fb4d8';g.fillRect(0,0,w,w);
  for(let y=0;y<32;y++)for(let x=0;x<32;x++){g.fillStyle=c[Math.floor(rnd()*rnd()*1.25*c.length)%c.length];g.fillRect(x*16+.6,y*16+.6,14.8,14.8);}},.42);
const bandTex = tex(256,64,(g,w,h)=>{g.fillStyle='#8fb0d6';g.fillRect(0,0,w,h);for(let y=0;y<4;y++)for(let x=0;x<16;x++){g.fillStyle=['#17398c','#1f4aa5','#122d73'][Math.floor(rnd()*3)];g.fillRect(x*16+1,y*16+1,14,14);}});
const stripes = tex(512,64,(g,w,h)=>{for(let i=0;i<16;i++){g.fillStyle=i%2?'#f2b63a':'#fbf4e4';g.fillRect(i*32,0,32,h);}});
const glow = tex(128,128,g=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.25,'rgba(255,255,255,.45)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128);});
const facade = (lit)=>tex(1024,1024,(g,w)=>{ // 4 bays x 4 floors
  g.fillStyle=lit?'#000':'#dcb68d';g.fillRect(0,0,w,w);
  for(let r=0;r<4;r++)for(let c=0;c<4;c++){const x=c*256,y=r*256;
    if(!lit){g.fillStyle='#e9cba6';g.fillRect(x+34,y+22,188,206);g.fillStyle='#c79f77';g.fillRect(x+48,y+36,160,178);
      const l=g.createLinearGradient(x,y+44,x+140,y+206);l.addColorStop(0,'#a9c4cf');l.addColorStop(.5,'#5d7c8b');l.addColorStop(1,'#35505f');g.fillStyle=l;g.fillRect(x+56,y+44,144,162);
      g.fillStyle='#e8eef0';g.fillRect(x+126,y+44,4,162);
      g.strokeStyle='#4d3426';g.lineWidth=4;g.strokeRect(x+54,y+148,148,60);for(let i=0;i<4;i++){const a=x+54+i*37;g.strokeRect(a,y+148,37,60);g.beginPath();g.moveTo(a,y+148);g.lineTo(a+37,y+208);g.moveTo(a+37,y+148);g.lineTo(a,y+208);g.stroke();}
      g.fillStyle='#c79f77';for(let i=0;i<3;i++)g.fillRect(x+100+i*24,y+238,10,9);
      g.fillStyle='#b98f68';g.fillRect(x+4,y,3,256);
    }else if(rnd()>.45){g.fillStyle=['#ffcf8a','#e8a85c','#8a6a44'][Math.floor(rnd()*3)];g.fillRect(x+56,y+44,144,100);}
  }});

/* ---------------------------------------------------------------- materials */
const M = (color,o={})=>new THREE.MeshStandardMaterial({color,roughness:.7,...o});
const mat = {
  wall:M(0xf3efe8,{roughness:.85}), beige:M(0xdcb890,{roughness:.9}), floor:M(0xffffff,{map:paving,roughness:.55}),
  dark:M(0x22252a,{roughness:.5}), black:M(0x0e0f12,{roughness:.45}), white:M(0xf7f5f1,{roughness:.6}), cloth:M(0xf4efe4,{roughness:.9}),
  rope:M(0x8b8580,{roughness:.95}), steel:M(0xd5d9dd,{metalness:1,roughness:.18}), gold:M(0xc7963f,{metalness:1,roughness:.25}),
  leaf:M(0x3f7a35,{roughness:.9}), leaf2:M(0x5c9640,{roughness:.9}), trunk:M(0x6d4d33), pot:M(0x6e737a,{roughness:.6}), stone:M(0xcfc6b8),
  glass:new THREE.MeshStandardMaterial({color:0x9fc4d2,transparent:true,opacity:.16,roughness:.05,metalness:.2,depthWrite:false}),
  carpet:M(0x7d1622,{roughness:1}), wood:M(0x8b5a35), teal:M(0x7fcac6,{roughness:.9}), rattan:M(0x7b2d3b,{roughness:.9}), grass:M(0x6fae3d,{roughness:1}),
};
const bulb = new THREE.MeshBasicMaterial({color:0xffe2a6}), fairy = new THREE.MeshBasicMaterial({color:0xffca62});
const sh = (m,c=true,r=true)=>{m.castShadow=c;m.receiveShadow=r;return m;};
const put = (geo,m,x=0,y=0,z=0,p=scene)=>{const o=sh(new THREE.Mesh(geo,m));o.position.set(x,y,z);p.add(o);return o;};
const box = (w,h,d,m,x,y,z,p)=>put(new THREE.BoxGeometry(w,h,d),m,x,y+h/2,z,p);      // y = underside
const cyl = (r1,r2,h,m,x,y,z,p,s=24)=>put(new THREE.CylinderGeometry(r1,r2,h,s),m,x,y+h/2,z,p);
const flatShape = (shape,m,y,p=scene)=>{const g=new THREE.ShapeGeometry(shape,64);g.rotateX(PI/2);const ix=g.index;for(let i=0;i<ix.count;i+=3){const a=ix.getX(i);ix.setX(i,ix.getX(i+1));ix.setX(i+1,a);}const o=new THREE.Mesh(g,m.clone());g.computeVertexNormals();const n=g.attributes.normal;for(let i=0;i<n.count;i++)n.setXYZ(i,0,1,0);o.position.y=y;o.receiveShadow=true;p.add(o);return o;}; // shape (x,z)
const poly = pts=>{const s=new THREE.Shape();pts.forEach(([a,b],i)=>i?s.lineTo(a,b):s.moveTo(a,b));s.closePath();return s;};

/* ------------------------------------------------------------------- pool */
const PB=-.75; // pool back edge
function poolPts(e=0){ // half-round with the pavilion terrace bulging into it
  const a=[],rx=11.2+e,rz=10.2+e,cz=-2.6;
  a.push([-rx,PB]);for(let i=0;i<=64;i++){const t=PI+PI*i/64;a.push([Math.cos(t)*rx,cz+Math.sin(t)*rz]);}a.push([rx,PB]);
  if(e<=0)for(let i=0;i<=24;i++){const t=i/24;a.push([3.9-7.8*t,PB-1.35*Math.sin(PI*t)]);}
  return a;
}
const edge=[];for(let i=0;i<=120;i++){const t=PI*i/120,c=Math.cos(t),s=Math.sin(t),k=2/3;edge.push([34*Math.sign(c)*Math.abs(c)**k,-9+25.5*s**k]);}
const HZ=-41; // hotel facade
const terrace=poly([[14,HZ],[40,-8.8],...edge,[-40,-8.8],[-14,HZ]]); terrace.holes.push(new THREE.Path(poolPts().map(p=>new THREE.Vector2(...p))));
flatShape(terrace,mat.floor,0);
const ring=(o,i,m,y)=>{const s=poly(poolPts(o));s.holes.push(new THREE.Path(poolPts(i||-.001).map(p=>new THREE.Vector2(...p))));return flatShape(s,m,y);};
ring(.55,0,M(0xe2d6c2,{roughness:.7}),.012); ring(.95,.55,M(0x8f867c,{roughness:.8}),.008);
{ // mosaic band on the inside wall
  const p=poolPts(),pos=[],uv=[],idx=[];let L=0;p.push(p[0]);
  p.forEach((q,i)=>{if(i)L+=Math.hypot(q[0]-p[i-1][0],q[1]-p[i-1][1]);pos.push(q[0],0,q[1],q[0],-.6,q[1]);uv.push(L/1.6,1,L/1.6,0);if(i)idx.push(2*i-2,2*i-1,2*i,2*i,2*i-1,2*i+1);});
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
  scene.add(sh(new THREE.Mesh(g,M(0xffffff,{map:bandTex,side:THREE.DoubleSide,roughness:.25})),false));
}
const small=matchMedia('(max-width:700px)').matches;
const water=new Reflector(new THREE.ShapeGeometry(poly(poolPts().map(([x,z])=>[x,-z])),48),{textureWidth:small?512:1024,textureHeight:small?512:1024,multisample:2,clipBias:.002,shader:{name:'pool',
  uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},tile:{value:null},time:{value:0},lit:{value:new THREE.Color()},amb:{value:new THREE.Color(1,1,1)}},
  vertexShader:`uniform mat4 textureMatrix;varying vec4 vP;varying vec3 vW;void main(){vP=textureMatrix*vec4(position,1.);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
  fragmentShader:`uniform sampler2D tDiffuse,tile;uniform float time;uniform vec3 lit,amb;varying vec4 vP;varying vec3 vW;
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
  }`}});
water.material.uniforms.tile.value=mosaic; water.rotation.x=-PI/2; water.position.y=-.22; scene.add(water);
for(let i=0;i<7;i++){const t=(i+1)/8,x=3.6-7.2*t;cyl(.33,.33,.07,mat.stone,x,-.14,PB-1.35*Math.sin(PI*t)-.85);cyl(.07,.07,.3,mat.steel,x,-.42,PB-1.35*Math.sin(PI*t)-.85);}
function ladder(a){const g=new THREE.Group(),x=Math.cos(a)*11.2,z=-2.6+Math.sin(a)*10.2;
  for(const s of[-.27,.27]){const c=new THREE.CatmullRomCurve3([[s,0,.55],[s,.75,.4],[s,.92,.1],[s,.7,-.2],[s,-.5,-.25]].map(p=>new V3(...p)));g.add(sh(new THREE.Mesh(new THREE.TubeGeometry(c,24,.024,8),mat.steel)));}
  g.position.set(x,0,z);g.rotation.y=Math.atan2(Math.cos(a)/11.2,Math.sin(a)/10.2);scene.add(g);}
ladder(PI*1.22);ladder(PI*1.76);

/* -------------------------------------------------------------- pavilion */
const PW=15.4,PD=14,PE=17.4,WH=4.3,pav=new THREE.Group(),roof=new THREE.Group();scene.add(pav,roof);
const px=[-PW/2+.45,-2.95,2.95,PW/2-.45];
px.forEach((x,i)=>box(i%3?.75:.9,3.15,.7,mat.wall,x,0,.35,pav));
box(PW,WH-3.15,.7,mat.wall,0,3.15,.35,roof);
for(const s of[-1,1]){ // side walls with three openings
  for(const z of[4.9,9.3,13.7])box(.35,3.15,.9,mat.wall,s*(PW/2-.175),0,z,pav);
  box(.35,WH-3.15,PE-1.1,mat.wall,s*(PW/2-.175),3.15,.7+(PE-1.1)/2,roof);
  box(.05,1.05,PE-1,mat.glass,s*(PW/2-.18),0,PE/2,pav);
}
box(PW,.5,.4,mat.beige,0,0,PE-.2,pav);box(PW,WH-3.5,.4,mat.beige,0,3.5,PE-.2,roof);
for(const[x,w]of[[-7.1,1.2],[-2.75,.9],[2.75,.9],[7.1,1.2]])box(w,3,.4,mat.beige,x,.5,PE-.2,pav);
for(const[x,w]of[[-4.85,3.3],[0,4.6],[4.85,3.3]])box(w,3,.05,mat.glass,x,.5,PE-.15,pav);
for(let i=0;i<3;i++){const a=px[i]+.4,b=px[i+1]-.4,g=box(b-a,1.05,.04,mat.glass,(a+b)/2,0,.35,pav);g.castShadow=false;}
{ // roof slab with a round opening, dark plinth ring
  const s=poly([[-PW/2,0],[PW/2,0],[PW/2,PE],[-PW/2,PE]]);const h=new THREE.Path();h.absellipse(0,PD/2,5.7,5.7,0,2*PI);s.holes.push(h);
  const g=new THREE.ExtrudeGeometry(s,{depth:.22,bevelEnabled:false,curveSegments:48});g.rotateX(PI/2);put(g,mat.wall,0,WH,0,roof);
  const o=new THREE.Shape();for(let i=0;i<8;i++){const a=PI/8+i*PI/4,r=7.25;o[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r);}const k=new THREE.Path();k.absellipse(0,0,5.8,5.8,0,2*PI);o.holes.push(k);
  const e=new THREE.ExtrudeGeometry(o,{depth:.28,bevelEnabled:false,curveSegments:48});e.rotateX(PI/2);put(e,mat.dark,0,WH+.28,PD/2,roof);
}
box(PW,.03,2.25,M(0xb8b2a8),0,.002,Z(512),pav); // walkway across the middle, as on the plan
/* dome: stacked cut-out shells give the lattice real thickness */
const NR=12,lattice=tex(512,1024,(g,w,h)=>{
  const y=v=>h*(1-v); g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#000';g.strokeStyle='#fff';g.lineCap=g.lineJoin='round';
  const path=f=>{g.beginPath();f();g.closePath();g.fill();};
  path(()=>{ // tall opening with scalloped head and pendant
    g.moveTo(70,y(.025));g.lineTo(442,y(.025));g.lineTo(436,y(.17));g.bezierCurveTo(430,y(.25),340,y(.285),300,y(.255));
    g.quadraticCurveTo(292,y(.215),256,y(.185));g.quadraticCurveTo(220,y(.215),212,y(.255));g.bezierCurveTo(172,y(.285),82,y(.25),76,y(.17));});
  const leaf=(x,v,a,l,b)=>{g.save();g.translate(x,y(v));g.rotate(a);g.beginPath();g.moveTo(-l,0);g.quadraticCurveTo(0,-b*2,l,0);g.quadraticCurveTo(0,b*1.6,-l,0);g.fill();g.restore();};
  leaf(128,.335,-.28,104,34);leaf(384,.335,.28,104,34);
  leaf(256,.405,0,80,24);leaf(0,.425,0,70,30);leaf(512,.425,0,70,30);
  for(const s of[-1,1]){ // scroll tier
    const cx=256+s*122;g.beginPath();g.ellipse(cx,y(.525),116,74,0,0,2*PI);g.fill();
    g.lineWidth=25;g.beginPath();for(let i=0;i<=46;i++){const t=i/46,a=-s*(PI*.5+t*PI*2.1)+(s>0?PI:0),r=1-t*.78;const X=cx+Math.cos(a)*92*r,Yy=y(.525)+Math.sin(a)*54*r;i?g.lineTo(X,Yy):g.moveTo(X,Yy);}g.stroke();
  }
  leaf(256,.605,0,66,22);leaf(0,.625,0,84,24);leaf(512,.625,0,84,24);
  path(()=>{g.moveTo(256,y(.655));g.bezierCurveTo(400,y(.665),452,y(.7),440,y(.76));g.lineTo(400,y(.93));g.lineTo(112,y(.93));g.lineTo(72,y(.76));g.bezierCurveTo(60,y(.7),112,y(.665),256,y(.655));});
},NR,1,false);
const DR=6.15,DH=4.15,dome=new THREE.Group();dome.position.set(0,WH+.2,PD/2);roof.add(dome);
const domeMat=M(0xf4ecdc,{alphaMap:lattice,alphaTest:.5,side:THREE.DoubleSide,roughness:.75}),domeIn=M(0xcfb68c,{side:THREE.DoubleSide,roughness:.9});
const domeEdge=domeMat.clone();domeEdge.color.set(0xe6d8bd);
const SH=9;for(let i=0;i<SH;i++){const k=1-i*.0072,g=new THREE.SphereGeometry(1,120,48,0,2*PI,0,PI/2);const m=new THREE.Mesh(g,i?domeEdge:domeMat);m.scale.set(DR*k,DH*k,DR*k);m.castShadow=i==0;m.receiveShadow=i==0;dome.add(m);}
{const m=new THREE.Mesh(new THREE.SphereGeometry(1,64,24,0,2*PI,0,PI/2),domeIn);m.scale.set(DR*.88,DH*.87,DR*.88);m.receiveShadow=true;dome.add(m);
 domeIn.emissiveMap=tex(4,256,(g,w,h)=>{const l=g.createLinearGradient(0,h,0,0);l.addColorStop(0,'#fff');l.addColorStop(.35,'#a77');l.addColorStop(1,'#221');g.fillStyle=l;g.fillRect(0,0,w,h);});domeIn.emissive.set(0xf6cf72);
 domeMat.emissiveMap=domeEdge.emissiveMap=domeIn.emissiveMap;domeMat.emissive.set(0xf3d283);domeEdge.emissive.set(0xffdc85);}
const T1=new THREE.TorusGeometry(DR,.13,10,96);T1.rotateX(PI/2);put(T1,mat.wall,0,.06,0,dome);
const halos=[],halo=(x,y,z,s,c,p=scene)=>{const m=new THREE.Sprite(new THREE.SpriteMaterial({map:glow,color:c,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));m.position.set(x,y,z);m.scale.setScalar(s);p.add(m);halos.push(m);return m;};
for(let i=0;i<16;i++){const a=i/16*2*PI,x=Math.cos(a)*6.75,z=Math.sin(a)*6.75;box(.3,.16,.3,mat.black,x,.05,z,dome);put(new THREE.SphereGeometry(.12,10,8),bulb,x,.32,z,dome).castShadow=false;halo(x,.34,z,1.5,0xffc56e,dome);}

/* sign: strokes with a blue-white halo on the wall behind */
const signGlow=new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,color:0xa9bdff}),signSide=new THREE.MeshBasicMaterial({color:0xdfe6ff});
function sign(H,p){
  const g=new THREE.Group(),w=.085,S=[];let x=0;const L=(a,b,c,d)=>S.push([x+a,b,x+c,d]);
  const adv=(d)=>{x+=d;};
  L(.05,0,.05,1);{const arc=(cy,r,rx)=>{let q=null;for(let i=0;i<=12;i++){const t=-PI/2+PI*i/12,n=[.27+Math.cos(t)*rx,cy+Math.sin(t)*r];if(q)L(q[0],q[1],n[0],n[1]);q=n;}};L(.05,.05,.27,.05);L(.05,.53,.27,.53);L(.05,.95,.25,.95);arc(.29,.24,.24);arc(.74,.21,.2);}adv(.66);
  L(0,.5,.09,.5);adv(.22); L(.05,0,.05,1);L(.6,0,.6,1);L(.05,.5,.6,.5);adv(.88); L(.05,0,.05,1);for(const y of[.05,.5,.95])L(.05,y,.52,y);adv(.72);
  L(0,-.1,.4,1.14);L(.4,1.14,.8,-.1);adv(.9); L(0,1,.36,0);L(.36,0,.72,1);adv(.95); L(.05,0,.05,1);for(const y of[.05,.5,.95])L(.05,y,.52,y);adv(.8); L(.05,0,.05,1);L(.05,1,.62,0);L(.62,0,.62,1);adv(.67);
  const gs=[];for(const[a,b,c,d]of S){const l=Math.hypot(c-a,d-b),q=new THREE.BoxGeometry(l+w*.5,w,.14);q.rotateZ(Math.atan2(d-b,c-a));q.translate((a+c)/2-x/2,(b+d)/2,0);gs.push(q);}
  const geo=mergeGeometries(gs);g.add(sh(new THREE.Mesh(geo,mat.black)));
  const back=new THREE.Mesh(geo,signSide);back.scale.set(1,1,.35);back.position.z=-.1;g.add(back);
  const t=tex(1024,256,(c,W,HH)=>{c.filter='blur(9px)';c.strokeStyle='#fff';c.lineWidth=22;for(let k=0;k<2;k++)for(const[a,b,e,d]of S){c.beginPath();c.moveTo((a/x*.9+.05)*W,HH*(.78-b*.5));c.lineTo((e/x*.9+.05)*W,HH*(.78-d*.5));c.stroke();}});
  const gm=signGlow.clone();gm.map=t;halos.push({material:gm,isSign:1});const pl=new THREE.Mesh(new THREE.PlaneGeometry(x/.9,2),gm);pl.position.set(0,.56,-.16);g.add(pl);
  g.scale.setScalar(H);p.add(g);return g;
}
{const s=sign(1.12,roof);s.position.set(0,3.72,-.22);s.rotation.y=PI;}

/* pendants and tall planters inside the front bay */
for(const[x,z]of[[-4.8,2.2],[4.8,2.2],[-1.6,4],[1.6,3.4],[0,5.4],[-4.8,10.5],[4.8,10.5],[0,9.6]]){cyl(.012,.012,1.2,mat.black,x,3,z,roof,6);const b=put(new THREE.SphereGeometry(.24,16,12),new THREE.MeshStandardMaterial({color:0xd9b98a,emissive:0xffb65c,emissiveIntensity:.4}),x,2.9,z,roof);b.userData.lamp=1;}

/* ----------------------------------------------------------------- plants */
const inst=(geo,m,list,cast=true)=>{if(!list.length)return;const o=new THREE.InstancedMesh(geo,m,list.length),d=new THREE.Object3D();list.forEach((l,i)=>{d.position.set(l[0],l[1],l[2]);const s=l[3]??1;d.scale.set(...(Array.isArray(s)?s:[s,s,s]));d.rotation.set(l[5]||0,l[4]||0,0,'YXZ');d.updateMatrix();o.setMatrixAt(i,d.matrix);});o.computeBoundingSphere();scene.add(sh(o,cast));return o;};
const leaves=[],leavesB=[],lights=[];
function bush(x,y,z,rx,ry,rz,n,li=0){for(let i=0;i<n;i++){const a=rnd()*2*PI,u=rnd()*2-1,q=Math.sqrt(1-u*u),k=.78+rnd()*.26;(rnd()>.4?leaves:leavesB).push([x+Math.cos(a)*q*rx*k,y+u*ry*k,z+Math.sin(a)*q*rz*k,.12+rnd()*.11,rnd()*6,rnd()*3]);}
  for(let i=0;i<li;i++){const a=rnd()*2*PI,u=rnd()*1.7-.7,q=Math.sqrt(Math.max(0,1-u*u));lights.push([x+Math.cos(a)*q*rx*1.08,y+u*ry*1.08,z+Math.sin(a)*q*rz*1.08]);}}
function hedge(x0,z0,x1,z1,h=.6,w=.5,li=5,base=.45){const l=Math.hypot(x1-x0,z1-z0),a=Math.atan2(z1-z0,x1-x0);const b=box(l,base,w+.12,mat.beige,(x0+x1)/2,0,(z0+z1)/2);b.rotation.y=-a;
  const c=box(l,h*.8,w*.8,mat.leaf,(x0+x1)/2,base,(z0+z1)/2);c.rotation.y=-a;
  const n=Math.round(l*55);for(let i=0;i<n;i++){const t=rnd(),o=(rnd()-.5)*w*1.1;(rnd()>.45?leaves:leavesB).push([x0+(x1-x0)*t-Math.sin(a)*o,base+h*(.15+rnd()*.95),z0+(z1-z0)*t+Math.cos(a)*o,.11+rnd()*.09,rnd()*6,rnd()*3]);}
  for(let i=0;i<l*li;i++){const t=rnd(),s=rnd()>.5?1:-1,o=s*w*.62;lights.push([x0+(x1-x0)*t-Math.sin(a)*o,base+rnd()*h*1.1,z0+(z1-z0)*t+Math.cos(a)*o]);}}
const fronds=[];
function palm(x,z,h=3,y=0,n=16,L=1.9){cyl(.1,.15,h,mat.trunk,x,y,z,scene,8);for(let i=0;i<n;i++)fronds.push([x,y+h,z,[L/2,L/2,L/2],i/n*2*PI+rnd()*.3,(rnd()-.35)*.9]);}
function potPlant(x,z,s=1,tall=0){cyl(.42*s,.3*s,(.7+tall)*s,mat.pot,x,0,z);if(tall){for(let i=0;i<18;i++)fronds.push([x,(.7+tall)*s,z,[.55*s,.62*s,.55*s],rnd()*6.3,.2+rnd()*.7]);}else{bush(x,1.25*s,z,.55*s,.55*s,.55*s,150*s,16);}}
function tree(x,z,h=3.6){cyl(.09,.13,h*.55,mat.trunk,x,0,z,scene,8);for(let i=0;i<6;i++)bush(x+(rnd()-.5)*1.5,h*.72+(rnd()-.5)*.9,z+(rnd()-.5)*1.5,.85,.65,.85,190,14);}
/* perimeter hedge along the terrace edge with railing */
for(let i=6;i<edge.length-6;i+=6){const[a,b]=edge[i],[c,d]=edge[Math.min(i+6,edge.length-1)],k=.978;if(Math.hypot(c-a,d-b)<.4||Math.min(Math.abs(a),Math.abs(c))<12.3)continue;hedge(a*k,-9+(b+9)*k,c*k,-9+(d+9)*k,.65,.55,5);}
for(const s of[-1,1]){if(s<0)tree(s*9.3,2.1,3.7);bush(s*8.7,.55,3.8,.7,.6,1.3,260,30);bush(s*9,.4,.9,.6,.45,.6,120,10);palm(s*9.5,12.6,3.1);}

const bauble=[];for(const s of[-1,1])for(let i=0;i<46;i++){const k=i/45,y=.15+k*2.9,x=s*(2.28-.55*Math.max(0,k-.72)*2.4+Math.sin(k*9)*.07);for(let j=0;j<13;j++){const a=rnd()*7,q=.13+rnd()*.17;(rnd()>.4?leaves:leavesB).push([x+Math.cos(a)*q,y+(rnd()-.5)*.1,.05+Math.sin(a)*q*.8,.1+rnd()*.08,rnd()*6,rnd()*3]);}if(i%3==0)lights.push([x+(rnd()-.5)*.4,y,-.2]);if(i%6==2)bauble.push([x+(rnd()-.5)*.34,y,-.2,.55+rnd()*.6]);}
potPlant(X(100),Z(470),1.1);potPlant(X(1130),Z(575),1.1);

/* ----------------------------------------------------- tables and chairs */
const sparkle=tex(256,256,(g,w)=>{g.fillStyle='#c9c8d2';g.fillRect(0,0,w,w);for(let i=0;i<5200;i++){const v=rnd();g.fillStyle=v>.93?'#ffffff':v>.6?'#e6e5ee':v>.3?'#b4b3be':'#96959f';g.fillRect(rnd()*w,rnd()*w,1.6,1.6);}},5,2);
const silver=new THREE.MeshStandardMaterial({color:0xf4f4ff,map:sparkle,roughness:.4,metalness:.2,side:THREE.DoubleSide}),skirts=[],hats=[],hatB=[],discoS=[],discoG=[],cut_=[],bottle=[];
const chrome=[],candles=[],info=[],pick=[],ch={grey:[],white:[],dome:[]},tops=[],legs=[],bases=[],domeT=[],domeL=[],rounds=[];
const num=(n,zone,x,z,y,kind)=>info.push({n,zone,x,z,y,kind,id:`t${Math.round(x*10)+500}-${Math.round(z*10)+500}`,status:'available'});
for(const[n,a,b,r]of T){const x=X(+a),z=Z(+b),t=+(r||0);tops.push([x,.74,z,1,t]);legs.push([x,.37,z]);bases.push([x,.03,z,1,t]);
  for(let i=0;i<4;i++){const q=t+i*PI/2;ch.white.push([x+Math.sin(q)*.86,0,z+Math.cos(q)*.86,.96,q]);if(i%2)hats.push([x+Math.sin(q)*.3-.1,.86,z+Math.cos(q)*.3,.82,rnd()*6]);}skirts.push([x,.375,z,1,t]);discoS.push([x+.1,.83,z,.62,rnd()*6]);
  num(n,+a<636?'Premium':'Ultra premium',x,z,1.45,'Square table');}
for(const[n,a,b]of R){const x=X(+a),z=Z(+b);rounds.push([x,0,z]);for(let i=0;i<9;i++){const q=i/9*2*PI+.2;ch.white.push([x+Math.sin(q)*1.36,0,z+Math.cos(q)*1.36,1,q]);}num(n,'Premium',x,z,1.65,'Round table');}
for(const[n,a,b]of D){const x=X(+a),z=Z(+b);domeT.push([x,.74,z]);domeL.push([x,.37,z]);for(const s of[-1,1])ch.dome.push([x+s*.92,0,z,.9,s*PI/2]);num(n,'Ultra premium, dome',x,z,1.4,'Dome table');}
{const x=X(760),z=Z(413);domeT.push([x,.74,z,[1.25,1,1.5]]);domeL.push([x,.37,z]);for(const s of[-1,1])ch.dome.push([x+s*1.1,0,z,.9,s*PI/2]);num('GM','Dome',x,z,1.4,'Reserved table');}
const B=(w,h,d,x,y,z,rx=0)=>{const g=new THREE.BoxGeometry(w,h,d);g.rotateX(rx);g.translate(x,y,z);return g;};
const nonIdx=l=>mergeGeometries(l.map(g=>g.index?g.toNonIndexed():g));
/* rope chair: faces -z, back at +z */
const rope=[],frame=[];
for(let i=0;i<=16;i++){const t=PI*i/16,g=new THREE.BoxGeometry(.035,.36,.014);g.rotateY(PI/2-t);g.translate(Math.cos(t)*.27,.63-.05*(1-Math.sin(t)),.02+Math.sin(t)*.24);rope.push(g);}
rope.push(B(.5,.07,.46,0,.44,0));
for(const x of[-.24,.24])for(const z of[-.2,.2])frame.push(B(.032,.44,.032,x,.22,z));
inst(nonIdx(rope),mat.rope,ch.grey);inst(nonIdx(frame),mat.white,ch.grey);
inst(nonIdx([B(.5,.09,.46,0,.42,0),B(.5,.5,.08,0,.7,.21,.12),B(.05,.22,.42,-.25,.53,0),B(.05,.22,.42,.25,.53,0),B(.04,.4,.04,-.2,.2,-.18),B(.04,.4,.04,.2,.2,-.18),B(.04,.4,.04,-.2,.2,.18),B(.04,.4,.04,.2,.2,.18)]),M(0xddd3c0,{roughness:.75}),ch.dome);
/* banquet chair with stretch cover */
{const pr=new THREE.Shape();pr.moveTo(-.2,0);pr.lineTo(-.2,.42);pr.quadraticCurveTo(-.2,.55,0,.55);pr.quadraticCurveTo(.2,.55,.2,.42);pr.lineTo(.2,0);
 const bk=new THREE.ExtrudeGeometry(pr,{depth:.05,bevelEnabled:true,bevelSize:.015,bevelThickness:.015,bevelSegments:2,curveSegments:6});bk.rotateX(.1);bk.translate(0,.44,.17);
 const sk=new THREE.CylinderGeometry(.29,.34,.45,4,1);sk.rotateY(PI/4);sk.translate(0,.225,0);bk.deleteAttribute('uv');sk.deleteAttribute('uv');inst(nonIdx([bk,sk]),mat.cloth,ch.white);}
inst(new THREE.BoxGeometry(.97,.03,.97),silver,tops);{const g=new THREE.CylinderGeometry(.686,.8,.76,4,1,true);g.rotateY(PI/4);inst(g,silver,skirts);}inst(new THREE.CylinderGeometry(.05,.05,.72,10),mat.white,legs);inst(nonIdx([B(.7,.05,.09,0,0,0),B(.09,.05,.7,0,0,0)]),mat.white,bases);
inst(new THREE.BoxGeometry(1.15,.05,.68),mat.white,domeT);inst(new THREE.CylinderGeometry(.06,.16,.72,10),mat.black,domeL);
{const p=[];for(let i=0;i<=8;i++)p.push([.95+.05*(i/8)**2,.76-.7*i/8]);p.unshift([0,.77],[.93,.77]);const g=new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(...q)),72),a=g.attributes.position;for(let i=0;i<a.count;i++){const y=a.getY(i),q=Math.atan2(a.getZ(i),a.getX(i)),k=1+.05*Math.sin(q*14)*(.76-y);a.setX(i,a.getX(i)*k);a.setZ(i,a.getZ(i)*k);}g.computeVertexNormals();inst(g,silver,rounds);}
{ // plates, glasses, centrepieces
  const pl=[],gl=[],fl=[],fg=[],cb=[],cd=[];
  rounds.forEach(([x,,z])=>{for(let i=0;i<9;i++){const q=i/9*2*PI+.2;pl.push([x+Math.sin(q)*.72,.785,z+Math.cos(q)*.72]);gl.push([x+Math.sin(q+.2)*.52,.83,z+Math.cos(q+.2)*.52]);}discoS.push([x,.92,z,1.15,rnd()*6],[x+.24,.86,z+.1,.72,rnd()*6]);discoG.push([x-.2,.85,z+.17,.66,rnd()*6]);bottle.push([x-.12,.92,z-.27],[x+.3,.92,z-.18]);
    for(let i=0;i<9;i++){const q=i/9*2*PI+.2;if(i%2==0)hats.push([x+Math.sin(q)*.72,.875,z+Math.cos(q)*.72,1,rnd()*6]);for(const o of[-.2,.2])cut_.push([x+Math.sin(q+o)*.72,.787,z+Math.cos(q+o)*.72,1,q]);}
    for(let i=0;i<3;i++){const a=i*2.09+.5;cd.push([x+Math.cos(a)*.4,.83,z+Math.sin(a)*.4]);}});
  tops.forEach(([x,,z,,t])=>{for(let i=0;i<4;i++){const q=t+i*PI/2;pl.push([x+Math.sin(q)*.32,.775,z+Math.cos(q)*.32,.85]);gl.push([x+Math.sin(q+.6)*.28,.82,z+Math.cos(q+.6)*.28]);}});
  domeT.forEach(([x,,z])=>{for(const s of[-1,1]){pl.push([x+s*.36,.775,z,.85]);gl.push([x+s*.2,.82,z+.16]);}});
  inst(new THREE.CylinderGeometry(.13,.09,.018,20),M(0xffffff,{roughness:.25}),pl,false);inst(new THREE.CylinderGeometry(.034,.028,.1,10),M(0x4aa3b8,{roughness:.1,transparent:true,opacity:.75}),gl,false);
  const hatT=tex(256,64,(g,w,h)=>{for(let i=0;i<90;i++){g.fillStyle=`hsl(${rnd()*360},${rnd()>.75?55:6}%,${62+rnd()*34}%)`;g.fillRect(rnd()*w,0,3+rnd()*9,h);}g.fillStyle='#17171c';g.font='italic 700 23px Montserrat,Arial';g.textAlign='center';for(const x of[64,192]){g.fillText('Happy',x,28);g.fillText('New Year',x,51);}});
  const hatM=new THREE.MeshStandardMaterial({map:hatT,metalness:.55,roughness:.22,emissive:0xffffff,emissiveMap:hatT,emissiveIntensity:.1}),chr=new THREE.MeshStandardMaterial({color:0xdfe2ea,metalness:1,roughness:.12});chrome.push(hatM,chr);
  inst(new THREE.CylinderGeometry(.092,.118,.165,24),hatM,hats);inst(new THREE.CylinderGeometry(.165,.165,.008,24),chr,hats.map(h=>[h[0],h[1]-.083*(h[3]||1),h[2],h[3],0]),false);
  const dt=tex(256,128,(g,w,h)=>{g.fillStyle='#14161c';g.fillRect(0,0,w,h);for(let y=0;y<14;y++)for(let x=0;x<28;x++){const v=(rnd()>.72?205+rnd()*50:40+rnd()*110)|0;g.fillStyle=`rgb(${v},${v},${v+8})`;g.fillRect(x*w/28+.7,y*h/14+.7,w/28-1.4,h/14-1.4);}});
  const dm=(c,e)=>new THREE.MeshStandardMaterial({color:c,map:dt,metalness:.7,roughness:.2,emissive:e,emissiveMap:dt,emissiveIntensity:.35}),dg=new THREE.SphereGeometry(.13,28,16);inst(dg,dm(0xffffff,0xaab2dd),discoS);inst(dg,dm(0xffc64a,0xd9952c),discoG);
  inst(new THREE.BoxGeometry(.014,.006,.2),chr,cut_,false);inst(new THREE.CylinderGeometry(.034,.038,.24,14),new THREE.MeshStandardMaterial({color:0xbfe2f5,transparent:true,opacity:.5,roughness:.08}),bottle,false);
  tops.forEach(([x,,z])=>cd.push([x,.8,z]));domeT.forEach(([x,,z])=>cd.push([x,.8,z-.12]));
  inst(new THREE.CylinderGeometry(.045,.038,.1,14,1,true),new THREE.MeshStandardMaterial({color:0xffc98a,transparent:true,opacity:.38,roughness:.1,side:THREE.DoubleSide,depthWrite:false}),cd,false);cd.forEach(c=>{lights.push([c[0],.815,c[2],[.38,.95,.38]]);candles.push(c);});
}
/* numbers and tap targets */
const labels=new THREE.Group();scene.add(labels);const cache={};
function badge(s,bg='#fff',fg='#142030'){const k=s+bg;if(cache[k])return cache[k];const t=tex(192,96,(g,w,h)=>{g.fillStyle=bg;g.beginPath();g.roundRect(10,14,w-20,h-28,34);g.fill();g.fillStyle=fg;g.font='700 50px Montserrat,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(s,w/2,h/2+3);});return cache[k]=new THREE.SpriteMaterial({map:t,toneMapped:false,fog:false,depthTest:false});}
const booked=new Set(info.filter(t=>t.n=='GM').map(t=>t.id)),signs3=new THREE.Group();scene.add(signs3);
let rsv;function reserved(){return rsv||=new THREE.SpriteMaterial({map:tex(384,96,(g,w,h)=>{g.fillStyle='#ffb52e';g.beginPath();g.roundRect(8,12,w-16,h-24,36);g.fill();g.fillStyle='#1c1200';g.font='700 48px Montserrat,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('Reserved',w/2,h/2+3);}),toneMapped:false,fog:false,depthTest:false});}
{const t=info.find(q=>q.n=='GM'),gold=new THREE.MeshBasicMaterial({color:0xffb52e,toneMapped:false}),ring=new THREE.Mesh(new THREE.TorusGeometry(1.5,.035,8,64),gold);ring.rotation.x=PI/2;ring.position.set(t.x,.05,t.z);scene.add(ring);
 const cm=new THREE.MeshBasicMaterial({map:tex(256,128,(g,w,h)=>{g.fillStyle='#ffb52e';g.fillRect(0,0,w,h);g.fillStyle='#1c1200';g.font='700 46px Montserrat,Arial';g.textAlign='center';g.fillText('Reserved',w/2,80);}),toneMapped:false});const pg=new THREE.PlaneGeometry(.4,.2);scene.userData.signs=()=>{signs3.clear();for(const t of info)if(booked.has(t.id)){const card=new THREE.Group();const l=Math.hypot(t.x,t.z+3)||1,o=t.n=='GM'?0:t.kind[0]=='R'?.44:.24;card.position.set(t.x+t.x/l*o,.79,t.z+(t.z+3)/l*o);card.scale.setScalar(t.kind[0]=='R'&&t.n!='GM'?1.25:1);for(const q of[0,PI]){const m=new THREE.Mesh(pg,cm);m.position.set(0,.11,q?-.012:.012);m.rotation.y=q;card.add(m);}signs3.add(card);}};}
function drawLabels(){labels.clear();for(const k in cache)delete cache[k];for(const t of info){const vip=t.n=='GM',c=booked.has(t.id)?['#ffb52e','#1c1200']:t.status=='booked'?['#ffb52e','#1c1200']:t.status=='occupied'?['#6b7078','#c9ced4']:t.zone.startsWith('Prem')?['#e7e9ec','#1a2430']:t.n=='GM'?['#5b3a8c','#fff']:['#12161c','#7fe0ff'];const s=new THREE.Sprite(vip?reserved():badge(t.n,...c));s.position.set(t.x,t.y,t.z);s.scale.set(vip?2.7:1.25,vip?.68:.625,1);s.userData=t;s.renderOrder=9;labels.add(s);t.sprite=s;
  if(!t.hit){const h=new THREE.Mesh(new THREE.CylinderGeometry(t.kind[0]=='R'?1.1:.62,t.kind[0]=='R'?1.1:.62,.9,10),new THREE.MeshBasicMaterial());h.position.set(t.x,.45,t.z);h.updateMatrixWorld();h.userData=t;t.hit=h;pick.push(h);}}}
const fcss=new Promise(ok=>{const l=$('fcss');l.media=='all'?ok():l.addEventListener('load',()=>ok());}),fontOf=(...a)=>fcss.then(()=>document.fonts?.load(...a));
drawLabels();fontOf('700 50px Montserrat').then(drawLabels).catch(()=>{});

/* ----------------------------------------------- stage, screen, entrances */
{ const z=Z(125);box(2.6,1.1,.9,mat.white,X(626),0,z-.1);box(1.5,.09,.6,mat.dark,X(626),1.05,z-.1);
  for(const s of[-.45,.45]){cyl(.2,.2,.03,mat.steel,X(626)+s,1.14,z-.1);}box(.3,.06,.4,mat.steel,X(626),1.14,z-.1);
  for(const s of[-1,1]){const x=X(626)+s*4.6;cyl(.04,.04,1.5,mat.black,x,0,z,scene,8);const sp=box(.5,.85,.45,mat.black,x,1.45,z);sp.rotation.y=s*.25;box(.75,.7,.75,mat.black,s*3.4+X(626),0,z);}
  const W=8.6,H=4.7,zz=Z(80);const scr=tex(1024,512,(g,w,h)=>{const l=g.createLinearGradient(0,0,w,h);l.addColorStop(0,'#1a0f52');l.addColorStop(.5,'#2347c8');l.addColorStop(1,'#0c1740');g.fillStyle=l;g.fillRect(0,0,w,h);for(let i=0;i<60;i++){g.fillStyle=`rgba(255,${190+rnd()*60},${120+rnd()*120},${rnd()*.5})`;g.beginPath();g.arc(rnd()*w,rnd()*h,rnd()*7,0,7);g.fill();}g.fillStyle='#fff';g.textAlign='center';g.font='600 118px Montserrat,Arial';g.fillText('B·HE\u039BVEN',w/2,h/2+30);g.font='500 34px Montserrat,Arial';g.fillText('BY  BARCELÓ',w/2,h/2+92);});
  const sm=new THREE.MeshBasicMaterial({map:scr,toneMapped:false});sm.color.setScalar(.85);const p=put(new THREE.PlaneGeometry(W-1,3.3),sm,0,2.85,zz+.13);p.castShadow=false;box(W-.9,3.4,.2,mat.black,0,1.15,zz);
  const bars=[];const seg=(a,b)=>{const d=new V3().subVectors(b,a),l=d.length(),g=new THREE.CylinderGeometry(.022,.022,l,6);g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new V3(0,1,0),d.normalize()));g.translate((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);bars.push(g);};
  const truss=(a,b,u,v)=>{const n=Math.round(a.distanceTo(b)/.4),c=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>u.clone().multiplyScalar(i*.15).addScaledVector(v,j*.15));for(const o of c)seg(a.clone().add(o),b.clone().add(o));for(let i=0;i<n;i++){const p=a.clone().lerp(b,i/n),q=a.clone().lerp(b,(i+1)/n);for(let k=0;k<4;k++)seg(p.clone().add(c[k]),q.clone().add(c[(k+1)%4]));}};
  const ux=new V3(1,0,0),uy=new V3(0,1,0),uz=new V3(0,0,1);
  for(const s of[-1,1]){truss(new V3(s*W/2,0,zz),new V3(s*W/2,H,zz),ux,uz);truss(new V3(s*W/2,H,zz),new V3(s*W/2,H,zz+1.6),ux,uy);}truss(new V3(-W/2,H,zz),new V3(W/2,H,zz),uy,uz);
  scene.add(sh(new THREE.Mesh(mergeGeometries(bars),mat.steel)));
  for(let i=0;i<6;i++){const x=-3.5+i*1.4,c=[0x6a4bff,0x3aa0ff][i%2];const b=cyl(.13,.1,.32,mat.black,x,H-.5,zz+.1,scene,12);b.rotation.x=-.5;halo(x,H-.5,zz+.35,1.8,c);}
}
{ // Christmas tree beside the DJ, as on the plan
  const x=X(708)+3.6,z=Z(120);for(let i=0;i<6;i++){const y=.3+i*.55,r=1.15*(1-i/6.6);put(new THREE.ConeGeometry(r,.95,24),mat.leaf,x,y+.45,z);for(let k=0;k<r*46;k++){const a=rnd()*7;lights.push([x+Math.cos(a)*r*(.98-.5*(k%5)/5),y+.05+.42*(k%5)/5*1.1,z+Math.sin(a)*r*(.98-.5*(k%5)/5)]);}}put(new THREE.OctahedronGeometry(.17),mat.gold,x,4.15,z);
}
/* glazed atrium roof behind the screen, with the two entrance walks beside it */
{ const w=17,z0=-21.6,z1=-38,d=z0-z1,cz=(z0+z1)/2,h=1.9,y=.75;
  for(const[a,b,c,e]of[[w+.7,.75,0,z0],[w+.7,.75,0,z1]])box(a,b,.6,mat.beige,c,0,e);for(const s of[-1,1])box(.6,.75,d,mat.beige,s*w/2,0,cz);
  const g=new THREE.ConeGeometry(Math.SQRT1_2,h,4,1,true);g.rotateY(PI/4);const m=new THREE.MeshStandardMaterial({color:0x3f6a80,roughness:.06,metalness:.6,transparent:true,opacity:.72,side:THREE.DoubleSide});
  const o=put(g,m,0,y+h/2,cz);o.scale.set(w,1,d);o.castShadow=false;const bars=[],A=new V3(0,y+h,cz);
  const bar=(a,b)=>{const v=new V3().subVectors(b,a),l=v.length(),q=new THREE.BoxGeometry(.07,l,.07);q.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new V3(0,1,0),v.normalize()));q.translate((a.x+b.x)/2,(a.y+b.y)/2+.03,(a.z+b.z)/2);bars.push(q);};
  const Y=(x,z)=>y+h*(1-Math.max(Math.abs(x)/(w/2),Math.abs(z-cz)/(d/2)));
  for(const sx of[-1,1])for(const sz of[-1,1])bar(new V3(sx*w/2,y,cz+sz*d/2),A);
  for(let i=1;i<6;i++){const k=i/6;const c=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>new V3(a*k*w/2,y+h*(1-k),cz+b*k*d/2));for(let j=0;j<4;j++)bar(c[j],c[(j+1)%4]);}
  for(let i=-5;i<=5;i++){const x=i*w/12,f=Math.abs(x)/(w/2);for(const s of[-1,1])bar(new V3(x,y,cz+s*d/2),new V3(x,Y(x,cz+s*f*d/2),cz+s*f*d/2));const zz=i*d/12;for(const s of[-1,1])bar(new V3(s*w/2,y,cz+zz),new V3(s*f*w/2,Y(s*f*w/2,cz+zz),cz+zz));}
  scene.add(sh(new THREE.Mesh(mergeGeometries(bars),mat.dark)));
  hedge(-w/2,z0+.75,-4.6,z0+.75,.5,.45,16,.35);hedge(4.6,z0+.75,w/2,z0+.75,.5,.45,16,.35);
  for(const s of[-1,1]){hedge(s*(w/2+.65),z0,s*(w/2+.65),z1,.4,.4,14,.4);for(let i=0;i<6;i++){const zz=z0-1-i*2.9;cyl(.28,.22,.45,mat.pot,s*13.8,0,zz);bush(s*13.8,.85,zz,.42,.42,.42,130,30);}}
  for(const s of[-1,1])box(2.9,.03,20,mat.carpet,s*11.4,.004,-30).castShadow=false; // red carpets, one each side of the glass roof
  for(const s of[-1,1])for(let i=0;i<3;i++){const zz=-20.6-i*0,x=s*11.4+(i-1)*1.55;if(i==1)continue;cyl(.2,.22,.04,mat.gold,x,0,zz);cyl(.03,.03,1,mat.gold,x,0,zz,scene,10);put(new THREE.SphereGeometry(.06,12,8),mat.gold,x,1.03,zz);}
}
/* dance floor */
{ const m=[],g=new THREE.Group(),c=[0xffffff,0xdfe9ff,0x9fc4ff,0xff4434,0xcdb8ff,0xffffff,0x86a8ff];const nx=5,nz=11,s=.72;const L=c.map(k=>new THREE.MeshStandardMaterial({color:k,emissive:k,emissiveIntensity:.25,roughness:.2}));L.forEach(q=>q.userData.led=1);
  for(let i=0;i<nx;i++)for(let k=0;k<nz;k++){const t=box(s-.02,.08,s-.02,L[Math.floor(rnd()*c.length)],(i-(nx-1)/2)*s,.03,(k-(nz-1)/2)*s,g);t.castShadow=false;}
  box(nx*s+.3,.07,nz*s+.3,mat.dark,0,0,0,g);g.position.set(X(277),0,Z(193));g.rotation.y=-.53;scene.add(g);scene.userData.led=L; }
/* blue curved line on the plan: low lit divider */
const arcMat=new THREE.MeshStandardMaterial({color:0x4b7fee,emissive:0x2f63ff,emissiveIntensity:.3});
{const g=new THREE.Group();scene.add(g);const p=[[150,310],[128,370],[114,430],[106,490]].map(([a,b])=>new V3(X(a)-1.2,0,Z(b))),c=new THREE.CatmullRomCurve3(p);for(let i=0;i<14;i++){const a=c.getPointAt(i/14),b=c.getPointAt((i+1)/14),m=a.clone().lerp(b,.5),q=Math.atan2(b.x-a.x,b.z-a.z),l=a.distanceTo(b)+.05;const k=box(.65,1.05,l,mat.white,m.x,0,m.z,g);k.rotation.y=q;const t=box(.85,.05,l+.02,mat.dark,m.x,1.05,m.z,g);t.rotation.y=q;const u=box(.04,.05,l,arcMat,m.x+.38,.94,m.z,g);u.rotation.y=q;u.castShadow=false;
 for(let n=0;n<4;n++){const B=[0x2f6b3a,0x8a3a1c,0xd9b24a,0x5a7fa8,0xdadfe2],w=a.clone().lerp(b,(n+.5)/4);cyl(.035,.035,.2,M(B[(i+n)%5],{roughness:.15}),w.x-.14,1.1,w.z,g,8);cyl(.012,.02,.09,M(B[(i+n)%5],{roughness:.15}),w.x-.14,1.3,w.z,g,8);}}}
/* unlabelled white block on the plan */
{const s=poly([[148,23],[242,65],[92,347],[20,304]].map(([a,b])=>[Math.max(X(a),-31.5),Z(b)]));const g=new THREE.ExtrudeGeometry(s,{depth:.18,bevelEnabled:false});g.rotateX(PI/2);put(g,mat.white,0,.18,0);}
/* bar and buffet side */
{ const P=(a,b)=>[X(a),Z(b)];
  flatShape(poly([P(1045,162),P(1133,100),P(1284,322),P(1284,405),P(1235,437)]),mat.grass,.03);
  flatShape(poly([P(1029,174),P(1045,162),P(1235,437),P(1224,449)]),mat.stone,.035);
  flatShape(poly([P(975,108),P(1088,34),P(1133,100),P(1029,174)]),M(0xc9d9ec),.03);
  const at=(a,b,r)=>{const g=new THREE.Group();g.position.set(X(a),0,Z(b));g.rotation.y=r;scene.add(g);return g;};
  const b=at(1098,150,.78);box(5,1.08,.75,mat.black,0,0,0,b);box(5.2,.06,.95,mat.wood,0,1.08,0,b);
  for(let i=0;i<5;i++){box(.82,.72,.02,M(0xa9cbe0),(i-2)*.95,.2,-.39,b);}
  const bc=[0x2f6b3a,0x8a3a1c,0xd9b24a,0x5a7fa8,0xdadfe2];for(let i=0;i<34;i++){const m=M(bc[i%5],{roughness:.15}),x=-2.3+i*.14;cyl(.035,.035,.2,m,x,1.14,.12+(i%3)*.09,b,8);cyl(.012,.02,.09,m,x,1.34,.12+(i%3)*.09,b,8);}
  const f=at(1233,231,-1.0);box(5.4,.9,1,mat.white,0,0,0,f);box(5.4,.04,1.05,mat.dark,0,.9,0,f);for(const x of[-2.6,0,2.6])for(const z of[-.45,.45])cyl(.025,.025,2,mat.black,x,0,z,f,8);box(5.4,.05,1.05,mat.black,0,2,0,f);
  for(let i=0;i<9;i++){const x=-2.35+i*.59;cyl(.24,.2,.09,mat.steel,x,.94,i%2?.18:-.18,f);cyl(.2,.2,.04,M([0xc8702c,0x7da33a,0xd8b45c,0xa8322a][i%4]),x,1.02,i%2?.18:-.18,f);put(new THREE.SphereGeometry(.06,8,6),bulb,x,1.9,0,f).castShadow=false;}
  halo(0,1.8,0,4.5,0xffb45c,f);
}
/* loungers and green wall */
{
  const lo=(x,z,r)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=r;scene.add(g);box(.68,.06,1.25,mat.teal,0,.34,-.25,g);const b=box(.68,.06,.8,mat.teal,0,.52,.62,g);b.rotation.x=-.75;for(const a of[-.33,.33])for(const c of[-.8,.35])box(.05,.34,.05,mat.white,a,0,c,g);box(.05,.05,1.4,mat.white,-.36,.3,-.2,g);box(.05,.05,1.4,mat.white,.36,.3,-.2,g);};
  for(let i=0;i<4;i++)lo(25.6+i*1.15,-16.9,0);
  // green wall with small sign
  const gw=new THREE.Group();scene.add(gw);box(.5,4,10,mat.leaf,32.6,0,-2.1);for(let i=0;i<2600;i++)(rnd()>.4?leaves:leavesB).push([32.32-rnd()*.1,rnd()*4.05,-7.1+rnd()*10,.13+rnd()*.1,rnd()*6,rnd()*3]);for(let i=0;i<120;i++)lights.push([32.2,rnd()*4,-7+rnd()*9.8]);
  const s=sign(.42,scene);s.position.set(32.05,2.75,-1.4);s.rotation.y=-PI/2;s.children[0].material=new THREE.MeshBasicMaterial({color:0xf2f5ff});
}
/* food stations with scalloped canopies */
{const cm=M(0x8396a0,{roughness:.8,side:THREE.DoubleSide}),lt=tex(512,96,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#dfe8ec';g.textAlign='center';g.font='500 44px Montserrat,Arial';g.fillText('B·HE\u039BVEN',w/2,60);}),lm=new THREE.MeshBasicMaterial({map:lt,transparent:true});
 const station=(x,z,ry,n)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);for(let k=0;k<n;k++){const X=(k-(n-1)/2)*2.3;box(2.2,.86,.75,mat.black,X,0,0,g);box(2.26,.04,.8,mat.white,X,.86,0,g);for(const s of[-1.08,1.08])cyl(.025,.025,2.35,mat.black,X+s,0,-.36,g,8);
   for(const side of[-1,1]){const S=new THREE.Shape();S.moveTo(-1.12,0);S.lineTo(-1.12,.42);for(let i=0;i<4;i++){const a=-1.12+i*.56;S.quadraticCurveTo(a+.28,.64,a+.56,.42);}S.lineTo(1.12,0);S.closePath();const m=put(new THREE.ShapeGeometry(S,8),cm,X,2.0,side*.42,g);m.castShadow=false;const l=new THREE.Mesh(new THREE.PlaneGeometry(1.3,.24),lm);l.position.set(X,2.2,side*.435);if(side<0)l.rotation.y=PI;g.add(l);}
   for(let i=0;i<6;i++){const a=X-.9+i*.36;cyl(.15,.12,.07,i%2?mat.steel:mat.white,a,.9,i%2?.1:-.12,g,18);cyl(.12,.12,.035,M([0xc8702c,0x7da33a,0xe2c06a,0xa8322a,0xf1e6cf,0x6b3a22][i]),a,.965,i%2?.1:-.12,g,14);}
   put(new THREE.SphereGeometry(.05,8,6),bulb,X-.5,1.92,0,g).castShadow=false;put(new THREE.SphereGeometry(.05,8,6),bulb,X+.5,1.92,0,g).castShadow=false;halo(X,1.8,0,2.6,0xffcf8a,g);}};
 station(-13.4,13.45,.14,2);station(13.4,13.45,-.14,2);}
/* restrooms marker position on the plan */
{const t=tex(256,128,(g,w,h)=>{g.fillStyle='#0f2a26';g.fillRect(0,0,w,h);g.fillStyle='#7ff0d0';g.font='700 34px Montserrat,Arial';g.textAlign='center';g.fillText('RESTROOMS',w/2,76);});const x=X(396),z=Z(40);cyl(.04,.04,2,mat.black,x,0,z,scene,8);const b=box(.8,.4,.05,new THREE.MeshBasicMaterial({map:t}),x,1.62,z);b.rotation.y=0;}

/* ------------------------------------------------------ hotel and skyline */
const fDay=facade(0),fNight=facade(1);
const bld=(w,h,d,x,z,y=0)=>{const g=new THREE.Group(),uv=(a,b)=>{const m=M(0xffffff,{map:fDay.clone(),emissiveMap:fNight.clone(),emissive:0xffffff,emissiveIntensity:0,roughness:.85});for(const t of[m.map,m.emissiveMap]){t.repeat.set(Math.max(1,Math.round(a/3.6))/4,Math.round(b/3.4)/4);}m.userData.win=1;return m;};
  const s=uv(d,h),f=uv(w,h),o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),[s,s,mat.beige,mat.beige,f,f]);o.position.set(x,y+h/2,z);g.add(o);scene.add(g);return g;};

/* Hotel: two stepped wings in a V around a glass tower, above an arched podium. Built from the street photos. */
const core=new THREE.Group(),wingE=new THREE.Group(),wingW=new THREE.Group(),front=new THREE.Group();scene.add(core,wingE,wingW,front);
const SY=-8.5,FH=3.35,uplight=new THREE.MeshBasicMaterial({color:0xffb347}),trim=M(0xf1ece2,{roughness:.8}),trimLit=new THREE.MeshStandardMaterial({color:0xf1ece2,emissive:0xffc27a,emissiveIntensity:0,roughness:.8});
const hglass=M(0x2c6076,{roughness:.12,metalness:.45}),hbase=M(0x26282c,{roughness:.35}),pergola=M(0x3b2a20,{roughness:.8}),hbeige=M(0xd3a873,{roughness:.92}),mauve=M(0x7f6a66,{roughness:.9}),paver=M(0xffffff,{roughness:.9});
paver.map=tex(256,256,(g,w)=>{for(let y=0;y<8;y++)for(let x=-1;x<4;x++){const v=rnd()*18;g.fillStyle=`rgb(${150+v},${92+v},${80+v})`;g.fillRect(x*64+(y%2)*32,y*32,63,31);}},.5);
const gridTex=tex(256,256,(g,w)=>{g.fillStyle='#3f7d99';g.fillRect(0,0,w,w);for(let y=0;y<2;y++)for(let x=0;x<2;x++){g.fillStyle=['#33708c','#376f8c','#2f6985','#3a7692'][(x+y*2+(rnd()*2|0))%4];g.fillRect(x*128+2,y*128+2,124,124);}});
const lat=tex(128,128,(g,w)=>{g.clearRect(0,0,w,w);g.strokeStyle='#4a3024';g.lineWidth=11;g.strokeRect(0,0,w,w);g.lineWidth=8;g.beginPath();g.moveTo(64,0);g.lineTo(128,64);g.lineTo(64,128);g.lineTo(0,64);g.closePath();g.stroke();g.beginPath();g.arc(64,64,26,0,7);g.stroke();for(const[x,y]of[[0,0],[128,0],[0,128],[128,128]]){g.beginPath();g.arc(x,y,30,0,7);g.stroke();}});
const mesh_=tex(128,128,(g,w)=>{g.fillStyle='#efe9de';g.fillRect(0,0,w,w);g.strokeStyle='#c3b8a6';g.lineWidth=7;for(let i=0;i<2;i++)for(let k=0;k<2;k++){g.beginPath();g.arc(32+i*64,32+k*64,22,0,7);g.stroke();g.strokeRect(i*64,k*64,64,64);}});
const bayTex=lit=>tex(256,512,(g,w,h)=>{ // one bay, two floors
  g.fillStyle=lit?'#000':'#cfa26c';g.fillRect(0,0,w,h);
  for(let k=0;k<2;k++){const y=k*256;if(lit){if(k||lit>1){g.fillStyle=lit>1&&!k?'#8a5a2c':'#ffc77c';g.fillRect(72,y+66,112,66);}continue;}
    g.fillStyle='#debb8a';g.fillRect(22,y,212,256);g.fillStyle='#c4925c';g.fillRect(52,y+44,152,156);
    const l=g.createLinearGradient(66,y+58,190,y+186);l.addColorStop(0,'#9dbfcd');l.addColorStop(.45,'#4d7c92');l.addColorStop(1,'#27485a');g.fillStyle=l;g.fillRect(66,y+56,124,134);
    g.fillStyle='#dfe6e6';g.fillRect(66,y+56,124,9);g.fillRect(124,y+56,6,90);
    g.fillStyle='#38241b';g.fillRect(58,y+138,140,58);g.strokeStyle='#8c6a50';g.lineWidth=3;for(let i=0;i<5;i++){g.strokeRect(62+i*27,y+142,24,50);g.beginPath();g.arc(74+i*27,y+167,9,0,7);g.stroke();}
    g.fillStyle='#b98450';for(let i=0;i<3;i++){const x=100+i*28,Y=y+226;g.beginPath();g.moveTo(x,Y-8);g.lineTo(x+9,Y);g.lineTo(x,Y+8);g.lineTo(x-9,Y);g.fill();}}
});
const bayD=bayTex(0),bayN=[bayTex(1),bayTex(2)];
/* multifoil arch: w wide, h high, foot at y = 0 */
function foil(w,h){const s=new THREE.Shape(),P=(a,b)=>[a*w,b*h],B=(...p)=>s.bezierCurveTo(...p.flat());
  s.moveTo(-w/2,0);s.lineTo(-w/2,h*.36);s.lineTo(-w*.455,h*.36);B(P(-.50,.52),P(-.40,.625),P(-.30,.60));B(P(-.31,.63),P(-.27,.665),P(-.225,.655));B(P(-.27,.80),P(-.15,.93),P(0,1));
  B(P(.15,.93),P(.27,.80),P(.225,.655));B(P(.27,.665),P(.31,.63),P(.30,.60));B(P(.40,.625),P(.50,.52),P(.455,.36));s.lineTo(w/2,h*.36);s.lineTo(w/2,0);s.closePath();return s;}
function archAt(p,x,y,z,w,h,t,inner,rot=0,tm=trim,d=.22){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=rot;p.add(g);const o=foil(w+2*t,h+t);o.holes.push(foil(w,h));
  g.add(sh(new THREE.Mesh(new THREE.ExtrudeGeometry(o,{depth:d,bevelEnabled:false,curveSegments:8}),tm)));const f=new THREE.Mesh(new THREE.ShapeGeometry(foil(w,h),8),inner);f.position.z=.03;g.add(f);return g;}
const uvs=(g,a,b)=>{const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*a,u.getY(i)*b);return g;};
const latMat=new THREE.MeshStandardMaterial({map:lat,alphaTest:.4,side:THREE.DoubleSide,roughness:.8}),gridMat=M(0xffffff,{map:gridTex,roughness:.1,metalness:.35});
const rail=(w,h,x,y,z,p,rot=0)=>{const m=put(uvs(new THREE.PlaneGeometry(w,h),Math.max(1,Math.round(w/1.1)),Math.max(1,Math.round(h/1.1))),latMat,x,y+h/2,z,p);m.rotation.y=rot;m.castShadow=false;return m;};
const glz=(w,h,d,x,y,z,p,sx=1.7,sy=1.7)=>put(uvs(new THREE.BoxGeometry(w,h,d),Math.max(1,Math.round(w/sx))/2,Math.max(1,Math.round(h/sy))/2),gridMat,x,y+h/2,z,p);
const washT=tex(64,256,(g,w,h)=>{const l=g.createLinearGradient(0,0,w,0);l.addColorStop(0,'rgba(255,170,60,0)');l.addColorStop(.5,'rgba(255,200,58,1)');l.addColorStop(1,'rgba(255,170,60,0)');g.fillStyle=l;g.fillRect(0,0,w,h);g.globalCompositeOperation='destination-in';const v=g.createLinearGradient(0,h,0,0);v.addColorStop(0,'rgba(0,0,0,.95)');v.addColorStop(1,'rgba(0,0,0,.25)');g.fillStyle=v;g.fillRect(0,0,w,h);});
const washM=new THREE.MeshBasicMaterial({map:washT,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});halos.push({material:washM});
/* wings */
const WL=56.6,BW=WL/9,TOP=[10,10,10,10,9,8,7,6,5],LOW=[4,4,3,2,1,0,0,0,5],DP=14;
for(const s of[1,-1]){const G=s>0?wingE:wingW;G.position.set(s*13,0,-42);G.rotation.y=-s*.9041;
  box(WL+.6,-SY,DP,hbeige,s*WL/2,SY,-DP/2-.3,G);
  for(let i=0;i<9;i++){const u=s*(i+.5)*BW,p=.3+i*.32,f=TOP[i]*FH,lo=LOW[i]*FH,n=TOP[i]-LOW[i],top=f+FH+.75;
    if(n>0){const mk=t=>{const c=t.clone();c.repeat.set(1,n/2);return c;};const m=M(0xffffff,{map:mk(bayD),emissiveMap:mk(bayN[(i+(s>0?0:1))%2]),emissive:0xffffff,emissiveIntensity:0,roughness:.9});m.userData.win=1;
      const o=sh(new THREE.Mesh(new THREE.BoxGeometry(BW,n*FH,DP+p),[hbeige,hbeige,hbeige,hbeige,m,m]));o.position.set(u,lo+n*FH/2,(p-DP)/2);G.add(o);}
    if(lo&&i<8)glz(BW+.02,lo,DP-1,u,0,-DP/2-.9,G);
    box(BW,FH+.75,DP+p,hbeige,u,f,(p-DP)/2,G);box(BW+.1,.22,.3,hbeige,u,f-.1,p+.1,G);
    if(i==8){box(BW,f,DP+p-.3,hbeige,u,0,(p-.3-DP)/2,G);glz(3,f-.8,.15,u,.2,p-.22,G);for(let k=1;k<5;k++){box(.9,.14,4.4,hbeige,s*(WL+.4),k*FH,-4.5,G);rail(4.4,.95,s*(WL+.85),k*FH+.14,-4.5,G,PI/2);}for(let k=0;k<5;k++)glz(.1,2.3,3,s*(WL+.03),k*FH+.3,-4.5,G);}
    archAt(G,u,f+.55,p+.01,2.5,2.75,.24,hglass);rail(2.4,.85,u,f+.55,p+.14,G);
    rail(BW,.95,u,top,p-.15,G);
    // warm uplight strip on the outer edge of the bay
    const st=new THREE.Mesh(new THREE.BoxGeometry(.2,Math.max(2,f-lo-.6),.1),uplight);st.position.set(u+s*(BW/2-.12),lo+(f-lo)/2,p+.07);G.add(st);{const w=new THREE.Mesh(new THREE.PlaneGeometry(3.4,Math.max(2,f-lo)),washM);w.position.set(u+s*(BW/2-1.2),lo+(f-lo)/2,p+.2);G.add(w);}
    if(i>3){for(const a of[-2.2,2.2])for(const c of[-1,-5.4])box(.2,2.5,.2,pergola,u+a,top,p+c,G);for(const c of[-1,-5.4])box(BW+.7,.24,.16,pergola,u,top+2.5,p+c,G);for(let k=0;k<9;k++)box(.13,.2,6.4,pergola,u-BW/2+.2+k*.74,top+2.74,p-3,G);}
  }
  { const x=s*BW*3.1,y=11*FH+.75,z=-5;box(9,2.6,6,hbeige,s*BW*1.6,y,-8,G);
    for(const a of[-2.1,2.1])for(const c of[-2.1,2.1])box(.7,4.2,.7,hbeige,x+a,y,z+c,G);box(4.9,1.2,4.9,hbeige,x,y,z,G);box(4.9,1,4.9,hbeige,x,y+3.4,z,G);
    const rf=new THREE.CylinderGeometry(3.2*1.42,2.5*1.42,.9,4);rf.rotateY(PI/4);put(rf,hbeige,x,y+4.85,z,G);const li=new THREE.Mesh(new THREE.BoxGeometry(5.6,.08,5.6),uplight);li.position.set(x,y+4.36,z);G.add(li); }
}
/* glass tower */
{ const G=core,z=-42;box(27,-SY,14,hbeige,0,SY,z-7.2,G);box(27,12.4*FH,14,hbeige,0,0,z-7.2,G);
  const gw=8.6,gh=37;const sH=foil(gw,7);archAt(G,0,gh-7,z-.15,gw,7,.8,hglass,0,trimLit,.4);
  glz(gw,gh-4.4,.2,0,3.6,z-.12,G);for(const s of[-1,1]){box(.8,gh-4.6,.4,trimLit,s*(gw/2+.4),0,z,G);const t=mesh_.clone();t.repeat.set(1,24);const m=M(0xffffff,{map:t});box(1,gh-8,.35,m,s*(gw/2+1.5),0,z,G);}
  for(const s of[-1,1])glz(5.6,4*FH,.2,s*10,0,z-.1,G);
  for(let i=0;i<4;i++){const x=(i-1.5)*2.1;box(1.8,2.9,.12,mat.white,x,0,z+.1,G);for(const s of[-.4,.4])box(.74,2.5,.06,mat.steel,x+s,.05,z+.18,G);}
}
const signs=[];
function board(w,h,cw,ch,draw,p,x,y,z){const t=tex(cw,ch,draw),m=new THREE.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,alphaTest:.02});m.name='logo';const o=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);o.position.set(x,y,z);o.name='Sign '+(signs.length+1);p.add(o);signs.push([m,t,draw]);return o;}
board(11.5,4.6,1024,410,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#fff';g.textAlign='center';g.font='700 275px "Zilla Slab",Rockwell,serif';g.fillText('Barceló',w/2,238);g.font='700 74px "Zilla Slab",Rockwell,serif';g.fillText('HOTELS & RESORTS',w/2,352,860);},core,0,39.6,-41.9);
board(9.6,3.12,1260,410,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#fff';g.textAlign='center';g.direction='rtl';g.font='700 138px "Noto Kufi Arabic",Tahoma,sans-serif';g.fillText('برسيلو الجداف',w/2,150,1180);g.direction='ltr';g.font='700 200px "Zilla Slab",Rockwell,serif';g.fillText('Barceló Al Jaddaf',w/2,365,1220);},front,0,-.98,PE+.06);
{const re=()=>{for(const[m,t,d]of signs){d(t.image.getContext('2d'),t.image.width,t.image.height);t.needsUpdate=true;}};Promise.all(['700 50px "Zilla Slab"','700 50px "Noto Kufi Arabic"'].map((f,i)=>fontOf(f,i?'برسيلو':'B'))).then(re).catch(()=>{});}
/* podium: curved wall with arches, parapet with pierced screens, entrance block under the dome */
{ const E=[],L=[0];for(let i=0;i<edge.length;i++)E.push(edge[i]);E.unshift([40,-8.8]);E.push([-40,-8.8]);for(let i=1;i<E.length;i++)L.push(L[i-1]+Math.hypot(E[i][0]-E[i-1][0],E[i][1]-E[i-1][1]));
  const at=d=>{let i=1;while(i<L.length-1&&L[i]<d)i++;const k=(d-L[i-1])/(L[i]-L[i-1]||1),a=E[i-1],b=E[i],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return{x:a[0]+(b[0]-a[0])*k,z:a[1]+(b[1]-a[1])*k,nx:(b[1]-a[1])/l,nz:-(b[0]-a[0])/l};};
  const pos=[],Q=(a,b,y0,y1,o=0)=>{const A=[a.x+a.nx*o,a.z+a.nz*o],B=[b.x+b.nx*o,b.z+b.nz*o];pos.push(A[0],y1,A[1],B[0],y1,B[1],A[0],y0,A[1],B[0],y1,B[1],B[0],y0,B[1],A[0],y0,A[1]);};
  const tot=L[L.length-1],N=160,band=[];for(let i=0;i<N;i++)Q(at(tot*i/N),at(tot*(i+1)/N),SY,.35);
  const mk=(m)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos.splice(0),3));g.computeVertexNormals();const c=m.clone();c.side=THREE.DoubleSide;const o=sh(new THREE.Mesh(g,c));front.add(o);return o;};
  mk(hbeige);for(let i=0;i<N;i++)Q(at(tot*i/N),at(tot*(i+1)/N),SY,SY+1,.08);mk(hbase);
  const seg=Math.round(tot/6.4);for(let i=0;i<seg;i++){const c=at(tot*(i+.5)/seg),e=at(tot*i/seg),rot=Math.atan2(c.nx,c.nz),w=tot/seg;if(Math.abs(e.x)>12){const b=box(1.5,1.35,.45,hbeige,e.x,.0,e.z,front);b.rotation.y=Math.atan2(e.nx,e.nz);}if(Math.abs(c.x)>12)rail(w-1.3,1.05,c.x,.3,c.z,front,rot);}
  // arches either side of the entrance
  let mid=0;for(let d=0;d<tot;d+=.2)if(at(d).x>0)mid=d;
  const warm=new THREE.MeshStandardMaterial({color:0x8a6a48,emissive:0xffb45a,emissiveIntensity:0,roughness:1});warm.name='archWarm';const shade=M(0x3a2b22,{roughness:1});
  for(const s of[-1,1])for(let k=0;k<6;k++){const c=at(mid+s*(16.6+k*7.1)),big=k==0;archAt(front,c.x+c.nx*.02,SY,c.z+c.nz*.02,big?5.4:4.8,big?6.3:5.9,.42,big?warm:k%2?mauve:shade,Math.atan2(c.nx,c.nz),trimLit,.3);
    const t=[c.nz,-c.nx];for(let j=-1;j<2;j++)bush(c.x+c.nx*1.5+t[0]*j*1.7,SY+.45,c.z+c.nz*1.5+t[1]*j*1.7,.95,.5,.55,90);}
  // entrance block
  box(PW,-SY,3.6,hbeige,0,SY,PE-1.8,front);for(const s of[-1,1]){box(4.4,-SY+1.6,3,hbeige,s*(PW/2+2.2),SY,PE-2.3,front);box(4.5,1,3.1,hbase,s*(PW/2+2.2),SY,PE-2.3,front);
    const pn=mesh_.clone();pn.repeat.set(.7,.7);archAt(front,s*(PW/2+2.2),SY+1,PE-.78,1.9,5.6,.25,M(0xffffff,{map:pn}),0,trim,.12);box(4.2,1,.2,hbase,s*5.4,SY,PE+.05,front);
    const li=new THREE.Mesh(new THREE.BoxGeometry(4.4,.1,.12),uplight);li.position.set(s*(PW/2+2.2),1.55,PE-.75);front.add(li);}
  {const li=new THREE.Mesh(new THREE.BoxGeometry(PW,.1,.12),uplight);li.position.set(0,WH-.05,PE+.05);front.add(li);}
  archAt(front,0,SY+.1,PE+.02,5.6,5.6,.42,warm,0,trimLit,.35);
  for(const x of[-1.15,0,1.15])box(1.05,2.6,.1,mat.dark,x,SY+.75,PE+.08,front);for(const x of[-1.15,0,1.15])box(.85,2.2,.06,warm,x,SY+.95,PE+.13,front);
  for(let i=0;i<4;i++)box(6-i*.2,.17,.4*(4-i),mat.stone,0,SY+i*.17,PE+.35+.2*(4-i),front);
}
front.name='Street front';core.name='Hotel tower';wingE.name='Hotel wing east';wingW.name='Hotel wing west';
const tower2=bld(14,54,12.5,88,17.5,-14);
const burjTex=tex(128,128,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#8d97ad';for(let x=0;x<w;x+=16)g.fillRect(x,0,5,h);g.fillStyle='#6f7a94';for(let y=0;y<h;y+=32)g.fillRect(0,y,w,5);},2,5);
const burjMat=new THREE.MeshBasicMaterial({color:0x8fa8bc,map:burjTex,vertexColors:true,fog:false}),burjGlow=new THREE.SpriteMaterial({map:glow,color:0x7f97ff,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}),burjTip=burjGlow.clone();burjTip.color.set(0xffe9c4);const far=new THREE.Group();scene.add(far);const farMat=new THREE.MeshBasicMaterial({color:0x9db4c6,fog:false}),winMat=new THREE.PointsMaterial({color:0xffd79a,size:1.5,sizeAttenuation:false,fog:false,transparent:true});
{ const wp=[];for(let i=0;i<140;i++){const a=-.35+3.7*rnd(),r=430+rnd()*60,h=18+rnd()**2*16,w=7+rnd()*12;const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,w),farMat);b.position.set(Math.cos(a)*r,h/2-16,Math.sin(a)*r);b.rotation.y=-a;far.add(b);for(let k=0;k<h/5;k++)wp.push(Math.cos(a)*(r-w),rnd()*h-16,Math.sin(a)*(r-w)+(rnd()-.5)*w);}
  /* Burj Khalifa: bearing 68 deg from the pavilion axis and 8.5 deg high, measured from the dusk and daytime photos */
  const az=68*PI/180,bx=-10.6+Math.sin(az)*430,bz=-8+Math.cos(az)*430,k=112/828,y0=0,parts=[];
  const bc=(r1,r2,a,b,x=0,z=0,n=12)=>{const g=new THREE.CylinderGeometry(r1*k,r2*k,(b-a)*k,n);g.translate(x*k,y0+(a+b)/2*k,z*k);const N=g.attributes.normal,U=g.attributes.uv,c=new Float32Array(N.count*3);for(let i=0;i<N.count;i++){const l=.42+.58*Math.max(0,-N.getX(i)*.35-N.getZ(i)*.93)+(U.getY(i)>.99?.35:0);c.set([l,l,l],i*3);}g.setAttribute('color',new THREE.BufferAttribute(c,3));parts.push(g);};
  for(let w=0;w<3;w++)for(let i=0;i<9;i++){ // three wings stepping back in a spiral
    const q=w*2*PI/3+.5,d=52-i*5.3,top=110+(i*3+w)*18.2;bc(9.2-i*.35,9.2-i*.35,-250,top,Math.cos(q)*d,Math.sin(q)*d);}
  bc(12.5,14,-250,606);bc(7.5,10,600,650);bc(4.6,6.5,645,705);bc(2.6,3.6,700,765);bc(.7,2,760,828);
  const burj=new THREE.Mesh(mergeGeometries(parts),burjMat);burj.position.set(bx,0,bz);burj.name='Burj Khalifa';far.add(burj);{const s=new THREE.Sprite(burjGlow);s.position.set(bx+4,52,bz+2);s.scale.set(95,190,1);far.add(s);const t=new THREE.Sprite(burjTip);t.position.set(bx-3,112,bz-1);t.scale.set(17,17,1);far.add(t);}
  for(let i=0;i<260;i++){const h=rnd()**1.2*600,q=rnd()*2*PI,rr=(h<500?30*(1-h/640):9)*k;wp.push(bx+Math.cos(q)*rr-3.5*Math.sin(az),h*k,bz+Math.sin(q)*rr-3.5*Math.cos(az));}
  for(const[o,h,w]of[[-3.6,17,6],[-2.3,15,7],[-1.1,8,6],[1.2,18,6],[2.4,12,7],[3.7,15,6],[-5.2,10,8],[5.2,11,8]]){const q=az-o*PI/180,b=new THREE.Mesh(new THREE.BoxGeometry(w,h+20,w),farMat);b.position.set(-10.6+Math.sin(q)*440,h/2-10,-8+Math.cos(q)*440);b.rotation.y=az;far.add(b);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(wp,3));far.add(new THREE.Points(g,winMat));
}
/* street level around the terrace */
const street=M(0x4a4d52,{roughness:.95});{const g=new THREE.Mesh(new THREE.CircleGeometry(520,48),M(0xb9ab93,{roughness:1}));g.rotation.x=-PI/2;g.position.y=SY-.12;g.receiveShadow=true;scene.add(g);
  {const p=[];for(let i=0;i<=40;i++){const t=PI*i/40;p.push([Math.cos(t)*52,-8+Math.sin(t)*33.5]);}const o=flatShape(poly(p),paver,SY+.02);o.name='Pavement';}
  const r=box(190,.04,13,street,0,SY-.03,32.5);r.castShadow=false;for(let i=-14;i<15;i++)box(3,.02,.16,mat.white,i*6.5,SY+.02,32.5).castShadow=false;
  for(let i=-40;i<41;i++)box(1.2,.2,.3,i%2?mat.white:mat.black,i*1.22,SY,25.9).castShadow=false;
  for(const s of[-1,1]){for(let i=0;i<5;i++)bush(s*(4.7+i*1.1),SY+.5,PE+1.6,.75,.55,.6,120,8);palm(s*6.1,PE+1.7,3.6,SY,16,1.7);for(let i=0;i<4;i++)palm(s*(30+i*9),23.6-i*2.2,5.5,SY,16,2.3);}
  [[13.4],[9.2],[-9.2],[-13.4]].forEach(([x],i)=>{cyl(.06,.09,17,mat.steel,x,SY,21.6,scene,10);box(.7,1,.7,mat.stone,x,SY,21.6);const f=tex(96,64,(g,w,h)=>{if(i==0){g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#00732f';g.fillRect(0,0,w,21);g.fillStyle='#111';g.fillRect(0,43,w,21);g.fillStyle='#d1121f';g.fillRect(0,0,26,h);}else if(i==1){g.fillStyle='#c60b1e';g.fillRect(0,0,w,h);g.fillStyle='#ffc400';g.fillRect(0,16,w,32);}else{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#33414f';g.font='600 13px Arial';g.fillText('BARCELÓ',16,37);}});const g=new THREE.PlaneGeometry(1.8,1.15,12,1),p=g.attributes.position;for(let k=0;k<p.count;k++)p.setZ(k,Math.sin(p.getX(k)*3.2)*.13);g.computeVertexNormals();put(g,M(0xffffff,{map:f,side:THREE.DoubleSide}),x+.95,7.7,21.6);});
}

/* chrome balls on the water, gold balloons above the pool edge, balloon towers by the screen */
{const sil=new THREE.MeshStandardMaterial({color:0xe9ecf4,metalness:1,roughness:.045}),gold=new THREE.MeshStandardMaterial({color:0xf0b429,metalness:1,roughness:.09}),bronze=new THREE.MeshStandardMaterial({color:0xb87a4a,metalness:1,roughness:.1});chrome.push(sil,gold,bronze);scene.userData.balls=[];scene.userData.loons=[];
 const G=new THREE.SphereGeometry(1,40,28),ball=(m,x,y,z,q)=>{const o=put(G,m,x,y,z);o.scale.setScalar(q);o.userData.lamp0=1;return o;};
 [[-7.4,-4,.42],[-6.5,-4.9,.5],[-5.4,-4.2,.36],[-1.6,-8.9,.62],[1.4,-5.6,.5],[4.6,-9.3,.44],[6.6,-5.4,.52],[7.5,-6.1,.4],[3,-3.1,.3],[-3.2,-10.6,.36],[8.9,-3.4,.34]].forEach(([x,z,q])=>scene.userData.balls.push(ball(sil,x,-.22+q*.72,z,q)));
 [[12.6,1.5,-3.2,.3],[12.7,1.25,-6.6,.3],[11.9,1.05,-5.4,.24],[13.2,1.45,-9.4,.3],[-12.2,1.7,-5.2,.42],[-12.6,1.3,-7.3,.28],[4.95,1.5,.75,.4],[-4.95,1.45,.75,.36],[-10.6,1.9,1.1,.42]].forEach(([x,y,z,q])=>{const o=ball(gold,x,y,z,q);o.scale.y=q*.96;scene.userData.loons.push(o);const l=cyl(.004,.004,y-q,mat.steel,x,0,z,scene,5);l.castShadow=false;});
 for(const s of[-1,1]){ball(sil,s*9.7,.92,1.05,.92);ball(sil,s*9.0,1.98,1.2,.3);ball(sil,s*9.45,2.12,1.3,.26);ball(gold,s*10.6,.32,.5,.32);}
 for(const s of[-1,1])[[0,.62,.62,0],[.75,.5,.5,1],[-.55,.42,.42,2],[.25,1.55,.55,1],[-.4,1.4,.36,0],[.05,2.4,.42,0],[.5,2.25,.3,2],[-.2,3.05,.3,1],[.2,3.4,.22,0],[1.2,.95,.3,0],[.8,1.35,.26,2]].forEach(([x,y,q,m])=>ball([sil,gold,bronze][m],s*(4.75+x*.8),y,-18.6+(q<.35?.45:0),q));
 [[-3.6,.22],[-4.4,.16],[-5.6,.24],[-6.3,.15],[3.6,.2],[4.6,.15],[5.5,.23],[6.4,.17],[-.9,.15],[1,.14]].forEach(([x,q],i)=>ball(i%3?gold:sil,x,q,.86,q));
 if(bauble.length)inst(new THREE.SphereGeometry(.12,20,14),sil,bauble,false);
 // candle rows inside the windows
 const row=[];for(const[a,b]of[[-6.9,-3.4],[-1.9,1.9],[3.4,6.9]])for(let x=a;x<=b;x+=.2)row.push([x+(rnd()-.5)*.09,.0,.58+rnd()*.26,[1,.55+rnd()*1.1,1]]);
 inst((()=>{const g=new THREE.CylinderGeometry(.035,.035,.2,10);g.translate(0,.1,0);return g;})(),new THREE.MeshStandardMaterial({color:0xfff1d8,emissive:0xffa347,emissiveIntensity:.28,roughness:.6}),row,false);row.forEach(c=>{const y=.2*c[3][1]+.035;lights.push([c[0],y,c[2],[.36,.9,.36]]);candles.push([c[0],y-.05,c[2]]);});
 const cg=new THREE.BufferGeometry();cg.setAttribute('position',new THREE.Float32BufferAttribute(candles.flatMap(c=>[c[0],.86,c[2]]),3));const cm=new THREE.PointsMaterial({map:glow,color:0xffb050,size:.75,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});halos.push({material:cm});scene.add(new THREE.Points(cg,cm));
 // slow stage beams
 const bt=tex(64,256,(g,w,h)=>{const l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,'#fff');l.addColorStop(1,'#000');g.fillStyle=l;g.fillRect(0,0,w,h);});scene.userData.beams=[];
 [[-3.5,0x7a52ff],[-1.2,0x2f8cff],[1.2,0xff4fb0],[3.5,0x2f8cff]].forEach(([x,c],i)=>{const g=new THREE.CylinderGeometry(.05,.55,4.6,24,1,true);g.translate(0,-2.3,0);const m=new THREE.MeshBasicMaterial({map:bt,color:c,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide});const o=new THREE.Mesh(g,m);o.position.set(x,4.3,-19);o.userData.i=i;scene.add(o);scene.userData.beams.push(o);});}
/* foliage instances */
{const lf=new THREE.BufferGeometry();lf.setAttribute('position',new THREE.Float32BufferAttribute([0,-1,0,.55,0,.12,0,1,0, 0,-1,0,0,1,0,-.55,0,.12, -1,0,.1,0,.5,0,1,0,.1, -1,0,.1,1,0,.1,0,-.5,0],3));lf.computeVertexNormals();
 const a=mat.leaf.clone(),b=mat.leaf2.clone();a.side=b.side=THREE.DoubleSide;inst(lf,a,leaves);inst(lf,b,leavesB);
 const fg=new THREE.BufferGeometry(),p=[];for(let i=0;i<9;i++){const t=i/9,u=(i+1)/9,y=v=>.75*v-1.15*v*v,w=v=>.16*Math.sin(PI*Math.min(1,v*.9+.08))+.01;for(const s of[-1,1])p.push(t*2,y(t),0,u*2,y(u),0,t*2+.2,y(t)-.12,s*w(t)*2, u*2,y(u),0,u*2+.2,y(u)-.12,s*w(u)*2,t*2+.2,y(t)-.12,s*w(t)*2);}
 fg.setAttribute('position',new THREE.Float32BufferAttribute(p,3));fg.computeVertexNormals();
 const o=new THREE.InstancedMesh(fg,a,fronds.length),d=new THREE.Object3D();fronds.forEach((f,i)=>{d.position.set(f[0],f[1],f[2]);d.rotation.set(0,f[4],f[5],'YXZ');d.scale.set(...f[3]);d.updateMatrix();o.setMatrixAt(i,d.matrix);});o.computeBoundingSphere();scene.add(sh(o));}
const fairyMesh=inst(new THREE.OctahedronGeometry(.035),fairy,lights,false);

/* ------------------------------------------------------------ light and sky */
const skyU={top:{value:new THREE.Color()},mid:{value:new THREE.Color()},hor:{value:new THREE.Color()},sun:{value:new V3()},sc:{value:new THREE.Color()},cloud:{value:0}};
const sky=new THREE.Mesh(new THREE.SphereGeometry(700,48,32),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:skyU,vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 d;uniform vec3 top,mid,hor,sun,sc;uniform float cloud;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p*=2.1;a*=.5;}return s;}
 void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,mid,smoothstep(0.,.22,y));c=mix(c,top,smoothstep(.15,.8,y));float s=max(dot(v,normalize(sun)),0.);c+=sc*(pow(s,6.)*.22+pow(s,220.)*.9);
 float k=smoothstep(.52,.8,fb(v.xz/(y+.18)*1.5+3.))*smoothstep(.02,.2,y);c=mix(c,vec3(1.)*max(max(c.r,c.g),c.b)*1.12,k*cloud);gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));sky.renderOrder=-1;scene.add(sky);
const sun=new THREE.DirectionalLight(0xffffff,3);sun.castShadow=true;sun.shadow.mapSize.set(small?2048:4096,small?2048:4096);Object.assign(sun.shadow.camera,{left:-36,right:36,top:36,bottom:-36,near:5,far:150});sun.shadow.bias=-.0004;sun.shadow.normalBias=.035;scene.add(sun,sun.target);sun.target.position.set(0,0,-8);
const hemi=new THREE.HemisphereLight(0xffffff,0x998877,1);scene.add(hemi);
const pl=(c,x,y,z,d)=>{const l=new THREE.PointLight(c,0,d,1.6);l.position.set(x,y,z);scene.add(l);return l;};
const PL=[[pl(0xffbf78,0,3.2,3.5,16),34],[pl(0xffbf78,0,3.2,10.5,16),30],[pl(0x8a4dff,0,4.2,-17,26),70],[pl(0xe9e0ff,0,3.4,-6.5,20),13],[pl(0xffe3bd,-19,5.5,2,24),62],[pl(0xffe3bd,20,5.5,4,24),62],[pl(0xffe3bd,23,5,-9,22),50],[pl(0xffe3bd,-20,5,-9,22),44],[pl(0xffb765,0,5,-30,26),34],[pl(0xffb45a,0,-4,24,26),70],[pl(0xffb45a,-24,-4,22,30),60],[pl(0xffb45a,24,-4,22,30),60]];
const pm=new THREE.PMREMGenerator(renderer),envs={};
const C=(c,h,k=1)=>c.set(h).multiplyScalar(k);
const MODES={
 day:{top:[0x2f7fd0,1],mid:[0x7fbdec,1.05],hor:[0xd9ecf6,1.1],sc:[0xfff3d8,1.4],dir:[38,46,22],cloud:.85,sun:[0xfff0d8,3.3],hemi:[0xdcecff,0xb9a68a,1.05],env:.5,exp:.82,far:0xa9c0d1,burj:0x7d9ab5,fog:[0xcfe2ee,120,520],night:0,amb:[1.05,1.08,1.1],lit:[0,0,0]},
 sunset:{top:[0x4a6699,.75],mid:[0xb9bfca,.85],hor:[0xffa84a,1.25],sc:[0xff9a3c,1.5],dir:[56,12,30],cloud:.35,sun:[0xffa25a,1.7],hemi:[0xaab4e0,0x8a6a58,.8],env:.6,exp:.9,far:0x7a6a78,burj:0x8a7488,fog:[0xd9a77e,120,620],night:.55,amb:[.42,.45,.62],lit:[.05,.12,.3]},
 night:{top:[0x010103,1],mid:[0x04050a,1],hor:[0x14131a,1],sc:[0x8899cc,.15],dir:[-24,46,-34],cloud:.1,sun:[0xc8ccff,.3],hemi:[0x7c7ca6,0x3a3431,.5],env:.3,exp:1.12,far:0x141a2c,burj:0xc3cfff,fog:[0x08080c,90,480],night:1,amb:[.10,.10,.2],lit:[.03,.055,.36]}};
const cubeT=new THREE.WebGLCubeRenderTarget(256,{type:THREE.HalfFloatType}),cube=new THREE.CubeCamera(.3,900,cubeT);let cubeE=null,cubeDue=0;
function shine(){
  if(cubeDue==1&&cube.coordinateSystem!==renderer.coordinateSystem){cube.coordinateSystem=renderer.coordinateSystem;cube.updateCoordinateSystem();}
  if(cubeDue>6){const e=pm.fromCubemap(cubeT.texture).texture;chrome.forEach(m=>{const n=!m.envMap;m.envMap=e;m.envMapIntensity=mode=='night'?2.1:1;if(n)m.needsUpdate=true;});cubeE?.dispose();cubeE=e;cubeDue=0;return;}
  const objs=[water,labels,core,wingE,wingW,front,far,...scene.userData.balls,...scene.userData.loons],was=objs.map(o=>o.visible),tm=renderer.toneMapping,rt=renderer.getRenderTarget();
  objs.forEach((o,i)=>o.visible=i>1&&i<7);cube.position.set(0,1.9,-9.5);cube.updateMatrixWorld();renderer.toneMapping=THREE.NoToneMapping;
  renderer.setRenderTarget(cubeT,cubeDue-1);renderer.render(scene,cube.children[cubeDue-1]);renderer.setRenderTarget(rt);renderer.toneMapping=tm;objs.forEach((o,i)=>o.visible=was[i]);cubeDue++;
}
const hot=[];scene.traverse(o=>{for(const q of[].concat(o.material||[]))if(q.name=='archWarm'&&!hot.includes(q))hot.push(q);});let mode;
function setMode(m){mode=m;cubeDue=1;renderer.shadowMap.needsUpdate=true;const o=MODES[m];for(const k of['top','mid','hor','sc'])C(skyU[k].value,...o[k]);skyU.sun.value.set(...o.dir);if(m=='sunset')skyU.sun.value.y=-4;skyU.cloud.value=o.cloud;
  sun.position.set(...o.dir).add(sun.target.position);sun.color.set(o.sun[0]);sun.intensity=o.sun[1];hemi.color.set(o.hemi[0]);hemi.groundColor.set(o.hemi[1]);hemi.intensity=o.hemi[2];
  if(!envs[m]){const s=new THREE.Scene();s.add(sky.clone());envs[m]=pm.fromScene(s,0,1,900).texture;}scene.environment=envs[m];scene.environmentIntensity=o.env;
  renderer.toneMappingExposure=o.exp;farMat.color.set(o.far);burjMat.color.set(o.burj);winMat.opacity=o.night;burjGlow.opacity=o.night*.42;burjTip.opacity=o.night;scene.fog=new THREE.Fog(...o.fog);const n=o.night;
  PL.forEach(([l,i])=>l.intensity=i*n);halos.forEach(h=>h.material.opacity=h.isSign?n*.95+.0:n*.8);signSide.color.set(n?0xdfe6ff:0x33363c);
  domeIn.emissiveIntensity=n*.62;domeMat.emissiveIntensity=n*.26;domeEdge.emissiveIntensity=n*.62;
  scene.userData.beams.forEach(o=>o.material.opacity=n*.17);fairy.color.set(n?0xffc65a:0xcfc5a0).multiplyScalar(n?1.9:1);uplight.color.set(n?0xffcf3a:0xd3a873).multiplyScalar(n?.6+n*1.1:.95);trimLit.emissiveIntensity=n*.75;hot.forEach(m=>m.emissiveIntensity=n*1.1);for(const[m]of signs)m.color.setScalar(n?1:.97);bulb.color.set(n?0xffe2a6:0xf5efe0).multiplyScalar(n?2:1);arcMat.emissiveIntensity=.15+n*1.4;scene.userData.led.forEach(l=>l.emissiveIntensity=.12+n*.9);
  scene.traverse(b=>{if(b.userData.lamp)b.material.emissiveIntensity=.2+n*2.4;for(const q of[].concat(b.material||[]))if(q.userData?.win)q.emissiveIntensity=n*.2;});
  water.material.uniforms.amb.value.setRGB(...o.amb);water.material.uniforms.lit.value.setRGB(...o.lit);
  press('modes','m',m);if(m!='night'&&fwOn&&!TR.on)fireworks(false);}
const press=(id,k,v)=>document.querySelectorAll(`#${id} button`).forEach(b=>b.setAttribute('aria-pressed',b.dataset[k]===v));

if(!window.__noMerge){ scene.updateMatrixWorld(true);
  const own=[core,wingE,wingW,front,pav,roof],skip=new Set([far,labels,sky,water,tower2,...own]);
  const merge=(root,dive)=>{const inv=new THREE.Matrix4().copy(root.matrixWorld).invert(),by={};
    const walk=o=>{for(const c of[...o.children]){if(dive&&skip.has(c))continue;walk(c);if(!c.isMesh||c.isInstancedMesh||Array.isArray(c.material)||c.userData.lamp||c.userData.lamp0||c.userData.zone||c.children.length||c.material.transparent&&c.material.blending!==THREE.AdditiveBlending||c.material.isShaderMaterial)continue;
      const k=c.material.uuid+c.castShadow+c.receiveShadow;(by[k]??=[]).push(c);}};walk(root);
    for(const l of Object.values(by)){if(l.length<2)continue;const gs=l.map(c=>{const g=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();for(const a in g.attributes)if(!['position','normal','uv'].includes(a))g.deleteAttribute(a);if(!g.attributes.uv)g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count*2),2));g.morphAttributes={};return g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,c.matrixWorld));});
      const m=new THREE.Mesh(mergeGeometries(gs),l[0].material);m.castShadow=l[0].castShadow;m.receiveShadow=l[0].receiveShadow;root.add(m);l.forEach(c=>{c.removeFromParent();c.geometry.dispose();});}};
  own.forEach(g=>merge(g));merge(scene,true); }
renderer.shadowMap.autoUpdate=false;const reShadow=()=>renderer.shadowMap.needsUpdate=true;
/* --------------------------------------------------------------- fireworks
   One particle buffer. Each spark is drawn as a head and a few lagging points, moved in the shader. */
const FN=small?26000:80000,FA={o:3,v:3,c:3,q:4},fg_=new THREE.BufferGeometry();
for(const k in FA)fg_.setAttribute(k,new THREE.BufferAttribute(new Float32Array(FN*FA[k]),FA[k]).setUsage(THREE.DynamicDrawUsage));
fg_.setAttribute('position',fg_.attributes.o);for(let i=0;i<FN;i++)fg_.attributes.q.setXYZW(i,-99,.1,0,0);
const fwU={t:{value:0},px:{value:1}};
const fwP=new THREE.Points(fg_,new THREE.ShaderMaterial({uniforms:fwU,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
 vertexShader:`attribute vec3 o,v,c;attribute vec4 q;uniform float t,px;varying vec3 vc;varying float a;
 void main(){float age=t-q.x-q.z*.032,L=abs(q.y);float on=step(0.,age)*step(age,L);float k=age/L;bool flash=q.y<0.;
  vec3 p=o+(flash?vec3(0.):v*(1.-exp(-1.9*age))/1.9-vec3(0.,1.,0.)*(1.15*age*age+.3*age)*length(v)*.045);
  float tw=.72+.28*sin(age*38.+o.x+v.y*9.);
  a=on*(flash?sin(min(1.,k*1.15)*3.14159)*.16:(1.-k*k)*pow(.86,q.z)*mix(1.,tw,step(.45,k)));
  vc=mix(vec3(1.,.95,.85),c,flash?1.:smoothstep(0.,.12,k))*(L<1.62&&!flash?.42:1.);vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=on>0.?projectionMatrix*m:vec4(2.,2.,2.,1.);
  gl_PointSize=max(q.w*px/-m.z,flash?1.:1.6*px/760.);}`,
 fragmentShader:`varying vec3 vc;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;float g=exp(-d*d*3.2)-.04;if(g<=0.)discard;gl_FragColor=vec4(vc*1.75*g*a,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));
fwP.frustumCulled=false;fwP.visible=false;scene.add(fwP);
const fwL=new THREE.HemisphereLight(0xffffff,0x554433,0);scene.add(fwL);
let fwOn=false,fwI=0,fwNext=0,fwJet=0,fwStep=0,fwGlow=0;const fr=Math.random,fc=new THREE.Color();
const FC=['#ffd27a','#ffb52e','#ff4d5e','#ff5fd2','#8f6bff','#3fa9ff','#3df0c8','#7dff6a','#ffffff'];
function spark(x,y,z,vx,vy,vz,col,t,life,size,lag){const A=fg_.attributes,i=fwI;A.o.setXYZ(i,x,y,z);A.v.setXYZ(i,vx,vy,vz);A.c.setXYZ(i,col.r,col.g,col.b);A.q.setXYZW(i,t,life,lag,size);fwI=(i+1)%FN;}
let fwFrom=0,fwOff=0;function touch(){if(fwFrom==fwI)return;for(const k in FA){const a=fg_.attributes[k],n=FA[k];if(fwI>fwFrom)a.addUpdateRange(fwFrom*n,(fwI-fwFrom)*n);else{a.addUpdateRange(fwFrom*n,(FN-fwFrom)*n);if(fwI)a.addUpdateRange(0,fwI*n);}a.needsUpdate=true;}fwFrom=fwI;}
function burst(x,y,z,R,t,n,tails,kind){const a=fc.set(FC[fr()*FC.length|0]).clone(),b=fc.set(FC[fr()*FC.length|0]).clone();if(kind=='willow'){a.set('#ffc861');b.set('#ffe3a8');}
  const tilt=fr()*PI,ring=kind=='ring';
  for(let i=0;i<n;i++){const u=1-2*(i+.5)/n,q=i*2.39996,w=Math.sqrt(1-u*u);let d=new V3(w*Math.cos(q),u,w*Math.sin(q));if(ring){const e=i/n*2*PI;d.set(Math.cos(e),Math.sin(e)*Math.sin(tilt),Math.sin(e)*Math.cos(tilt));}
    const sp=R*1.9*(ring?1:i%3?.94+fr()*.12:.52+fr()*.1),c=i%3?a:b,L=(kind=='willow'?3.3:2.1)+fr()*.6;for(let j=0;j<tails;j++)spark(x,y,z,d.x*sp,d.y*sp,d.z*sp,c,t,L,R*(ring?.034:.046)*Math.max(.4,1-j*.05),j*(kind=='willow'?1.4:1));}
  spark(x,y,z,0,0,0,a,t,-.9,R*3.4,0);fwGlow=Math.min(1,fwGlow+R/70);fwL.color.lerp(a,.6);}
const BJ={x:-10.6+Math.sin(68*PI/180)*430,z:-8+Math.cos(68*PI/180)*430,k:112/828};
function jets(t){ // fans of sparks from the tower, climbing in a spiral, then all levels together
  const st=fwStep++%46,all=st>=34,g=st<34?Math.floor(st/34*12):0,fire=(l,tw,n)=>{const h=(40+l*46)*BJ.k,rr=(34*(1-l/15)+7)*BJ.k;for(let s=0;s<n;s++){const q=s/n*2*PI+tw,cx=Math.cos(q),cz=Math.sin(q),col=fc.set(all?['#ffd27a','#ffffff','#ff6b8b'][l%3]:FC[(l+(st>>2))%FC.length]);
      for(let i=0;i<7;i++){const f=(i-3)*.17,sp=(all?17:14)*(.8+fr()*.35);for(let j=0;j<4;j++)spark(BJ.x+cx*rr,h,BJ.z+cz*rr,cx*sp*Math.cos(f),sp*(.5+Math.sin(f)),cz*sp*Math.cos(f),col,t,1.25+fr()*.35,1.15,j);}}};
  if(all){if(st%2==0)for(let l=0;l<13;l++)fire(l,l*.4,small?4:6);}else{fire(g,st*.5,6);fire(Math.max(0,g-4),-st*.5,4);}
  if(st%3==0){const top=828*BJ.k;for(let i=0;i<16;i++){const q=fr()*2*PI,v=22+fr()*12;for(let j=0;j<5;j++)spark(BJ.x,top*.94,BJ.z,Math.cos(q)*v*.28,v,Math.sin(q)*v*.28,fc.set('#ffe0a0'),t,1.7,1.3,j);}}}
function shell(t,az,el,r){const y=2+Math.tan(el)*r,kind=['peony','peony','ring','willow'][fr()*4|0];burst(camera.position.x*.2+Math.sin(az)*r,y,Math.cos(az)*r,r*(.1+fr()*.07),t,kind=='ring'?80:small?120:260,small?7:kind=='willow'?16:12,kind);}
function fwTick(t){
  if(fwOn&&t>fwNext){const d=camera.getWorldDirection(new V3()),az=Math.atan2(d.x,d.z),wide=THREE.MathUtils.clamp(.36*camera.aspect,.26,.62);shell(t,az+(fr()*2-1)*wide,.17+fr()*.3+(d.z<-.4?.3:0),250+fr()*110);
    if(fr()<.55)burst(BJ.x+(fr()*2-1)*46,84+fr()*62,BJ.z+(fr()*2-1)*46,14+fr()*13,t,small?80:140,small?4:6,fr()<.3?'ring':'peony');fwNext=t+(.16+fr()*.3)*(camera.aspect<1?2.1:1);}
  if(fwOn&&t>fwJet){jets(t);fwJet=t+.17;}
  if(fwOn)fwOff=t+5;else if(t>fwOff){fwP.visible=false;fwL.intensity=0;return;}
  touch();fwU.t.value=t;fwU.px.value=renderer.domElement.height/Math.tan(camera.fov*PI/360)/2;fwGlow*=.965;fwL.intensity+=((fwOn?.1:0)+fwGlow*.55-fwL.intensity)*.09;}
function setFw(v){if(v&&!TR.on&&!sel)tourless();fireworks(v);}
function tourless(){hop(STOPS[STOPS.length-1]);}
function fireworks(v){fwOn=v;$('fw').setAttribute('aria-pressed',v);if(v){if(mode!='night')setMode('night');fwP.visible=true;fwNext=fwJet=0;fwStep=0;if(still){for(let k=0;k<9;k++){jets(9-k*.12);}for(let k=0;k<6;k++)shell(8.7-k*.25,1.05+(k-2.5)*.16,.24+k%3*.09,300);burst(BJ.x,122,BJ.z,16,8.6,140,5,'peony');fwTick(9.2);fwL.intensity=.2;fwP.visible=true;}}else if(still)fwP.visible=false;}
/* ------------------------------------------------------------------- views */
const VIEWS={fire:{p:[-10.6,1.7,-8],t:[.45,4.75,-2.4],f:38},street:{p:[13,-6.6,60],t:[0,5.5,0]},burj:{p:[-10.6,1.7,-8],t:[2.05,3.1,-1.1]},hotel:{p:[7,27,-39],t:[0,0,-4.5]},pool:{p:[3.4,1.75,-15],t:[-.2,2.7,2]},dome:{p:[0,15,-6.5],t:[0,0,6.9],open:1},plan:{p:[0,66,-6.02],t:[0,0,-6],open:1}};
let tnow=0,fly=null,open=false,nums=true;const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function setRoof(v){open=v;renderer.shadowMap.needsUpdate=true;roof.visible=!v;$('roof').setAttribute('aria-pressed',v);$('roof').textContent=v?'Close roof':'Open roof';}
function fit(v,n){const a=camera.aspect,t=new V3(...v.t),p=new V3(...v.p);const k=n=='pool'||n=='burj'||n=='fire'?1:Math.max(1,(n=='dome'?1.25:n=='street'?1.5:1.62)/a);return[t.clone().add(p.sub(t).multiplyScalar(Math.min(k,2.9))),t];}
function go(n,now){orbit();setNums(n!='street');const v=VIEWS[n];camera.fov=v.f||42;camera.updateProjectionMatrix();const[p,t]=fit(v,n);setRoof(!!v.open);press('views','v',n);controls.maxDistance=230;
  if(n=='plan'){if(camera.aspect<1){t.set(1.5,0,-2.5);p.set(1.52,Math.max(100,56/camera.aspect),-2.5);}else p.set(0,p.y,t.z+.02);}
  if(now||still){camera.position.copy(p);controls.target.copy(t);controls.update();fly=null;}else fly={a:camera.position.clone(),b:controls.target.clone(),p,t,s:tnow};}
$('views').onclick=e=>{if(e.target.dataset.v){shut();go(e.target.dataset.v);}};$('modes').onclick=e=>e.target.dataset.m&&setMode(e.target.dataset.m);
$('roof').onclick=()=>setRoof(!open);$('fw').onclick=()=>setFw(!fwOn);const setNums=v=>{nums=labels.visible=v;$('nums').setAttribute('aria-pressed',v);};$('nums').onclick=()=>setNums(!nums);
controls.addEventListener('start',()=>{fly=null;press('views','v','');});
const ray=new THREE.Raycaster();let dn;const dom=renderer.domElement;
/* ------------------------------------------------------------ table card */
const PHONE='971506129150',inside=t=>t.zone.includes('ome');let sel=null,hov=null;
{const seen={},tot={};info.forEach(t=>tot[t.n]=(tot[t.n]||0)+1);info.forEach(t=>{seen[t.n]=(seen[t.n]||0)+1;t.title='Table '+t.n;t.ref=t.n+(tot[t.n]>1?` (${seen[t.n]} of ${tot[t.n]})`:'');
  t.area=inside(t)?'Inside the dome':t.kind[0]=='R'?(t.x>26?'Round table on the lawn, by the buffet':'Round table by the pool'):t.x>0?'Terrace edge, Burj Khalifa side':t.z>4.5?'Terrace edge, garden side':'Poolside, near the dance floor';});}
const ringOf=c=>{const m=new THREE.Mesh(new THREE.RingGeometry(.88,1,56),new THREE.MeshBasicMaterial({color:c,transparent:true,toneMapped:false,depthWrite:false}));m.rotation.x=-PI/2;m.visible=false;scene.add(m);return m;};
const hoverRing=ringOf(0xffffff),ringTo=(r,t)=>{r.visible=!!t;if(t){r.scale.setScalar(t.kind[0]=='R'?1.95:1.3);r.position.set(t.x,.06,t.z);}};
function paint(){drawLabels();scene.userData.signs();}
let known='';async function loadBooked(){try{const r=await fetch('/api/tables');if(!r.ok)return;const l=(await r.json()).reserved,k=[...l].sort().join();if(k==known)return;known=k;for(const t of info)if(t.n!='GM')l.includes(t.id)?booked.add(t.id):booked.delete(t.id);paint();if(sel)cardText(sel);if(still)draw(tnow);}catch(e){}}
function flyTo(p,g){orbit();if(still){camera.position.copy(p);controls.target.copy(g);controls.update();fly=null;}else fly={a:camera.position.clone(),b:controls.target.clone(),p,t:g,s:tnow};}
function lookAt_(seat){const t=sel;if(!t)return;setRoof(false);setNums(false);press('views','v','');$('see1').setAttribute('aria-pressed',!seat);$('see2').setAttribute('aria-pressed',seat);camera.fov=seat?50:42;camera.updateProjectionMatrix();
  const side=!inside(t)&&t.z>-.5&&Math.abs(t.x)>8,q=(side?new V3(Math.sign(t.x)*10.5,1.9,-12):new V3(0,1.9,inside(t)?-14:-3)).sub(new V3(t.x,1.35,t.z));if(inside(t))q.x*=.25;q.normalize();const tall=camera.aspect<1;
  if(seat){const p=new V3(t.x,1.35,t.z).addScaledVector(q,t.kind[0]=='R'?-.95:-.5);p.y=1.42;const g=p.clone().addScaledVector(q,6);g.y=1.3;flyTo(p,g);}
  else{const f=q.clone();f.y=0;f.normalize();const d=(t.kind[0]=='R'?4.3:inside(t)?2.5:3.1)*(tall?1.35:1),p=new V3(t.x,0,t.z).addScaledVector(f,-d);p.y=t.kind[0]=='R'?2.5:2.05;flyTo(p,new V3(t.x,tall?.45:.85,t.z));}}
let back=null;
function openT(t){if(!sel)back=walk?{p:camera.position.clone(),yaw,pitch}:null;sel=t;$('card').hidden=false;$('send').hidden=false;cardText(t);$('send').href=`https://wa.me/${PHONE}?text=${encodeURIComponent(`Hello B-Heaven, I like table ${t.ref}, ${t.area.toLowerCase()}. Is it available?`)}`;hov=null;tip();lookAt_(false);}
function cardText(t){const b=booked.has(t.id);$('pt').textContent=t.n=='GM'?'Reserved table':t.title;$('pz').textContent=t.area+(b?'. This table is already reserved.':'');$('send').hidden=b;}
function shut(){sel=null;$('card').hidden=true;}
$('close').onclick=()=>{const b=back;shut();setNums(true);if(b){const d=dirOf(b.yaw,b.pitch);moveTo([b.p],b.p.clone().add(d));}else allTables();};addEventListener('keydown',e=>e.key=='Escape'&&sel&&$('close').onclick());$('see1').onclick=()=>lookAt_(false);$('see2').onclick=()=>lookAt_(true);
const mouse=[0,0];
function tip(){const el=$('tip');ringTo(hoverRing,hov);dom.style.cursor=hov?'pointer':'';if(!hov){el.hidden=true;return;}
  const h=document.createElement('b'),p=document.createElement('p');h.textContent=hov.n=='GM'?'Reserved table':hov.title;p.textContent=booked.has(hov.id)?'Already reserved':hov.area;el.replaceChildren(h,p);el.hidden=false;
  const q=el.getBoundingClientRect();el.style.left=Math.min(innerWidth-q.width-8,mouse[0]+16)+'px';el.style.top=Math.max(8,Math.min(innerHeight-q.height-8,mouse[1]+16))+'px';}
function hit(x,y){ray.setFromCamera(new THREE.Vector2(x/innerWidth*2-1,1-y/innerHeight*2),camera);const ok=q=>(open||!inside(q.object.userData)||walk);
  if(nums){const l=ray.intersectObjects(labels.children.filter(q=>q.visible),false).filter(ok)[0];if(l)return l.object.userData;}
  return ray.intersectObjects(pick,false).filter(ok)[0]?.object.userData||null;}
dom.addEventListener('pointermove',e=>{if(e.pointerType=='touch'||e.buttons)return;mouse[0]=e.clientX;mouse[1]=e.clientY;hov=hit(...mouse);tip();});
dom.addEventListener('pointerleave',()=>{hov=null;tip();});
/* ------------------------------------------------------------------ walking
   Eye-level mode: drag to look, tap the floor (or arrow keys) to walk. Routes go round the pool and through the
   pavilion front, using a few fixed points. */
let walk=false,yaw=0,pitch=0,mv=null,drag=null;const EYE=1.68;
const dirOf=(y,p)=>new V3(Math.sin(y)*Math.cos(p),Math.sin(p),Math.cos(y)*Math.cos(p));
const anglesTo=(p,t)=>{const d=t.clone().sub(p).normalize();return[Math.atan2(d.x,d.z),Math.asin(THREE.MathUtils.clamp(d.y,-1,1))];};
function orbit(){walk=false;mv=null;if(cut){cut=null;fade(0);}controls.enabled=true;}
function eye(){const d=camera.getWorldDirection(new V3());[yaw,pitch]=[Math.atan2(d.x,d.z),Math.asin(d.y)];walk=true;controls.enabled=false;fly=null;}
const ease=t=>t*t*(3-2*t);
function moveTo(pts,look,o={}){ // pts: V3 way points, look: where to face at the end
  if(!walk)eye();setRoof(false);camera.fov=o.fov||(camera.aspect<1?64:52);camera.updateProjectionMatrix();press('views','v','');
  const end=pts[pts.length-1],[y1,p1]=look?anglesTo(end,look):[yaw,0],all=[camera.position.clone(),...pts];let len=0;for(let i=1;i<all.length;i++)len+=all[i].distanceTo(all[i-1]);
  if(still||len<.02&&!look){camera.position.copy(end);yaw=y1;pitch=p1;mv=null;o.done?.();return;}
  const dy=((y1-yaw+PI)%(2*PI)+2*PI)%(2*PI)-PI;mv={c:len>.05?new THREE.CatmullRomCurve3(all,false,'centripetal'):null,end,s:tnow,d:1000*(o.time||THREE.MathUtils.clamp(len/3.6,.9,5.5)),y0:yaw,dy,p0:pitch,p1,done:o.done,via:o.via,see:look};}
const inPool=(x,z,m=.2)=>(x/(11.2+m))**2+((z+2.6)/(10.2+m))**2<1&&z<m-.75-(Math.abs(x)<3.9?1.35*Math.sin(PI*(x+3.9)/7.8):0)||Math.abs(x)<11.2+m&&z>-2.6&&z<m-.75-(Math.abs(x)<3.9?1.35*Math.sin(PI*(x+3.9)/7.8):0);
const wall=(x,z)=>{const a=Math.abs(x);if(z>-.15&&z<17.6&&a>7.1&&a<8.2)return true;if(z>-.1&&z<.85&&a<8.1&&!(a<2.3||a>3.6&&a<6.5))return true;return z>16.6&&z<17.8&&a<8.2;};
const behind=(w,x,z)=>-w*(x-w*13)*.7861+(z+42)*.6181;
const ok_=(x,z)=>{const a=Math.abs(x);if(inPool(x,z)||wall(x,z))return false;if(z>-9&&(a/33)**3+((z+9)/24.2)**3>1)return false;if(z<-39.5||a>38||behind(1,x,z)<2&&x>10||behind(-1,x,z)<2&&x<-10)return false;if(a<9.6&&z<-20.6)return false;if(z>-5.6&&z<5.6&&Math.abs(x+26.5+(z)*.17)<.95)return false;return!(a<6.4&&z<-15.6&&z>-20.6);};
const clear_=(a,b)=>{const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.25);for(let i=1;i<n;i++)if(!ok_(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n))return false;return true;};
const WP=[[0,-1.35],[0,2.2],[5,-.3],[-5,-.3],[8.7,-.3],[-8.7,-.3],[12.4,-.8],[-12.4,-.8],[13,-7],[-13,-7],[9.6,-12.4],[-9.6,-12.4],[0,-14.4],[8.5,-15.2],[-8.5,-15.2],[11.6,-21],[-11.4,-21],[9.8,8],[-9.8,8],[2.9,-.7],[-2.9,-.7],[12.4,-13],[-12.4,-13]];
function route(a,b){if(clear_(a,b))return[b];const P=[a,...WP,b],n=P.length,D=Array(n).fill(1e9),V=[],F=[];D[0]=0;for(;;){let u=-1;for(let i=0;i<n;i++)if(!V[i]&&(u<0||D[i]<D[u]))u=i;if(u<0||D[u]>=1e9)return[b];if(u==n-1)break;V[u]=1;for(let i=1;i<n;i++)if(!V[i]){const d=Math.hypot(P[i][0]-P[u][0],P[i][1]-P[u][1]);if(D[u]+d<D[i]&&clear_(P[u],P[i])){D[i]=D[u]+d;F[i]=u;}}}
  const o=[];for(let i=n-1;i>0;i=F[i])o.unshift(P[i]);return o;}
function walkTo(x,z,look,o){const from=[camera.position.x,camera.position.z],low=camera.position.y<3&&camera.position.y>.5,pts=(low&&ok_(...from)?route(from,[x,z]):[[x,z]]).map(p=>new V3(p[0],EYE,p[1]));
  moveTo(pts,look||null,{...o,time:low?0:2.6});if(!look&&mv&&pts.length){const q=pts.length>1?pts[pts.length-2]:camera.position,d=pts[pts.length-1].clone().sub(q);d.y=0;if(d.length()>.6){const[y1]=anglesTo(new V3(),d);mv.dy=((y1-yaw+PI)%(2*PI)+2*PI)%(2*PI)-PI;mv.p1=-.03;}}}
/* Guests move between named places only: short hops are walked, longer ones cut with a quick fade. */
let cut=null;const fade=o=>$('fd').style.opacity=o;
function hop(q,o={}){const at=q.at,c=camera.position,low=walk&&c.y>.5&&c.y<3&&ok_(c.x,c.z);let len=0;
  if(low){const P=[[c.x,c.z],...route([c.x,c.z],at)];for(let i=1;i<P.length;i++)len+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);}
  if(low&&len<(o.far||9))return walkTo(...at,q.see,o);
  if(still)return moveTo([new V3(at[0],EYE,at[1])],q.see,o);
  mv=null;cut={s:tnow,q,o};}
function cutTick(now){const t=now-cut.s;if(!cut.hit&&t>=300){cut.hit=1;const{q,o}=cut,e=new V3(q.at[0],EYE,q.at[1]),d=q.see.clone().sub(e);d.y=0;d.normalize();const b=e.clone().addScaledVector(d,-1.5);if(!walk)eye();camera.position.copy(ok_(b.x,b.z)&&clear_([b.x,b.z],q.at)?b:e);[yaw,pitch]=anglesTo(e,q.see);moveTo([e],q.see,{...o,time:1.8});}
  if(t>=700){cut=null;fade(0);}else fade(t<300?t/300:Math.min(1,(700-t)/340));}
const spot=ringOf(0xffc23d);spot.scale.setScalar(.45);
function floorAt(x,y){ray.setFromCamera(new THREE.Vector2(x/innerWidth*2-1,1-y/innerHeight*2),camera);const p=ray.ray.intersectPlane(new THREE.Plane(new V3(0,1,0),0),new V3());return p&&p.distanceTo(camera.position)<(walk?32:140)&&Math.abs(p.x)<36&&p.z>-42&&p.z<18?p:null;}
const near=(x,z)=>{const c=camera.position;return PLACES.filter(q=>!walk||Math.hypot(q.at[0]-c.x,q.at[1]-c.z)>1.2).sort((a,b)=>Math.hypot(a.at[0]-x,a.at[1]-z)-Math.hypot(b.at[0]-x,b.at[1]-z))[0];};
const busy=()=>!$('intro').hidden||!$('tc').hidden;
dom.addEventListener('pointerdown',e=>{dn=[e.clientX,e.clientY];drag=walk?[e.clientX,e.clientY]:null;hov=null;tip();spot.visible=false;try{dom.setPointerCapture(e.pointerId);}catch(_){}});
dom.addEventListener('pointermove',e=>{if(drag&&e.buttons){if(mv||cut)return void(drag=[e.clientX,e.clientY]);if(TR.on)TR.look=1500;const k=.0042*camera.fov/52;yaw+=(e.clientX-drag[0])*k;pitch=THREE.MathUtils.clamp(pitch+(e.clientY-drag[1])*k,-.9,1.1);drag=[e.clientX,e.clientY];return;}
  if(e.pointerType!='touch'&&!e.buttons&&!busy()&&!sel){const p=hov?null:floorAt(e.clientX,e.clientY),n=p&&near(p.x,p.z);spot.visible=!!n;if(n)spot.position.set(n.at[0],.07,n.at[1]);}});
dom.addEventListener('pointerup',e=>{const was=dn;drag=dn=null;if(!was||Math.hypot(e.clientX-was[0],e.clientY-was[1])>7||busy())return;const t=hit(e.clientX,e.clientY);if(t)return openT(t);if(sel)return;const p=floorAt(e.clientX,e.clientY);if(p){const n=near(p.x,p.z);if(n)hop(n);}});

addEventListener('keydown',e=>{if(TR.on){if(e.key=='Escape')$('end').click();return;}
  if(!walk||busy()||sel||mv||cut)return;if(e.key=='ArrowLeft')yaw+=.12;if(e.key=='ArrowRight')yaw-=.12;});
/* -------------------------------------------------------------------- tour */
const v=(x,y,z)=>new V3(x,y,z),STOPS=[
 {n:'Red carpet',h:'Arrive on the red carpet',p:'Past the festive lights and down to the pool terrace.',at:[-11.4,-33],see:v(-9.6,1.9,-14)},
 {n:'Pool',h:'The pool terrace',p:'Chrome balls on the water, gold balloons above, and the dome glowing behind.',at:[-6.4,-14.7],see:v(1.2,2.7,0)},
 {n:'Pool tables',h:'Round tables by the pool',p:'Silver linen, candles, mirror balls and a party hat waiting at your seat.',at:[17.9,-10.2],see:v(12.6,.75,-2.6)},
 {n:'Dome',h:'Inside the dome',p:'Garlands at the door, warm pendant lights and open views on every side.',at:[0,1.7],see:v(-.5,2.15,12)},
 {n:'Stage view',h:'The stage across the water',p:'Purple light, the big screen and balloon towers, seen from the front of the dome.',at:[-.2,-1.5],see:v(0,2.5,-19)},
 {n:'Dance floor',h:'The dance floor',p:'Lit from below, between the pool and the poolside tables.',at:[-23.6,-15.6],see:v(-13.5,1.0,-8.2)},
 {n:'Burj view',h:'The Burj Khalifa view',p:'Look up at midnight. The fireworks are straight ahead.',at:[-12.6,-9.4],see:v(1.2,4.2,-3.4),fire:1},
];
const PLACES=[...STOPS,{n:'Garden side tables',at:[-14.2,3.6],see:v(-21,.9,8)},{n:'Burj side tables',at:[11.6,3],see:v(17,1.1,8)}];
/* Two fixed buttons: the places before and after this one, on a loop round the venue. */
const LOOP=['Red carpet','Pool','Stage view','Dome','Pool tables','Burj side tables','Burj view','Garden side tables','Dance floor'].map(n=>PLACES.find(q=>q.n==n)),ways=[-1,1].map(s=>{const b=document.createElement('button');b.hidden=true;b.onclick=()=>hop(b.q);$('pl').append(b);return b;});
function tags(){const show=walk&&!TR.on&&!sel&&!mv&&!cut&&!busy(),c=camera.position;let h=0;if(show)LOOP.forEach((q,i)=>{const D=o=>Math.hypot(o.at[0]-c.x,o.at[1]-c.z);if(D(q)<D(LOOP[h]))h=i;});
  ways.forEach((b,i)=>{if(b.hidden==show)b.hidden=!show;if(!show)return;const q=LOOP[(h+(i?1:LOOP.length-1))%LOOP.length];if(b.q!=q){b.q=q;b.textContent=i?q.n+' ›':'‹ '+q.n;}});}
const TR={on:false,i:0,t:0,auto:true,look:0},HOLD=6000;
STOPS.forEach((q,i)=>{const b=document.createElement('span');b.innerHTML='<i><b></b></i>';$('bars').append(b);});
const bars=[...$('bars').querySelectorAll('b')];
function tourGo(i){if(i<0)i=0;if(i>=STOPS.length)return finish();const q=STOPS[i];TR.on=true;TR.i=i;TR.t=-1;document.body.classList.add('tour');$('tc').hidden=false;$('ui').hidden=true;$('intro').hidden=true;document.body.classList.remove('intro');shut();setNums(false);spot.visible=false;
  $('tt').textContent=q.h;$('tp').textContent=q.p;bars.forEach((b,k)=>b.style.width=k<i?'100%':'0');
  if(!!q.fire!==fwOn)fireworks(!!q.fire);const o={done:()=>{TR.t=0;}};
  hop(q,{...o,far:i==1?22:9});}
function finish(){TR.on=false;document.body.classList.remove('tour');$('tc').hidden=true;$('ui').hidden=false;if(fwOn)fireworks(false);allTables();}
function allTables(){shut();$('ui').hidden=false;go('hotel');setNums(true);}
function explore(){$('intro').hidden=true;document.body.classList.remove('intro');$('ui').hidden=false;setNums(true);hop(STOPS[1]);}
$('tour').onclick=()=>{TR.auto=true;tourGo(0);};$('map').onclick=()=>{shut();if(!still)setNums(true);go('plan');};
$('end').onclick=()=>{TR.on=false;document.body.classList.remove('tour');$('tc').hidden=true;$('ui').hidden=false;if(fwOn)fireworks(false);setNums(true);};
let introT=0;
function moveCam(now,dt){
  if(!$('intro').hidden&&!still){introT+=dt;const a=Math.sin(introT*.00011)*.33;const tall=camera.aspect<1,R=tall?104:62,A=tall?a*.35+.05:a+.21;camera.position.set(Math.sin(A)*R,-6.4+3*(1-Math.cos(introT*.00009)),Math.cos(A)*R);controls.target.set(0,tall?-3:5.5,0);}
  if(cut)cutTick(now);
  if(mv){const t=Math.min(1,(now-mv.s)/mv.d),k=ease(t);if(mv.c)camera.position.copy(mv.c.getPointAt(k));else camera.position.lerp(mv.end,k);if(mv.via){const q=THREE.MathUtils.smoothstep(k,.6,1),[y,p]=anglesTo(camera.position,mv.via.clone().lerp(mv.see,q)),w=Math.min(1,t*5);yaw=mv.y0+(((y-mv.y0+PI)%(2*PI)+2*PI)%(2*PI)-PI)*w;pitch=mv.p0+(p-mv.p0)*w;}else{yaw=mv.y0+mv.dy*k;pitch=mv.p0+(mv.p1-mv.p0)*k;}if(t==1){const d=mv.done;mv=null;d?.();}}
  else if(!cut&&TR.on&&TR.t>=0){if(TR.look>0){if(!drag)TR.look-=dt;}else if(TR.auto){TR.t+=dt;yaw+=dt*.000012;}bars[TR.i].style.width=Math.min(100,TR.t/HOLD/(TR.i==STOPS.length-1&&TR.auto?2:1)*100)+'%';if(TR.t>=HOLD&&TR.auto&&(TR.i<STOPS.length-1||TR.t>HOLD*2))tourGo(TR.i+1);}
  if(walk){const F=TR.on&&STOPS[TR.i].fire&&TR.t>=0?34:52,df=F-camera.fov;if(Math.abs(df)>.05){camera.fov+=still?df:df*Math.min(1,dt*.0016);camera.updateProjectionMatrix();}camera.lookAt(camera.position.clone().add(dirOf(yaw,pitch)));}}
paint();loadBooked();setInterval(()=>!document.hidden&&loadBooked(),60000);document.addEventListener('visibilitychange',()=>!document.hidden&&loadBooked());
window.__cam=()=>[...camera.position.toArray(),yaw,pitch].map(q=>+q.toFixed(1));
window.__routes=()=>{let n=[];const P=PLACES.map(q=>q.at);for(const a of P)for(const b of P){const c=[a,...route(a,b)];for(let i=1;i<c.length;i++)if(!clear_(c[i-1],c[i]))n.push([c[i-1],c[i]].join(">"));}return[n.length,[...new Set(n)].slice(0,8).join(" ; "),P.map(q=>ok_(...q)).join()];};
window.__t={info,hit,openT,project:t=>{const v=new V3(t.x,.7,t.z).project(camera);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight];}};
let slow=0,nf=0,ratio=Math.min(devicePixelRatio,1.75);
function tune(dt){nf++;slow+=dt;if(nf==45){const a=slow/nf;nf=slow=0;if(a>27&&ratio>.8){ratio=Math.max(.8,ratio*.82);renderer.setPixelRatio(ratio);size();}}}
function size(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);}
addEventListener('resize',size);size();
function draw(now){
  const dt=Math.min(80,now-tnow);tnow=now;moveCam(now,dt);
  if(!still)scene.userData.beams.forEach(o=>{const q=now*.0005+o.userData.i*1.7;o.rotation.set(-1.02+Math.sin(q)*.22,0,Math.sin(q*.8)*.55,'ZXY');});if(!still)scene.userData.balls.forEach((o,i)=>{o.position.y+=Math.sin(now*.0012+i)*.0004;});if(!still)scene.userData.loons.forEach((o,i)=>{o.position.x+=Math.sin(now*.0007+i*2)*.0009;o.position.y+=Math.cos(now*.0009+i)*.0007;});
  if(fly){const t=Math.min(1,(now-fly.s)/1500),k=t*t*(3-2*t);camera.position.lerpVectors(fly.a,fly.p,k);controls.target.lerpVectors(fly.b,fly.t,k);if(t==1)fly=null;}
  if(walk||!$('intro').hidden&&!still)0;else controls.update();
  if(!$('intro').hidden&&!still)camera.lookAt(controls.target);
  const c=camera.position;const beh=g=>{const w=g===wingE?1:-1,dx=c.x-w*13,dz=c.z+42;return -w*dx*.7861+dz*.6181;};wingE.visible=beh(wingE)>3.4;wingW.visible=beh(wingW)>3.4;core.visible=c.z>-41.6&&(wingE.visible||wingW.visible||c.z>-20);front.visible=true;
  if(c.y<SY+1)c.y=SY+1;else if(c.y<.5&&c.z<16.5&&Math.abs(c.x)<34&&c.z>-41)c.y=.5;tower2.visible=c.x<40&&c.y<45;far.visible=c.y<50;
  signs3.children.forEach(o=>o.rotation.y=Math.atan2(c.x-o.position.x,c.z-o.position.z));
  labels.children.forEach(s=>{const d=s.position.distanceTo(c),k=THREE.MathUtils.clamp(d*.034,.55,1.75);const vip=s.userData.n=='GM';s.scale.set(vip?k*2.1:k,vip?k*.525:k/2,1);s.visible=(open||!s.userData.zone.includes('ome')||walk)&&(!walk||d<15);});
  if(!still){water.material.uniforms.time.value=now/1000;if(fwP.visible)fwTick(now/1000);}
  if(cubeDue&&!window.__stub){do shine();while(cubeDue&&window.__all);}
  tags();renderer.render(scene,camera);if(!document.hidden&&dt)tune(dt);
}
setMode('night');setNums(false);go('street',true);
const q=new URLSearchParams(location.search);
window.__fire=(T,m)=>{let t=100;setMode('night');setFw(true);setNums(false);if(m){go(m,true);}else go('fire',true);const p=renderer.render;renderer.render=()=>{};while(t<100+T){t+=1/30;draw(t*1000);}renderer.render=p;draw(t*1000);};
if(location.hash=='#fireworks')setTimeout(()=>{TR.auto=false;tourGo(STOPS.length-1);},300);
window.__places=PLACES.map(q=>q.at);window.__draw=()=>draw(1234);window.__fly=()=>{if(fly){camera.position.copy(fly.p);controls.target.copy(fly.t);fly=null;}};
window.__shot=(v,m,n=true)=>{setMode(m);setNums(n);go(v,true);draw(1234);return[renderer.info.render.calls,renderer.info.render.triangles];};
window.__run=(ms,at=tnow)=>{window.__stub=1;const p=renderer.render;renderer.render=()=>{};for(let t=at;t<at+ms;t+=33)draw(t);renderer.render=p;window.__stub=0;draw(tnow+1);};
(async()=>{
  if(q.has('still'))window.__all=1;
  else{const wait=ms=>new Promise(k=>setTimeout(k,ms)),v=water.visible;
    const a=renderer.compileAsync(scene,camera);renderer.setRenderTarget(water.getRenderTarget());water.visible=false;const b=renderer.compileAsync(scene,camera);water.visible=v;renderer.setRenderTarget(null);
    await Promise.race([Promise.all([a,b]).catch(()=>{}),wait(12000)]);}
  $('go1').onclick=$('tour').onclick;$('go2').onclick=explore;draw(performance.now());nf=slow=0;
  const l=$('load');l.style.opacity=0;l.style.pointerEvents='none';setTimeout(()=>l.remove(),q.has('still')?0:650);$('st').textContent='';window.__ready=1;
  if(!q.has('still')){renderer.setAnimationLoop(draw);if(want)$(want).click();}
})();
