process.chdir(require('path').resolve(__dirname,'..'))
const fs=require('fs'),THREE=require('../assets/three.min.js')
eval(fs.readFileSync('miniatures.js','utf8')+fs.readFileSync('box.js','utf8').split('async function buildMusicBox')[0]+`
for(let i=1;i<=24;i++){
const toy=miniature(i),d={note:new THREE.Group(),fit:fitMiniature(toy)};d.note.add(toy)
for(let f=0;f<=120;f++){
 const open=Math.min(f/60,1),take=Math.max(0,(f-60)/60)
 positionMiniature(d,open,take)
 const {min,max}=new THREE.Box3().setFromObject(d.note,true)
 if(min.y<-.256||min.y<.42&&(max.z>-.052||min.z< -1.24||max.x>.629||min.x<-.629)|| (1.86+1.72*open+min.z<2.26&&max.y>.328))throw Error([i,f,min.toArray(),max.toArray()])
}}
console.log("24 x 121 positions clear")`)
