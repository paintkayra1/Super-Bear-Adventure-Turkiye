import * as THREE from 'three';
import './style.css';

const root=document.querySelector('#app');
root.innerHTML=`
<div id="hud"><div class="hud-left"><div class="brand">🐻 ChatSBA <small>3D MACERA</small></div><div class="location" id="location">AYI KÖYÜ</div></div><div class="stats"><span class="life" id="lifeDisplay">❤️ ❤️ ❤️</span><span>🪙 <b id="coins">0</b></span></div></div>
<div id="message"></div>
<div id="menu" class="screen"><div class="menu-card"><div class="logo-bear">🐻</div><div class="eyebrow">BÜYÜK MACERA BAŞLIYOR</div><h1>Chat<em>SBA</em></h1><div class="edition">3D BEAR ADVENTURE</div><p class="menu-sub">Kendi maceranı seç ve keşfet!</p><div class="slots"><button class="slot" data-slot="A"><b>KAYIT A</b><span id="slotA">Yeni Oyun</span></button><button class="slot" data-slot="B"><b>KAYIT B</b><span id="slotB">Yeni Oyun</span></button><button class="slot" data-slot="C"><b>KAYIT C</b><span id="slotC">Yeni Oyun</span></button></div><button id="play" class="main-button">OYUNA BAŞLA ▶</button><button id="openSettings" class="settings-button">⚙ AYARLAR</button><div class="menu-foot">Bir kayıt seç • Ayı Köyü'nden maceraya çık</div></div></div>
<div id="mapPanel" class="screen hidden"><div class="map-card"><button id="closeMap" class="close">✕</button><div class="eyebrow">TAŞ GEÇİT ALANI</div><h2>HARİTA SEÇ</h2><p>Gitmek istediğin dünyayı seç.</p><div class="worlds"><button data-world="1" class="world turtle"><strong>🐢 1. KAPLUMBAĞA KÖYÜ</strong><small>İlk macera • Yeşil tepeler ve taş evler</small></button><button data-world="2" class="world snow"><strong>❄️ 2. KAR VADİSİ</strong><small>Buzullar • Karlı dağlar</small></button><button data-world="3" class="world desert"><strong>🏜️ 3. BEEMOTHEP ÇÖLÜ</strong><small>Kum tepeleri • Antik tapınak</small></button><button data-world="4" class="world snow"><strong>🏠 4. DEV EV</strong><small>Dev eşyalar • Minik ayı parkuru</small></button><button data-world="5" class="world turtle"><strong>🐝 5. ARI KOVANI</strong><small>Mor bal • Arı yuvası</small></button><button data-world="0" class="world home"><strong>🏡 AYI KÖYÜ</strong><small>Doğduğun yer • Başlangıç köyüne dön</small></button></div></div></div>
<div id="settings" class="screen hidden"><div class="pause-card settings-card"><button id="closeSettings" class="close">✕</button><div class="eyebrow">KAMERA KONTROLLERİ</div><h2>AYARLAR</h2><label class="setting-row"><span><b>Ters X</b><small>Kamerayı sağ-sol ters çevir</small></span><input id="invertX" type="checkbox"></label><label class="setting-row"><span><b>Ters Y</b><small>Kamerayı yukarı-aşağı ters çevir</small></span><input id="invertY" type="checkbox"></label><button id="settingsDone">TAMAM</button></div></div>
<div id="pause" class="screen hidden"><div class="pause-card"><h2>MACERA DURAKLATILDI</h2><button id="continue">DEVAM ET</button><button id="pauseSettings">⚙ AYARLAR</button><button id="save">KAYDI KAYDET</button><button id="toMenu">ANA MENÜ</button></div></div>
<div id="joystick"><div id="stick"></div></div><div id="actions"><button id="jump" aria-label="Zıpla">A</button><button id="roll" aria-label="Yuvarlan">B</button></div><button id="mapBtn">🗺</button><button id="pauseBtn">Ⅱ</button>
`;

