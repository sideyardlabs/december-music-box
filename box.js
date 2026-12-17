// Measure in drawer coordinates, independent of which facet faces the camera.
function fitMiniature(toy){
 const probe=new THREE.Group()
 probe.rotation.y=-.28
 probe.add(toy)
 const bounds=new THREE.Box3().setFromObject(probe,true)
 probe.remove(toy)
 const span=bounds.getSize(new THREE.Vector3())
 const widthLimit=Math.min(1.08/span.x,1.02/span.z)
 return {base:bounds.min.y,inside:Math.min(widthLimit,.56/span.y,.95),ready:Math.min(widthLimit,.87/span.y,.99)}
}
function positionMiniature(d,opening,take){
 const ease=x=>.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,x)))
 const reveal=ease((opening-.90)/.10)
 // Clear the front and rear lips before moving forward or turning.
 const lift=ease(take/.5),forward=ease((take-.5)/.27),turn=ease((take-.75)/.25)
 const {inside,ready,base}=d.fit
 const scale=inside+(ready-inside)*reveal
 d.note.scale.setScalar(scale+(1.15-scale)*turn)
 d.note.rotation.y=-.28+.68*turn
 d.note.position.set(0,-.25-base*scale+.74*lift+.21*turn,-.65+.59*forward)
}
async function buildMusicBox(){

const stage=$('#stage'),T=THREE,pi=Math.PI,tau=2*pi,step=pi/4
let seed=18
for(let i=0;i<54;i++){
let s=document.createElement('i');seed=(seed*48271)%2147483647;let x=seed%100;seed=(seed*48271)%2147483647;let y=seed%100
if(x>18&&x<82)continue
s.textContent=i%5?'·':'✦';s.style.cssText='left:'+x+'%;top:'+y+'%;animation-delay:-'+i*.228+'s;font-size:'+(i%5?13:18)+'px';$('#stars').append(s)}
let scene=new T.Scene(),camera=new T.OrthographicCamera(-4,4,3,-3,.1,100)
let renderer
try{renderer=new T.WebGLRenderer({alpha:true,antialias:true})}catch{
stage.classList.add('plain');document.body.classList.add('plainMode')
for(let i=1;i<=24;i++){let button=document.createElement('button');button.textContent=i;button.onclick=()=>card(i);stage.append(button)}
$('#turn').textContent='当前浏览器不支持 3D，点日期拆礼物'
$('#today').onclick=()=>next()?card(next()):$('#progress').click()
}
if(renderer){
stage.append(renderer.domElement)
function canvas(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')}
function texture(ctx){let t=new T.CanvasTexture(ctx.canvas || ctx);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
let studio=canvas(1024,512)
let gradient=studio.createLinearGradient(0,0,0,512)
for(let [a,b] of [[0,'#faf6de'],[.24,'#965534'],[.38,'#ffe4ac'],[.47,'#fff'],[.5,'#431220'],[.62,'#4e2417'],[.75,'#f4b070'],[1,'#480517']])gradient.addColorStop(a,b)
studio.fillStyle=gradient;studio.fillRect(0,0,1024,512)
for(let [x,w,y,h] of [[70,65,140,210],[220,15,0,355],[395,130,105,210],[610,14,180,230],[750,85,120,180],[934,30,60,300]]){studio.fillStyle='#fff';studio.fillRect(x,y,w,h)}
let env=texture(studio);env.mapping=T.EquirectangularReflectionMapping;scene.environment=env
function mat(color,m=.35,r=.35){return new T.MeshStandardMaterial({color,metalness:m,roughness:r})}
let gold=mat(0xffce77,.88,.22),dark=mat(0x530012),red=mat(0xaf0920,.37,.28),ivory=mat(0xffe5ad,.14),black=mat(0x20030b),wine=mat(0x75051a),pearl=mat(0xffdf9f,.59,.23)
let light=new T.DirectionalLight(0xfff3d9,2.2);light.position.set(-5,8,4);scene.add(light)
let rim=new T.DirectionalLight(0xffb570,2.4);rim.position.set(3,2,-4);scene.add(rim)
scene.add(new T.HemisphereLight(0xffebd3,0xe25754,.94))
const miniScene=new T.Scene(),miniCam=new T.OrthographicCamera(-.7,.7,.7,-.7,.1,30)
miniScene.environment=env;miniScene.add(light.clone(),rim.clone(),scene.children[2].clone())
miniCam.position.set(1.6,2.1,6);miniCam.lookAt(0,0,0)
const thumbRenderer=new T.WebGLRenderer({antialias:true,alpha:true})
thumbRenderer.setSize(192,192)
window.renderIcon=n=>{
 const o=miniature(n),c=canvas(192,192)
 miniScene.add(o);thumbRenderer.render(miniScene,miniCam);c.drawImage(thumbRenderer.domElement,0,0)
 miniScene.remove(o);o.traverse(child=>{if(child.isMesh){child.geometry.dispose();child.material.dispose()}})
 return c.canvas
}
function group(p,x=0,y=0,z=0){let o=new T.Group();p.add(o);o.position.set(x,y,z);return o}
function mesh(p,g,m,x=0,y=0,z=0){let o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o}
function block(p,m,x,y,z,w,h,d){return mesh(p,new T.BoxGeometry(w,h,d),m,x,y,z)}
function cyl(p,m,y,r,h,rt=r){return mesh(p,new T.CylinderGeometry(rt,r,h,96),m,0,y,0)}
function ball(p,m,x,y,z,r){return mesh(p,new T.SphereGeometry(r,16,10),m,x,y,z)}
function band(y,r,w,m=gold){let o=mesh(model,new T.TorusGeometry(r,w,8,96),m,0,y);o.rotation.x=pi/2;return o}
const model=group(scene),drawers=[],pick=[]
mesh(model,new T.CylinderGeometry(.52,.52,2.97,8),black,0,-.25).rotation.y=pi/8
for(let [y,r,h,m] of [[-1.85,2.13,.11,gold],[-1.72,2.16,.18,wine],[-1.57,2.06,.14,red],[1.13,2.1,.14,wine],[1.25,2.22,.15,red],[1.4,2.21,.17,wine]])cyl(model,m,y,r,h)
for(let [y,r,w] of [[-1.91,2.09,.035],[-1.81,2.145,.035],[-1.64,2.15,.03],[-1.54,2.07,.048],[-1.47,2.03,.025],[1.08,2.09,.04],[1.21,2.21,.038],[1.34,2.22,.036],[1.46,2.22,.045]])band(y,r,w)
function beads(y,r,n,size){for(let j=0;j<n;j++)ball(model,pearl,r*Math.sin(j*tau/n),y,r*Math.cos(j*tau/n),size)}
beads(-1.725,2.164,96,.033);beads(1.4,2.217,96,.031)
function drawStar(ctx,x,y,r,k=4,ratio=.28){
ctx.beginPath();for(let j=0;j<k*2;j++){let a=j*pi/k,s=j%2?ratio*r:r;ctx.lineTo(x+Math.sin(a)*s,y-Math.cos(a)*s)}ctx.closePath();ctx.fill()}
function facade(n){
const c=canvas(640,360),today=n===next()&&!cfg.free,done=opened.includes(n)
const palettes=[['#c42b35','#610318'],['#193d5e','#071328'],['#10615a','#032326'],['#991e35','#430b22']]
let [a,b]=palettes[([0,1,3,2,0,1,2,3][(n-1)%8]+Math.floor((n-1)/8))%4]
if(today){a='#fff2c7';b='#d6964a'}
let g=c.createRadialGradient(295,143,0,320,180,392);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,640,360)
let ink=today?'#7d1722':'#ffda8d'
c.fillStyle=c.strokeStyle=ink
function line(w,...p){c.lineWidth=w;c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.stroke()}
c.lineWidth=5;c.strokeRect(11,11,618,338)
c.lineWidth=2;c.strokeRect(20,20,600,320)
for(let d of [-1,1]){
 c.save();c.translate(320,180);c.scale(d,1)
 c.lineWidth=3;c.beginPath();c.moveTo(5,-144);c.lineTo(225,-144);c.quadraticCurveTo(224,-106,280,-103);c.lineTo(280,103);c.quadraticCurveTo(225,106,225,144);c.lineTo(5,144);c.stroke()
 for(let v of [-1,1]){
 drawStar(c,263,124*v,19,4,.36);drawStar(c,146,94*v,11)
 c.save();c.scale(1,v);c.beginPath();c.moveTo(50,129);c.bezierCurveTo(124,133,222,121,251,55);c.stroke()
 for(let k=0;k<5;k++){c.beginPath();c.ellipse(153+20*k,125-3*k*k,13,5,-.55-k*.1,0,tau);c.fill()}
 c.restore()}
 c.translate(192,0)
 const count=5+(n%6),form=Math.floor((n-1)/6)
 for(let i=0;i<count;i++){
 c.rotate(tau/count)
 if(form===0){line(3,0,24,0,68);drawStar(c,0,64,10)}
 if(form===1){c.lineWidth=4;c.beginPath();c.ellipse(0,40,9,29,0,0,tau);c.stroke()}
 if(form===2){line(4,0,18,0,72,-9,60,0,72,9,60);line(3,-12,38,0,49,12,38)}
 if(form===3){c.beginPath();c.moveTo(0,20);c.quadraticCurveTo(-23,34,0,71);c.quadraticCurveTo(18,42,0,20);c.fill()}
 }
 drawStar(c,0,0,29,form===2?6:4,.43);c.restore()
}
c.font='italic 169px "Times New Roman"';c.textAlign='center';c.fillText(String(n).padStart(2,'0'),320,211)
drawStar(c,320,50,16)
if(done)c.drawImage(jewel(motif(n)),268,218,104,104)
let m=mat(0xffffff,.15,.39);m.map=texture(c);return m
}
function silk(i){
 const c=canvas(256,640),cream=i%2===0
 c.fillStyle=cream?'#ffeac1':'#a00c28';c.fillRect(0,0,256,640)
 c.fillStyle=c.strokeStyle=cream?'#b07729':'#ffda90'
 c.lineWidth=3
 for(let x of [12,244]){c.beginPath();c.moveTo(x,0);c.lineTo(x,620);c.stroke()}
 for(let j=0;j<4;j++){
 const y=44+j*111
 drawStar(c,128,y,33+j*4,cream?4:8,.29)
 for(let x of [53,203])drawStar(c,x,y+48,13,4)
 }
 let m=mat(0xffffff,.26,.42);m.map=texture(c);return m
}
const panels=[silk(0),silk(1)]
for(let i=0;i<8;i++){
let side=group(model);side.rotation.y=step*i
let pole=group(side,.766,-.19,1.85)
cyl(pole,gold,0,.043,2.58)
for(let y of [-1.2,-.45,.42,1.18]){
 cyl(pole,pearl,y,.072,.063)
 ball(pole,gold,0,y+.065,0,.066)
}
for(let j=0;j<3;j++){
 let ornament=mesh(pole,new T.OctahedronGeometry(.089),gold,0,.84-.86*j,0);ornament.scale.y=2.1
}
for(let j=0;j<3;j++){
let n=i+1+8*j,row=group(side,0,.67-.86*j,1.86)
let face=mesh(row,new T.PlaneGeometry(1.46,.818),facade(n),0,0,.055)
face.userData.n=n;pick.push(face)
block(row,dark,0,0,0,1.47,.83,.104)
const tray=group(row);tray.visible=false
// Recess and runners behind the sliding drawer.
block(side,black,0,row.position.y,.50,1.55,.85,.045)
block(side,black,0,row.position.y-.419,1.15,1.48,.018,1.33)
for(const sign of [-1,1]){
 block(side,black,sign*.713,row.position.y,1.15,.03,.84,1.32)
 block(tray,dark,sign*.55,-.365,-1.41,.062,.065,.72)
}
for(let s of [-1,1]){
block(row,gold,0,s*.409,.05,1.46,.014,.025)
block(row,gold,s*.73,0,.05,.014,.826,.025)
block(tray,wine,s*.657,-.04,-.62,.055,.68,1.18)
block(tray,gold,s*.657,.304,-.62,.055,.02,1.18)}
block(tray,dark,0,-.39,-.62,1.32,.05,1.18)
let note=group(row,0,-.026,-.66)
block(tray,mat(0x130d20,.1,.91),0,-.296,-.68,1.25,.08,1.21)
block(tray,wine,0,-.02,-1.27,1.34,.72,.06)
note.visible=false
let knob=ball(row,gold,0,-.221,.119,.065);knob.userData.n=n;pick.push(knob)
let fitting=mesh(row,new T.TorusGeometry(.081,.012,6,32),gold,0,-.221,.065)
knob.visible=fitting.visible=!opened.includes(n);drawers[n]={tray,knob,fitting,row,face,i,j,note}
}
}
const profile=[[2.235,1.47],[2.23,1.53],[2.12,1.56],[1.95,1.61],[1.65,1.71],[1.35,1.84],[1.02,2.01],[.72,2.19],[.42,2.38],[.2,2.55],[.085,2.68]].map(([x,y])=>new T.Vector2(x,y))
for(let i=0;i<24;i++){
let a=tau*i/24
mesh(model,new T.LatheGeometry(profile,6,a,tau/24),panels[i%2])
let curve=new T.CatmullRomCurve3(profile.map(p=>new T.Vector3(p.x*Math.sin(a),p.y+.008,p.x*Math.cos(a))))
mesh(model,new T.TubeGeometry(curve,20,.014,6,false),gold)
let tab=group(model);tab.rotation.y=a+pi/24
let shape=new T.Shape();shape.moveTo(-.292,0);shape.lineTo(.292,0);shape.bezierCurveTo(.24,-.38,-.24,-.38,-.292,0)
mesh(tab,new T.ShapeGeometry(shape),i%2?red:wine,0,1.28,2.203)
let border=new T.CubicBezierCurve3(new T.Vector3(.292,0,0),new T.Vector3(.24,-.38,0),new T.Vector3(-.24,-.38,0),new T.Vector3(-.292,0,0))
mesh(tab,new T.TubeGeometry(border,16,.017,6,false),gold,0,1.28,2.215)
ball(tab,pearl,0,1.14,2.225,.048)
let jewelCap=mesh(tab,new T.OctahedronGeometry(.044),ivory,0,1.01,2.24);jewelCap.scale.y=1.5
let festoon=new T.QuadraticBezierCurve3(new T.Vector3(-.28,0,0),new T.Vector3(0,-.205,.07),new T.Vector3(.28,0,0))
mesh(tab,new T.TubeGeometry(festoon,12,.012,5,false),gold,0,1.45,2.225)

}
band(1.53,2.22,.027);band(2.51,.25,.035)
ball(model,gold,0,2.66,0,.14)
function ornament(shape,x,y,depth=.055){
let o=mesh(model,new T.ExtrudeGeometry(shape,{depth,bevelSize:.018,bevelThickness:.02,bevelSegments:3}),gold,x,y,-depth/2);return o}
let moon=new T.Shape();moon.moveTo(.13,.345);moon.bezierCurveTo(-.48,.43,-.55,-.38,.016,-.37);moon.quadraticCurveTo(.28,-.36,.35,-.13);moon.bezierCurveTo(-.09,-.36,-.29,.205,.13,.345)
let crest=group(scene,0,3.12,0)
crest.add(ornament(moon,0,0))
let star=new T.Shape()
for(let i=0;i<16;i++){let r=i%2?.053:i%4?.102:.164;star.lineTo(Math.sin(i*pi/8)*r,Math.cos(i*pi/8)*r)}star.closePath()
crest.add(ornament(star,.174,.115))
const jewelRed=mat(0xb4081f,.3,.18)
ball(crest,jewelRed,.174,.115,.061,.052)
for(let i=0;i<13;i++){
 let a=1.53+i*.245
 ball(crest,ivory,.028+.335*Math.cos(a),.329*Math.sin(a),.078,.017)
}

const display=group(scene)
display.visible=false
cyl(display,wine,-.59,.76,.105)
cyl(display,gold,-.653,.8,.038)
cyl(display,gold,-.522,.74,.034)
cyl(display,mat(0x11203c,.12,.73),-.50,.706,.036)
for(let i=0;i<52;i++)ball(display,pearl,.756*Math.cos(i*tau/52),-.586,.756*Math.sin(i*tau/52),.015)
let current=-(drawers[next()||1].i)*step+.13,target=current,drag=null,selected=0,phase=0,start=0,zoom=0,last=0,dirty=true
let yaw=0,tilt=0,rest=0,portrait=false,size=7
const models=new Map()
const dial=$('#dates')
function setDial(){
 for(const btn of dial.querySelectorAll('button')){
  const i=+btn.dataset.day
  btn.className=opened.includes(i)?'done':i>day()?'future':i===next()&&!cfg.free?'active':''
 }
}
for(let i=1;i<=24;i++){
 const a=((i-12.5)*9.8+(i>12?6.5:-6.5))*pi/180
 const btn=document.createElement('button')
 btn.style.left=(50+45.56*Math.sin(a))+'%';btn.style.top=(50-45.56*Math.cos(a))+'%'
 btn.textContent=i;btn.dataset.day=i;btn.setAttribute('aria-label','12 月 '+i+' 日')
 btn.onclick=()=>choose(i);dial.append(btn)
}
function alignDial(){
 if(dial.scrollWidth>dial.clientWidth){
 const mark=dial.querySelector('.active')||dial.querySelector('button')
 dial.scrollLeft=mark.offsetLeft-dial.clientWidth/2+mark.offsetWidth/2
 }
}
setDial();alignDial();addEventListener('resize',alignDial)
const shade=canvas(128,128),fade=shade.createRadialGradient(64,64,4,64,64,64)
fade.addColorStop(0,'rgba(0,0,0,.94)');fade.addColorStop(1,'rgba(0,0,0,0)');shade.fillStyle=fade;shade.fillRect(0,0,128,128)
let shadow=mesh(display,new T.PlaneGeometry(1.37,1.18),new T.MeshBasicMaterial({map:texture(shade),transparent:true,depthWrite:false}),0,-.479,0);shadow.rotation.x=-pi/2

function updateDate(){
 const prev=dial.querySelector('.active')?.dataset.day
 if(!selected&&!cfg.free&&Number(prev||0)!==next()){
  for(const d of drawers.filter(Boolean)){d.face.material.map.dispose();d.face.material.dispose();d.face.material=facade(d.face.userData.n)}
  setDial();alignDial();refresh();dirty=true
 }
}
setInterval(updateDate,30000)
function getToy(n){
 const id=motif(n)
 if(!models.has(id))models.set(id,miniature(id))
 return models.get(id)
}
function resize(){
 let w=stage.clientWidth,h=stage.clientHeight
 portrait=w<=h
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(w,h,false)
 size=Math.max(portrait?8.7:6.65,5.02*h/w)
 camera.top=size/2;camera.bottom=-size/2;camera.left=-size*w/h/2;camera.right=-camera.left;dirty=true
}
new ResizeObserver(resize).observe(stage);resize()
const spinButton=$('#spin')
let spinning=!matchMedia('(prefers-reduced-motion:reduce)').matches
let resumeAt=performance.now()+2200
function updateSpin(){
 spinButton.setAttribute('aria-pressed',String(spinning))
 spinButton.title=spinning?'暂停自转':'开启自转'
}
updateSpin()
spinButton.onclick=()=>{spinning=!spinning;resumeAt=performance.now();updateSpin()}
function holdSpin(){resumeAt=performance.now()+4000}
modal.addEventListener('close',holdSpin)
stage.addEventListener('pointerup',holdSpin)
function move(a){holdSpin();if(!selected){tone(1175,0,.022,.36);target=Math.round(target/step)*step+a*step;dirty=true}}
$('#turn button').onclick=()=>move(1);$('#turn button:last-child').onclick=()=>move(-1)
function choose(n){
 if(selected||modal.open)return
 wind();selected=n;phase=1;dirty=true
 document.body.classList.add('focusing')
 target=-drawers[n].i*step+Math.round((current+drawers[n].i*step)/tau)*tau
 $('#today span').textContent='12 月 '+n+' 日'
}
function restore(){
 document.body.classList.remove('focusing','unseal','view')
 model.visible=crest.visible=true;display.visible=false
 if(selected){
  let d=drawers[selected]
  d.note.visible=false;d.note.position.set(0,-.026,-.66);d.note.scale.setScalar(.78)
  d.note.rotation.set(0,0,0)
 }
 if(zoom>0){phase=4;start=performance.now();document.body.classList.add('focusing')}
 else selected=phase=0
 refresh();setDial();alignDial();dirty=true;drag=null
}
function inspect(n){
 keepsake(n)
 selected=n;phase=7;dirty=true;rest=performance.now()+900;tilt=0;yaw=-.24
 document.body.classList.add('view','focusing')
 document.body.classList.remove('unseal')
 model.visible=crest.visible=false;display.visible=true
 let toy=getToy(n)
 const stand=drawers[n].note
 display.add(stand);stand.visible=true;stand.clear();stand.add(toy)
 stand.position.set(0,.04,0);stand.scale.setScalar(1);stand.rotation.set(0,yaw,0)
 $('#inspect small').textContent='December  '+String(n).padStart(2,'0')
 $('#inspect h2').textContent=cfg.gifts[n-1][0]
 $('#inspect p').textContent=cfg.gifts[n-1][1];$('#inspect p').scrollTop=0
 $('#inspect em').textContent=cfg.from?'—— '+cfg.from:''
 $('#today span').textContent=opened.includes(n)?'回到八音盒':'放入珍藏'
}
function collect(){
 keepsake(0)
 let d=drawers[selected]
 if(!opened.includes(selected)){
  opened.push(selected);try{localStorage.setItem(storage,JSON.stringify(opened))}catch{}
  d.knob.visible=d.fitting.visible=false
  for(let face of new Set([d.face,drawers[next()]?.face].filter(Boolean))){
   face.material.map.dispose();face.material.dispose();face.material=facade(face.userData.n)
  }
 }
 d.row.add(d.note);restore()
}
window.visit=n=>{if(!selected)inspect(n)}
$('#today').onclick=()=>{
 if(phase===7)return collect()
 if(phase===5)return unwrap()
 if(phase)return
 let left=drawers.map((x,i)=>i).filter(n=>n&&!opened.includes(n))
 if(!day())choose(1);else if(!next())$('#progress').click();else choose(cfg.free?left[Math.floor(Math.random()*left.length)]:next())
}
let ray=new T.Raycaster()
stage.onpointerdown=e=>{
 if(phase===5)return unwrap()
 if(!selected||phase===7){drag={x:e.clientX,y:e.clientY,a:current,yaw,tilt};stage.setPointerCapture(e.pointerId)}
}
stage.onpointermove=e=>{
 if(!drag)return
 if(phase===7){
  yaw=drag.yaw+(e.clientX-drag.x)*.013
  tilt=Math.max(-1.45,Math.min(1.45,drag.tilt+(e.clientY-drag.y)*.011))
  dirty=true;return
 }
 let notch=Math.round(current/step)
 target=current=drag.a+(e.clientX-drag.x)*5/Math.min(stage.clientHeight,stage.clientWidth)
 if(notch!==Math.round(current/step))tone(1320,0,.024,.32)
 dirty=true
}
stage.onpointerup=e=>{
 if(!drag)return
 let delta=Math.abs(e.clientX-drag.x);drag=null
 if(phase===7){rest=performance.now()+3400;return}
 if(delta>5){move(0);return}
 let r=stage.getBoundingClientRect()
 ray.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),camera)
 let hit=ray.intersectObjects(pick,false)[0]
 if(hit)choose(hit.object.userData.n)
}
stage.onpointercancel=()=>{drag=null;move(0)}
modal.addEventListener('close',()=>{if(phase===3)restore()})
function unwrap(){
 phase=6;start=performance.now();dirty=true
 if(sound)tone(988)
}
addEventListener('keydown',e=>{
 if(modal.open)return
 if(e.key==='Escape'){if(phase===7)collect();else if(phase===5)restore()}
 let dir=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0
 if(dir){if(phase===7){yaw+=dir*.38;dirty=true}else move(-dir)}
})
function frame(t){
 requestAnimationFrame(frame)
 let dt=Math.min(60,t-last);last=t
 if(phase===7){
  if(!drag&&t>rest&&!matchMedia('(prefers-reduced-motion:reduce)').matches){yaw+=dt*.00038;dirty=true}
  if(!dirty)return
  let viewH=Math.max(2.79,1.92*stage.clientHeight/stage.clientWidth)
  camera.zoom=size/viewH
  let y=-viewH*(portrait?.167:.136)
  camera.position.set(0,y+4.7,14);camera.lookAt(0,y,0);camera.updateProjectionMatrix()
  const holder=drawers[selected].note
  holder.rotation.set(tilt,yaw,0,'XYZ')
  const extent=new T.Box3().setFromObject(holder,true)
  holder.position.y+=-.473-extent.min.y
  renderer.render(scene,camera);dirty=false;return
 }
 if(spinning&&!selected&&!drag&&!modal.open&&!document.hidden&&t>resumeAt&&current===target){
  target=current=(current-dt*.00014*Math.min(1,(t-resumeAt)/750))%tau
  dirty=true
 }
 if(!dirty)return
 current+=(target-current)*(1-Math.exp(-dt*.009))
 if(Math.abs(target-current)<.002)current=target
 model.rotation.y=current
 if(selected){
  let d=drawers[selected]
  if(phase===1&&current===target){
   start=t;phase=2
   if(selected>day()){phase=3;card(selected)}
   else{
    const toy=getToy(selected)
    d.fit=fitMiniature(toy);d.note.clear();d.note.add(toy)
    d.tray.visible=d.note.visible=true
    if(sound)[523,659,784,1046].forEach((f,i)=>tone(f,i*.14))
   }
  }
  if(phase===6){
   let u=Math.min(1,(t-start)/980)
   positionMiniature(d,1,u)
   if(u===1){inspect(selected);return}
  }
  if(phase===2||phase===4){
   let u=Math.min(1,(t-start)/950);zoom=(1-Math.cos(u*pi))/2;if(phase===4)zoom=1-zoom
   d.row.position.z=1.86+1.72*zoom
   if(phase===2)positionMiniature(d,zoom,0)
   if(phase===4&&u===1)d.tray.visible=false
   if(u===1){
    if(phase===2){phase=5;$('#today span').textContent='取出'+symbols[motif(selected)-1];document.body.classList.add('unseal')}
    else{selected=phase=0;holdSpin();document.body.classList.remove('focusing');alignDial()}
   }
  }
 }
 const y0=portrait?Math.min(1,.29*size-1.94):.51
 stage.parentElement.style.setProperty('--base',((y0+2.145)/size*100+50)+'%');let y=y0*(1-zoom)+(selected?drawers[selected].row.position.y:0)*zoom
 camera.position.set(zoom*3.4,y+1.85+zoom*7,14);camera.lookAt(0,y,zoom*2.48)
 camera.zoom=1+zoom*(Math.min(size/2.94,stage.clientWidth*size/stage.clientHeight/2.54)-1);camera.updateProjectionMatrix()
 renderer.render(scene,camera)
 dirty=current!==target||phase===1||phase===2||phase===4||phase===6
}
requestAnimationFrame(frame)
}
}
buildMusicBox()
