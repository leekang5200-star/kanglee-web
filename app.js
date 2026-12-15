'use strict';
const $=(s,p=document)=>p.querySelector(s);
const $$=(s,p=document)=>[...p.querySelectorAll(s)];
const icon=name=>'<svg class="icon" aria-hidden="true"><use href="#ic-'+name+'"/></svg>';
const jobs=[
  ['2021.03','深圳商数网络科技有限公司','Shenzhen Shangshu Network Technology','美术指导','Art Director',
  '负责乐抖文化的文旅项目和演唱会宣传、南方基金的银行 App 投放视觉，以及海外 Web3 项目的界面与传播设计。',
  'Tourism and concert campaigns for Ledou Culture, in-app advertising for China Southern Fund, and digital design for international Web3 projects.'],
  ['2018.02 — 2021.03','深圳心智定位品牌营销','Shenzhen Xinzhi Brand Marketing','美术指导','Art Director',
  '负责惠州万科、兰州万科、航空城集团及珠澳湾中心等项目的品牌与视觉设计。',
  'Brand and visual design for Vanke in Huizhou and Lanzhou, Aviation City Group and the Zhuhai–Macao Bay Center.'],
  ['2016.08 — 2018.02','深圳同路人文化传播','Shenzhen Tongluren Culture','资深设计','Senior Designer',
  '参与深圳电子协会与兆邦基孵化器的品牌宣传和活动设计，负责赖茅、今世缘、珍酒、洋河及贵州大曲的酒类包装。',
  'Event and brand communication for an electronics association and a startup incubator, as well as packaging for Chinese spirits.'],
  ['2014.01 — 2016.08','深圳蜀山策划设计','Shenzhen Shushan Design','平面设计师','Graphic Designer',
  '为餐饮、医药与健康品牌设计线上宣传和线下物料，涉及巴蜀风川菜、福山生物、山东艾美科健等项目。',
  'Digital campaigns and printed collateral for hospitality, pharmaceutical and healthcare brands.']
];
let previousY=null;
let lang=0,filter='all',view='grid',current=null,idx=0,noticeTimer,focusOrigin;
const tr=(cn,en)=>lang?en:cn;
const archive=$('#catalog'),caseDlg=$('#case'),light=$('#light'),contact=$('#contact'),stage=$('.stage');
const inView=()=>projects.filter(p=>filter==='all'||p.category===filter||p.categories?.includes(filter));
const source=(id,small=false)=>((small&&Math.max(...dims[id])>1024)?'thumb/':'img/')+id+'.webp';
const labels=$$('[data-en]');
labels.forEach(el=>el.dataset.cn=el.textContent);

