const symbols="热可可 唱片 拍立得 可颂 红宝石 太阳 电话 场记板 羽毛笔 指南针 草莓蛋糕 月牙 汤面 雨云 故事书 相机 贝壳 行李箱 汤锅 留声机 手套 流星 圣诞袜 信笺".split(" ")

// Previews use the same geometry and environment as the full-size objects.
const icons=new Map()
function jewel(n,size=200){
 const c=document.createElement('canvas');c.width=c.height=size;c.setAttribute('aria-label',symbols[n-1]);c.className='jewel'
 if(window.renderIcon){
  if(!icons.has(n))icons.set(n,window.renderIcon(n))
  c.getContext('2d').drawImage(icons.get(n),0,0,size,size)
 }
 return c
}
