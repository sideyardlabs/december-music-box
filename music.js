// 32-bar miniature waltz. Notes are in semitones relative to C5.
let sound=false,ctx,timer,bus,echo,beat=0,when=0,muted=false
const score=[
[0,4,7,12,11,7],[9,5,4,2,0,-3],[2,5,9,14,12,9],[11,7,2,4,5,7],
[4,7,12,16,14,12],[9,12,16,17,16,12],[14,11,7,9,11,2],[0,7,12,null,null,7],
[12,16,19,16,14,12],[11,14,17,14,11,7],[9,12,16,12,9,4],[7,11,14,11,7,2],
[5,9,12,17,16,12],[4,7,12,16,14,12],[2,5,9,11,14,17],[16,12,7,0,null,null]]
const harmony=[[0,4,7],[-3,0,4],[2,5,9],[-5,-1,2],[0,4,7],[5,9,12],[-5,-1,2],[0,4,7],[0,4,7],[-5,-1,2],[-3,0,4],[-8,-5,-1],[5,9,12],[0,4,7],[2,5,9],[0,4,7]]
function tone(f,delay=0,amp=.042,length=1.9){
 if(!sound)return
 const t=ctx.currentTime+delay
 for(let [ratio,level,tail] of [[1,1,1],[2.006,.29,.55],[3.013,.13,.28],[5.17,.075,.1]]){
  const o=ctx.createOscillator(),g=ctx.createGain()
  o.frequency.value=f*ratio;o.connect(g);g.connect(bus)
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(amp*level,t+.006)
  g.gain.exponentialRampToValueAtTime(.00001,t+length*tail)
  o.start(t);o.stop(t+length*tail+.01)
 }
}
function schedule(){
 if(!sound)return
 when=Math.max(when,ctx.currentTime)
 while(when<ctx.currentTime+.18){
  const k=Math.floor(beat/6)%16,i=beat%6,notes=harmony[k],note=score[k][i],delay=when-ctx.currentTime
  const hz=v=>523.251*2**(v/12)
  if(note!==null)tone(hz(note),delay,i%3?.033:.047,2.35)
  if(i===0||i===3)tone(hz(notes[0]-24),delay,.054,2.95)
  else tone(hz(notes[i%3]-12),delay,.019,1.45)
  beat++;when+=.31+(i===5?.045:0)
 }
}
function music(on){
 if(on===sound)return
 if(on){
 ctx??=new AudioContext()
 if(!bus){
 bus=ctx.createGain();echo=ctx.createDelay();echo.delayTime.value=.31
 const wet=ctx.createGain();wet.gain.value=.19;bus.connect(ctx.destination);bus.connect(echo);echo.connect(wet);wet.connect(ctx.destination)
 }
 ctx.resume();sound=true;when=ctx.currentTime;schedule();timer=setInterval(schedule,75)
 }else{sound=false;clearInterval(timer);ctx.suspend()}
 $('#music').setAttribute('aria-pressed',sound);$('#music').setAttribute('aria-label',sound?'关闭音乐':'播放音乐')
 $('#music label').textContent=sound?'音乐 · 开':'音乐 · 关'
}
$('#music').onclick=()=>{muted=sound;music(!sound)}
function wind(){if(!muted&&window.AudioContext)music(true)}
