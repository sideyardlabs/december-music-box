// Model coordinates use Y up and +Z toward the audience. Each keeps its natural proportions.
function miniature(n){
 const T=THREE,P=Math.PI,C=2*P
 const root=new T.Group(),body=new T.Group();root.add(body)
 const metal=(color,m=.32,r=.24)=>new T.MeshStandardMaterial({color,metalness:m,roughness:r,side:T.DoubleSide})
 const g=metal(0xffc05c,.87,.19),w=metal(0xfff2db,.11),r=metal(0xb00823),e=metal(0x036152),b=metal(0x082a64),d=metal(0x150f20),h=metal(0x80331d),y=metal(0xf59a28),p=metal(0xf38785),a=metal(0x62b9de)
 function put(geo,m,x=0,y=0,z=0){const obj=new T.Mesh(geo,m);obj.position.set(x,y,z);body.add(obj);return obj}
 function orb(m,x,y,z,u,v=u,t=u){let obj=put(new T.SphereGeometry(1,32,22),m,x,y,z);obj.scale.set(u,v,t);return obj}
 function ring(m,x,y,z,R,t,flat=false){let obj=put(new T.TorusGeometry(R,t,12,64),m,x,y,z);if(flat)obj.rotation.x=P/2;return obj}
 function disc(m,x,y,z,R,H,R2=R,front=false){let obj=put(new T.CylinderGeometry(R2,R,H,64),m,x,y,z);if(front)obj.rotation.x=P/2;return obj}
 function form(m,shape,x,y,z,thick,bevel=.035){
  return put(new T.ExtrudeGeometry(shape,{depth:thick,bevelThickness:bevel,bevelSize:bevel,bevelSegments:5,curveSegments:20}),m,x,y,z-thick/2)
 }
 function slab(m,x,y,z,W,H,D,B=.035){
  let s=new T.Shape(),u=W/2-B,v=H/2-B,k=Math.min(.09,u*.45,v*.45)
  s.moveTo(-u+k,-v);s.lineTo(u-k,-v);s.quadraticCurveTo(u,-v,u,-v+k);s.lineTo(u,v-k);s.quadraticCurveTo(u,v,u-k,v);s.lineTo(-u+k,v);s.quadraticCurveTo(-u,v,-u,v-k);s.lineTo(-u,-v+k);s.quadraticCurveTo(-u,-v,-u+k,-v)
  return form(m,s,x,y,z,D-2*B,B)
 }
 function wire(m,R,...pts){return put(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v))),Math.max(24,pts.length*4),R,10),m)}
 function star(m,x,y,z,R,k=5){
  let s=new T.Shape()
  for(let i=0;i<k*2;i++){let l=R*(i%2?.43:1);s[i?'lineTo':'moveTo'](l*Math.sin(P*i/k),l*Math.cos(P*i/k))}
  s.closePath();return form(m,s,x,y,z,R*.21,R*.06)
 }
 function heart(m,x,y,z,size){
  let s=new T.Shape();s.moveTo(0,-.82);s.bezierCurveTo(-2, .56,-.54,1.29,0,.6);s.bezierCurveTo(.54,1.29,2,.56,0,-.82)
  let obj=form(m,s,x,y,z,.28,.13);obj.scale.setScalar(size);obj.position.z=z-.14*size;return obj
 }
 function lathe(m,pts){return put(new T.LatheGeometry(pts.map(q=>new T.Vector2(...q)),72),m)}
 const loop=(count,cb)=>{for(let i=0;i<count;i++)cb(i*C/count,i)}
 const dots=(count,radius,height,size,m=g)=>loop(count,t=>orb(m,Math.sin(t)*radius,height,Math.cos(t)*radius,size))
 switch(n){
 case 1:
  lathe(r,[[0,-.52],[.41,-.52],[.49,-.46],[.55,.29],[.495,.29],[.48,.21],[0,.21]])
  ring(g,.54,-.04,0,.29,.063);ring(g,0,.29,0,.536,.032,true);ring(g,0,-.49,0,.44,.038,true)
  disc(h,0,.246,0,.509,.024);star(g,0,-.09,.53,.21,8);dots(20,.51,-.32,.024)
  wire(w,.093,...Array.from({length:70},(_,i)=>{let f=i/70,R=.34*(1-f);return [R*Math.sin(f*17),.31+.37*f,R*Math.cos(f*17)]}))
  orb(r,0,.7,0,.088);break
 case 2:
  disc(d,0,0,0,.78,.11,.78,true);ring(g,0,0,0,.78,.025)
  for(let j=0;j<10;j++)ring(j%3?b:g,0,0,.055,.34+.04*j,.006)
  disc(r,0,0,.062,.292,.028,.292,true);ring(g,0,0,.08,.29,.02);star(g,0,0,.1,.16);orb(w,0,0,.14,.04)
  disc(g,0,0,-.065,.23,.04,.23,true);break
 case 3:case 16:{
  const m=n===3?w:r
  slab(g,0,0,0,1.6,1.02,.62,.09);slab(m,0,0,0,1.62,.86,.64,.08)
  slab(g,0,.52,0,.61,.21,.44);slab(d,0,.55,.23,.36,.16,.08,.02)
  disc(g,-.54,.57,0,.138,.138);disc(r,.58,.56,0,.106,.12)
  for(let j=0;j<4;j++)disc(j%2?d:g,0,0,.37+j*.086,.398-j*.036,.1,.398-j*.036,true)
  orb(b,0,0,.67,.25,.25,.085);orb(w,-.091,.111,.74,.036);ring(g,0,0,.69,.25,.015)
  slab(g,.56,.23,.33,.29,.21,.049,.018);slab(w,.56,.23,.36,.25,.17,.043,.015)
  slab(d,0,0,-.328,1,.61,.044,.015);if(n===3){slab(w,0,-.5,.19,1.68,.35,.91);slab(d,0,-.5,.655,1.26,.069,.03,.01)}
  break}
 case 4:
  for(let i=-5;i<=5;i++){let t=i*.25;let x=.84*Math.sin(t),Y=.74*Math.cos(t);orb(i%2?y:g,x,Y,0,.19,.36-.042*Math.abs(i),.35-.039*Math.abs(i)).rotation.z=-t}
  break
 case 5:
  heart(g,0,0,0,.86);heart(r,0,0,.1,.79);heart(r,0,0,-.1,.79)
  ring(g,0,.71,0,.124,.037);star(g,0,0,.346,.29,8);orb(w,0,0,.4,.091);break
 case 6:
  star(g,0,0,0,.91,12);orb(y,0,0,0,.53,.53,.24);ring(g,0,0,.08,.52,.044)
  for(let v of [-1,1]){orb(d,v*.18,.062,.23,.03,.07,.032);orb(p,v*.305,-.055,.199,.069,.035,.022)}
  wire(g,.02,[-.15,-.12,.229],[0,-.18,.23],[.15,-.12,.229]);break
 case 7:
  slab(r,0,-.24,0,1.55,.54,.87,.13);slab(g,0,-.49,0,1.58,.12,.9)
  for(let v of [-1,1]){disc(g,v*.52,.153,0,.1,.38);disc(r,v*.64,.24,0,.254,.225,.17);ring(g,v*.64,.129,0,.244,.033,true)}
  wire(r,.132,[-.68,.27,0],[-.43,.49,0],[.43,.49,0],[.68,.27,0])
  disc(g,0,-.206,.46,.29,.09,.29,true);loop(10,t=>orb(d,.212*Math.cos(t),-.206+.212*Math.sin(t),.51,.043))
  orb(r,0,-.206,.51,.125,.125,.043);break
 case 8:
  slab(d,0,-.15,0,1.7,.96,.28);slab(g,0,.29,0,1.75,.14,.32)
  slab(d,-.02,.55,0,1.73,.222,.26).rotation.z=.24
  for(let j=-2;j<=2;j++){slab(w,j*.289-.02,.55+j*.071,.14,.135,.21,.03,.01).rotation.z=-.19}
  star(g,0,-.16,.16,.26);for(let v of [-1,1])for(let j=0;j<3;j++)slab(g,.56*v,-.04-.13*j,.145,.35,.024,.015,.005);break
 case 9:
  lathe(b,[[0,-.6],[.4,-.6],[.43,-.48],[.37,-.15],[.23,-.1],[.23,0],[0,0]])
  ring(g,0,-.55,0,.421,.029,true);ring(g,0,0,0,.23,.044,true)
  for(let j=0;j<11;j++){let f=j/10;orb(b,.09+f*.52,.25+.83*f,0,.24*(1-f*.63),.08,.055).rotation.z=.44}
  wire(g,.027,[0,-.04,0],[.23,.55,.07],[.7,1.21,.055]);star(g,0,-.35,.413,.12);break
 case 10:
  disc(g,0,0,0,.76,.29,.76,true);disc(b,0,0,.146,.69,.02,.69,true);ring(g,0,0,.18,.725,.041)
  ring(g,0,.836,0,.125,.035);star(g,0,0,.17,.48,8)
  loop(32,(t,i)=>orb(i%4?g:w,.608*Math.sin(t),.608*Math.cos(t),.182,i%4?.014:.037))
  for(let v of [-1,1])put(new T.ConeGeometry(.08,.57,4),v===1?r:w,.117*v,.24*v,.266).rotation.z=v===1?-.45:P-.45
  orb(g,0,0,.274,.089);break
 case 11:
  for(let i=0;i<5;i++)disc(i%2?w:y,0,-.32+.14*i,0,.654,.143)
  dots(18,.565,.383,.087,w)
  for(let v of [-1,0,1]){orb(r,v*.25,.537,.04,.164,.20,.153);star(e,v*.25,.71,.04,.127).rotation.x=-P/2}
  disc(g,0,-.41,0,.735,.05);break
 case 12:{
  let s=new T.Shape();s.moveTo(.34,.71);s.bezierCurveTo(-1.1,1.07,-1.1,-.95,.13,-.78);s.quadraticCurveTo(.55,-.71,.67,-.29);s.bezierCurveTo(-.45,-.88,-.6,.52,.34,.71)
  form(g,s,0,0,0,.22,.07);form(b,s,0,0,.06,.23,.018);star(w,-.43,-.04,.2,.127)
  wire(g,.013,[.31,.7,0],[.31,.32,0]);orb(w,.31,.15,0,.164);break}
 case 13:
  lathe(r,[[0,-.56],[.34,-.56],[.43,-.42],[.61,-.32],[.75,-.07],[.78,.14],[.72,.14],[.69,0],[0,0]])
  ring(g,0,.146,0,.752,.04,true);ring(g,0,-.55,0,.347,.038,true)
  disc(h,0,.046,0,.708,.072);dots(26,.706,-.116,.026);star(g,0,-.2,.693,.112,6).rotation.x=-.47
  for(let i=0;i<5;i++)ring(y,.09,.097+i*.014,-.02,.257+i*.063,.03,true)
  orb(w,-.25,.176,.135,.33,.08,.268);orb(y,-.23,.246,.145,.145,.069,.145)
  for(let i=0;i<6;i++)ring(e,.27+.124*Math.sin(i),.179,.17+.18*Math.cos(i),.073,.025,true)
  for(let v of [-1,1])wire(g,.028,[.045,.17,-.2],[.43,.42,-.19+v*.056],[1.05,.768+v*.093,-.16+v*.086])
  break
 case 14:
  for(let i=-1;i<=1;i++)orb(w,i*.459,.24,0,.4,i?.358:.564,.37)
  for(let i=-1;i<=1;i++){let Y=i?-.47:-.68;wire(g,.014,[i*.48,.1,0],[i*.48,Y,0]);orb(a,i*.48,Y,0,.114,.165,.114);ring(g,i*.48,Y,0,.114,.016).scale.y=1.43}break
 case 15:
  for(let v of [-1,1]){
   for(let j of [-1,1])slab(e,v*.42,0,j*.165,.84,1.24,.075,.028).rotation.y=v*.25
   slab(w,v*.42,0,0,.79,1.17,.28).rotation.y=v*.25
   star(g,v*.398,0,.23,.194,8).rotation.y=v*.25
  }
  disc(g,0,0,0,.13,1.26);break
 case 17:
  for(let i=-5;i<=5;i++){let t=i*.208;orb(i%2?w:g,.62*Math.sin(t),.68*Math.cos(t),-.05*Math.abs(i),.157,.724,.285).rotation.z=-t}
  orb(w,0,.08,.304,.22);ring(g,0,.08,.305,.224,.029);break
 case 18:
  slab(b,0,0,0,1.62,1.12,.6,.121)
  for(let v of [-1,1]){
   slab(g,v*.52,0,0,.086,1.146,.61,.03)
   for(let j of [-1,1])orb(g,.71*v,.455*j,0,.119,.113,.31)}
  wire(g,.047,[-.259,.55,0],[-.204,.78,0],[.204,.78,0],[.259,.55,0])
  heart(r,0,0,.313,.24);break
 case 19:
  lathe(e,[[0,-.53],[.51,-.53],[.679,-.41],[.70,.29],[0,.29]])
  for(let v of [-1,1])ring(g,.741*v,.13,0,.203,.048,true)
  ring(g,0,.3,0,.72,.042,true);orb(e,0,.305,0,.722,.163,.722)
  orb(g,0,.511,0,.133,.087,.133);star(g,0,-.046,.697,.211,8);dots(23,.694,-.29,.023);break
 case 20:{
  slab(h,0,-.53,0,1.31,.45,1,.08);slab(g,0,-.326,0,1.35,.061,1.03,.02)
  disc(d,0,-.248,0,.478,.08);disc(r,0,-.196,0,.166,.03);ring(g,0,-.21,0,.482,.022,true)
  wire(g,.065,[.54,-.35,-.24],[.55,.15,-.23],[.314,.35,-.21])
  const horn=lathe(g,[[.062,0],[.083,.149],[.176,.36],[.36,.56],[.596,.687],[.606,.727],[.558,.735],[.314,.574],[.13,.36],[.041,.13]])
  horn.position.set(.36,.31,-.22);horn.rotation.set(.59,0,1.02);star(g,0,-.538,.51,.12);break}
 case 21:case 23:
  for(let v of (n===21?[-1,1]:[1])){
   let x=n===21?v*.408:0
   orb(r,x,0,0,.35,.6,.224);orb(r,x-.295*v,n===21?.022:-.398,0,n===21?.142:.42,.246,.18).rotation.z=.42*v
   slab(w,x,.493,0,.67,.224,.477,.088);star(g,x,-.048,.22,.183,8)
   for(let j=-2;j<=2;j++)orb(g,x+j*.116,.492,.246,.027)
  }break
 case 22:
  for(let i=-1;i<=1;i++)wire(i?g:b,.074,[-.42,i*.156,0],[.43,.16+i*.16,0],[1.09,.05+i*.18,0])
  star(g,-.52,0,.049,.616,8);orb(w,-.52,0,.16,.137);break
 case 24:
  slab(g,0,0,0,1.81,1.208,.227,.09);slab(w,0,0,0,1.734,1.134,.252,.071)
  for(let v of [-1,1]){wire(g,.019,[.811*v,.493,.13],[0,-.066,.13]);wire(g,.018,[.811*v,-.49,.13],[.125*v,0,.13])}
  heart(r,0,-.056,.173,.202);break
 }

 const bounds=new T.Box3().setFromObject(body)
 body.position.copy(bounds.getCenter(new T.Vector3())).negate()
 const size=bounds.getSize(new T.Vector3())
 root.scale.setScalar(1/Math.max(size.x,size.y,size.z))
 return root
}
