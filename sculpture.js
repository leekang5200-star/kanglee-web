(() => {
  'use strict';
  const holder=document.querySelector('.shape'),canvas=holder.querySelector('canvas'),toggle=document.querySelector('.motion');
  const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
  const hero=document.querySelector('.hero'),art=hero.querySelector('.art'),hit=hero.querySelector('.sculpt');
  const buttons=Array.from(hero.querySelectorAll('[data-form]')),img=holder.querySelector('img');
  const orbit=hero.querySelector('.orbit').getContext('2d'),dust=hero.querySelector('.dust').getContext('2d');
  let paused=preference.matches,visible=true,x=0,y=0,targetX=0,targetY=0,t=0,last=0,raf=0,draw=null;
  let active=0,requested=0,drag=null,blockClick=false,spinX=0,spinY=0,speed=0,energy=0;
  let changing=null,hover=false,near=0,scroll=0,request=0;
  const forms=[
    {asset:'knot',ax:.58,ay:.2,az:.36,ph:1,rad:.935,rib:.68,zoom:9.87,ridges:104,light:2.05},
    {asset:'infinity',ax:-.34,ay:.15,az:-.26,ph:1.2,rad:1.26,rib:.56,zoom:9.35,ridges:110,light:2.35},
    {asset:'ribbon',ax:-.53,ay:.26,az:-.33,ph:.5,rad:1.5,rib:.4,zoom:9.8,ridges:90,light:2.45}
  ];
  const clamp=(v,min=-1,max=1)=>Math.min(max,Math.max(min,v));
  // The surface, metallic render and transition particles use the same parametric curves.
  const sub=(a,b)=>a.map((v,i)=>v-b[i]);
  const unit=v=>{const l=Math.hypot(...v)||1;return v.map(c=>c/l)};
  const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
  const cos=Math.cos,sin=Math.sin,TAU=Math.PI*2;
  function center(t,id){
    if(id===1)return [2.8*cos(t),1.31*sin(2*t),1.5*sin(t)];
    if(id===2)return [2.35*cos(t),1.88*sin(t),1.2*sin(2*t)];
    return [sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),-1.12*sin(3*t)];
  }
  function basis(t,id){
    const {ph,rad,rib}=forms[id];
    const c=center(t,id),T=unit(sub(center(t+.00001,id),center(t-.00001,id))),N=unit(cross(T,[0,0,1])),B=cross(N,T);
    const a=t*2+ph,r=rad*(1+.13*cos(3*t-.5));
    return (u)=>c.map((v,i)=>v+r*(N[i]*(cos(u)*cos(a)-rib*sin(u)*sin(a))+B[i]*(cos(u)*sin(a)+rib*sin(u)*cos(a))));
  }
  function renderer(){
    const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'low-power',preserveDrawingBuffer:false});
    if(!gl)return null;
    const program=gl.createProgram();
    function shader(type,body){
      const s=gl.createShader(type);gl.shaderSource(s,'#version 300 es\n'+body);gl.compileShader(s);
      if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
      gl.attachShader(program,s);
    }
    shader(gl.VERTEX_SHADER,`
    precision highp float;
    in vec3 pos,normal,tangent;
    in float stripe;
    uniform vec3 spin;
    uniform float zoom;
    out float band;
    out vec3 N,T,P;
    vec3 orient(vec3 a){
      vec3 c=cos(spin),s=sin(spin);
      a.xz=mat2(c.y,s.y,-s.y,c.y)*a.xz;
      a.yz=mat2(c.x,s.x,-s.x,c.x)*a.yz;
      a.xy=mat2(c.z,s.z,-s.z,c.z)*a.xy;
      return a;
    }
    void main(){
      P=orient(pos); N=orient(normal); T=orient(tangent);band=stripe;
      gl_Position=vec4(P*vec3(2./zoom,-2.6666667/zoom,-.125),1.);
    }`);
    shader(gl.FRAGMENT_SHADER,`
    precision highp float;
    in vec3 N,T,P;
    in float band;
    out vec4 color;
    uniform float power;
    float sq(float a){return a*a;}
    float gauss(float x,float w){return exp(-w*x*x);}
    void main(){
      vec3 n=normalize(N),t=normalize(T);
      vec3 l1=normalize(vec3(.47,-.79,.43)),l2=normalize(vec3(-.9,.22,.35)),l3=normalize(vec3(-.55,-.63,.46));
      vec3 r=n*2.*n.z-vec3(0,0,1);
      float f=abs(n.z),rim=pow(max(0.,1.-f),6.);
      float s=.13+.66*gauss(dot(r,l1),2.8)+1.5*gauss(dot(r,l1)+.045,72.)+.92*gauss(dot(r,l3)+.78,24.)+.5*gauss(dot(r,l2)+.33,44.)+.4*pow(max(0.,1.-f),4.);
      float d=.14+.95*gauss(dot(t,l3),3.1)+1.5*gauss(dot(t,l1),18.)+.76*gauss(dot(t,l2)+.04,26.);
      float shade=.23+.77*clamp(.5+.26*P.z-.08*P.y+.1*P.x,0.,1.);
      float value=power*shade*(s*.68*d+.04)+.036;
      float offset=fract(band)-.5;
      float cut=.05+.95*sq(sq(cos(offset*3.14159265)));
      float edge=gauss(offset+.08,144.);
      float brightness=value*(cut*(.7+rim*.89)+edge*.5+rim*.14);
      vec3 col=1.-exp(-brightness*vec3(1.44,1.02,.63));
      vec3 average=(1.-exp(-value*vec3(1.44,1.02,.63)*(.36+.54*rim)))*.88;
      color=vec4(mix(col,average,smoothstep(.2,.63,fwidth(band))),1);
    }`);
    gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Shader link');
    gl.useProgram(program);
    function model(id){
      if(forms[id].model)return forms[id].model;
      const rows=320,cols=forms[id].ridges,V=new Float32Array((rows+1)*(cols+1)*10),I=new Uint16Array(rows*cols*6);
      let k=0,l=0;
      for(let j=0;j<=rows;j++){
        const time=TAU*j/rows,curve=basis(time,id),ahead=basis(time+.0001,id);
        for(let i=0;i<=cols;i++){
          const u=TAU*i/cols,p=curve(u),tv=unit(sub(ahead(u),p)),n=unit(cross(sub(curve(u+.0001),p),tv));
          V.set(p,k);V.set(n,k+3);V.set(tv,k+6);V[k+9]=i;k+=10;
          if(j<rows&&i<cols){
            const a=j*(cols+1)+i,b=a+cols+1;
            I[l++]=a;I[l++]=b;I[l++]=b+1;I[l++]=a;I[l++]=b+1;I[l++]=a+1;
          }
        }
      }
      const vao=gl.createVertexArray();gl.bindVertexArray(vao);
      const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,V,gl.STATIC_DRAW);
      ['pos','normal','tangent','stripe'].forEach((name,index)=>{
        const loc=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,index===3?1:3,gl.FLOAT,false,40,index*12);
      });
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,I,gl.STATIC_DRAW);
      gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,1);
      return forms[id].model={vao,size:I.length};
    }
    const spin=gl.getUniformLocation(program,'spin'),zoom=gl.getUniformLocation(program,'zoom'),power=gl.getUniformLocation(program,'power');
    return (a,b,c,scale)=>{
      const object=model(active);
      gl.bindVertexArray(object.vao);
      const W=Math.min(1536,Math.round(holder.clientWidth*Math.max(1.55,devicePixelRatio)));
      if(W!==canvas.width){canvas.width=W;canvas.height=Math.round(W*.75);gl.viewport(0,0,W,canvas.height)}
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.uniform3f(spin,a,b,c);
      gl.uniform1f(zoom,forms[active].zoom/scale);
      gl.uniform1f(power,forms[active].light);
      gl.drawElements(gl.TRIANGLES,object.size,gl.UNSIGNED_SHORT,0);
    };
  }

  // Canvas layers stay active on devices without WebGL.
  const motes=Array.from({length:176},()=>[Math.random()*TAU, Math.random(), Math.random()]);
  let width=0;
  function resize(){
    width=art.clientWidth;
    for(const ctx of [orbit,dust]){
      const ratio=Math.min(2,devicePixelRatio),w=ctx.canvas.clientWidth,h=ctx.canvas.clientHeight;
      ctx.canvas.width=Math.round(w*ratio);ctx.canvas.height=Math.round(h*ratio);
      ctx.setTransform(ratio,0,0,ratio,w/2*ratio,h/2*ratio);
    }
    wake();
  }
  function halo(w,intensity,turn){
    const o=orbit;
    o.clearRect(-w,-w,w*2,w*2);
    o.save();
    o.rotate(-.38+y*.22+turn*.12);
    const intensity2=near*.35+intensity;
    const rx=w*.481,ry=w*(.22+x*.035+intensity*.03);
    const gold=o.createLinearGradient(-rx,0,rx,0);
    gold.addColorStop(0,'#f6ca8485');gold.addColorStop(.24,'#bf895624');
    gold.addColorStop(.65,'#c3905808');gold.addColorStop(1,'#ffd09c7a');
    o.lineWidth=.78;o.strokeStyle=gold;
    o.globalAlpha=.6+intensity2*.28;
    o.beginPath();o.ellipse(0,0,rx,ry,0,0,TAU);o.stroke();
    o.fillStyle='#ffda9b';
    for(const [phase,v,r] of motes){
      const a=phase+t*(.024+r*.065)+turn*.07;
      const s=(.42+v*.64)*(1+intensity*.1);
      const X=rx*s*cos(a),Y=(ry+v*w*.087)*sin(a)*s;
      const z=(.7+r*1.05)*(w<410?.8:1);
      o.globalAlpha=clamp((.29+.25*sin(t*r*1.7+phase))*(.65+intensity2),0,.9);
      o.fillRect(X,Y,z,z);
    }
    for(let i=0;i<3;i++){
      const a=t*(.19+i*.02)+i*TAU/3+.22+turn*.24;
      const X=rx*cos(a),Y=ry*sin(a);
      const glow=o.createRadialGradient(X,Y,0,X,Y,13);
      glow.addColorStop(0,'#fff7dc');glow.addColorStop(.13,'#ffdb99b0');glow.addColorStop(1,'#ffb04800');
      o.globalAlpha=.77;o.fillStyle=glow;o.fillRect(X-13,Y-13,26,26);
      o.globalAlpha=1;o.fillStyle='#ffe7b7';o.beginPath();o.arc(X,Y,i?1.25:1.95,0,TAU);o.fill();
    }
    o.restore();
  }
  function particles(id){
    if(forms[id].cloud)return forms[id].cloud;
    const cloud=[];
    for(let j=0;j<236;j++){
      const ring=basis(TAU*j/236,id);
      for(let k=0;k<32;k++){
        const u=TAU*(k+Math.random()*.22)/32;
        cloud.push([...ring(u),Math.random(),Math.random()-.5]);
      }
    }
    return forms[id].cloud=cloud;
  }
  function glints(w,ax,ay,az,scale,amount,burst){
    const c=dust;
    c.clearRect(-w,-w,2*w,2*w);
    if(amount<.025)return;
    const cx=cos(ax),sx=sin(ax),cy=cos(ay),sy=sin(ay),cz=cos(az),sz=sin(az);
    c.fillStyle='#ffdb99';
    const points=particles(active),zoom=w*scale/forms[active].zoom;
    for(let i=0;i<points.length;i++){
      const [px,py,pz,r,v]=points[i];
      if(r>amount)continue;
      const vx=cy*px-sy*pz,vz=sy*px+cy*pz,vy=cx*py-sx*vz,z=sx*py+cx*vz;
      const offset=burst*burst*v;
      const X=(cz*vx-sz*vy)*zoom+(px-py)*offset*w*.084;
      const Y=(sz*vx+cz*vy)*zoom+(py+pz)*offset*w*.08;
      const size=(.68+1.35*r*r)*(w<430?.78:1);
      c.globalAlpha=clamp((.55+.14*z)*(.78+.22*sin(2*t+px*7+r*91))*Math.min(1,amount*3),0,.91);
      c.fillRect(X,Y,size,size);
    }
    c.globalAlpha=1;
  }
  function activate(id){
    active=id;
    img.src='assets/'+forms[id].asset+'.webp';
    spinX=spinY=speed=0;
  }
  async function switchForm(id){
    requested=id;
    hero.classList.add('engaged');
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===id));
    const ticket=++request;
    const target=new Image();target.src='assets/'+forms[id].asset+'.webp';
    try{await target.decode()}catch{}
    if(ticket!==request)return;
    changing=null;
    if(paused||active===id)activate(id);
    else{changing={start:performance.now(),id};particles(active);particles(id)}
    wake();
  }
  function frame(now){
    raf=0;
    if(!visible||document.hidden||!width||document.querySelector('dialog[open]'))return;
    const delta=now-last;
    if(!paused&&!drag&&!changing&&energy<.03&&delta<31){wake();return}
    const dt=Math.min(delta/1000,.05);last=now;
    if(!paused){
      t+=dt;
      x+=(targetX-x)*Math.min(1,dt*6);y+=(targetY-y)*Math.min(1,dt*6);
      near+=((hover?1:0)-near)*Math.min(1,dt*8);
      scroll+=(clamp(scrollY/hero.offsetHeight,0,1)-scroll)*Math.min(1,dt*8);
      if(!drag){
        spinY+=speed*dt;speed*=Math.exp(-dt*4.2);
        energy*=Math.exp(-dt*2.85);
      }
    }
    let bloom=0,turn=0;
    if(changing){
      const p=clamp((now-changing.start)/900,0,1);
      bloom=sin(p*Math.PI)**2;
      if(p>=.5&&active!==changing.id)activate(changing.id);
      turn=(p<.5?1:-1)*bloom;
      if(p>=1)changing=null;
    }
    const f=forms[active],a=f.ax+.079*sin(t*.38)-.19*y+spinX;
    const b=f.ay+.16*sin(t*.26)+.27*x+spinY;
    const c=f.az+.095*sin(t*.33)+.07*x+.35*scroll;
    let scale=(1+near*.025-bloom*.28-scroll*.07);
    if(draw){
      // Keep every orientation inside the view, including the long infinity loop.
      const Y=b+turn*1.3,Z=c+turn*.35;
      const nx=sin(Z)*cos(Y)-cos(Z)*sin(a)*sin(Y),ny=cos(Z)*cos(a);
      const nz=-sin(Z)*sin(Y)-cos(Z)*sin(a)*cos(Y);
      if(!f.hull){
        f.hull=[];
        for(let j=0;j<80;j++){
          const slice=basis(j*TAU/80,active);
          for(let i=0;i<12;i++)f.hull.push(slice(i*TAU/12));
        }
      }
      let edge=0;
      for(const v of f.hull)edge=Math.max(edge,Math.abs(nx*v[0]+ny*v[1]+nz*v[2]));
      scale=Math.min(scale,f.zoom*.356/edge);
    }
    const intensity=Math.max(bloom,energy);
    halo(width,intensity,spinY+turn*1.8);
    holder.style.opacity=String((1-bloom*.97)*(1-energy*(draw ? .34 : .82)));
    if(draw){
      draw(a,b+turn*1.3,c+turn*.35,scale);
      holder.classList.add('ready');
    }else{
      const az=c-f.az+spinY*.65+turn*.72;
      const tiltX=sin(a-f.ax)*.33,tiltY=sin(b-f.ay)*.29;
      const shrink=scale/(1+.15*Math.abs(sin(az)));
      holder.style.transform='perspective(950px) translate3d('+(x*7)+'px,'+(y*5-sin(t*.65)*5)+'px,0) rotateX('+tiltX+'rad) rotateY('+tiltY+'rad) rotateZ('+az+'rad) scale('+shrink+')';
    }
    glints(width,a,b+turn*1.3,c+turn*.35,scale,intensity,bloom);
    if(!paused||changing)wake();
  }
  function wake(){if(visible&&!document.hidden&&!raf)raf=requestAnimationFrame(frame)}
  function label(){
    toggle.title=document.documentElement.lang==='en'?(paused?'Play motion':'Pause motion'):(paused?'播放动效':'暂停动效');
    toggle.setAttribute('aria-label',toggle.title);toggle.querySelector('use').setAttribute('href',paused?'#ic-play':'#ic-pause');
  }
  function setPaused(value){
    paused=value;
    if(paused){
      speed=energy=0;
      if(changing){activate(changing.id);changing=null}
    }
    label();wake();
  }
  buttons.forEach((b,i)=>b.addEventListener('click',()=>switchForm(i)));
  toggle.onclick=()=>setPaused(!paused);
  hit.addEventListener('click',e=>{
    if(!blockClick||e.detail===0)switchForm((requested+1)%forms.length);
    blockClick=false;
  });
  hit.addEventListener('keydown',e=>{
    if(!['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(e.key))return;
    e.preventDefault();
    if(e.key==='ArrowLeft'||e.key==='ArrowRight')spinY+=e.key==='ArrowLeft'?-.45:.45;
    else spinX=clamp(spinX+(e.key==='ArrowUp'?-.25:.25),-1.3,1.3);
    if(!paused)energy=.55;
    wake();
  });
  hit.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    hit.setPointerCapture(e.pointerId);blockClick=false;
    drag={x:e.clientX,y:e.clientY,time:e.timeStamp,id:e.pointerId};speed=0;
  };
  hit.onpointermove=e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!blockClick&&Math.hypot(dx,dy)<5)return;
    hero.classList.add('engaged');blockClick=true;
    const step=dx*6.8/width;
    spinY+=step;spinX=clamp(spinX-dy*4.3/width,-1.25,1.25);
    speed=paused?0:clamp(step*1000/Math.max(e.timeStamp-drag.time,10),-6,6);
    if(!paused)energy=1;
    drag.x=e.clientX;drag.y=e.clientY;drag.time=e.timeStamp;
    wake();
  };
  hit.onlostpointercapture=hit.onpointerup=hit.onpointercancel=e=>{
    if(!drag||e.pointerId!==drag.id)return;
    if(e.timeStamp-drag.time>90||e.type==='pointercancel')speed=0;
    drag=null;
    spinY=spinY%(TAU*20);
    wake();
  };
  hit.onpointerenter=()=>hover=true;
  hit.onpointerleave=()=>hover=false;
  hero.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||drag||paused)return;
    const rect=art.getBoundingClientRect();
    targetX=clamp(2*(e.clientX-rect.left)/rect.width-1);
    targetY=clamp(2*(e.clientY-rect.top)/rect.height-1);
  });
  hero.addEventListener('pointerleave',()=>{targetX=targetY=0});
  hit.removeAttribute('title');
  document.addEventListener('languagechange',()=>{label();hit.removeAttribute('title')});
  document.addEventListener('visibilitychange',wake);
  document.querySelectorAll('dialog').forEach(d=>d.addEventListener('close',wake));
  preference.addEventListener('change',e=>setPaused(e.matches));
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake()}).observe(art);
  new ResizeObserver(resize).observe(art);
  canvas.addEventListener('webglcontextlost',()=>{holder.classList.remove('ready');draw=null;wake()});
  try{draw=renderer()}catch{draw=null}
  label();resize();
})();
