import * as THREE from 'three';
import './style.css';

const root=document.querySelector('#app');
root.innerHTML=`
<div id="hud"><div class="brand">🐻 SUPER BEAR <small>TÜRKİYE EDITION</small></div><div class="stats"><span>🪙 <b id="coins">0</b></span><span>🔑 <b id="keys">0</b></span></div></div>
<div id="message">Ayıcık Köyü'ne hoş geldin! Altınları topla, dünyayı keşfet.</div>
<div id="menu" class="panel"><h1>🐻 Super Bear Adventure</h1><p>Türkiye Edition</p><button id="start">MACERAYA BAŞLA</button><button id="resume">DEVAM ET</button><p class="hint">Sol joystick ile yürü • Sağ tarafla kamerayı çevir • Zıpla!</p></div>
<div id="pause" class="panel hidden"><h2>Duraklatıldı</h2><button id="back">OYUNA DÖN</button><button id="save">KAYDET</button></div>
<div id="joystick"><div id="stick"></div></div><div id="actions"><button id="jump">⬆</button><button id="roll">↻</button></div><button id="pauseBtn">Ⅱ</button>
`;
const scene=new THREE.Scene();scene.background=new THREE.Color(0x83d4fa);scene.fog=new THREE.Fog(0x83d4fa,34,105);
const camera=new THREE.PerspectiveCamera(65,innerWidth/innerHeight,.1,180);
const renderer=new THREE.WebGLRenderer({antialias:false,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;root.prepend(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xdff5ff,0x65834c,2));
const sun=new THREE.DirectionalLight(0xfff1d2,2.4);sun.position.set(-15,28,12);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
const mat=(c,r=.9)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
const grass=mat(0x64bd55),darkGrass=mat(0x398b45),wood=mat(0x87512e),leaf=mat(0x2d9c59),stone=mat(0x8b9aa3),gold=mat(0xffc928,.35),water= new THREE.MeshStandardMaterial({color:0x38bde8,roughness:.25,metalness:.1});
function box(x,y,z,sx,sy,sz,m){const o=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;scene.add(o);return o}
function sphere(x,y,z,sx,sy,sz,m){const o=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;scene.add(o);return o}
const ground=new THREE.Mesh(new THREE.CylinderGeometry(48,51,3,64),grass);ground.position.y=-1.7;ground.receiveShadow=true;scene.add(ground);
const lake=new THREE.Mesh(new THREE.CircleGeometry(10,48),water);lake.rotation.x=-Math.PI/2;lake.position.set(17,-.15,-13);scene.add(lake);
for(let i=0;i<34;i++){let a=i*2.399,r=24+(i%5)*3,x=Math.cos(a)*r,z=Math.sin(a)*r;box(x,-.4,z,5,2.4,5,darkGrass);sphere(x,-.3,z,2.1,1.1,2.1,grass)}
function tree(x,z,s=1){box(x,1*s,z,.65*s,3*s,.65*s,wood);const crown=sphere(x,3.2*s,z,2*s,2.1*s,2*s,leaf);crown.position.y=3*s}
for(let i=0;i<38;i++){let a=i*2.4,r=13+(i%7)*3;tree(Math.cos(a)*r,Math.sin(a)*r,.75+(i%4)*.12)}
// Little village houses
function house(x,z,c){box(x,1.1,z,4,2.4,3.6,mat(c));const roof=new THREE.Mesh(new THREE.ConeGeometry(3.1,1.8,4),mat(0xb84e38));roof.position.set(x,3.15,z);roof.rotation.y=Math.PI/4;scene.add(roof);box(x,0.8,z+1.84,.9,1.5,.12,wood);box(x-1.15,1.6,z+1.86,.7,.7,.12,mat(0x9ce5f5));}
house(-8,-8,0xf3d18b);house(0,-12,0xf4a9a0);house(8,-7,0xb6d9ed);house(-13,1,0xe8c3ed);
const bear=new THREE.Group();scene.add(bear);
const brown=mat(0x9a5b32),cream=mat(0xf2d4a7),black=mat(0x201b19);
sphere(0,.85,0,.58,.68,.48,brown);sphere(0,1.72,0,.48,.48,.43,brown);sphere(-.36,2.08,0,.18,.2,.16,brown);sphere(.36,2.08,0,.18,.2,.16,brown);
sphere(0,1.58,.37,.29,.23,.15,cream);sphere(0,1.67,.51,.105,.08,.07,black);
for(const x of [-.18,.18])sphere(x,1.82,.37,.055,.07,.045,black);
for(const x of [-.38,.38]){const arm=sphere(x,.94,0,.19,.48,.2,brown);arm.rotation.z=x*.5;const leg=sphere(x*.65,.28,.04,.23,.28,.25,brown)}
bear.position.set(0,0,4);bear.castShadow=true;
const platforms=[];function platform(x,z,w,d,h=0){const p=box(x,h-.25,z,w,.5,d,mat(0xb5a47a));platforms.push(p)}
platform(-17,-14,8,8,1);platform(-22,-19,6,6,2);platform(18,10,8,7,1);
const coins=[];for(let i=0;i<26;i++){const a=i*2.4,r=5+(i%4)*2;const c=new THREE.Mesh(new THREE.TorusGeometry(.34,.12,8,16),gold);c.position.set(Math.cos(a)*r,.95,Math.sin(a)*r);c.rotation.y=Math.PI/2;scene.add(c);coins.push(c)}
const keyMesh=new THREE.Mesh(new THREE.TorusKnotGeometry(.32,.1,60,8),gold);keyMesh.position.set(-19,3,-18);scene.add(keyMesh);
const obstacles=[];for(let i=0;i<8;i++){const x=(i%4)*5-8,z=12+Math.floor(i/4)*4;const e=sphere(x,.65,z,.55,.65,.55,mat(0x9b55bc));obstacles.push(e)}
let playing=false,coinsCount=0,keys=0,velY=0,grounded=true,yaw=0,moveX=0,moveY=0,camDrag=false,lastX=0;
const menu=document.querySelector('#menu'),pause=document.querySelector('#pause');
function showMsg(t){const el=document.querySelector('#message');el.textContent=t;el.classList.add('show');clearTimeout(showMsg.t);showMsg.t=setTimeout(()=>el.classList.remove('show'),2600)}
function start(){playing=true;menu.classList.add('hidden');pause.classList.add('hidden');showMsg('Altınları topla! Gizli anahtar köyün kuzeyinde.')}
document.querySelector('#start').onclick=start;document.querySelector('#resume').onclick=start;document.querySelector('#back').onclick=()=>{pause.classList.add('hidden');playing=true};document.querySelector('#pauseBtn').onclick=()=>{if(playing){playing=false;pause.classList.remove('hidden')}};document.querySelector('#save').onclick=()=>{localStorage.setItem('bearSave',JSON.stringify({x:bear.position.x,z:bear.position.z,coins:coinsCount,keys}));showMsg('Oyun kaydedildi!')};
document.querySelector('#resume').onclick=()=>{const s=JSON.parse(localStorage.getItem('bearSave')||'null');if(s){bear.position.set(s.x,0,s.z);coinsCount=s.coins;keys=s.keys;document.querySelector('#coins').textContent=coinsCount;document.querySelector('#keys').textContent=keys}start()};
document.querySelector('#jump').addEventListener('pointerdown',e=>{e.preventDefault();if(playing&&grounded){velY=8.5;grounded=false}});
document.querySelector('#roll').addEventListener('pointerdown',()=>{if(playing){bear.rotation.z=-.5;setTimeout(()=>bear.rotation.z=0,260)}});
const joy=document.querySelector('#joystick'),stick=document.querySelector('#stick');let joyId=null;
joy.addEventListener('pointerdown',e=>{joyId=e.pointerId;joy.setPointerCapture(joyId);updateJoy(e)});joy.addEventListener('pointermove',e=>{if(e.pointerId===joyId)updateJoy(e)});function updateJoy(e){const r=joy.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),len=Math.max(1,Math.hypot(dx,dy)),k=Math.min(1,43/len);moveX=dx/43*k;moveY=dy/43*k;stick.style.transform=`translate(${moveX*36}px,${moveY*36}px)`}
function joyEnd(e){if(e.pointerId===joyId){joyId=null;moveX=moveY=0;stick.style.transform='translate(0,0)'}}joy.addEventListener('pointerup',joyEnd);joy.addEventListener('pointercancel',joyEnd);
renderer.domElement.addEventListener('pointerdown',e=>{if(e.clientX>innerWidth*.38){camDrag=true;lastX=e.clientX}});renderer.domElement.addEventListener('pointermove',e=>{if(camDrag){yaw-=(e.clientX-lastX)*.008;lastX=e.clientX}});renderer.domElement.addEventListener('pointerup',()=>camDrag=false);renderer.domElement.addEventListener('pointercancel',()=>camDrag=false);
const clock=new THREE.Clock();
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04);if(playing){const forward=new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw)),right=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw));const dir=forward.multiplyScalar(-moveY).add(right.multiplyScalar(moveX));if(dir.lengthSq()>.01){dir.normalize();bear.position.addScaledVector(dir,dt*6);bear.rotation.y=Math.atan2(dir.x,dir.z)}velY-=19*dt;bear.position.y+=velY*dt;if(bear.position.y<=0){bear.position.y=0;velY=0;grounded=true}bear.position.x=THREE.MathUtils.clamp(bear.position.x,-42,42);bear.position.z=THREE.MathUtils.clamp(bear.position.z,-42,42);
for(const c of coins){if(c.visible&&c.position.distanceTo(bear.position.clone().add(new THREE.Vector3(0,1,0)))<1.15){c.visible=false;coinsCount++;document.querySelector('#coins').textContent=coinsCount;showMsg('Altın buldun! 🪙')}}
if(keyMesh.visible&&keyMesh.position.distanceTo(bear.position.clone().add(new THREE.Vector3(0,1,0)))<1.5){keyMesh.visible=false;keys++;document.querySelector('#keys').textContent=keys;showMsg('Gizli anahtar bulundu! 🔑')}
for(const e of obstacles){e.rotation.y+=dt*1.8;if(e.position.distanceTo(bear.position)<1.2)showMsg('Mor yaratığa dikkat! Etrafından dolaş.')}
}
const target=new THREE.Vector3(bear.position.x+Math.sin(yaw)*8,bear.position.y+4.5,bear.position.z+Math.cos(yaw)*8);camera.position.lerp(target,.12);camera.lookAt(bear.position.x,bear.position.y+1,bear.position.z);renderer.render(scene,camera)}
animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
