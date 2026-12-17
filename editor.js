const draftKey='sideyard.gifts.v1'
const preset=()=>({to:cfg.to,from:cfg.from,year:cfg.year,free:cfg.free,cards:cfg.cards,items:[...cfg.items],gifts:cfg.gifts.map(g=>[...g])})
function validate(d,allowEmpty=false){
 const field=(x,max)=>typeof x==='string'&&x.length<=max
 if(!d||!field(d.to,14)||!field(d.from,14)||typeof d.free!=='boolean'||typeof d.cards!=='boolean'||!Number.isInteger(d.year)||d.year<2000||d.year>2100)throw Error('请检查称呼、署名、年份及开关。')
 if(!Array.isArray(d.items)||d.items.length!==24||new Set(d.items).size!==24||!d.items.every(v=>Number.isInteger(v)&&v>=1&&v<=24))throw Error('items 要包含 1 到 24，每个编号一次。')
 if(!Array.isArray(d.gifts)||d.gifts.length!==24)throw Error('请提供 24 份礼物。')
 d.gifts.forEach((g,i)=>{if(!Array.isArray(g)||g.length!==2||!field(g[0],22)||!field(g[1],260)||(!allowEmpty&&g.some(t=>!t.trim())))throw Error('检查第 '+(i+1)+' 天，标题 1–22 字，正文 1–260 字。')})
 return Object.fromEntries(Object.keys(preset()).map(k=>[k,d[k]]))
}
function download(name,text,type){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function saveGift(d){
 const doc=new DOMParser().parseFromString(document.documentElement.outerHTML,'text/html')
 for(const s of ['#stage','#stars','#inspect p','#inspect h2','#inspect em','article','#paper'])doc.querySelector(s).replaceChildren()
 doc.querySelector('#dates').innerHTML='<div id="ticks"></div>'
 doc.querySelector('dialog').removeAttribute('open')
 doc.querySelector('#give').style.display='none'
 doc.querySelector('#stage').className=''
 const musicBtn=doc.querySelector('#music')
 musicBtn.setAttribute('aria-pressed','false');musicBtn.setAttribute('aria-label','播放音乐');musicBtn.querySelector('label').textContent='音乐 · 关'
 doc.querySelector('#data').textContent=JSON.stringify({...d,id:Date.now()}).replaceAll('<','\\u003c')
 download('十二月八音盒.html','<!DOCTYPE html>'+doc.documentElement.outerHTML,'text/html;charset=utf-8')
}
$('#give').onclick=()=>{
 let d=preset(),i=0
 try{const prior=localStorage.getItem(draftKey);if(prior)d=validate(JSON.parse(prior),true)}catch{}
 show(`<div id="studio"><small>December Atelier</small><h2>编排 24 份心意</h2>
 <div class="row"><label>送给<input id="to" maxlength="14"></label><label>署名<input id="from" maxlength="14"></label><label>开启方式<select id="mode"><option>逐日开启</option><option>随时拆开</option></select></label><label>圣诞年份<input type="number" id="year" min="2000" max="2100"></label></div>
 <div class="split"><div>十二月　<output id="count"></output><div id="days"></div>
 <label><input type="checkbox" style="display:inline;width:auto" id="cards"> 前三天附加咖啡、点歌、相册拍立得</label>
 <div class="note">金色底边表示已修改。拍立得固定在第 1–3 天，点歌用第 2 天标题搜索 Spotify。</div></div>
 <div><div class="row"><strong id="stamp"></strong><button id="undo">恢复当天</button></div>
 <label>小物 · 选择后互换<select id="item"></select></label>
 <label>套用一份心意<select id="idea"></select></label>
 <label>标题<input id="title" maxlength="22"></label><label>留言<textarea id="body" maxlength="260"></textarea></label></div></div>
 <div class="row"><button id="import">导入 JSON</button><input hidden style="display:none" type="file" accept=".json" id="file"><button id="export">导出 JSON</button><button id="save">下载礼物网页</button><output id="status" role="status"></output></div>
 <div class="note">草稿保存在当前浏览器。导出的网页包含全部明文内容，请勿填写密码或真实兑换码。</div></div>`)
 const status=t=>$('#status').textContent=t
 const days=$('#days')
 const persist=()=>{try{localStorage.setItem(draftKey,JSON.stringify(d));status('草稿已保存')}catch{status('请导出 JSON 备份')}}
 symbols.forEach((s,j)=>$('#item').add(new Option(s,j+1)))
 $('#idea').add(new Option('选择预设替换当天文案',''))
 cfg.gifts.forEach(([name],j)=>{
  $('#idea').add(new Option(name,j))
  const b=document.createElement('button');b.onclick=()=>{i=j;render()};days.append(b)
 })
 function mark(){
  let count=0
  d.gifts.forEach((g,j)=>{
   const b=days.children[j]
   b.title=g[0];b.classList.toggle('chosen',i===j)
   b.classList.toggle('changed',d.items[j]!==cfg.items[j]||g.some((v,k)=>v!==cfg.gifts[j][k]))
   if(g.every(t=>t.trim()))count++
  })
  $('#count').textContent=count+' / 24 已填写'
 }
 function render(){
  for(const k of ['to','from','year'])$('#'+k).value=d[k]
  $('#mode').selectedIndex=+d.free;$('#cards').checked=d.cards
  $('#stamp').textContent='12 月 '+(i+1)+' 日'
  $('#title').value=d.gifts[i][0];$('#body').value=d.gifts[i][1];$('#item').value=d.items[i];$('#idea').value=''
  d.items.forEach((v,j)=>{const b=days.children[j];if(+b.dataset.item!==v){b.dataset.item=v;b.replaceChildren(String(j+1),jewel(v,96))}})
  mark()
 }
 function swap(v){const j=d.items.indexOf(v);d.items[j]=d.items[i];d.items[i]=v}
 for(const k of ['to','from','year','mode','cards','title','body'])$('#'+k).oninput=()=>{
  d.to=$('#to').value;d.from=$('#from').value;d.free=!!$('#mode').selectedIndex;d.year=Number($('#year').value);d.cards=$('#cards').checked
  d.gifts[i]=[$('#title').value,$('#body').value];mark();persist()
 }
 $('#item').onchange=e=>{swap(+e.target.value);render();persist()}
 $('#idea').onchange=e=>{if(e.target.value==='')return;d.gifts[i]=[...cfg.gifts[+e.target.value]];render();persist()}
 $('#undo').onclick=()=>{d.gifts[i]=[...cfg.gifts[i]];swap(cfg.items[i]);render();persist()}
 $('#import').onclick=()=>$('#file').click()
 $('#file').onchange=async e=>{
  const file=e.target.files[0];if(!file)return
  try{if(file.size>100000)throw Error('配置文件过大')
   const incoming=validate(JSON.parse(await file.text()))
   if(confirm('用导入的 24 份礼物替换当前草稿？')){d=incoming;i=0;render();persist()}
  }catch(err){status(err.message)}finally{e.target.value=''}
 }
 for(const id of ['save','export'])$('#'+id).onclick=()=>{
  try{const valid=validate(d);if(id==='save')saveGift(valid);else download('gifts.json',JSON.stringify(valid,null,2),'application/json');status('已生成文件')}
  catch(err){status(err.message)}
 }
 render()
}