const scene=new THREE.Scene();scene.background=new THREE.Color(0x8bd4f5);scene.fog=new THREE.Fog(0x8bd4f5,65,155);
const camera=new THREE.PerspectiveCamera(58,innerWidth/innerHeight,.1,240);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;root.prepend(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xe5f6ff,0x76634b,2.1));
const sun=new THREE.DirectionalLight(0xfff0d0,2.7);sun.position.set(-30,45,25);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);scene.add(sun);
const mat=(c,r=.86)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
function terrainMaterial(base,seed){const canvas=document.createElement('canvas');canvas.width=canvas.height=256;const ctx=canvas.getContext('2d');ctx.fillStyle=base;ctx.fillRect(0,0,256,256);let n=seed;for(let i=0;i<9000;i++){n=(n*1664525+1013904223)>>>0;const x=n%256;n=(n*1664525+1013904223)>>>0;const y=n%256;const a=.035+(n%100)/1600;ctx.fillStyle=(n&1)?'rgba(255,255,255,'+a+')':'rgba(35,28,18,'+a+')';ctx.beginPath();ctx.arc(x,y,1+(n%3),0,Math.PI*2);ctx.fill();}const tex=new THREE.CanvasTexture(canvas);tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.repeat.set(9,9);tex.colorSpace=THREE.SRGBColorSpace;return new THREE.MeshStandardMaterial({map:tex,color:0xffffff,roughness:.98});}

