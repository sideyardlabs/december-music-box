function keepsake(n){
 if(!cfg.cards)n=0
 const paper=$('#paper')
 paper.replaceChildren()
 document.body.classList.toggle('keepsake',n>=1&&n<=3)
 if(!n||n>3)return
 const cup=`<g transform="rotate(-9 173 169)">
 <path fill="#fffbec" d="M106 103L127 257Q172 270 213 257L234 103Z"/>
 <path fill="#196649" d="M110 133Q161 147 230 133L222 212Q179 224 119 211Z"/>
 <path fill="#fff9e6" d="M100 103l5-16 8-2 3-12q57-7 112 0l5 15 6 3 2 14q-66 11-141-2Z"/>
 <path d="M106 88Q170 98 232 88M128 249q48 10 85 0"/>
 <circle cx="171" cy="176" r="29" fill="#fff8df"/>
 <path fill="#c64a33" d="M171 193C129 159 166 155 171 169C182 149 206 169 171 193Z"/>
 <text x="171" y="238" font-size="13" font-weight="bold">COFFEE</text>
 </g>
 <path d="M135 50q-13-9 0-19M162 52q12-11 1-23M240 216q34-8 45-46" />
 <path fill="#438059" d="M262 204q-1-24 15-33 1 17-15 33M265 200q17-18 35-9-7 10-35 9"/>
 <g fill="#c33b24"><circle cx="258" cy="207" r="7"/><circle cx="271" cy="211" r="6"/></g>
 <text x="179" y="307" font-size="23" transform="rotate(-4 179 307)">coffee's on me!</text>`
 const vinyl=`<g class="vinyl"><circle cx="188" cy="164" r="109" fill="#33251e"/>
 <g stroke="#b9a494" stroke-width="1">${[61,67,78,89,96,101].map(r=>'<circle cx="188" cy="164" r="'+r+'"/>').join('')}</g>
 <circle cx="188" cy="164" r="44" fill="#d66959"/><circle cx="188" cy="164" r="6" fill="#fff5df"/>
 <path stroke="#f6eaca" d="M104 126l31 14m-23-27 25 17m86 84 23 27m-14-33 24 24"/></g>
 <path d="M45 143V94l34-12v38M265 62V30l21-6v29" />
 <g fill="#316f65"><ellipse cx="38" cy="143" rx="10" ry="6"/><ellipse cx="72" cy="121" rx="10" ry="6"/><ellipse cx="259" cy="63" rx="8" ry="5"/><ellipse cx="280" cy="54" rx="8" ry="5"/></g>
 <text x="180" y="309" font-size="25" transform="rotate(-3 180 309)">A song for you</text>`
 const drawing=`<svg class="drawing" viewBox="0 0 360 340"><defs><filter id="pencil"><feTurbulence type="fractalNoise" baseFrequency=".071" numOctaves="3" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="4"/></filter><pattern id="scratch" patternUnits="userSpaceOnUse" width="17" height="19"><path stroke="#fffbeb" stroke-width="1.1" d="M2 4l3 5m8-6 1 3M7 13l2 5m5-7 2 3"/></pattern></defs>
 <g filter="url(#pencil)" fill="none" stroke="#392922" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.2">${n===1?cup:vinyl}
 <path stroke="#bf4d29" d="M48 174l1 26m-12-13h24m-21-8 17 16m-15 0 14-15M295 110v21m-10-11h20"/>
 <rect width="360" height="340" fill="url(#scratch)" stroke="none"/></g></svg>`
 paper.innerHTML='<small>DEC. 0'+n+'　/　24</small>'+(n===3?'<div class="album"><div class="page"></div><div class="cover"><i>By the sea</i></div></div>':drawing)+'<h3></h3><div class="extra"></div>'
 paper.querySelector('h3').textContent=cfg.gifts[n-1][0]
 const extra=paper.querySelector('.extra')
 if(n===1){
 const key=storage+'-coffee'
 const btn=document.createElement('button')
 function stamp(){btn.textContent='已领取  ✓　见面我请';btn.disabled=true}
 btn.textContent='领取一杯咖啡'
 try{if(localStorage.getItem(key))stamp()}catch{}
 btn.onclick=()=>{stamp();try{localStorage.setItem(key,'yes')}catch{};tone(880)}
 extra.append(btn)
 }else if(n===2){
 extra.innerHTML='<a target="_blank" rel="noopener noreferrer" href="https://open.spotify.com/search/">▶　去 Spotify 听</a>'
 extra.firstChild.href+=encodeURIComponent(cfg.gifts[1][0]); extra.firstChild.onclick=()=>{if(sound)music(false)}
 }else{
 const album=paper.querySelector('.album')
 for(const el of album.children)el.prepend($('#sea').cloneNode(false))
 album.querySelectorAll('img').forEach(im=>{im.removeAttribute('id');im.hidden=false})
 let i=0
 extra.innerHTML='<button>翻开相册 →</button>'
 const flip=()=>{i=(i+1)%4;album.dataset.page=i;extra.firstChild.textContent=['翻开相册 →','01　海岸线　→','02　沙滩上　→','03　合上相册'][i];tone(660)}
 extra.firstChild.href+=encodeURIComponent(cfg.gifts[1][0]); extra.firstChild.onclick=album.onclick=flip
 }
}
