const films={"green": {"label": "M04 · 20k", "title": "正确选绿", "description": "M04 训练至 20,000 步。夹爪将绿块放入粉杯。", "cut": [0, 0, 1.5], "files": ["green-top", "green"], "instruction": "选择绿色方块，放入粉杯", "project": "pi", "sourceDuration": 15.0, "previewDuration": 10.0, "size": [768, 288], "fps": 30.0}, "blue": {"label": "M04 · 20k", "title": "误选蓝块", "description": "同轮指令指定绿色，蓝块落入目标杯。", "cut": [0, 0, 1.5], "files": ["blue-top", "blue"], "instruction": "选择绿色方块，放入粉杯", "project": "pi", "sourceDuration": 16.0, "previewDuration": 10.67, "size": [768, 288], "fps": 30.0}, "retry": {"label": "M04 · 10k", "title": "反复对齐", "description": "M04 的 10,000 步检查点未夹起方块，场景布局与 20,000 步运行不同。", "cut": [0, 0, 1.25], "files": ["retry-top", "retry"], "instruction": "尝试夹起目标方块", "project": "pi", "sourceDuration": 14.0, "previewDuration": 11.2, "size": [768, 288], "fps": 30.0}, "square": {"label": "M01 · 20k", "title": "蓝块入方杯", "description": "公开模型 1，蓝块放入白色方杯。", "cut": [0, 0, 3], "files": ["square-top", "square"], "instruction": "将蓝块放入白色方杯", "project": "pi", "sourceDuration": 30.5, "previewDuration": 10.17, "size": [768, 288], "fps": 30.0}, "pink": {"label": "M03 · 20k", "title": "干扰下选绿", "description": "公开模型 2，在多个干扰色块间选中绿块。", "cut": [0, 19, 1.75], "files": ["pink-top", "pink"], "instruction": "从干扰色块中选出绿块", "project": "pi", "sourceDuration": 19.0, "previewDuration": 10.87, "size": [768, 288], "fps": 30.0}, "lift": {"label": "领域基线", "title": "夹笔与抬升", "description": "基线模型完成抬笔，停机前未完成入盒。", "cut": [0, 0, 1.25], "files": ["lift-top", "lift"], "instruction": "抬笔并放入盒中", "project": "pen", "sourceDuration": 10.9, "previewDuration": 8.73, "size": [768, 288], "fps": 30.0}, "deploy": {"label": "派生 23 轴", "title": "学习策略堆叠", "description": "固定基座派生模型，仿真时钟 115.8 秒。回放不含推理等待。", "cut": [0, 0, 6], "files": ["deploy"], "instruction": "", "project": "g1", "sourceDuration": 115.8, "previewDuration": 19.3, "size": [800, 450], "fps": 15.0}, "geometry_stack": {"label": "混合 · 29 轴", "title": "29 轴堆叠", "description": "WLA 提供动作建议，几何规划和接触控制辅助执行。", "cut": [0, 0, 6], "files": ["geometry_stack"], "instruction": "", "project": "g1", "sourceDuration": 136.8, "previewDuration": 22.8, "size": [800, 450], "fps": 30.0}, "geometry_hangcup": {"label": "混合 · 29 轴", "title": "挂杯", "description": "29 自由度混合控制，观察杯把相对挂钩的高度。", "cut": [0, 0, 6], "files": ["geometry_hangcup"], "instruction": "", "project": "g1", "sourceDuration": 116.8, "previewDuration": 19.47, "size": [800, 450], "fps": 30.0}, "teacher": {"label": "几何教师", "title": "离线教师", "description": "原生 23 轴几何教师轨迹，不计入学习策略成绩。", "cut": [0, 0, 6], "files": ["teacher"], "instruction": "", "project": "g1", "sourceDuration": 124.73, "previewDuration": 20.8, "size": [800, 450], "fps": 15.0}, "native": {"label": "原生 23 轴", "title": "接触保护", "description": "更换末端后，原生 23 轴策略闭环被保护机制中止。", "cut": [0, 0, 2], "files": ["native"], "instruction": "", "project": "g1", "sourceDuration": 32.13, "previewDuration": 16.07, "size": [800, 450], "fps": 15.0}, "unitree": {"label": "分段控制", "title": "分段控制", "description": "原生适配试次，WLA 控制 15 个通道中的 4 个。", "cut": [0, 0, 2], "files": ["unitree"], "instruction": "", "project": "g1", "sourceDuration": 29.13, "previewDuration": 14.57, "size": [800, 450], "fps": 15.0}, "round6": {"label": "第六轮", "title": "固定顺序堆叠", "description": "固定颜色顺序的成功样例。", "cut": [0, 8, 1], "files": ["round6"], "instruction": "", "project": "sac", "sourceDuration": 15.1, "previewDuration": 8.0, "size": [640, 512], "fps": 10.0}, "stack": {"label": "堆叠示例", "title": "堆叠过程", "description": "黄、蓝、绿三个 30 mm 方块依次堆叠。", "cut": [0, 0, 1], "files": ["stack"], "instruction": "", "project": "sac", "sourceDuration": 7.5, "previewDuration": 7.5, "size": [640, 512], "fps": 10.0}, "bin": {"label": "种子 777002", "title": "方块入盒", "description": "种子 777002，最高抬升 7.22 cm。", "cut": [0, 0, 0.75], "files": ["bin"], "instruction": "", "project": "ling", "sourceDuration": 5.5, "previewDuration": 7.33, "size": [512, 256], "fps": 30.0}, "drift": {"label": "种子 777000", "title": "未能夹起", "description": "种子 777000，最高抬升 0.41 cm。", "cut": [0, 0, 0.75], "files": ["drift"], "instruction": "", "project": "ling", "sourceDuration": 6.5, "previewDuration": 8.67, "size": [512, 256], "fps": 30.0}};
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const archive=null,asset=path=>path
const hero=$('#demo'),dlg=$('#viewer'),stage=$('.payload'),notes=$('.notes')
const playlist=['pink','green','square']
let pos=0, auto=!matchMedia('(prefers-reduced-motion: reduce)').matches&&!navigator.connection?.saveData,
visible=false,kind='selected',pf='selected'
const titleHome=document.title
function pauseState(){
 const playing=!hero.paused
 $('#pause').classList.toggle('playing',playing)
 $('#pause').setAttribute('aria-label',playing?'暂停预览':'播放预览')
}
function resume(){
 if(visible&&!document.hidden&&auto&&!dlg.open&&hero.hasAttribute('src'))hero.play().catch(pauseState)
 else hero.pause()
}
function setDemo(i,force=false){
 pos=(i+playlist.length)%playlist.length
 const id=playlist[pos],m=films[id]
 hero.poster=$('#clip-'+id+' img').src
 $('#caption').textContent=m.label.split(' · ')[0]+' · '+m.title
 $('#speed').textContent=m.cut[2]+'×'
 $('#heroOpen').setAttribute('aria-label','查看'+m.title+'双视角预览，左侧顶视右侧腕视')
 $('.progress').style.transform='scaleX(0)'
 if(force||auto){hero.muted=true;hero.src=asset('preview/'+id+'.mp4');resume()}
}
hero.onended=()=>setDemo(pos+1,true)
hero.onpause=hero.onplaying=pauseState
hero.ontimeupdate=()=>$('.progress').style.transform='scaleX('+(hero.currentTime/hero.duration||0)+')'
$('#pause').onclick=()=>{auto=hero.paused;if(!hero.hasAttribute('src'))setDemo(pos,true);resume()}
$('#prev').onclick=()=>{auto=true;setDemo(pos-1,true)}
$('#next').onclick=()=>{auto=true;setDemo(pos+1,true)}
$('#heroOpen').onclick=()=>watch(playlist[pos])
$('#full').onclick=()=>watch(playlist[pos],films[playlist[pos]].files[0])
new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible&&!hero.hasAttribute('src'))setDemo(pos);else resume()}).observe(hero)
document.addEventListener('visibilitychange',resume)
function pick(group,val){all('#'+group+' button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===val)))}
function projects(mode){
 kind=mode;pick('types',kind)
 all('.card').forEach((a,i)=>a.hidden=kind==='selected'?i>=3:kind!=='all'&&a.dataset.kind!==kind)
 $('#expandProjects').hidden=kind!=='selected'
}
function papers(mode){
 pf=mode;pick('paperTypes',pf)
 all('.pub').forEach((p,i)=>p.hidden=pf==='selected'?i>=3:pf!=='all'&&p.dataset.type!==pf)
 $('#allPapers').hidden=pf!=='selected'
}
function menu(state){
 $('nav').classList.toggle('open',state)
 $('.menu').setAttribute('aria-expanded',String(state))
 $('.menu').setAttribute('aria-label',state?'关闭导航':'展开导航')
}
$('.menu').onclick=()=>menu(!$('nav').classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('.menu'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
// Inline study navigation and native disclosures for the self-contained master.
const folds=all('main details.fold'), master=$('#expandAll'), mainTitle=document.title
function mark(){
 let id='home'
 for(const a of all('nav a'))if($(a.hash).getBoundingClientRect().top<116)id=a.hash.slice(1)
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)id='projects'
 for(const a of all('nav a')){
   a.classList.toggle('on',a.hash==='#'+id)
   if(a.classList.contains('on'))a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')
 }
}
function refresh(){
 const open=folds.every(el=>el.open)&&kind==='all'&&pf==='all'
 master.setAttribute('aria-expanded',String(open))
 master.querySelector('span').textContent=open?'收起全部':'展开全部'
 master.title=open?'收起所有详细内容':'展开全部研究、论文、实习和技能，便于通读或查找'
}
function fillAll(on){
 projects('all')
 papers(on?'all':'selected')
 for(const fold of folds)fold.open=on
 refresh()
}
function reveal(el){
 if(!el)return
 const next=el.closest('.card')
 if(next?.hidden)projects('all')
 if(el.closest('.pub')?.hidden)papers('all')
 for(let t=el;t&&t!==document.body;t=t.parentElement)if(t.matches('details'))t.open=true
}
function position(el){
 const jump=()=>{if(el&&el!==$('#home'))el.scrollIntoView({block:'start'});else scrollTo(0,0);mark()}
 jump();requestAnimationFrame(jump)
}
master.onclick=()=>{
 // Keep the section being read in view when preceding material changes height.
 const marker=all('#about,#research,.card,#papers,.pub:not([hidden]),#education,#industry,.job,#projects,.eng,#skills').filter(el=>el.getClientRects().length&&el.getBoundingClientRect().top<120).at(-1)
 const on=master.getAttribute('aria-expanded')!=='true'
 fillAll(on)
 document.title=mainTitle
 history.replaceState(null,'',on?'#complete':'#home')
 if(scrollY>160&&marker&&marker!==$('#about')){
   const target=marker.matches('.pub')&&marker.hidden?$('#papers'):marker
   position(target)
 }else position($('#home'))
}
for(const fold of folds)fold.addEventListener('toggle',()=>{
 refresh()
 if(!fold.open){
   const target=fold.querySelector('.studyPage')
   if(target&&location.hash.startsWith('#study/'+target.dataset.study)){
     history.replaceState(null,'','#'+fold.closest('.card').id)
     document.title=mainTitle
   }
 }
})
function route(){
 if(dlg.open)dlg.close()
 let hash=location.hash.slice(1)
 try{hash=decodeURI(hash)}catch{hash='home'}
 let [h,k,section]=hash.split('/')
 if(h==='experiments'||h==='archive')h='film-index'
 if(h==='experience')h='industry'
 if(h==='cv')h='education'
 let dest=document.getElementById(h)
 const study=h==='study'&&all('[data-study]').find(el=>el.dataset.study===k)
 document.title=mainTitle
 if(study){
   dest=study.closest('details')
   if(section==='data')dest=document.getElementById('evidence-'+k)
   else if(section==='mae'&&k==='pi')dest=$('#mae')
   else if(k==='g1'&&section==='progress')dest=$('#family')
   else if(section==='results')dest=study.querySelector('.methods')
   document.title=study.querySelector('h3').textContent+' · 王重阳'
 }else if(h==='complete'){
   fillAll(true);dest=$('#home')
 }else if(h==='research'&&['selected','all','实机','仿真'].includes(k)){
   projects(k)
 }else if(h==='papers'&&['selected','journal','review','ccc','all'].includes(k)){
   papers(k)
 }else if(h==='research'&&master.getAttribute('aria-expanded')!=='true'){
   projects('all')
 }else if(h==='papers'&&master.getAttribute('aria-expanded')!=='true'){
   papers('selected')
 }else if(dest?.matches('.job article,.eng')){
   const dt=dest.querySelector('details');if(dt)dt.open=true
 }
 if(dest?.matches('.pub')&&dest.hidden)papers('all')
 reveal(dest);refresh();position(dest)
}
history.scrollRestoration='manual'
addEventListener('scroll',mark,{passive:true})
addEventListener('hashchange',route)
document.addEventListener('click',evt=>{
 const link=evt.target.closest('a[href^="#"]')
 if(!link||evt.ctrlKey||evt.metaKey||evt.shiftKey||evt.altKey)return
 if(link.dataset.close)link.closest('details').open=false
 if(link.hash===location.hash){evt.preventDefault();route()}
})
all('.filters button').forEach(b=>b.onclick=()=>{
 const group=b.parentNode.id==='types'?'research':'papers'
 const target='#'+group+'/'+b.dataset.filter
 if(location.hash===encodeURI(target))route();else location.hash=target
})
$('#expandProjects').onclick=()=>{projects('all');history.pushState(null,'','#research/all');refresh();position($('#ppo'))}
$('#allPapers').onclick=()=>{papers('all');history.pushState(null,'','#papers/all');refresh();position(all('.pub')[3])}
projects('all')
papers('selected')
refresh()


function clear(){stage.querySelectorAll('video').forEach(v=>{v.pause();v.removeAttribute('src');v.load()});stage.replaceChildren();notes.replaceChildren()}
function start(title){
 clear();hero.pause();$('.dh strong').textContent=title;if(!dlg.open)dlg.showModal();dlg.scrollTop=0;document.body.style.overflow='hidden'
}
$('.dh button').onclick=()=>dlg.close()
dlg.onclose=()=>{clear();document.body.style.overflow='';resume()}
dlg.addEventListener('click',e=>{if(e.target===dlg){let r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}})
function note(t){let p=document.createElement('p');p.textContent=t;notes.append(p)}
function btn(container,title,fn,active=false){let b=document.createElement('button');b.textContent=title;b.onclick=fn;b.classList.toggle('on',active);container.append(b)}
function watch(id,raw='',at=0){
 const f=films[id],dual=f.files.length>1
 start(f.label+'　/　'+f.title+'　·　'+(raw?'原片 1×':f.cut[2]+'× 预览'))
 let v=document.createElement('video');v.controls=true;v.playsInline=true;v.muted=true;stage.append(v)
 v.src=asset((raw?'raw/'+raw:'preview/'+id)+'.mp4')
 if(at>0)v.onloadedmetadata=()=>v.currentTime=Math.min(at,Math.max(0,v.duration-.15))
 v.play().catch(()=>{})
 note((f.instruction?'任务描述 · '+f.instruction+'。':'')+f.description)
 note((!raw&&dual?'左侧顶视，右侧腕视。':'')+(raw?'原片 · '+f.sourceDuration+' 秒':f.cut[2]+'× · '+(f.cut[1]?'原片第 '+f.cut[0]+'–'+f.cut[1]+' 秒':'全段预览'))+'　/　片段 '+id)
 let group=document.createElement('div');group.className='routes';notes.append(group)
 btn(group,'短预览',()=>watch(id),!raw)
 f.files.forEach(n=>btn(group,dual?(n.endsWith('-top')?'顶视原片':'腕视原片'):'完整原片',()=>watch(id,n,raw&&raw!==n?v.currentTime:0),raw===n))
 const a=document.createElement('a');a.href=asset('raw/'+(raw||f.files[0])+'.mp4');a.download=(raw||f.files[0])+'.mp4';a.textContent='下载'+(dual?((raw||f.files[0]).endsWith('-top')?'顶视':'腕视'):'')+'原片';if(!archive&&location.protocol==='file:'){a.removeAttribute('download');a.target='_blank';a.rel='noopener';a.textContent='单独打开原片 ↗'}group.append(a)
 let link=document.createElement('a');link.href='#study/'+f.project;link.textContent='研究详情 →';link.onclick=()=>dlg.close();group.append(link)
}
all('[data-watch]').forEach(b=>b.onclick=()=>watch(b.dataset.watch))
all('[data-raw]').forEach(b=>b.onclick=()=>watch(b.dataset.id,b.dataset.raw))
all('[data-pair]').forEach(b=>b.onclick=()=>{
 start('实验对照 · 从各自片头开始')
 const ids=b.dataset.pair.split(',')
 let wrap=document.createElement('div');wrap.className='duo';stage.append(wrap)
 const views=ids.map(id=>{
  const f=films[id],box=document.createElement('div'),v=document.createElement('video'),l=document.createElement('small')
  l.textContent=f.label+' · '+f.title+' · '+f.cut[2]+'×'
  v.src=asset('preview/'+id+'.mp4');v.playsInline=v.muted=true;v.preload='auto';box.append(l,v);wrap.append(box);return v
 })
 note('两段预览以相同播放器时间起播，较短一段结束后保持末帧。'+(ids[0]==='deploy'?'机体和播放倍率不同，仅比较控制方案。':ids[0]==='bin'?'两个种子的结果不能单独归因于相机。':'目标均为绿块。两段各自左为顶视，右为腕视。'))
 const control=document.createElement('div');control.className='routes';notes.append(control)
 let play=()=>views.forEach(v=>{if(!v.ended)v.play().catch(()=>{})})
 btn(control,'同时暂停',()=>views.forEach(v=>v.pause()));btn(control,'继续',play);btn(control,'从头对照',()=>{views.forEach(v=>v.currentTime=0);play()})
 Promise.all(views.map(v=>new Promise(r=>{if(v.readyState>=3)r();else v.oncanplay=r}))).then(()=>{if(wrap.isConnected)play()})
})
all('.science img').forEach(img=>{
 img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-label','放大'+img.alt)
 img.onclick=()=>{start(img.alt);let p=document.createElement('div');p.className='pan';let x=new Image();x.src=img.src;x.alt=img.alt;p.append(x);stage.append(p);note(img.parentElement.querySelector('small').textContent)}
 img.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();img.click()}}
})
route()

let dismiss
all('button.bib').forEach(b=>b.onclick=async()=>{
 try{
   await navigator.clipboard.writeText(b.dataset.bib)
   const n=$('#notice')
   n.textContent='已复制 BibTeX 引用'
   clearTimeout(dismiss);dismiss=setTimeout(()=>n.textContent='',2100)
 }catch{prompt('请复制以下 BibTeX 引用',b.dataset.bib)}
})