function localize(){
  document.documentElement.lang=tr('zh-CN','en');
  document.title=tr('李荣康 Rongkang Li — 设计作品集','Rongkang Li — Design Portfolio');
  $('.language span').textContent=tr('EN','中');
  $('.language').setAttribute('aria-label',tr('Switch to English','切换至中文'));
  $('nav').setAttribute('aria-label',tr('导航','Navigation'));
  $('.filters').setAttribute('aria-label',tr('作品分类','Categories'));
  light.setAttribute('aria-label',tr('大图预览','Image viewer'));
  labels.forEach(el=>el.textContent=tr(el.dataset.cn,el.dataset.en));
  $$('[data-en-label]').forEach(el=>{el.title=tr(el.dataset.zh,el.dataset.enLabel);el.setAttribute('aria-label',el.title)});
  $('#jobs').innerHTML=jobs.map((job,i)=>'<details'+(i?'':' open')+'><summary><span>'+job[0]+(i?'':tr(' — 至今',' — Present'))+'</span><b>'+job[1+lang]+'</b><small>'+job[3+lang]+'</small></summary><p>'+job[5+lang]+'</p></details>').join('');
  $('.filters').innerHTML=Object.entries(categories).map(([k,v])=>'<button data-tab="'+k+'">'+v[lang]+'</button>').join('');
  draw();
  document.dispatchEvent(new Event('languagechange'));
}
function cover(p,priority){
  const ids=[p.cover].flat();
  const klass=(ids.length>1?' spread':'')+' '+p.id+' '+(p.tone.startsWith('#')?'':p.tone);
  return '<span class="cover'+klass+'" style="--tone:'+(p.tone.startsWith('#')?p.tone:'#1a1b1d')+'"><span>'+ids.map(id=>'<img alt="" '+(priority?'loading="eager"':'loading="lazy" decoding="async"')+' src="'+source(id,true)+'">').join('')+'</span></span>';
}
function revealArchive(){
  const arch=$('#works');
  if(arch.getBoundingClientRect().top>innerHeight*.30)arch.scrollIntoView({block:'start'});
}
function draw(animate=false){
  $$('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===filter));
  $$('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===view));
  const ps=inView();
  $('#total').textContent=ps.length+tr(' 组作品',' projects');
  archive.className='catalog '+view;
  archive.innerHTML=ps.map((p,i)=>'<a href="#work/'+p.id+'" class="tile'+(animate?' reveal':'')+'" data-work="'+p.id+'">'+cover(p,i<3)+'<span class="caption"><b>'+p.names[lang]+'</b><small>'+(p.label||categories[p.category])[lang]+'</small><small class="quantity">'+p.images.length+tr(' 张',' images')+'</small></span></a>').join('');
  preparePreviews(ps);
}
$('.filters').onclick=e=>{
  const tab=e.target.closest('[data-tab]');if(!tab||filter===tab.dataset.tab)return;
  filter=tab.dataset.tab;draw(true);revealArchive();
};
$('.layout').onclick=e=>{
  const mode=e.target.closest('[data-mode]');if(!mode||view===mode.dataset.mode)return;
  view=mode.dataset.mode;draw(true);revealArchive();
};
$('.language').onclick=()=>{lang=1-lang;localize()};
// Column spans keep campaigns together at their native aspect ratios.
const spans={
  hehongshen:[12,6,6,6,6,12], vino:[12,6,6,12,3,3,3,3],
  'catl-zero':[12,6,6,12],seaview:Array(12).fill(6),cie:Array(8).fill(3),
  thailand:[12,4,4,4,4,4,4],hangcheng:[12,6,6,6,6,4,8],
  'state-grid':[12,12,5,7,3,3,3,3,6,6],ocp:[12,6,6],'marks-culture':Array(9).fill(4),
  'tour-show':[12,6,6,12,12,12],taikan:[5,7,6,6],
  'catl-ecosystem':[6,6,6,6],jeju:[12,6,6],'tech-marks':[4,4,4,8,4,6,6,4,4,4],
  mountains:Array(8).fill(6),shangshu:[3,3,3,3,5,7,6,6,6,6,12],
  southern:Array(12).fill(3),'group-manual':Array(8).fill(6),
  'corporate-space':[12,6,6,12,6,6,12],'catl-recharge':[12,6,6,12],zhaoyin:[3,4,5,6,6],
  web3:[12,6,6],'brand-applications':[12,6,6,6,6],iflytek:[12,12,6,6],opening:[12,6,6,12,12],
  commerce:[3,3,3,3],museum:[6,6,6,6],cards:[6,6,6,6],health:[6,6,6,6],
  'finance-banners':[12,12,12,12,6,6],film:[6,6],electronics:[6,6,6,6],
  'roll-up':[4,4,4],features:[6,6,6,6],foldouts:[6,6,4,8,6,6]
};
function frame(p,id,i){
  const [w,h]=dims[id],r=w/h;
  const cols=spans[p.id][i];
  let cl=r<.7?' narrow':'';
  if(p.id==='features')cl+=' long';
  if([4,5,6,7].includes(id))cl+=' phone';
  if(p.id==='marks-culture'||p.id==='tech-marks')cl+=' logo';
  if([239,129,236,164,226].includes(id))cl+=' solo';
  if([8,134,135,136].includes(id))cl+=' on-dark';
  const title=(p.captions?.[i][lang]||p.names[lang])+' · '+(i+1)+' / '+p.images.length;
  let cap=w<900&&r>.7?'max(38vh, '+Math.round(h*1.2)+'px)':'none';
  const button='<button class="artframe'+cl+'" style="--cols:'+cols+';--cap:'+cap+'" data-idx="'+i+'" aria-label="'+tr('放大查看 ','Enlarge ')+title+'"><img alt="'+title+'" width="'+w+'" height="'+h+'" src="'+source(id)+'" loading="'+(i<3?'eager':'lazy')+'" decoding="async"></button>';
  if(!p.captions)return button;
  return '<figure class="plate'+cl+'" style="--cols:'+cols+'">'+button+'<figcaption><span>'+String(i+1).padStart(2,'0')+'</span>'+p.captions[i][lang]+'</figcaption></figure>';
}
const jumps=$('.jumps');
let sections=[];
function updateSection(){
  if(!sections.length)return;
  const threshold=$('.casebar').offsetHeight+caseDlg.clientHeight*.22;
  let active=0;
  sections.forEach(({item},i)=>{if(item.getBoundingClientRect().top<threshold)active=i});
  if(caseDlg.scrollTop+caseDlg.clientHeight>=caseDlg.scrollHeight-3)active=sections.length-1;
  sections.forEach(({link},i)=>link.setAttribute('aria-current',i===active?'location':'false'));
}
caseDlg.addEventListener('scroll',updateSection,{passive:true});
function galleryContents(p){
  const slides=p.images.map((id,i)=>frame(p,id,i));
  if(p.id!=='state-grid')return slides.join('');
  // Native image ratios set the widths of adjacent prints.
  const strip=(from,to,name)=>{
    const ratios=p.images.slice(from,to).map(id=>dims[id][0]/dims[id][1]+'fr');
    const segment=(a,b)=>'<div class="print-pair" style="--pair:'+ratios.slice(a,b).join(' ')+'">'+slides.slice(from+a,from+b).join('')+'</div>';
    const items=name==='posters'?segment(0,2)+segment(2,4):slides.slice(from,to).join('');
    return '<div class="print-strip '+name+'" style="--ratios:'+ratios.join(' ')+'">'+items+'</div>';
  };
  return slides.slice(0,2).join('')+strip(2,4,'walls')+strip(4,8,'posters')+slides.slice(8).join('');
}
function openCase(p){
  current=p;
  const ps=inView(), next=ps[(ps.indexOf(p)+1)%ps.length];
  document.title=p.names[lang]+' — Rongkang Li';
  const article=$('article',caseDlg);
  article.innerHTML='<div class="overline">'+(p.label||categories[p.category])[lang]+'<span>'+p.images.length+tr(' 张',' images')+'</span></div><h2 id="case-title">'+p.names[lang]+'</h2><p class="notes">'+p.notes[lang]+'</p><div class="gallery">'+galleryContents(p)+'</div><div class="caseend"><button data-back>'+tr('返回作品集','Back to work')+'</button><a data-work="'+next.id+'" href="#work/'+next.id+'"><small>'+tr('下一个项目','Next project')+'</small>'+next.names[lang]+'</a></div>';
  jumps.replaceChildren();
  sections=(p.sections||[]).map(([start,cn,en])=>{
    const item=$('[data-idx="'+start+'"]',article).closest('.plate');
    const link=document.createElement('button');
    link.textContent=tr(cn,en);
    link.onclick=()=>caseDlg.scrollTo({
      top:caseDlg.scrollTop+item.getBoundingClientRect().top-$('.casebar').offsetHeight-22,
      behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'
    });
    jumps.append(link);
    return {item,link};
  });
  if(!caseDlg.open)caseDlg.showModal();
  caseDlg.scrollTop=0;updateSection();
  $('#back').focus({preventScroll:true});
}
function closeCase(){
  if(history.state?.project){history.back();return}
  history.replaceState(null,'','#works');
  syncRoute();$('#works').scrollIntoView({behavior:'instant'});
}
function syncRoute(){
  const id=location.hash.startsWith('#work/')?location.hash.split('/')[1]:'';
  const p=projects.find(p=>p.id===id);
  if(light.open)light.close();
  if(contact.open)contact.close();
  if(p){if(!caseDlg.open&&history.state?.project&&previousY===null)previousY=scrollY;openCase(p)}
  else if(caseDlg.open){
    caseDlg.close();current=null;
    document.title=tr('李荣康 Rongkang Li — 设计作品集','Rongkang Li — Design Portfolio');
    focusOrigin?.focus({preventScroll:true});if(previousY!==null){window.scrollTo({top:previousY,behavior:"instant"});previousY=null}
  }
}
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-work]');
  if(a&&!e.metaKey&&!e.shiftKey&&!e.ctrlKey&&!e.altKey){
    e.preventDefault();
    if(!caseDlg.open){focusOrigin=a;previousY=scrollY;history.pushState({project:true},'',a.getAttribute('href'))}
    else history.replaceState(history.state,'',a.getAttribute('href'));
    syncRoute();
  }
});
$('#back').onclick=closeCase;
caseDlg.addEventListener('cancel',e=>{e.preventDefault();closeCase()});
$('article').onclick=e=>{
  const f=e.target.closest('[data-idx]');
  if(f){light.showModal();showImage(+f.dataset.idx)}
  if(e.target.closest('[data-back]'))closeCase();
};
addEventListener('hashchange',syncRoute);
function showImage(number){
  const n=current.images.length;idx=(number+n)%n;
  setZoom(false);
  const id=current.images[idx], img=$('img',stage);
  const label=current.captions?.[idx][lang]||current.names[lang];
  img.src=source(id);img.alt=label+' · '+(idx+1);
  $('.lightname').textContent=label;
  $('.counter').textContent=String(idx+1).padStart(2,'0')+' / '+String(n).padStart(2,'0');
  stage.scrollTop=stage.scrollLeft=0;
  if(!current.captions&&dims[id][1]/dims[id][0]>2.5)setZoom(true);
  (new Image()).src=source(current.images[(idx+1)%n]);
}
function setZoom(zoom,evt){
  const img=$('img',stage),pos=img.getBoundingClientRect();
  const x=evt?(evt.clientX-pos.left)/pos.width:.5;
  const y=evt?(evt.clientY-pos.top)/pos.height:(pos.width>pos.height?.5:0);
  light.classList.toggle('zoomed',zoom);
  $('#zoom use').setAttribute('href',zoom?'#ic-minimize':'#ic-zoom');
  if(!zoom){img.style.width='';return}
  const [w,h]=dims[current.images[idx]],r=w/h;
  const width=r<.5&&!current.captions?Math.min(stage.clientWidth,Math.max(w,720)):Math.max(pos.width*1.9,Math.min(w,3000));
  img.style.width=Math.round(width)+'px';
  stage.scrollLeft=width*x-stage.clientWidth/2;
  stage.scrollTop=width/r*y-stage.clientHeight/2;
}
let gesture,justSwiped=false;
stage.addEventListener('touchstart',e=>{
  gesture=e.touches.length===1?e.touches[0]:null;justSwiped=false
},{passive:true});
stage.addEventListener('touchend',e=>{
  if(!gesture||light.classList.contains('zoomed'))return;
  const dx=e.changedTouches[0].clientX-gesture.clientX,dy=e.changedTouches[0].clientY-gesture.clientY;
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3){showImage(idx+(dx<0?1:-1));justSwiped=true}
  gesture=null;
},{passive:true});
let drag=null,hasDragged=false;
stage.addEventListener('pointerdown',e=>{
  hasDragged=false;
  if(e.pointerType==='mouse'&&light.classList.contains('zoomed')){
    drag=[e.clientX+stage.scrollLeft,e.clientY+stage.scrollTop,e.clientX,e.clientY];
    e.target.setPointerCapture(e.pointerId);
  }
});
stage.addEventListener('pointermove',e=>{
  if(!drag)return;
  if(Math.hypot(drag[2]-e.clientX,drag[3]-e.clientY)>4){
    hasDragged=true;stage.scrollLeft=drag[0]-e.clientX;stage.scrollTop=drag[1]-e.clientY;
  }
});
stage.onpointerup=stage.onpointercancel=()=>drag=null;
$('img',stage).draggable=false;
stage.onclick=e=>{
  if(hasDragged||justSwiped){hasDragged=justSwiped=false;return}
  if(e.target===stage)light.close();else setZoom(!light.classList.contains('zoomed'),e)
};
$('#zoom').onclick=()=>setZoom(!light.classList.contains('zoomed'));
$('#exitlight').onclick=()=>light.close();
$('#next').onclick=()=>showImage(idx+1);
$('#prev').onclick=()=>showImage(idx-1);
light.onkeydown=e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();showImage(idx+(e.key==='ArrowRight'?1:-1))}
  if(['+','=','-','0'].includes(e.key)){e.preventDefault();setZoom('=+'.includes(e.key))}
};
async function copy(value){
  let ok=false;
  try{await navigator.clipboard.writeText(value);ok=true}catch{
    const t=document.createElement('textarea');t.value=value;t.style.cssText='position:fixed;left:0;top:0;opacity:0';
    ($('dialog[open]')||document.body).append(t);t.select();
    try{ok=document.execCommand('copy')}catch{}t.remove();
  }
  const toast=$('#toast');($('dialog[open]')||document.body).append(toast);
  toast.textContent=ok?tr('已复制到剪贴板','Copied to clipboard'):value;
  toast.classList.add('visible');clearTimeout(noticeTimer);
  noticeTimer=setTimeout(()=>toast.classList.remove('visible'),ok?2100:5000)
}
$('[data-share]').onclick=()=>copy(location.href);
const channels=[
  ['email','电子邮箱','Email','635596838@qq.com','mailto:635596838@qq.com'],
  ['phone','手机','Phone','134 1898 2951','tel:+8613418982951'],
  ['wechat','微信','WeChat','134 1898 2951','']
];
function showContact(key){
  const order=channels.slice().sort((a,b)=>Number(b[0]===key)-Number(a[0]===key));
  $('#methods').innerHTML=order.map(([id,zh,en,val,url])=>{
    const title=tr(zh,en);
    return '<div class="method '+(key===id?'active':'')+'">'+icon(id)+'<div><span>'+title+'</span>'+(url?'<a href="'+url+'">'+val+'</a>':val)+'</div><button aria-label="'+tr('复制','Copy ')+title+'" data-copy="'+val.replaceAll(' ','')+'">'+icon('copy')+'</button></div>'
  }).join('');
  contact.showModal();contact.scrollTop=0;
}
$$('[data-contact]').forEach(b=>b.onclick=()=>showContact(b.dataset.contact));
$('#methods').onclick=e=>{const c=e.target.closest('[data-copy]');if(c)copy(c.dataset.copy)};
$('#exitcontact').onclick=()=>contact.close();
contact.onclick=e=>{
  if(e.target!==contact)return;
  const r=contact.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)contact.close()
};
const navLinks=$$('nav a');
function activeSection(){
  document.body.classList.toggle('scrolled',scrollY>15);
  const offset=Math.min(innerHeight*.32,250);
  const active=$('#about').getBoundingClientRect().top<=offset?2:$('#works').getBoundingClientRect().top<=offset?1:0;
  navLinks.forEach((a,i)=>{if(active===i)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
}
addEventListener('scroll',activeSection,{passive:true});addEventListener('resize',activeSection);
localize();syncRoute();activeSection();

// Preview frames are fetched only when a visitor explores a cover.
function preparePreviews(items){
  const quiet=window.matchMedia('(prefers-reduced-motion: reduce)');
  $$('.tile',archive).forEach((tile,i)=>{
    const p=items[i],box=$('.cover',tile);
    const count=p.preview.length+1;
    if(count<=1)return;
    const meter=document.createElement('i');
    meter.className='scrub';meter.ariaHidden='true';
    meter.innerHTML='<i></i>'.repeat(count);
    box.append(meter);
    meter.firstChild.classList.add('on');
    let layers=[],at=0,startX=0,startY=0,swiping=false,blockUntil=0;
    function warm(){
      if(layers.length)return;
      layers=p.preview.map(set=>{
        const face=document.createElement('i');
        face.className='peek'+(Array.isArray(set)?' triptych':'');
        if(p.tone==='paper'||p.tone==='mark')face.classList.add('inset');
        const imgs=[set].flat().map(id=>{
          const el=new Image();el.alt='';el.draggable=false;el.src=source(id,true);
          face.append(el);return el;
        });
        Promise.all(imgs.map(el=>el.decode())).then(()=>face.classList.add('loaded')).catch(()=>{});
        box.insertBefore(face,meter);
        return face;
      });
    }
    function show(n){
      if(n===at)return;
      if(n)warm();
      meter.children[at].classList.remove('on');
      layers[at-1]?.classList.remove('on');
      at=(n+count)%count;
      meter.children[at].classList.add('on');
      layers[at-1]?.classList.add('on');
    }
    box.addEventListener('pointerenter',e=>{
      if(e.pointerType==='mouse'){warm();box.classList.add('explore')}
    });
    box.addEventListener('pointermove',e=>{
      if(e.pointerType!=='mouse')return;
      const r=box.getBoundingClientRect();
      const x=Math.min(.999,Math.max(0,(e.clientX-r.left)/r.width)),y=(e.clientY-r.top)/r.height;
      if(!quiet.matches&&view==='grid'){
        box.style.setProperty('--pitch',((.5-y)*6).toFixed(2)+'deg');
        box.style.setProperty('--turn',((x-.5)*7).toFixed(2)+'deg');
        box.style.setProperty('--shine',x*100+'%');
      }
      show(Math.floor(x*count));
    });
    box.addEventListener('pointerleave',e=>{
      if(e.pointerType!=='mouse')return;
      show(0);box.classList.remove('explore');
    });
    box.addEventListener('touchstart',e=>{
      swiping=e.touches.length===1;blockUntil=0;
      if(swiping){startX=e.touches[0].clientX;startY=e.touches[0].clientY}
    },{passive:true});
    box.addEventListener('touchcancel',()=>{swiping=false},{passive:true});
    box.addEventListener('touchend',e=>{
      if(!swiping)return;
      swiping=false;
      const dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;
      if(Math.abs(dx)>25&&Math.abs(dx)>Math.abs(dy)*1.25){
        show(at+(dx<0?1:-1));blockUntil=performance.now()+400;
      }
    },{passive:true});
    tile.addEventListener('click',e=>{
      if(e.detail&&performance.now()<blockUntil){e.preventDefault();e.stopPropagation()}
    });
    tile.addEventListener('keydown',e=>{
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        e.preventDefault();show(at+(e.key==='ArrowRight'?1:-1));
      }
    });
    tile.addEventListener('blur',()=>show(0));
  });
}