const M={grass:terrainMaterial('#75b85a',145),grass2:mat(0x348d42),soil:mat(0x9b7449),wood:mat(0x80502d),leaf:mat(0x278b45),stone:mat(0x8b8c83),gold:mat(0xffc72d,.35),ice:terrainMaterial('#c6e9f2',281),sand:terrainMaterial('#e7b96f',719),dark:mat(0x594333),white:mat(0xf3f3ed),water:new THREE.MeshStandardMaterial({color:0x36bde7,roughness:.24})};
const worldGroup=new THREE.Group();scene.add(worldGroup);
function box(parent,x,y,z,sx,sy,sz,m){const o=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
function ball(parent,x,y,z,sx,sy,sz,m){const o=new THREE.Mesh(new THREE.SphereGeometry(1,18,14),m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
function tree(parent,x,z,s=1,snowy=false){const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.18*s,.32*s,2.1*s,8),M.wood);trunk.position.set(x,1.05*s,z);trunk.castShadow=true;parent.add(trunk);for(let k=0;k<3;k++){const crown=new THREE.Mesh(new THREE.ConeGeometry((1.35-k*.2)*s,2.15*s,9),snowy?M.white:M.leaf);crown.position.set(x,(2.05+k*.72)*s,z);crown.castShadow=true;parent.add(crown);}}
function house(parent,x,z,color=0xeacb88){box(parent,x,1.05,z,4,2.2,3.5,mat(color));const roof=new THREE.Mesh(new THREE.ConeGeometry(3.15,1.65,4),mat(0x9e4933));roof.position.set(x,3,z);roof.rotation.y=Math.PI/4;roof.castShadow=true;parent.add(roof);box(parent,x,0.75,z+1.78,.85,1.5,.13,M.wood);box(parent,x-1.1,1.55,z+1.8,.68,.68,.13,mat(0x91d7e8))}
function rock(parent,x,y,z,sx,sy,sz,m=M.stone){const r=new THREE.Mesh(new THREE.DodecahedronGeometry(1,0),m);r.position.set(x,y,z);r.scale.set(sx,sy,sz);r.castShadow=true;r.receiveShadow=true;parent.add(r)}
function addCapitale(){const npc=new THREE.Group();const skin=mat(0x75b94c),cape=mat(0x315caa),gold=mat(0xffd34e);ball(npc,0,1.05,0,.52,.68,.43,skin);ball(npc,0,1.95,0,.48,.48,.42,skin);ball(npc,-.34,2.3,0,.16,.17,.14,skin);ball(npc,.34,2.3,0,.16,.17,.14,skin);ball(npc,0,1.87,.36,.25,.17,.12,mat(0xe8c49a));for(const x of [-.17,.17])ball(npc,x,2.04,.37,.055,.07,.04,mat(0x151515));box(npc,0,.85,-.12,.86,.8,.2,cape);const crown=new THREE.Mesh(new THREE.ConeGeometry(.35,.5,5),gold);crown.position.set(0,2.48,0);npc.add(crown);npc.position.set(0,0,3);worldGroup.add(npc);}
function makeWorld(id){
 while(worldGroup.children.length)worldGroup.remove(worldGroup.children[0]);
 const groundMat=id===2?M.ice:id===3?M.sand:id===5?mat(0x70518c):M.grass;
 const sky=id===2?0xb7e6ff:id===3?0xf6c477:id===5?0x8062a8:0x8bd4f5;scene.background.setHex(sky);scene.fog.color.setHex(sky);
 const terrainGeo=new THREE.PlaneGeometry(145,145,100,100);terrainGeo.rotateX(-Math.PI/2);const pos=terrainGeo.attributes.position;for(let v=0;v<pos.count;v++){const x=pos.getX(v),z=pos.getZ(v);const wave=Math.sin(x*.085+Math.cos(z*.06))*0.8+Math.cos(z*.11-x*.04)*.55+Math.sin((x+z)*.19)*.18;pos.setY(v,Math.max(-1.4,wave));}terrainGeo.computeVertexNormals();const base=new THREE.Mesh(terrainGeo,groundMat);base.position.y=-.35;base.receiveShadow=true;worldGroup.add(base);
 // natural perimeter cliffs and rolling terrain
 for(let i=0;i<24;i++){const a=i*Math.PI*2/24,r=61+(i%3)*2,x=Math.cos(a)*r,z=Math.sin(a)*r;const peak=new THREE.Mesh(new THREE.ConeGeometry(7+(i%4),12+(i%5)*3,9,3),id===3?mat(0xb88a50):id===2?mat(0xb9d6e8):mat(0x477e43));peak.position.set(x,3,z);peak.rotation.z=Math.sin(i*2)*.12;peak.castShadow=true;worldGroup.add(peak);}
 if(id===0){ // Ayı Köyü - starting hub
  for(let i=0;i<8;i++){let a=i*Math.PI/4;tree(worldGroup,Math.cos(a)*35,Math.sin(a)*35,1.15)}
  house(worldGroup,-9,-10,0xf2d18b);house(worldGroup,0,-15,0xe6a6a0);house(worldGroup,10,-9,0xb7d8e8);house(worldGroup,-16,3,0xe9c5ed);house(worldGroup,15,7,0xf0d7a2);
  const pond=new THREE.Mesh(new THREE.CircleGeometry(8,48),M.water);pond.rotation.x=-Math.PI/2;pond.position.set(22,-.05,-19);worldGroup.add(pond);
  // central stone plaza and map portal stones
  box(worldGroup,0,.03,3,18,.45,13,mat(0xb7aa91));
  addCapitale();
  // Three clearly marked, walk-through world gates in the village square
  const gateMats=[mat(0x5aaf50),mat(0x8eddf5),mat(0xe5a34c)];
  for(let i=0;i<3;i++){const x=(i-1)*15,z=-29;const g=new THREE.Group();const left=new THREE.Mesh(new THREE.CylinderGeometry(.55,.7,5,10),M.stone);left.position.set(-2.8,2.5,0);g.add(left);const right=left.clone();right.position.x=2.8;g.add(right);const arch=new THREE.Mesh(new THREE.TorusGeometry(2.8,.45,12,36,Math.PI),gateMats[i]);arch.position.set(0,5,0);arch.rotation.z=Math.PI;g.add(arch);const portal=new THREE.Mesh(new THREE.CircleGeometry(2.35,32),new THREE.MeshBasicMaterial({color:[0x66d66b,0x8edfff,0xffbd59][i],transparent:true,opacity:.42,side:THREE.DoubleSide}));portal.position.set(0,2.8,.1);g.add(portal);g.position.set(x,0,z);worldGroup.add(g);}
 } else if(id===1){ // Kaplumbağa Köyü
  for(let i=0;i<22;i++){let a=i*2.4,r=17+(i%5)*5;tree(worldGroup,Math.cos(a)*r,Math.sin(a)*r,.9+(i%3)*.18)}
  house(worldGroup,-12,-10,0xe5c77f);house(worldGroup,0,-18,0xb2d8a2);house(worldGroup,13,-8,0xe6a2a2);house(worldGroup,-17,9,0xd4c0ed);house(worldGroup,16,13,0xf0d18b);
  for(let i=0;i<10;i++)rock(worldGroup,-30+i*6,1,23+Math.sin(i)*4,3,2,3,M.grass2);
  // Turtle Village: cave mouth, winding stream and broad stone footbridge
  const cave=new THREE.Mesh(new THREE.TorusGeometry(4,.9,12,32,Math.PI),M.stone);cave.position.set(-28,3,8);cave.rotation.z=Math.PI;worldGroup.add(cave);box(worldGroup,-28,.1,8,8,1,2,M.dark);
  const bridge=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.2,13,24),mat(0xb5a98b));bridge.rotation.z=Math.PI/2;bridge.position.set(8,.5,-4);worldGroup.add(bridge);
  const pond=new THREE.Mesh(new THREE.CircleGeometry(10,48),M.water);pond.rotation.x=-Math.PI/2;pond.position.set(20,0,-22);worldGroup.add(pond);
  // turtle-shaped hill landmark
  ball(worldGroup,0,1,-34,7,2.8,8,M.grass2);for(let i=0;i<4;i++)ball(worldGroup,(i%2?1:-1)*5,.6,-34+(i<2?-4:4),1.5,.8,1.5,M.grass);
 } else if(id===2){ // Kar Vadisi
  for(let i=0;i<20;i++){let a=i*2.4,r=19+(i%4)*7;tree(worldGroup,Math.cos(a)*r,Math.sin(a)*r,1.1,true)}
  for(let i=0;i<15;i++){let x=-35+(i%5)*17,z=-35+Math.floor(i/5)*28;rock(worldGroup,x,5,z,6,10+(i%3)*4,6,mat(0xd8eff7))}
  const frozen=new THREE.Mesh(new THREE.CircleGeometry(12,48),new THREE.MeshStandardMaterial({color:0x7bd5ed,roughness:.2}));frozen.rotation.x=-Math.PI/2;frozen.position.set(13,0,-16);worldGroup.add(frozen);
  // Snow Valley: rounded igloos, frozen pond and timber sawmill
  for(const [x,z] of [[-12,-9],[12,8],[-27,17]]){const dome=new THREE.Mesh(new THREE.SphereGeometry(4,24,16,0,Math.PI*2,0,Math.PI/2),mat(0xe9f7fb));dome.position.set(x,0,z);dome.castShadow=true;worldGroup.add(dome);const door=new THREE.Mesh(new THREE.CircleGeometry(1.05,20),M.dark);door.position.set(x,1.1,z+3.6);worldGroup.add(door);}
  box(worldGroup,27,2,-12,12,4,8,M.wood);for(let x of [23,27,31]){const log=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,9,10),mat(0xc99a62));log.rotation.z=Math.PI/2;log.position.set(x,2.4,-7);worldGroup.add(log);}
 } else if(id===3){ // Beemothep Çölü
  for(let i=0;i<18;i++){let x=-42+i*5,z=Math.sin(i*1.7)*27;rock(worldGroup,x,1,z,5,1.2,4,mat(0xeab968))}
  // dunes
  for(let i=0;i<11;i++)ball(worldGroup,-38+i*8,-.2,-26+(i%3)*22,10,2.5,8,mat(i%2?0xd99d4d:0xf0c16d));
  // Oasis, sandstone pyramid, columns, stairs and a small pirate ship
  const oasis=new THREE.Mesh(new THREE.CircleGeometry(8,40),M.water);oasis.rotation.x=-Math.PI/2;oasis.position.set(-25,.02,14);worldGroup.add(oasis);for(let i=0;i<9;i++)tree(worldGroup,-25+Math.cos(i*.7)*11,14+Math.sin(i*.7)*11,.8);
  const pyramid=new THREE.Mesh(new THREE.ConeGeometry(15,19,4),mat(0xc99a5d));pyramid.position.set(28,8,-24);pyramid.rotation.y=Math.PI/4;pyramid.castShadow=true;worldGroup.add(pyramid);
  const hull=new THREE.Mesh(new THREE.CylinderGeometry(3.5,5,18,8),mat(0x754629));hull.rotation.z=Math.PI/2;hull.position.set(-28,1,34);worldGroup.add(hull);const mast=new THREE.Mesh(new THREE.CylinderGeometry(.22,.3,13,8),M.wood);mast.position.set(-28,7,34);worldGroup.add(mast);const sail=new THREE.Mesh(new THREE.PlaneGeometry(7,8),mat(0xf2e3c1));sail.position.set(-28,8,34);worldGroup.add(sail);
  // ancient sandstone temple, columns and stairs
  box(worldGroup,0,2,-28,22,4,14,mat(0xb58a55));box(worldGroup,0,4.5,-28,25,1,16,mat(0xd1a46b));
  for(let x of [-8,-3,3,8]){const col=new THREE.Mesh(new THREE.CylinderGeometry(.8,.95,7,12),mat(0x927044));col.position.set(x,3.5,-19);col.castShadow=true;worldGroup.add(col)}
  box(worldGroup,0,1,-18,14,1,7,mat(0xb58a55));box(worldGroup,0,2,-17,10,2,4,mat(0x987044));
  // desert ruins and tall rock formations
  for(let i=0;i<9;i++){let x=-38+i*9;box(worldGroup,x,2,28+(i%2)*4,4,4,3,mat(0xb58a55));box(worldGroup,x,4.8,28+(i%2)*4,4.6,.8,3.6,mat(0x987044))}
 }
 } else if(id===4){ // Dev Ev: giant furniture and indoor obstacle course
  const floor=mat(0xc99d75);box(worldGroup,0,.2,0,110,.5,110,floor);
  for(let x of [-35,35])for(let z of [-35,35])box(worldGroup,x,15,z,3,30,3,mat(0xf1e4d0));
  box(worldGroup,0,15,-53,110,30,3,mat(0xf2e6d4));box(worldGroup,0,15,53,110,30,3,mat(0xf2e6d4));
  // giant bed, table, books and toy blocks as platforms
  box(worldGroup,-20,4,-18,26,3,18,mat(0x9d5e8a));box(worldGroup,-20,7,-25,26,7,3,mat(0xe6d6bf));
  box(worldGroup,17,3,-15,22,2,16,mat(0x9b623b));for(let x of [10,24])box(worldGroup,x,1.5,-15,2,3,2,M.wood);
  for(let i=0;i<8;i++){const b=box(worldGroup,-35+i*10,1.5+(i%3)*2,15+(i%2)*7,5,3+(i%3)*2,5,mat([0xd85b5b,0x4e9dd0,0xeac34a,0x72b76b][i%4]));}
  const lamp=new THREE.Mesh(new THREE.ConeGeometry(5,8,16),mat(0xffe6a0));lamp.position.set(32,12,28);worldGroup.add(lamp);
 } else { // The Hive: giant honeycomb caverns and purple honey
  const hiveMat=mat(0xdaa52d),purple=mat(0x8c39c6);
  for(let i=0;i<22;i++){const x=Math.cos(i*2.4)*(18+(i%4)*7),z=Math.sin(i*2.4)*(18+(i%4)*7);const cell=new THREE.Mesh(new THREE.CylinderGeometry(4,4,5,6),hiveMat);cell.position.set(x,4+(i%3)*3,z);cell.rotation.y=i*.4;worldGroup.add(cell);}
  for(let i=0;i<9;i++){const p=new THREE.Mesh(new THREE.CircleGeometry(4+(i%3),24),purple);p.rotation.x=-Math.PI/2;p.position.set(-32+i*8,.05,Math.sin(i)*18);worldGroup.add(p);}
  box(worldGroup,0,1,-28,30,2,10,M.wood);for(let i=0;i<6;i++)box(worldGroup,-22+i*9,4+(i%2)*3,-18,6,1,5,hiveMat);
  const queen=new THREE.Mesh(new THREE.SphereGeometry(4,24,18),mat(0xe5b83c));queen.position.set(0,5,35);worldGroup.add(queen);
 }
 // scattered collectibles
 const coinList=[];for(let i=0;i<34;i++){let a=i*2.399,r=7+(i%6)*4;const c=new THREE.Mesh(new THREE.TorusGeometry(.43,.14,10,20),M.gold);c.position.set(Math.cos(a)*r,1.15,Math.sin(a)*r);c.rotation.y=Math.PI/2;worldGroup.add(c);coinList.push(c)}
 return coinList;
}
// Detailed, visible bear with separate limbs and face
const bear=new THREE.Group();scene.add(bear);
const fur=mat(0x9b5b32),muzzle=mat(0xf0d2a6),nose=mat(0x211b18),eye=mat(0x171411),belly=mat(0xc58a55);
ball(bear,0,1.05,0,.63,.76,.5,fur);ball(bear,0,1.12,.39,.38,.47,.13,belly);
ball(bear,0,2.02,0,.52,.52,.46,fur);ball(bear,-.39,2.42,0,.19,.2,.16,fur);ball(bear,.39,2.42,0,.19,.2,.16,fur);
ball(bear,0,1.86,.4,.31,.22,.17,muzzle);ball(bear,0,1.93,.55,.11,.08,.07,nose);
for(const x of [-.2,.2]){ball(bear,x,2.12,.39,.065,.085,.05,eye);ball(bear,x-.02,2.15,.435,.022,.025,.018,M.white)}
const limbs=[];
for(const x of [-.43,.43]){const arm=new THREE.Group();arm.position.set(x,1.42,0);ball(arm,0,-.38,0,.2,.48,.21,fur);bear.add(arm);limbs.push(arm);const leg=new THREE.Group();leg.position.set(x*.67,.48,0);ball(leg,0,-.2,.08,.24,.34,.3,fur);ball(leg,0,-.34,.25,.27,.13,.35,nose);bear.add(leg);limbs.push(leg)}
bear.scale.setScalar(1.28);bear.position.set(0,0,8);
let coins=[],coinCount=600,worldId=0,slot='A',playing=false,velY=0,grounded=true,yaw=0,moveX=0,moveY=0,camDrag=false,lastX=0,lastY=0,camPitch=0,rollTime=0,lives=6,capitaleRewarded=false,invulnerable=0;
const cameraPrefs=JSON.parse(localStorage.getItem('chatsba_camera_prefs')||'{\"invertX\":false,\"invertY\":false}');
const menu=document.querySelector('#menu'),pause=document.querySelector('#pause'),mapPanel=document.querySelector('#mapPanel'),settings=document.querySelector('#settings');
const invertXInput=document.querySelector('#invertX'),invertYInput=document.querySelector('#invertY');invertXInput.checked=!!cameraPrefs.invertX;invertYInput.checked=!!cameraPrefs.invertY;
function saveCameraPrefs(){cameraPrefs.invertX=invertXInput.checked;cameraPrefs.invertY=invertYInput.checked;localStorage.setItem('chatsba_camera_prefs',JSON.stringify(cameraPrefs));}
const worldNames=['AYI KÖYÜ','KAPLUMBAĞA KÖYÜ','KAR VADİSİ','BEEMOTHEP ÇÖLÜ','DEV EV','ARI KOVANI'];
function saveKey(){return 'sba_turkiye_slot_'+slot}
function showMsg(t){const el=document.querySelector('#message');el.textContent=t;el.classList.add('show');clearTimeout(showMsg.t);showMsg.t=setTimeout(()=>el.classList.remove('show'),2500)}
function updateSlotLabels(){for(const s of ['A','B','C']){let d=JSON.parse(localStorage.getItem('sba_turkiye_slot_'+s)||'null');document.querySelector('#slot'+s).textContent=d?'Kaydedildi • '+worldNames[d.world||0]:'Yeni Oyun'}}
function renderLives(){document.querySelector('#lifeDisplay').textContent='❤️ '.repeat(Math.max(0,lives))+'🖤 '.repeat(Math.max(0,6-lives));}
function saveGame(){localStorage.setItem(saveKey(),JSON.stringify({x:bear.position.x,y:bear.position.y,z:bear.position.z,coins:coinCount,world:worldId,yaw,lives,capitaleRewarded}));updateSlotLabels();showMsg('Kayıt '+slot+' kaydedildi!')}
function loadSlot(s){slot=s;const d=JSON.parse(localStorage.getItem(saveKey())||'null');coinCount=d?.coins??600;worldId=d?.world||0;yaw=d?.yaw||0;lives=d?.lives??6;capitaleRewarded=d?.capitaleRewarded??false;renderLives();coins=makeWorld(worldId);bear.position.set(d?.x||0,d?.y||0,d?.z??8);document.querySelector('#coins').textContent=coinCount;document.querySelector('#location').textContent=worldNames[worldId];menu.classList.add('hidden');playing=true;showMsg(d?'Kayıt '+slot+' yüklendi!':'Ayı Köyü’ne hoş geldin! Maceran başlıyor.')}
function goWorld(id){worldId=id;coins=makeWorld(id);bear.position.set(0,0,id===0?8:12);velY=0;grounded=true;lives=6;renderLives();document.querySelector('#location').textContent=worldNames[id];mapPanel.classList.add('hidden');playing=true;showMsg(worldNames[id]+' dünyasına hoş geldin!')}
document.querySelectorAll('.slot').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.slot').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');slot=b.dataset.slot;document.querySelector('#play').textContent='KAYIT '+slot+' İLE OYNA ▶'}));
document.querySelector('#play').onclick=()=>loadSlot(slot);
document.querySelector('#openSettings').onclick=()=>{settings.classList.remove('hidden');};
document.querySelector('#pauseSettings').onclick=()=>{pause.classList.add('hidden');settings.classList.remove('hidden');};
document.querySelector('#closeSettings').onclick=()=>{saveCameraPrefs();settings.classList.add('hidden');if(menu.classList.contains('hidden')&&pause.classList.contains('hidden'))playing=true;};
document.querySelector('#settingsDone').onclick=()=>{saveCameraPrefs();settings.classList.add('hidden');if(!menu.classList.contains('hidden'))return;if(!pause.classList.contains('hidden'))return;playing=true;};
document.querySelector('#continue').onclick=()=>{pause.classList.add('hidden');playing=true};
document.querySelector('#save').onclick=saveGame;
document.querySelector('#toMenu').onclick=()=>{saveGame();playing=false;pause.classList.add('hidden');menu.classList.remove('hidden');updateSlotLabels()};
document.querySelector('#pauseBtn').onclick=()=>{if(playing){playing=false;pause.classList.remove('hidden')}};
document.querySelector('#mapBtn').onclick=()=>{if(playing){playing=false;mapPanel.classList.remove('hidden')}};
document.querySelector('#closeMap').onclick=()=>{mapPanel.classList.add('hidden');playing=true};
document.querySelectorAll('[data-world]').forEach(b=>b.onclick=()=>goWorld(Number(b.dataset.world)));
document.querySelector('#jump').addEventListener('pointerdown',e=>{e.preventDefault();if(playing&&grounded){velY=10;grounded=false}});
document.querySelector('#roll').addEventListener('pointerdown',()=>{if(playing){rollTime=.45}});
const joy=document.querySelector('#joystick'),stick=document.querySelector('#stick');let joyId=null;
joy.addEventListener('pointerdown',e=>{joyId=e.pointerId;joy.setPointerCapture(joyId);updateJoy(e)});joy.addEventListener('pointermove',e=>{if(e.pointerId===joyId)updateJoy(e)});
function updateJoy(e){const r=joy.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,limit=Math.min(r.width,r.height)*.34,len=Math.hypot(dx,dy),k=len>limit?limit/len:1;const nx=dx*k,ny=dy*k;moveX=THREE.MathUtils.clamp(nx/limit,-1,1);moveY=THREE.MathUtils.clamp(-ny/limit,-1,1);if(Math.abs(moveX)<.08)moveX=0;if(Math.abs(moveY)<.08)moveY=0;stick.style.transform=`translate(${nx}px,${ny}px)`}
function joyEnd(e){if(e.pointerId===joyId){joyId=null;moveX=moveY=0;stick.style.transform='translate(0,0)'}}joy.addEventListener('pointerup',joyEnd);joy.addEventListener('pointercancel',joyEnd);
renderer.domElement.addEventListener('pointerdown',e=>{if(e.clientX>innerWidth*.34){camDrag=true;lastX=e.clientX;lastY=e.clientY}});renderer.domElement.addEventListener('pointermove',e=>{if(camDrag){const dx=e.clientX-lastX,dy=e.clientY-lastY;yaw+=(cameraPrefs.invertX?1:-1)*dx*.006;camPitch=THREE.MathUtils.clamp(camPitch+(cameraPrefs.invertY?-1:1)*dy*.006,-1.4,1.5);lastX=e.clientX;lastY=e.clientY}});renderer.domElement.addEventListener('pointerup',()=>camDrag=false);renderer.domElement.addEventListener('pointercancel',()=>camDrag=false);
const clock=new THREE.Clock();
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.035);
 if(playing){if(invulnerable>0)invulnerable-=dt;if(worldId===0){const gates=[-15,0,15];const nearGate=gates.findIndex(x=>Math.hypot(bear.position.x-x,bear.position.z+29)<4.2);if(nearGate>=0){playing=false;mapPanel.classList.remove('hidden');showMsg('Taş geçit: gitmek istediğin haritayı seç.');}}const cameraForward=new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw));const cameraRight=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw));const inputLen=Math.min(1,Math.hypot(moveX,moveY));const dir=cameraForward.multiplyScalar(moveY).add(cameraRight.multiplyScalar(moveX));if(dir.lengthSq()>.015){dir.normalize();bear.position.addScaledVector(dir,dt*7*inputLen);bear.rotation.y=Math.atan2(dir.x,dir.z);limbs[0].rotation.x=Math.sin(performance.now()*.012)*.5;limbs[1].rotation.x=-limbs[0].rotation.x;limbs[2].rotation.x=-limbs[0].rotation.x;limbs[3].rotation.x=limbs[0].rotation.x}
  velY-=22*dt;bear.position.y+=velY*dt;if(bear.position.y<=0){bear.position.y=0;velY=0;grounded=true}
  bear.position.x=THREE.MathUtils.clamp(bear.position.x,-53,53);bear.position.z=THREE.MathUtils.clamp(bear.position.z,-53,53);
  if(rollTime>0){rollTime-=dt;bear.rotation.z=Math.sin(rollTime*18)*.65}else bear.rotation.z=0;
  for(const c of coins){if(c.visible&&c.position.distanceTo(bear.position.clone().add(new THREE.Vector3(0,1,0)))<1.4){c.visible=false;coinCount++;document.querySelector('#coins').textContent=coinCount;showMsg('Altın topladın! 🪙')}c.rotation.z+=dt*1.7}
  // Capitale, Ayı Köyü meydanında can veren köy koruyucusu. Bir kayıt dosyasında bir kez 6 cana tamamlar.
  if(worldId===0&&!capitaleRewarded&&bear.position.distanceTo(new THREE.Vector3(0,0,3))<3.2){capitaleRewarded=true;lives=6;coinCount=Math.max(coinCount,600);document.querySelector('#coins').textContent=coinCount;renderLives();showMsg('CAPITALE: Sana 6 can ve 600 altın verdi! ❤️🪙');}
  if(invulnerable<=0&&lives>0&&Math.abs(bear.position.x)>50){lives--;renderLives();invulnerable=1.5;bear.position.set(0,0,8);showMsg('Dikkat! Bir can kaybettin.');}
  if(lives<=0){playing=false;pause.classList.remove('hidden');document.querySelector('.pause-card h2').textContent='CANLARIN BİTTİ!';showMsg('Kayıtlı konumundan yeniden başlamak için devam et.');lives=6;renderLives();}
 }
 // Third-person camera stays behind bear, never blocks the character
 const cameraDistance=5.1;const desired=new THREE.Vector3(bear.position.x-Math.sin(yaw)*cameraDistance,bear.position.y+2.7+camPitch*2.2,bear.position.z+Math.cos(yaw)*cameraDistance);
 camera.position.lerp(desired,.19);camera.lookAt(bear.position.x,bear.position.y+1.35,bear.position.z);
 renderer.render(scene,camera);
}
coins=makeWorld(0);renderLives();updateSlotLabels();animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
