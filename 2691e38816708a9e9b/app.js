const $ = s => document.querySelector(s);
const dialog = $('dialog');
const mode = p => p.real ? '实机' : '仿真';
const code = ['后训练项目代码','https://github.com/zhantaicigu/so101-pi05-posttraining'];
function choices(root,project,select,initial=0){
 root.replaceChildren();
 project.clips.forEach(([,name,tag],i)=>{
  const button=document.createElement('button');
  button.innerHTML='<span>'+tag+'</span>'+name+'<i>▶</i>';
  button.onclick=event=>{
   for (const b of root.children) b.setAttribute('aria-pressed',String(b===button));
   select(i);
   if(event.isTrusted){
    const area=root.id==='samples'? $('#demo'):$('#featured');
    area.querySelector('.start').click();
   }
  };
  root.append(button);
 });
 root.children[initial].click();
}
// Load only the chosen angle. Both cameras share the same recording timeline.
function player(container,p,index){
 const [key,name,,text]=p.clips[index];
 container.querySelector('video')?.pause();
 container.innerHTML=`
  <div class="screen"><video preload="none" muted playsinline aria-label="${name}"></video>
  <button class="start" aria-label="播放${name}"><svg width="28" height="28" viewBox="0 0 28 28" fill="currentColor" aria-hidden="true"><path d="M7 3v22l18-11z"/></svg></button></div>
  <div class="playbar">${p.real ? '<div class="angles"><button aria-pressed="true">腕视</button><button aria-pressed="false">顶视</button></div>':'<b>仿真回放</b>'}
   <span class="status">原速 · 静音</span></div><p class="caption">${text}</p>`;
 const video=container.querySelector('video'), start=container.querySelector('.start');
 const status=container.querySelector('.status');
 let selected=key,loaded=false,seek=0,play=false;
 video.poster='media/'+key+'.jpg';
 function load(){
  loaded=true;
  video.controls=true;
  start.hidden=true;
  video.src='media/'+selected+'.mp4';
  video.load();
  if(play)video.play().catch(()=>{});
 }
 video.onloadedmetadata=()=>{
  if(seek) video.currentTime=Math.min(seek,video.duration);
  status.textContent=video.duration.toFixed(1)+' 秒 · 静音';
 };
 video.onerror=()=>{status.textContent='加载失败，请重试';start.hidden=false;video.controls=false};
 start.onclick=()=>{play=true;seek=0;load()};
 container.querySelectorAll('.angles button').forEach((btn,i)=>{
  btn.onclick=()=>{
   if(btn.getAttribute('aria-pressed')==='true')return;
   btn.parentElement.querySelector('[aria-pressed=true]').setAttribute('aria-pressed','false');
   btn.setAttribute('aria-pressed','true');
   selected=key+(i?'-top':'');
   video.poster='media/'+selected+'.jpg';
   if(loaded){
    play=!video.paused;
    seek=video.ended?0:video.currentTime;
    load();
   }
  };
 });
}
let featuredIndex=0;
choices($('#picks'),projects.model4,i=>{
 featuredIndex=i;player($('#featured'),projects.model4,i);
});
function renderCards(filter){
 $('#cards').replaceChildren();
 for (const [id,p] of Object.entries(projects)){
  if (filter!=='全部' && mode(p)!==filter)continue;
  const b=document.createElement('button');
  b.className='card';
  b.dataset.open=id;
  b.innerHTML=`<div class="thumb"><img loading="lazy" alt="" src="media/${p.cover||p.clips[0][0]}.jpg"><span>${mode(p)}</span><i>▶</i></div>
  <div class="copy"><small>${p.label}</small><h4>${p.title}</h4><p>${p.summary}</p></div>`;
  $('#cards').append(b);
 }
 if(filter!=='仿真'){
  const compare=document.createElement('article');
  compare.className='compare';
  compare.innerHTML=`
   <div class="label">π0.5　/　20,000 步</div>
   <h4>实机设置对照</h4>
   <table>
    <thead><tr><th>模型</th><th>训练 / 验证 / 测试</th><th>执行 / 重叠</th><th>控制频率</th></tr></thead>
    <tbody>
     <tr><th>1 号</th><td>80 / 10 / 10</td><td>20 / 8</td><td>17.91 Hz</td></tr>
     <tr><th>2 号</th><td>79 / 5 / 5</td><td>10 / 5</td><td>13.77 Hz</td></tr>
     <tr><th>4 号</th><td>40 / 5 / 5</td><td>20 / 5</td><td>16.11 Hz</td></tr>
    </tbody>
   </table>
   <p>数据以示范条数计，动作以步计。频率取自各自整轮实机运行。场景和控制参数有差异，无法据此比较模型优劣。</p>`;
  $('#cards').append(compare);
 }
}
renderCards('全部');
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{
 $('.filters [aria-pressed=true]').setAttribute('aria-pressed','false');
 b.setAttribute('aria-pressed','true'); renderCards(b.textContent);
});
function plot(){
 const x=i=>46+i*560/79, y=v=>16+(.08-v)*3600;
 const path=validation.map((v,i)=>x(i)+','+y(v)).join(' ');
 const labels=[.04,.05,.06,.07,.08].map(v=>
  `<path stroke="#d8e5e5" d="M46 ${y(v)}h560"/><text x="2" y="${y(v)+4}">${v.toFixed(2)}</text>`).join('');
 const ticks=[0,19,39,59,79].map(i=>`<text x="${x(i)}" y="192" text-anchor="middle">${(i+1)*250}</text>`).join('');
 $('#chart').innerHTML=`
  <h4>4 号模型 · 验证损失</h4>
  <svg viewBox="0 0 640 206" role="img" aria-label="验证损失曲线，横轴为训练步数，最低点在 8500 步">
  <g fill="#516870" font-size="14">${labels}${ticks}</g>
  <polyline points="${path}" stroke="#008774" stroke-width="2.5" fill="none"/>
  <circle id="point" r="6" fill="#0b2939" stroke="white" stroke-width="2"/></svg>
  <output></output><input aria-label="选取训练步数" type="range" min="0" max="79" value="39">
  <p>每 250 步验证一次，共 80 次。最低值出现在 8,500 步（0.04004）。仅保存了 10,000 和 20,000 步两个检查点。验证损失衡量离线动作预测误差，实机表现需另行测试。</p>`;
 const slider=$('#chart input');
 slider.oninput=()=>{
  const i=+slider.value;
  $('#point').setAttribute('cx',x(i));$('#point').setAttribute('cy',y(validation[i]));
  $('#chart output').textContent=((i+1)*250).toLocaleString('en-US')+' 步　损失 '+validation[i].toFixed(5);
  slider.setAttribute('aria-valuetext',$('#chart output').textContent);
 };
 slider.oninput();
}
function details(id){
 const p=projects[id]; if(!p)return;
 $('#featured video').pause();
 const link=p.link||(id.startsWith('model')?code:null);
 $('#title').textContent=p.title;
 $('#body').innerHTML=`
  <div class="label">${mode(p)}　/　${p.label}</div>
  <p>${p.summary}</p>
  <div class="choices" id="samples"></div><div id="demo"></div>
  <dl>${p.facts.map(([k,v])=>'<dt>'+k+'</dt><dd>'+v+'</dd>').join('')}</dl>
  ${id==='model4'?'<div id="chart"></div>':''}
  ${link?'<a href="'+link[1]+'" target="_blank" rel="noreferrer">'+link[0]+' ↗</a>':''}`;
 if (p.clips.length>1)choices($('#samples'),p,i=>player($('#demo'),p,i),id==='model4'?featuredIndex:0);
 else player($('#demo'),p,0);
 if(id==='model4')plot();
 dialog.showModal();
 dialog.scrollTop=0;
}
let internal=false;
document.addEventListener('click',e=>{
 const open=e.target.closest('[data-open]');
 if(open){internal=true;location.hash='experiment/'+open.dataset.open;}
});
function route(){
 const id=location.hash.split('/')[1];
 if(location.hash.startsWith('#experiment/')&&Object.hasOwn(projects,id)){
  details(id);
 }else if(dialog.open) dialog.close();
}
function dismiss(){
 if(internal)history.back();
 else {history.replaceState(null,'','#experiments');dialog.close();$('#experiments').scrollIntoView()}
}
$('#close').onclick=dismiss;
dialog.oncancel=e=>{e.preventDefault();dismiss()};
dialog.onclick=e=>{if(e.target===dialog) dismiss()};
dialog.onclose=()=>{internal=false;$('#demo video')?.pause();$('#body').replaceChildren()};
window.addEventListener('hashchange',route);
route();
$('#print').onclick=()=>window.print();
const nav=[...document.querySelectorAll('nav a')];
function active(){
 let current=nav.filter(a=>$(a.hash).getBoundingClientRect().top<=150).pop()||nav[0];
 if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-3)current=nav.at(-1);
 for(const a of nav)a.classList.toggle('active',a===current);
}
window.addEventListener('scroll',active,{passive:true});
active();
