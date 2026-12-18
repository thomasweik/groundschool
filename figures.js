/* Figures: animated canvas explainers, interactive diagrams and static drawings.
   A card or post asks for one with  fig:{n:'airfoil'}.
   FIG.mount(el, opts, state): when a video is playing, the player writes values into `state`
   (for example state.a = angle of attack) and the figure reads them every frame.
   To add a figure, add FIG.name = function(el, o, ext){ ... return {destroy} } below. */
(function(){
'use strict';
var FIG={}, uid=0;
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var FONT='600 11px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

function colors(el){
  var s=getComputedStyle(el), g=function(n){return s.getPropertyValue(n).trim()};
  return {ink:g('--ink'),muted:g('--muted'),line:g('--fig-line')||g('--line'),accent:g('--tc')||g('--sea'),bad:g('--bad'),good:g('--good'),paper:g('--panel')||g('--shell'),warm:g('--sun')};
}
function canvas(el,h,draw,o){
  o=o||{};
  var c=document.createElement('canvas'); c.setAttribute('role','img'); c.setAttribute('aria-label',o.label||'Diagram');
  el.insertBefore(c,el.firstChild);
  var g=c.getContext('2d'), w=0, raf=0, vis=false, dead=false, t0=performance.now();
  function size(){
    var nw=Math.max(220,Math.round(el.clientWidth||320)); if(nw===w) return false; w=nw;
    var d=Math.min(window.devicePixelRatio||1,2); c.width=Math.round(w*d); c.height=Math.round(h*d); c.style.height=h+'px'; g.setTransform(d,0,0,d,0,0); return true;
  }
  function frame(now){
    if(dead) return;
    var t=reduce?(o.still==null?3:o.still):Math.max(0,(now-t0)/1000);
    g.clearRect(0,0,w,h); g.setLineDash([]); g.globalAlpha=1; g.lineWidth=1;
    draw(g,w,h,t,colors(el));
    if(vis&&o.anim&&!reduce) raf=requestAnimationFrame(frame);
  }
  function kick(){cancelAnimationFrame(raf); raf=requestAnimationFrame(frame)}
  size();
  var io=new IntersectionObserver(function(es){vis=es[es.length-1].isIntersecting; if(vis) kick()},{threshold:.1}); io.observe(c);
  var ro=new ResizeObserver(function(){if(size()) kick()}); ro.observe(el);
  kick();
  return {kick:kick,destroy:function(){dead=true;cancelAnimationFrame(raf);io.disconnect();ro.disconnect()}};
}
function slider(el,o,on){
  var id='fig-s'+(++uid), wrap=document.createElement('div'); wrap.className='fig-slider';
  wrap.innerHTML='<label for="'+id+'">'+o.label+'</label><input type="range" id="'+id+'" min="'+o.min+'" max="'+o.max+'" step="'+o.step+'" value="'+o.value+'"><output for="'+id+'"></output>';
  el.appendChild(wrap);
  var inp=wrap.querySelector('input'), out=wrap.querySelector('output');
  function upd(){var v=parseFloat(inp.value); out.textContent=o.fmt(v); on(v)}
  inp.addEventListener('input',upd); upd();
}
function pick(ext,key,fallback){return ext&&ext[key]!=null?ext[key]:fallback}
function sstep(a,b,x){var t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)}
function arrow(g,x1,y1,x2,y2,col,lw){
  var a=Math.atan2(y2-y1,x2-x1), s=7;
  g.save(); g.setLineDash([]); g.strokeStyle=col; g.fillStyle=col; g.lineWidth=lw||2;
  g.beginPath(); g.moveTo(x1,y1); g.lineTo(x2,y2); g.stroke();
  g.beginPath(); g.moveTo(x2,y2); g.lineTo(x2-s*Math.cos(a-.45),y2-s*Math.sin(a-.45)); g.lineTo(x2-s*Math.cos(a+.45),y2-s*Math.sin(a+.45)); g.closePath(); g.fill(); g.restore();
}
function text(g,s,x,y,col,align,font){g.font=font||FONT; g.fillStyle=col; var al=align||'left', w=g.canvas.clientWidth||0, tw=w?g.measureText(s).width:0;
  if(w&&tw<w-6&&!(g.getTransform&&g.getTransform().b)){if(al==='left') x=Math.max(3,Math.min(x,w-3-tw)); else if(al==='right') x=Math.min(w-3,Math.max(x,3+tw)); else x=Math.max(3+tw/2,Math.min(x,w-3-tw/2))}
  g.textAlign=al; g.fillText(s,x,y)}
function dot(g,x,y,r,col){g.fillStyle=col; g.beginPath(); g.arc(x,y,r,0,7); g.fill()}

/* ---------- wing, angle of attack, stall ---------- */
function CLof(a){return a<=15?0.11*a:Math.max(0.55,1.65-0.2*(a-15))}
FIG.airfoil=function(el,o,ext){
  var st={a:o.alpha==null?6:o.alpha};
  var h=canvas(el,o.h||236,function(g,w,hh,t,c){
    var a=pick(ext,'a',o.sweep?10-10*Math.cos(t*0.45):st.a), stalled=a>15.2, CL=CLof(a);
    var chord=w*0.34, cx=w*0.34, cy=hh*0.56, rad=a*Math.PI/180, hot=stalled?c.bad:c.accent;
    g.lineWidth=1.3; g.setLineDash([9,7]); g.lineDashOffset=-t*46;
    for(var i=0;i<9;i++){
      var d=(i-4+0.5)*hh*0.098, y0=cy+d, near=Math.exp(-Math.abs(d)/(chord*0.45)), upper=d<0;
      g.strokeStyle=Math.abs(i-3.5)<1?hot:c.muted; g.globalAlpha=Math.abs(i-3.5)<1?1:.6;
      g.beginPath();
      for(var x=0;x<=w;x+=5){
        var xi=(x-cx)/chord;
        var y=y0+(upper?-1:1)*chord*0.1*Math.exp(-xi*xi/0.17)*near;
        y-=chord*0.02*a*Math.exp(-Math.pow(xi+0.55,2)/0.12)*near;
        var down=chord*0.03*a*sstep(-0.3,0.9,xi)*near;
        if(stalled&&upper){var k=sstep(-0.15,0.45,xi)*near; y+=down*0.25-chord*0.012*(a-15)*k+Math.sin(x*0.12+t*7+i*1.9)*chord*0.045*k}
        else y+=down;
        if(x===0) g.moveTo(x,y); else g.lineTo(x,y);
      }
      g.stroke();
    }
    g.globalAlpha=1; g.setLineDash([]);
    g.save(); g.translate(cx,cy); g.rotate(rad); g.beginPath();
    var n=40,j,x1,yt,yc;
    for(j=0;j<=n;j++){x1=j/n; yt=0.8*(0.2969*Math.sqrt(x1)-0.126*x1-0.3516*x1*x1+0.2843*x1*x1*x1-0.1036*x1*x1*x1*x1); yc=0.12*x1*(1-x1); g.lineTo((x1-0.5)*chord,-(yc+yt)*chord)}
    for(j=n;j>=0;j--){x1=j/n; yt=0.8*(0.2969*Math.sqrt(x1)-0.126*x1-0.3516*x1*x1+0.2843*x1*x1*x1-0.1036*x1*x1*x1*x1); yc=0.12*x1*(1-x1); g.lineTo((x1-0.5)*chord,-(yc-yt)*chord)}
    g.closePath(); g.fillStyle=c.paper; g.fill(); g.strokeStyle=c.ink; g.lineWidth=2; g.stroke(); g.restore();
    var ax=cx-chord*0.12, ay=cy-chord*0.1;
    arrow(g,ax,ay,ax,ay-CL*hh*0.2,hot,2.5);
    g.fillStyle=c.paper; g.fillRect(ax+5,ay-CL*hh*0.2-1,28,14); text(g,'Lift',ax+8,ay-CL*hh*0.2+10,hot);
    var px=w*0.7, pw=w-px-14, py=16, ph=hh*0.34;
    g.strokeStyle=c.line; g.lineWidth=1; g.beginPath(); g.moveTo(px,py); g.lineTo(px,py+ph); g.lineTo(px+pw,py+ph); g.stroke();
    g.strokeStyle=c.muted; g.lineWidth=1.5; g.beginPath();
    for(var aa=0;aa<=20;aa+=.5){var X=px+aa/20*pw, Y=py+ph-CLof(aa)/1.8*ph; if(aa===0) g.moveTo(X,Y); else g.lineTo(X,Y)} g.stroke();
    dot(g,px+a/20*pw,py+ph-CL/1.8*ph,5,hot);
    text(g,'Angle '+a.toFixed(0)+'°',px+pw,py+ph+17,c.ink,'right');
    text(g,'Lift coeff. '+CL.toFixed(2),px+pw,py+ph+32,c.ink,'right');
    if(stalled) text(g,'STALL',px+pw,py+ph+48,c.bad,'right','700 12px -apple-system, sans-serif');
  },{anim:true,still:7,label:'Air flowing past a wing section. As the angle of attack rises, lift rises, until the flow separates and the wing stalls.'});
  if(!o.sweep&&!ext) slider(el,{label:'Angle of attack',min:0,max:20,step:1,value:st.a,fmt:function(v){return v+'°'}},function(v){st.a=v;h.kick()});
  return h;
};

/* ---------- Mach cone ---------- */
FIG.mach=function(el,o,ext){
  var st={M:o.M==null?0.6:o.M}, seq=[0.6,1,1.8];
  var h=canvas(el,o.h||236,function(g,w,hh,t,c){
    var M=pick(ext,'M',o.sweep?seq[Math.floor(t/4.5)%3]:st.M), a=30, sx=w*0.7, sy=hh*0.54, dt=0.42;
    g.save(); g.beginPath(); g.rect(0,26,w,hh-26); g.clip();
    g.strokeStyle=c.muted; g.lineWidth=1.2;
    for(var k=0;k<20;k++){var age=k*dt+(t%dt); g.globalAlpha=Math.max(0,1-age/8.2)*.9; g.beginPath(); g.arc(sx-M*a*age,sy,a*age,0,7); g.stroke()}
    g.globalAlpha=1;
    if(M>1.02){var mu=Math.asin(1/M), L=w; g.strokeStyle=c.accent; g.lineWidth=2.4; g.beginPath(); g.moveTo(sx-L*Math.cos(mu),sy-L*Math.sin(mu)); g.lineTo(sx,sy); g.lineTo(sx-L*Math.cos(mu),sy+L*Math.sin(mu)); g.stroke()}
    g.restore();
    g.fillStyle=c.ink; g.beginPath(); g.moveTo(sx+12,sy); g.lineTo(sx-8,sy-6); g.lineTo(sx-8,sy+6); g.closePath(); g.fill();
    text(g,'Mach '+M.toFixed(1),10,18,c.ink,'left','700 13px -apple-system, sans-serif');
    text(g,M>1.02?'Cone half-angle '+(Math.asin(1/M)*180/Math.PI).toFixed(0)+'°':(M>0.98?'Waves pile up at the nose':'Sound runs ahead'),w-10,18,M>1.02?c.accent:c.muted,'right');
  },{anim:true,still:12,label:'Sound waves from a moving aircraft. Above Mach 1 the waves fall behind and form a cone.'});
  if(!o.sweep&&!ext) slider(el,{label:'Speed',min:0.2,max:2.4,step:0.1,value:st.M,fmt:function(v){return 'Mach '+v.toFixed(1)}},function(v){st.M=v;h.kick()});
  return h;
};

/* ---------- Newton's cannon ---------- */
FIG.orbit=function(el,o,ext){
  var r0=1.25, vc=Math.sqrt(1/r0), cases=[[0.62,'Too slow. It falls back.'],[1,'Fast enough. It falls around the planet.'],[1.12,'Faster still. The circle becomes an ellipse.']];
  var paths=cases.map(function(cs){
    var x=0,y=-r0,vx=cs[0]*vc,vy=0,dt=0.004,pts=[],eps=vx*vx/2-1/r0,T=2*Math.PI*Math.pow(-1/(2*eps),1.5),n=Math.ceil(T/dt);
    for(var i=0;i<=n;i++){var r=Math.sqrt(x*x+y*y); if(r<1) break; if(i%4===0) pts.push([x,y]); var k=-1/(r*r*r); vx+=k*x*dt; vy+=k*y*dt; x+=vx*dt; y+=vy*dt}
    pts.push([x,y]); return pts;
  });
  return canvas(el,o.h||250,function(g,w,hh,t,c){
    var dur=5.6, ci=Math.round(pick(ext,'c',Math.floor(t/dur)%3)), f=Math.max(0,Math.min(1,pick(ext,'f',(t%dur)/(dur-1.2))*1.12)), P=paths[ci], R=hh*0.175, cx=w/2, cy=hh*0.44;
    g.fillStyle=c.line; g.strokeStyle=c.ink; g.lineWidth=1.5; g.beginPath(); g.arc(cx,cy,R,0,7); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(cx-5,cy-R+1); g.lineTo(cx,cy-R*r0+3); g.lineTo(cx+5,cy-R+1); g.stroke();
    var n=Math.max(1,Math.floor(f*(P.length-1)));
    g.strokeStyle=ci===0?c.bad:c.accent; g.lineWidth=2.4; g.beginPath();
    for(var i=0;i<=n;i++){var X=cx+P[i][0]*R, Y=cy+P[i][1]*R; if(i===0) g.moveTo(X,Y); else g.lineTo(X,Y)} g.stroke();
    dot(g,cx+P[n][0]*R,cy+P[n][1]*R,5,c.ink);
    text(g,cases[ci][1],10,18,ci===0?c.bad:c.ink,'left','700 12px -apple-system, sans-serif');
    text(g,'Launch speed '+(cases[ci][0]*7.8).toFixed(1)+' km/s',10,hh-10,c.muted);
  },{anim:true,still:9.5,label:'A cannonball fired sideways from a mountain. Too slow and it lands. Fast enough and it circles the planet.'});
};

/* ---------- Hohmann transfer ---------- */
FIG.hohmann=function(el,o){
  return canvas(el,o.h||250,function(g,w,hh,t,c){
    var cx=w/2, cy=hh*0.52, r1=hh*0.17, r2=hh*0.42, a=(r1+r2)/2, b=Math.sqrt(r1*r2), ey=cy+r1-a, u=(t%10)/10, x, y, E;
    g.strokeStyle=c.muted; g.lineWidth=1.3; g.setLineDash([4,5]);
    g.beginPath(); g.arc(cx,cy,r1,0,7); g.stroke(); g.beginPath(); g.arc(cx,cy,r2,0,7); g.stroke(); g.setLineDash([]);
    g.strokeStyle=c.accent; g.lineWidth=2.4; g.beginPath();
    for(E=Math.PI/2;E>=-Math.PI/2-0.01;E-=0.05){x=cx+b*Math.cos(E); y=ey+a*Math.sin(E); if(E===Math.PI/2) g.moveTo(x,y); else g.lineTo(x,y)} g.stroke();
    dot(g,cx,cy,hh*0.07,c.line); g.strokeStyle=c.ink; g.lineWidth=1.5; g.beginPath(); g.arc(cx,cy,hh*0.07,0,7); g.stroke();
    if(u<0.3){E=Math.PI/2+(0.3-u)/0.3*Math.PI*1.2; x=cx+r1*Math.cos(E); y=cy+r1*Math.sin(E)}
    else if(u<0.65){E=Math.PI/2-(u-0.3)/0.35*Math.PI; x=cx+b*Math.cos(E); y=ey+a*Math.sin(E)}
    else {E=-Math.PI/2-(u-0.65)/0.35*Math.PI*0.9; x=cx+r2*Math.cos(E); y=cy+r2*Math.sin(E)}
    dot(g,x,y,5.5,c.ink);
    dot(g,cx,cy+r1,4,c.accent); dot(g,cx,cy-r2,4,c.accent);
    text(g,'Burn 1',cx+8,cy+r1+15,c.accent); text(g,'Burn 2',cx+8,cy-r2+4,c.accent);
    text(g,'Low orbit',cx-r1-6,cy+4,c.muted,'right'); text(g,'Target orbit',10,18,c.muted);
  },{anim:true,still:4.5,label:'A spacecraft moves from a low circular orbit to a higher one along half an ellipse, with a burn at each end.'});
};

/* ---------- generic plot ---------- */
function plot(el,sp,o,ext){
  return canvas(el,sp.h||226,function(g,w,hh,t,c){
    var m={l:sp.yt&&sp.yt.length?46:22,r:16,t:16,b:38};
    var X=function(x){return m.l+(x-sp.x[0])/(sp.x[1]-sp.x[0])*(w-m.l-m.r)}, Y=function(y){return hh-m.b-(y-sp.y[0])/(sp.y[1]-sp.y[0])*(hh-m.t-m.b)};
    g.lineWidth=1; g.strokeStyle=c.line;
    (sp.xt||[]).forEach(function(v){var a=Array.isArray(v)?v:[v,String(v)]; g.strokeStyle=c.line; g.beginPath(); g.moveTo(X(a[0]),m.t); g.lineTo(X(a[0]),hh-m.b); g.stroke(); text(g,a[1],X(a[0]),hh-m.b+15,c.muted,'center')});
    (sp.yt||[]).forEach(function(v){var a=Array.isArray(v)?v:[v,String(v)]; g.strokeStyle=c.line; g.beginPath(); g.moveTo(m.l,Y(a[0])); g.lineTo(w-m.r,Y(a[0])); g.stroke(); text(g,a[1],m.l-6,Y(a[0])+4,c.muted,'right')});
    g.strokeStyle=c.ink; g.lineWidth=1.2; g.beginPath(); g.moveTo(m.l,m.t); g.lineTo(m.l,hh-m.b); g.lineTo(w-m.r,hh-m.b); g.stroke();
    var prog=sp.grow?pick(ext,'prog',Math.min(1,(t%sp.grow)/(sp.grow-1.5))):1;
    g.save(); g.beginPath(); g.rect(m.l,m.t-2,w-m.l-m.r+2,hh-m.t-m.b+2); g.clip();
    sp.curves.forEach(function(cv){
      g.strokeStyle=c[cv.col||'accent']; g.lineWidth=cv.col==='muted'?1.5:2.6; g.setLineDash(cv.dash||[]); g.beginPath();
      var N=140, end=sp.x[0]+(sp.x[1]-sp.x[0])*prog;
      for(var i=0;i<=N;i++){var x=sp.x[0]+(end-sp.x[0])*i/N, y=cv.f(x); if(i===0) g.moveTo(X(x),Y(y)); else g.lineTo(X(x),Y(y))}
      g.stroke(); g.setLineDash([]);
      if(sp.grow) dot(g,X(end),Y(cv.f(end)),5,c.accent);
    });
    g.restore();
    sp.curves.forEach(function(cv){if(cv.label) text(g,cv.label,X(cv.lx),Y(cv.f(cv.lx))+(cv.ly||-8),c[cv.col||'accent'],cv.la||'left')});
    (sp.marks||[]).forEach(function(mk){
      if(mk.guide){g.strokeStyle=c.muted; g.setLineDash([4,4]); g.beginPath(); g.moveTo(X(mk.x),hh-m.b); g.lineTo(X(mk.x),Y(mk.y)); g.lineTo(m.l,Y(mk.y)); g.stroke(); g.setLineDash([])}
      dot(g,X(mk.x),Y(mk.y),4,c.ink);
      text(g,mk.label,X(mk.x)+(mk.left?-9:9),Y(mk.y)+(mk.dy==null?-8:mk.dy),c.ink,mk.left?'right':'left');
    });
    text(g,sp.xl,m.l+(w-m.l-m.r)/2,hh-6,c.muted,'center');
    if(sp.yl){g.save(); g.translate(12,m.t+(hh-m.t-m.b)/2); g.rotate(-Math.PI/2); text(g,sp.yl,0,0,c.muted,'center'); g.restore()}
  },o);
}
function isa(h){return h<=11?Math.pow(1-0.0225577*h,4.2559):0.2971*Math.exp(-(h-11)/6.3416)}
var PRESET={
  atmos:{x:[0,20],y:[0,1.02],xt:[[0,'0'],[5,'5'],[10,'10'],[15,'15'],[20,'20']],yt:[[.25,'25%'],[.5,'50%'],[.75,'75%'],[1,'100%']],curves:[{f:isa}],marks:[{x:11,y:isa(11),label:'11 km: 30%',guide:true}],xl:'Altitude, km',yl:'Air density',label:'Air density falls with altitude: about 30 percent of sea level at 11 kilometers.'},
  drag:{x:[0.45,2.3],y:[0,3.2],xt:[[1,'Best-glide speed']],curves:[{f:function(x){return .5*x*x},col:'muted',dash:[5,4],label:'Parasite',lx:2.28,la:'right',ly:16},{f:function(x){return .5/(x*x)},col:'muted',dash:[2,4],label:'Induced',lx:0.75,ly:-10},{f:function(x){return .5*x*x+.5/(x*x)},label:'Total drag',lx:1.5,ly:-12,la:'right'}],marks:[{x:1,y:1,label:'Minimum',dy:-10}],xl:'Airspeed',yl:'Drag',label:'Parasite drag rises with speed, induced drag falls. Their sum is a U-shaped curve with a minimum.'},
  rocket:{x:[1,20],y:[0,3.3],xt:[[1,'1'],[5,'5'],[10,'10'],[15,'15'],[20,'20']],yt:[[1,'1×'],[2,'2×'],[3,'3×']],curves:[{f:Math.log}],marks:[{x:Math.E,y:1,label:'63% propellant',dy:16},{x:7.389,y:2,label:'86%',dy:16},{x:20,y:Math.log(20),label:'95%',left:true,dy:16}],xl:'Mass ratio (full ÷ empty)',yl:'Δv ÷ exhaust speed',label:'Delta-v grows only with the logarithm of the mass ratio.'},
  diode:{x:[-1,1],y:[-0.12,1.05],xt:[[-1,'−1 V'],[0,'0'],[0.7,'0.7 V']],yt:[[0,'0']],curves:[{f:function(v){return Math.min(1.3,Math.exp((v-0.74)/0.05))}}],marks:[{x:0.7,y:Math.exp(-0.8),label:'Turns on',left:true}],xl:'Voltage across the diode',yl:'Current',label:'Diode current is nearly zero until about 0.7 volts forward, then rises steeply.'},
  rc:{grow:7,x:[0,5],y:[0,1.08],xt:[[1,'τ'],[2,'2τ'],[3,'3τ'],[4,'4τ'],[5,'5τ']],yt:[[.63,'63%'],[1,'100%']],curves:[{f:function(x){return 1-Math.exp(-x)}}],marks:[{x:1,y:.632,label:'One time constant',dy:16}],xl:'Time',yl:'Capacitor voltage',label:'A capacitor charging through a resistor reaches 63 percent after one time constant and is essentially full after five.'},
  grow:{x:[0,40],y:[0,16],xt:[[0,'0'],[10,'10'],[20,'20'],[30,'30'],[40,'40']],yt:[[1,'1\u00D7'],[5,'5\u00D7'],[10,'10\u00D7'],[15,'15\u00D7']],curves:[{f:function(x){return 1+0.07*x},col:'muted',dash:[5,4],label:'Simple interest',lx:40,la:'right',ly:-8},{f:function(x){return Math.pow(1.07,x)},label:'Compounded',lx:30,la:'right',ly:-10}],marks:[{x:40,y:Math.pow(1.07,40),label:'15\u00D7',left:true,dy:4}],xl:'Years at 7%',yl:'Growth of 1',label:'Money compounding at 7 percent grows about fifteenfold in forty years, against under fourfold with simple interest.'},
  lowpass:{x:[-2,2],y:[0,1.08],xt:[[-2,'0.01'],[-1,'0.1'],[0,'Cutoff'],[1,'10×'],[2,'100×']],yt:[[.707,'71%'],[1,'100%']],curves:[{f:function(x){return 1/Math.sqrt(1+Math.pow(10,2*x))}}],marks:[{x:0,y:.707,label:'−3 dB',dy:-10}],xl:'Frequency, relative to cutoff',yl:'Output ÷ input',label:'A low-pass filter passes low frequencies and rolls off above its cutoff, where output is 71 percent of input.'}
};
FIG.plot=function(el,o,ext){var sp=PRESET[o.p]; return plot(el,sp,{anim:!!sp.grow,still:6,label:sp.label},ext)};

/* ---------- AC and RMS ---------- */
FIG.ac=function(el,o,ext){
  return canvas(el,o.h||220,function(g,w,hh,t,c){
    var mid=hh*0.52, A=hh*0.33, l=18, r=w-14, rms=pick(ext,'rms',1);
    g.strokeStyle=c.line; g.beginPath(); g.moveTo(l,mid); g.lineTo(r,mid); g.stroke();
    g.setLineDash([5,4]); g.strokeStyle=c.muted; g.beginPath(); g.moveTo(l,mid-A); g.lineTo(r,mid-A); g.stroke(); g.setLineDash([]);
    g.strokeStyle=c.ink; g.lineWidth=2.4; g.beginPath();
    for(var x=l;x<=r;x+=2){var y=mid-A*Math.sin((x-l)/(r-l)*4*Math.PI-t*2.2); if(x===l) g.moveTo(x,y); else g.lineTo(x,y)} g.stroke();
    g.globalAlpha=rms; g.setLineDash([5,4]); g.strokeStyle=c.accent; g.lineWidth=2; g.beginPath(); g.moveTo(l,mid-A*0.7071); g.lineTo(r,mid-A*0.7071); g.stroke(); g.setLineDash([]);
    g.fillStyle=c.paper; g.fillRect(r-70,mid-A*0.7071+3,70,16); text(g,'RMS 120 V',r,mid-A*0.7071+15,c.accent,'right'); g.globalAlpha=1;
    text(g,'Peak 170 V',l,mid-A-7,c.muted); text(g,'0 V',l,mid+15,c.muted);
    text(g,'One cycle = 1/60 s',l+(r-l)/4,hh-6,c.muted,'center');
  },{anim:true,label:'A sine wave with its peak at 170 volts and its RMS level at 120 volts.'});
};

/* ---------- Fourier ---------- */
FIG.fourier=function(el,o,ext){
  return canvas(el,o.h||220,function(g,w,hh,t,c){
    var k=Math.max(1,Math.round(pick(ext,'k',1+Math.floor(t/1.5)%8))), mid=hh*0.53, A=hh*0.27, l=14, r=w-14, x;
    g.strokeStyle=c.line; g.lineWidth=1.5; g.beginPath();
    for(x=l;x<=r;x++){var ph=(x-l)/(r-l)*2, y0=mid-A*((ph%1)<.5?1:-1); if(x===l) g.moveTo(x,y0); else g.lineTo(x,y0)} g.stroke();
    g.strokeStyle=c.accent; g.lineWidth=2.4; g.beginPath();
    for(x=l;x<=r;x++){var th=(x-l)/(r-l)*4*Math.PI, s=0; for(var n=1;n<=k;n++) s+=Math.sin((2*n-1)*th)/(2*n-1); var y=mid-A*s*4/Math.PI; if(x===l) g.moveTo(x,y); else g.lineTo(x,y)} g.stroke();
    text(g,k+(k>1?' sine waves added':' sine wave'),l,18,c.ink,'left','700 12px -apple-system, sans-serif');
    text(g,'Harmonics 1'+(k>1?' to '+(2*k-1):''),r,18,c.muted,'right');
  },{anim:true,still:10,label:'Adding odd harmonics one at a time turns a sine wave into a square wave.'});
};

/* ---------- PWM ---------- */
FIG.pwm=function(el,o,ext){
  var st={d:o.d||50};
  var h=canvas(el,o.h||210,function(g,w,hh,t,c){
    var d=pick(ext,'d',st.d)/100, l=40, r=w-14, top=40, bot=hh-44, per=(r-l)/4, off=(t*26)%per, x;
    text(g,'12 V',l-6,top+4,c.muted,'right'); text(g,'0 V',l-6,bot+4,c.muted,'right');
    g.save(); g.beginPath(); g.rect(l,top-6,r-l,bot-top+12); g.clip();
    g.fillStyle=c.accent; g.globalAlpha=.14;
    for(x=l-off;x<r;x+=per) g.fillRect(x,top,per*d,bot-top);
    g.globalAlpha=1; g.strokeStyle=c.ink; g.lineWidth=2.2; g.beginPath(); g.moveTo(l-off,bot);
    for(x=l-off;x<r+per;x+=per){g.lineTo(x,top); g.lineTo(x+per*d,top); g.lineTo(x+per*d,bot); g.lineTo(x+per,bot)} g.stroke(); g.restore();
    var ya=bot-(bot-top)*d; g.setLineDash([6,4]); g.strokeStyle=c.accent; g.lineWidth=2; g.beginPath(); g.moveTo(l,ya); g.lineTo(r,ya); g.stroke(); g.setLineDash([]);
    text(g,'Duty '+Math.round(d*100)+'%',l,20,c.ink,'left','700 13px -apple-system, sans-serif');
    text(g,'Average '+(12*d).toFixed(1)+' V',r,20,c.accent,'right','700 13px -apple-system, sans-serif');
    text(g,'On for '+Math.round(d*100)+'% of each cycle',(l+r)/2,hh-12,c.muted,'center');
  },{anim:true,label:'A square wave whose on-time fraction sets the average voltage.'});
  if(!ext) slider(el,{label:'Duty cycle',min:5,max:95,step:5,value:st.d,fmt:function(v){return v+'%'}},function(v){st.d=v;h.kick()});
  return h;
};

/* ---------- Ohm's law loop ---------- */
FIG.loop=function(el,o){
  var st={R:o.R||300}, phase=0, last=0;
  var h=canvas(el,o.h||210,function(g,w,hh,t,c){
    var l=w*0.2, r=w*0.8, tp=34, bt=hh-42, I=9000/st.R;
    if(t<last) last=t; phase+=(t-last)*I*1.5; last=t;
    g.strokeStyle=c.ink; g.lineWidth=2; g.beginPath();
    var my=(tp+bt)/2, zy=my-30;
    g.moveTo(l,my-7); g.lineTo(l,tp); g.lineTo(r,tp); g.lineTo(r,zy);
    g.lineTo(r+7,zy+5); g.lineTo(r-7,zy+15); g.lineTo(r+7,zy+25); g.lineTo(r-7,zy+35); g.lineTo(r+7,zy+45); g.lineTo(r-7,zy+55); g.lineTo(r,zy+60);
    g.lineTo(r,bt); g.lineTo(l,bt); g.lineTo(l,my+7); g.stroke();
    g.beginPath(); g.moveTo(l-14,my-7); g.lineTo(l+14,my-7); g.stroke();
    g.lineWidth=4; g.beginPath(); g.moveTo(l-7,my+7); g.lineTo(l+7,my+7); g.stroke();
    var per=2*(r-l)+2*(bt-tp), n=14;
    for(var i=0;i<n;i++){var s=((phase+i*per/n)%per+per)%per, x, y;
      if(s<r-l){x=l+s;y=tp} else if(s<r-l+bt-tp){x=r;y=tp+s-(r-l)} else if(s<2*(r-l)+bt-tp){x=r-(s-(r-l)-(bt-tp));y=bt} else {x=l;y=bt-(s-2*(r-l)-(bt-tp))}
      if(x===r&&y>my-34&&y<my+34) continue; if(x===l&&Math.abs(y-my)<12) continue;
      dot(g,x,y,3.4,c.accent)}
    text(g,'9 V',l-20,my+4,c.ink,'right'); text(g,'+',l-20,my-12,c.muted,'right');
    text(g,st.R+' Ω',r+16,my+4,c.ink);
    text(g,'9 V ÷ '+st.R+' Ω = '+I.toFixed(0)+' mA',w/2,hh-12,c.accent,'center','700 12px -apple-system, sans-serif');
  },{anim:true,label:'A battery driving current around a loop through a resistor. More resistance, less current.'});
  slider(el,{label:'Resistance',min:100,max:900,step:50,value:st.R,fmt:function(v){return v+' Ω'}},function(v){st.R=v;h.kick()});
  return h;
};

/* ---------- jet engine ---------- */
FIG.jet=function(el,o,ext){
  var names=['Intake','Compressor','Combustor','Turbine','Nozzle'], cut=[0,0.16,0.42,0.58,0.72,1];
  function rad(u){return u<0.16?0.92:u<0.42?0.92-(u-0.16)/0.26*0.42:u<0.58?0.5+(u-0.42)/0.16*0.14:u<0.72?0.64+(u-0.58)/0.14*0.1:0.74-(u-0.72)/0.28*0.26}
  return canvas(el,o.h||230,function(g,w,hh,t,c){
    var L=w*0.06, R=w*0.8, cy=hh*0.44, H=hh*0.27, stage=pick(ext,'stage',ext?-1:Math.floor(t/2.4)%5), ab=pick(ext,'ab',0), X=function(u){return L+u*(R-L)}, i, u;
    if(stage>=0){g.fillStyle=c.accent; g.globalAlpha=.13; g.fillRect(X(cut[stage]),cy-H-10,X(cut[stage+1])-X(cut[stage]),2*H+20); g.globalAlpha=1}
    if(ab>0.02){var fl=(w-R-6)*ab, gr=g.createLinearGradient(R,0,R+fl,0); gr.addColorStop(0,c.warm); gr.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=gr; g.globalAlpha=.9; g.beginPath(); g.moveTo(R,cy-H*0.46); g.quadraticCurveTo(R+fl*0.6,cy-H*(0.5+0.12*Math.sin(t*20)),R+fl,cy); g.quadraticCurveTo(R+fl*0.6,cy+H*(0.5+0.12*Math.cos(t*17)),R,cy+H*0.46); g.fill(); g.globalAlpha=1}
    for(i=0;i<46;i++){
      var lane=((i*7)%11)/10*2-1; u=((t*0.16*(1+(i%3)*0.15))+i/46)%1; u=u*u*0.55+u*0.45;
      var hubr=u>0.14&&u<0.74?0.24:0, rr=rad(u), yy=cy+(hubr+(rr-hubr)*Math.abs(lane)*0.9+0.03)*H*(lane<0?-1:1);
      dot(g,X(u),yy,2.3,u>0.44?(u>0.5?c.bad:c.warm):c.accent);
    }
    g.strokeStyle=c.ink; g.lineWidth=2.2;
    [-1,1].forEach(function(s){g.beginPath(); for(u=0;u<=1.001;u+=0.02){var y=cy+s*rad(u)*H; if(u===0) g.moveTo(X(u),y); else g.lineTo(X(u),y)} g.stroke()});
    g.fillStyle=c.paper; g.beginPath(); g.moveTo(X(0.1),cy); g.quadraticCurveTo(X(0.16),cy-H*0.3,X(0.24),cy-H*0.22); g.lineTo(X(0.7),cy-H*0.22); g.lineTo(X(0.78),cy); g.lineTo(X(0.7),cy+H*0.22); g.lineTo(X(0.24),cy+H*0.22); g.quadraticCurveTo(X(0.16),cy+H*0.3,X(0.1),cy); g.fill(); g.lineWidth=1.6; g.stroke();
    g.lineWidth=1.4; g.strokeStyle=c.muted;
    for(u=0.19;u<0.41;u+=0.035){g.beginPath(); g.moveTo(X(u),cy-rad(u)*H+2); g.lineTo(X(u)+3,cy-H*0.24); g.moveTo(X(u),cy+rad(u)*H-2); g.lineTo(X(u)+3,cy+H*0.24); g.stroke()}
    for(u=0.61;u<0.71;u+=0.04){g.beginPath(); g.moveTo(X(u),cy-rad(u)*H+2); g.lineTo(X(u)-3,cy-H*0.24); g.moveTo(X(u),cy+rad(u)*H-2); g.lineTo(X(u)-3,cy+H*0.24); g.stroke()}
    for(i=0;i<4;i++){var fx=X(0.45+i*0.03), fy=cy+(i%2?1:-1)*H*0.4, fs=5+2*Math.sin(t*14+i*2); g.fillStyle=c.warm; g.beginPath(); g.moveTo(fx-3,fy-fs); g.lineTo(fx+fs+6,fy); g.lineTo(fx-3,fy+fs); g.closePath(); g.fill()}
    for(i=0;i<5;i++) text(g,names[i],(X(cut[i])+X(cut[i+1]))/2,hh-30+(i%2)*14,i===stage?c.accent:c.muted,'center',i===stage?'700 12px -apple-system, sans-serif':FONT);
    if(ab>0.02) text(g,'Afterburner',w-8,cy-H-2,c.bad,'right','700 12px -apple-system, sans-serif');
  },{anim:true,still:1,label:'Cutaway of a jet engine: intake, compressor, combustor, turbine and nozzle, with air flowing through and heating up.'});
};

/* ---------- banked turn ---------- */
FIG.turn=function(el,o){
  var st={b:o.b||45};
  var h=canvas(el,o.h||230,function(g,w,hh,t,c){
    var cx=w*0.5, cy=hh*0.62, ph=st.b*Math.PI/180, n=1/Math.cos(ph), u=42, ll=Math.min(u*n,hh*0.56);
    g.save(); g.translate(cx,cy); g.rotate(ph);
    g.strokeStyle=c.ink; g.lineWidth=5; g.lineCap='round'; g.beginPath(); g.moveTo(-88,0); g.lineTo(88,0); g.stroke();
    g.lineWidth=3; g.beginPath(); g.moveTo(0,-10); g.lineTo(0,-34); g.moveTo(-18,-32); g.lineTo(18,-32); g.stroke();
    g.fillStyle=c.paper; g.lineWidth=2.2; g.beginPath(); g.arc(0,0,13,0,7); g.fill(); g.stroke(); g.restore(); g.lineCap='butt';
    arrow(g,cx,cy,cx+Math.sin(ph)*ll,cy-Math.cos(ph)*ll,c.accent,2.8);
    arrow(g,cx,cy,cx,cy+u,c.ink,2.4);
    g.setLineDash([4,4]); g.strokeStyle=c.muted; g.lineWidth=1.4; g.beginPath(); g.moveTo(cx,cy); g.lineTo(cx,cy-u); g.lineTo(cx+Math.sin(ph)*ll,cy-Math.cos(ph)*ll); g.stroke(); g.setLineDash([]);
    text(g,'Lift',cx+Math.sin(ph)*ll+8,cy-Math.cos(ph)*ll+4,c.accent); text(g,'Weight',cx,cy+u+16,c.ink,'center');
    text(g,'Bank '+st.b+'°',10,20,c.ink,'left','700 13px -apple-system, sans-serif');
    text(g,n.toFixed(2)+' g',w-10,20,c.accent,'right','700 13px -apple-system, sans-serif');
    text(g,'Stall speed +'+Math.round((Math.sqrt(n)-1)*100)+'%',w-10,36,c.muted,'right');
  },{label:'An airplane seen from behind in a banked turn. Lift tilts with the wings and must grow so its vertical part still equals weight.'});
  slider(el,{label:'Bank angle',min:0,max:70,step:5,value:st.b,fmt:function(v){return v+'°'}},function(v){st.b=v;h.kick()});
  return h;
};

/* ---------- navigation lights ---------- */
FIG.lights=function(el,o,ext){
  var st={asp:o.asp==null?45:o.asp};
  var RED='#D8483B', GRN='#2E9E62', WHT='#FFFFFF';
  var h=canvas(el,o.h||250,function(g,w,hh,t,c){
    var asp=pick(ext,'asp',st.asp); asp=((asp+180)%360+360)%360-180;
    var cx=w*0.31, cy=hh*0.42, th=(180-asp)*Math.PI/180, R=hh*0.3, up=-Math.PI/2, d=Math.PI/180;
    g.save(); g.translate(cx,cy); g.rotate(th);
    function wedge(a0,a1,col){g.fillStyle=col; g.globalAlpha=.3; g.beginPath(); g.moveTo(0,0); g.arc(0,0,R,up+a0*d,up+a1*d); g.closePath(); g.fill(); g.globalAlpha=1}
    wedge(0,112.5,GRN); wedge(-112.5,0,RED); g.fillStyle=c.ink; g.globalAlpha=.12; g.beginPath(); g.moveTo(0,0); g.arc(0,0,R,up+112.5*d,up+247.5*d); g.closePath(); g.fill(); g.globalAlpha=1;
    g.fillStyle=c.paper; g.strokeStyle=c.ink; g.lineWidth=2; g.beginPath(); g.moveTo(0,-30); g.quadraticCurveTo(13,-12,11,22); g.lineTo(-11,22); g.quadraticCurveTo(-13,-12,0,-30); g.closePath(); g.fill(); g.stroke();
    dot(g,0,-6,3,c.ink); g.restore();
    var oy=hh-20; g.setLineDash([3,5]); g.strokeStyle=c.muted; g.lineWidth=1.3; g.beginPath(); g.moveTo(cx,cy+34); g.lineTo(cx,oy-10); g.stroke(); g.setLineDash([]);
    dot(g,cx,oy,6,c.accent); text(g,'You',cx+11,oy+4,c.accent,'left','700 12px -apple-system, sans-serif');
    var mast=Math.abs(asp)<=112.5, grn=asp>=-3&&asp<=112.5, red=asp<=3&&asp>=-112.5, stern=Math.abs(asp)>112.5;
    var bx=w*0.6, bw=w-bx-12, by=18, bh=hh*0.4, mx=bx+bw/2;
    g.fillStyle='#10283B'; g.beginPath(); if(g.roundRect) g.roundRect(bx,by,bw,bh,12); else g.rect(bx,by,bw,bh); g.fill();
    function glow(x,y,col){g.fillStyle=col; g.globalAlpha=.25; g.beginPath(); g.arc(x,y,10,0,7); g.fill(); g.globalAlpha=1; dot(g,x,y,4.5,col)}
    if(mast) glow(mx,by+bh*0.32,WHT);
    if(grn) glow(mx-(red?13:0),by+bh*0.68,GRN);
    if(red) glow(mx+(grn?13:0),by+bh*0.68,RED);
    if(stern) glow(mx,by+bh*0.6,WHT);
    text(g,'What you see',mx,by+bh+18,c.muted,'center');
    var msg=stern?['Sternlight only.','You are astern of her.']:(grn&&red)?['Both sidelights.','She is heading at you.']:grn?['Green and masthead.','Her starboard side.']:['Red and masthead.','Her port side.'];
    text(g,msg[0],mx,by+bh+38,c.ink,'center','700 12px -apple-system, sans-serif'); text(g,msg[1],mx,by+bh+54,c.ink,'center');
  },{anim:!!ext,label:'A vessel seen from above with the arcs of her masthead light, sidelights and sternlight, and a panel showing which lights an observer would see.'});
  if(!ext) slider(el,{label:'Turn the vessel',min:-180,max:180,step:5,value:st.asp,fmt:function(v){return (v<0?'P ':'S ')+Math.abs(v)+'°'}},function(v){st.asp=v;h.kick()});
  return h;
};

/* ---------- stability ---------- */
FIG.stab=function(el,o,ext){
  var st={heel:o.heel==null?15:o.heel};
  var h=canvas(el,o.h||240,function(g,w,hh,t,c){
    var heel=pick(ext,'heel',st.heel), gup=pick(ext,'gup',0), th=heel*Math.PI/180, s=Math.min(1.25,w/330), cx=w*0.42, wy=hh*0.58;
    var gy=(6+gup*38)*s, my=34*s, bm=52*s;
    g.fillStyle=c.accent; g.globalAlpha=.13; g.fillRect(0,wy,w,hh-wy); g.globalAlpha=1;
    g.strokeStyle=c.accent; g.lineWidth=1.5; g.beginPath(); g.moveTo(0,wy); g.lineTo(w,wy); g.stroke();
    g.save(); g.translate(cx,wy); g.rotate(th); g.scale(s,s);
    g.fillStyle=c.paper; g.globalAlpha=.92; g.strokeStyle=c.ink; g.lineWidth=2/s; g.beginPath(); g.moveTo(-72,-30); g.lineTo(72,-30); g.lineTo(72,18); g.quadraticCurveTo(60,42,36,42); g.lineTo(-36,42); g.quadraticCurveTo(-60,42,-72,18); g.closePath(); g.fill(); g.globalAlpha=1; g.stroke();
    g.setLineDash([3,4]); g.lineWidth=1/s; g.strokeStyle=c.muted; g.beginPath(); g.moveTo(0,-64); g.lineTo(0,42); g.stroke(); g.setLineDash([]); g.restore();
    var P=function(y){return [cx+y*Math.sin(th),wy-y*Math.cos(th)]}, G=P(gy), M=P(my), B=[M[0],M[1]+bm], K=P(-42*s);
    g.setLineDash([3,4]); g.strokeStyle=c.accent; g.lineWidth=1.2; g.beginPath(); g.moveTo(B[0],B[1]); g.lineTo(M[0],M[1]); g.stroke(); g.setLineDash([]);
    arrow(g,G[0],G[1],G[0],G[1]+48,c.ink,2.6); arrow(g,B[0],B[1],B[0],B[1]-48,c.accent,2.6);
    var gz=(my-gy)*Math.sin(th), bad=gy>my;
    if(Math.abs(gz)>2){g.strokeStyle=bad?c.bad:c.good; g.lineWidth=3.5; g.beginPath(); g.moveTo(G[0],G[1]); g.lineTo(M[0],G[1]); g.stroke()}
    dot(g,G[0],G[1],4.5,c.ink); dot(g,B[0],B[1],4.5,c.accent); dot(g,M[0],M[1],3.5,c.muted);
    var F='700 12px -apple-system, sans-serif';
    text(g,'G',G[0]-9,G[1]-6,c.ink,'right',F); text(g,'B',B[0]+9,B[1]+14,c.accent,'left',F); text(g,'M',M[0]+8,M[1]-4,c.muted,'left',F); text(g,'K',K[0]-9,K[1]+4,c.muted,'right',F);
    text(g,'Heel '+Math.round(heel)+'°',10,20,c.ink,'left','700 13px -apple-system, sans-serif');
    text(g,bad?'G above M: capsizing':Math.abs(gz)<=2?'Upright: forces in line':'Righting arm',w-10,20,bad?c.bad:Math.abs(gz)<=2?c.muted:c.good,'right',F);
  },{anim:!!ext,label:'Cross-section of a hull. As it heels, the center of buoyancy shifts to the low side and forms a righting couple with the weight acting through the center of gravity.'});
  if(!ext) slider(el,{label:'Heel',min:0,max:30,step:1,value:st.heel,fmt:function(v){return v+'°'}},function(v){st.heel=v;h.kick()});
  return h;
};

/* ---------- horizon (for the motivation clips) ---------- */
FIG.horizon=function(el,o,ext){
  return canvas(el,o.h||220,function(g,w,hh,t,c){
    var p=pick(ext,'p',0.5+0.5*Math.sin(t*0.25)), hy=hh*0.62, sy=hy+26-p*(hy-34), i, x;
    g.fillStyle='#F3C777'; g.globalAlpha=.25; g.beginPath(); g.arc(w/2,sy,46+p*10,0,7); g.fill(); g.globalAlpha=1; dot(g,w/2,sy,28,'#F3C777');
    g.fillStyle=c.paper; g.fillRect(0,hy,w,hh-hy);
    g.strokeStyle='rgba(255,255,255,.75)'; g.lineWidth=1.6; g.beginPath(); g.moveTo(0,hy); g.lineTo(w,hy); g.stroke();
    for(i=1;i<6;i++){g.globalAlpha=.5-i*0.07; g.beginPath(); var yy=hy+i*i*2.6+6; for(x=0;x<=w;x+=6){var y=yy+Math.sin(x*0.035+t*(1.4-i*0.15)+i*1.7)*(1.5+i*0.5); if(x===0) g.moveTo(x,y); else g.lineTo(x,y)} g.stroke()}
    g.globalAlpha=1;
  },{anim:true,label:'A sun rising over a calm sea.'});
};

/* ---------- gas in a box: pressure and temperature ---------- */
FIG.gas=function(el,o,ext){
  var st={hot:o.hot==null?0.35:o.hot}, ms=[], i, last=0, hits=[], flash=0;
  for(i=0;i<34;i++){var a=i*2.399; ms.push({x:0.1+0.8*((i*0.618)%1),y:0.1+0.8*((i*0.371)%1),vx:Math.cos(a),vy:Math.sin(a)})}
  var h=canvas(el,o.h||220,function(g,w,hh,t,c){
    var hot=pick(ext,'hot',st.hot), sp=0.25+hot*1.1, dt=Math.min(0.05,Math.max(0,t-last)); last=t;
    var L=14, T=30, W=w-28-70, H=hh-T-16;
    ms.forEach(function(m){
      m.x+=m.vx*sp*dt*0.9; m.y+=m.vy*sp*dt*0.9*(W/H);
      if(m.x<0){m.x=-m.x;m.vx=-m.vx} if(m.x>1){m.x=2-m.x;m.vx=-m.vx;hits.push(t);flash=1}
      if(m.y<0){m.y=-m.y;m.vy=-m.vy} if(m.y>1){m.y=2-m.y;m.vy=-m.vy}
    });
    while(hits.length&&hits[0]<t-3) hits.shift(); flash=Math.max(0,flash-dt*4);
    g.strokeStyle=c.ink; g.lineWidth=2; g.strokeRect(L,T,W,H);
    g.strokeStyle=c.bad; g.globalAlpha=.25+flash*.75; g.lineWidth=5; g.beginPath(); g.moveTo(L+W,T); g.lineTo(L+W,T+H); g.stroke(); g.globalAlpha=1;
    ms.forEach(function(m){dot(g,L+m.x*W,T+m.y*H,3.6,c.accent)});
    var bx=L+W+26, rate=hits.length/3, bh=Math.min(H,rate/26*H);
    g.fillStyle=c.line; g.fillRect(bx,T,22,H); g.fillStyle=c.bad; g.fillRect(bx,T+H-bh,22,bh);
    text(g,'Pressure',bx+11,T-8,c.muted,'center');
    text(g,hot<0.3?'Cold: slow molecules':hot<0.7?'Warm':'Hot: fast molecules',L,18,c.ink,'left','700 12px -apple-system, sans-serif');
  },{anim:true,still:2,label:'Gas molecules bouncing in a box. Faster molecules strike the wall more often and harder, which is higher pressure.'});
  if(!ext) slider(el,{label:'Temperature',min:0,max:1,step:0.05,value:st.hot,fmt:function(v){return Math.round(80+v*520)+' K'}},function(v){st.hot=v;h.kick()});
  return h;
};

/* ---------- electrons drifting through a lattice ---------- */
FIG.lattice=function(el,o,ext){
  var st={E:o.E==null?0:o.E}, es=[], i, last=0, heat=0, seed=7;
  function rnd(){seed=(seed*16807)%2147483647; return seed/2147483647}
  for(i=0;i<22;i++){var a=rnd()*6.283; es.push({x:rnd(),y:rnd(),vx:Math.cos(a),vy:Math.sin(a),dx:0})}
  var h=canvas(el,o.h||220,function(g,w,hh,t,c){
    var E=pick(ext,'E',st.E), dt=Math.min(0.05,Math.max(0,t-last)); last=t;
    var L=12, T=30, W=w-24, H=hh-T-34, nx=9, ny=4, ix, iy;
    heat=Math.max(0,heat-dt*0.6);
    for(ix=0;ix<nx;ix++) for(iy=0;iy<ny;iy++){
      var jx=Math.sin(t*9+ix*3+iy)*heat*2.2, jy=Math.cos(t*8+ix+iy*4)*heat*2.2;
      g.fillStyle=c.line; g.beginPath(); g.arc(L+(ix+0.5)/nx*W+jx,T+(iy+0.5)/ny*H+jy,7,0,7); g.fill();
      text(g,'+',L+(ix+0.5)/nx*W+jx,T+(iy+0.5)/ny*H+jy+4,c.muted,'center');
    }
    es.forEach(function(e){
      e.dx+=E*dt*0.9; e.x+=(e.vx*0.5+e.dx)*dt; e.y+=e.vy*0.5*dt*(W/H);
      if(rnd()<dt*2.2){var a=rnd()*6.283; e.vx=Math.cos(a); e.vy=Math.sin(a); if(e.dx>0.05) heat=Math.min(1,heat+0.05*E); e.dx=0}
      e.x=(e.x%1+1)%1; if(e.y<0){e.y=-e.y;e.vy=-e.vy} if(e.y>1){e.y=2-e.y;e.vy=-e.vy}
      dot(g,L+e.x*W,T+e.y*H,3.2,c.accent);
    });
    text(g,E<0.05?'No voltage: random motion, no net flow':'Voltage on: a slow drift on top of the chaos',L,18,c.ink,'left','700 12px -apple-system, sans-serif');
    if(E>0.05){arrow(g,L+4,hh-14,L+4+E*W*0.42,hh-14,c.accent,2.4); text(g,'Net drift',L+12+E*W*0.42,hh-10,c.accent)}
    text(g,'Heat',w-L-74,hh-10,c.muted,'right'); g.fillStyle=c.line; g.fillRect(w-L-68,hh-19,68,8); g.fillStyle=c.bad; g.fillRect(w-L-68,hh-19,68*heat,8);
  },{anim:true,still:2,label:'Free electrons moving randomly among fixed positive ions. An applied voltage adds a slow net drift, and collisions heat the lattice.'});
  if(!ext) slider(el,{label:'Voltage',min:0,max:1,step:0.05,value:st.E,fmt:function(v){return (v*12).toFixed(1)+' V'}},function(v){st.E=v;h.kick()});
  return h;
};

/* ---------- an antenna launching a wave ---------- */
FIG.emwave=function(el,o,ext){
  return canvas(el,o.h||230,function(g,w,hh,t,c){
    var amp=pick(ext,'amp',1), cy=hh*0.52, ax=34, A=hh*0.26*amp, om=3.2, k=0.055, s=Math.sin(om*t), x;
    g.strokeStyle=c.ink; g.lineWidth=4; g.lineCap='round'; g.beginPath(); g.moveTo(ax,cy-hh*0.3); g.lineTo(ax,cy+hh*0.3); g.stroke(); g.lineCap='butt';
    var top=s>0?'−':'+', bot=s>0?'+':'−', F='700 15px -apple-system, sans-serif';
    dot(g,ax,cy-hh*0.3-12,10,s>0?c.accent:c.bad); dot(g,ax,cy+hh*0.3+12,10,s>0?c.bad:c.accent);
    text(g,top,ax,cy-hh*0.3-7,c.paper,'center',F); text(g,bot,ax,cy+hh*0.3+17,c.paper,'center',F);
    dot(g,ax,cy-s*hh*0.22,3.5,c.accent);
    g.strokeStyle=c.line; g.lineWidth=1; g.beginPath(); g.moveTo(ax,cy); g.lineTo(w-8,cy); g.stroke();
    g.strokeStyle=c.warm; g.lineWidth=2; g.beginPath();
    for(x=ax+14;x<=w-10;x+=3){var b=A*0.55*Math.sin(om*t-k*(x-ax))*Math.min(1,(x-ax)/60); if(x===ax+14) g.moveTo(x+b*0.5,cy+b*0.45); else g.lineTo(x+b*0.5,cy+b*0.45)} g.stroke();
    g.strokeStyle=c.accent; g.lineWidth=2.6; g.beginPath();
    for(x=ax+14;x<=w-10;x+=3){var e=A*Math.sin(om*t-k*(x-ax))*Math.min(1,(x-ax)/60); if(x===ax+14) g.moveTo(x,cy-e); else g.lineTo(x,cy-e)} g.stroke();
    for(x=ax+40;x<=w-14;x+=26){var e2=A*Math.sin(om*t-k*(x-ax))*Math.min(1,(x-ax)/60); if(Math.abs(e2)>5) arrow(g,x,cy,x,cy-e2,c.accent,1.4)}
    text(g,'Electric field',w-10,18,c.accent,'right','700 12px -apple-system, sans-serif'); text(g,'Magnetic field',w-10,34,c.warm,'right','700 12px -apple-system, sans-serif');
    text(g,'Antenna',ax+16,hh-8,c.muted); arrow(g,w-70,hh-12,w-14,hh-12,c.muted,1.6); text(g,'travels at c',w-76,hh-8,c.muted,'right');
  },{anim:true,still:1,label:'Charge sloshing up and down an antenna wire, with the ends swapping sign, launches linked electric and magnetic field waves that travel away.'});
};

/* ---------- blunt body versus streamlined ---------- */
FIG.wake=function(el,o,ext){
  var st={shape:o.shape==null?0:o.shape};
  var h=canvas(el,o.h||220,function(g,w,hh,t,c){
    var s=pick(ext,'shape',st.shape), cx=w*0.3, cy=hh*0.52, R=hh*0.17, tail=R*(1+s*3.6), i, x;
    g.lineWidth=1.3; g.setLineDash([8,7]); g.lineDashOffset=-t*40;
    for(i=0;i<8;i++){
      var d=(i-3.5)*hh*0.1, near=Math.exp(-Math.abs(d)/(R*1.5)), up=d<0?-1:1;
      g.strokeStyle=c.muted; g.globalAlpha=.7; g.beginPath();
      for(x=0;x<=w;x+=5){
        var xi=(x-cx)/R, bulge=up*R*0.95*near*Math.exp(-xi*xi/2.2), y=cy+d+bulge;
        if(xi>0.4){var wk=(1-s)*near*sstep(0.4,2.5,xi); y+=up*R*0.5*wk*sstep(0.4,3,xi)+Math.sin(x*0.09+t*6+i*2)*R*0.34*wk; y-=up*R*0.95*near*Math.exp(-xi*xi/2.2)*s*0.0}
        if(x===0) g.moveTo(x,y); else g.lineTo(x,y);
      }
      g.stroke();
    }
    g.setLineDash([]); g.globalAlpha=1;
    if(s<0.55){g.fillStyle=c.accent; g.globalAlpha=.16*(1-s); g.beginPath(); g.ellipse(cx+R*2.6,cy,R*2.6,R*1.05,0,0,7); g.fill(); g.globalAlpha=1; text(g,'Low-pressure wake',cx+R*2.6,cy+R*1.05+16,c.accent,'center')}
    g.fillStyle=c.bad; g.globalAlpha=.22; g.beginPath(); g.ellipse(cx-R*1.15,cy,R*0.5,R*0.9,0,0,7); g.fill(); g.globalAlpha=1; text(g,'High',cx-R*1.7,cy-R-4,c.bad,'center');
    g.fillStyle=c.paper; g.strokeStyle=c.ink; g.lineWidth=2; g.beginPath(); g.moveTo(cx,cy-R); g.arc(cx,cy,R,-Math.PI/2,Math.PI/2,true); g.quadraticCurveTo(cx+tail*0.5,cy+R*(1-s*0.15),cx+tail,cy); g.quadraticCurveTo(cx+tail*0.5,cy-R*(1-s*0.15),cx,cy-R); g.closePath(); g.fill(); g.stroke();
    text(g,s<0.3?'Blunt: flow separates':s<0.8?'Adding a tail…':'Streamlined: flow stays attached',10,18,c.ink,'left','700 12px -apple-system, sans-serif');
    text(g,'Drag '+Math.round(100-s*90)+'%',w-10,18,s>0.8?c.good:c.bad,'right','700 12px -apple-system, sans-serif');
  },{anim:true,still:2,label:'Flow around a blunt body separates and leaves a wide low-pressure wake. Adding a tapered tail keeps the flow attached and shrinks the wake.'});
  if(!ext) slider(el,{label:'Tail length',min:0,max:1,step:0.05,value:st.shape,fmt:function(v){return v<0.3?'blunt':v<0.8?'short':'long'}},function(v){st.shape=v;h.kick()});
  return h;
};

/* ---------- normal curve and sigma level ---------- */
function Phi(z){var t=1/(1+0.2316419*Math.abs(z)), d=0.3989423*Math.exp(-z*z/2), p=d*t*(0.3193815+t*(-0.3565638+t*(1.781478+t*(-1.821256+t*1.330274)))); return z>0?1-p:p}
FIG.bell=function(el,o){
  var st={lvl:o.lvl||3};
  var h=canvas(el,o.h||220,function(g,w,hh,t,c){
    var sg=3/st.lvl, l=16, r=w-16, base=hh-40, top=34, X=function(u){return l+(u+4.5)/9*(r-l)}, f=function(u){return Math.exp(-u*u/(2*sg*sg))}, u;
    function area(a,b,col){g.fillStyle=col; g.beginPath(); g.moveTo(X(a),base); for(u=a;u<=b+0.001;u+=0.05) g.lineTo(X(u),base-f(u)*(base-top)); g.lineTo(X(b),base); g.closePath(); g.fill()}
    g.globalAlpha=.2; area(-3,3,c.accent); g.globalAlpha=.8; area(-4.5,-3,c.bad); area(3,4.5,c.bad); g.globalAlpha=1;
    g.strokeStyle=c.ink; g.lineWidth=2.2; g.beginPath(); for(u=-4.5;u<=4.5;u+=0.05){var y=base-f(u)*(base-top); if(u===-4.5) g.moveTo(X(u),y); else g.lineTo(X(u),y)} g.stroke();
    g.strokeStyle=c.bad; g.lineWidth=1.6; g.setLineDash([5,4]); [-3,3].forEach(function(v){g.beginPath(); g.moveTo(X(v),top-10); g.lineTo(X(v),base+4); g.stroke()}); g.setLineDash([]);
    g.strokeStyle=c.ink; g.lineWidth=1.2; g.beginPath(); g.moveTo(l,base); g.lineTo(r,base); g.stroke();
    text(g,'Lower limit',X(-3),base+18,c.bad,'center'); text(g,'Upper limit',X(3),base+18,c.bad,'center'); text(g,'Target',X(0),base+18,c.muted,'center');
    var ppm=2*(1-Phi(st.lvl))*1e6;
    text(g,st.lvl.toFixed(1)+' sigma process',l,18,c.ink,'left','700 13px -apple-system, sans-serif');
    text(g,(ppm>=10?Math.round(ppm).toLocaleString():ppm>=0.1?ppm.toFixed(1):ppm.toFixed(3))+' defects per million',r,18,c.bad,'right','700 12px -apple-system, sans-serif');
  },{label:'A bell curve between two specification limits. Narrowing the curve shrinks the tails that fall outside the limits.'});
  slider(el,{label:'Sigma level',min:1.5,max:6,step:0.5,value:st.lvl,fmt:function(v){return v.toFixed(1)+'σ'}},function(v){st.lvl=v;h.kick()});
  return h;
};

/* ---------- logic gates you can flip ---------- */
FIG.gates=function(el,o){
  var st={a:1,b:0}, box=document.createElement('div'); box.className='gates';
  var G=[['AND','both on',function(a,b){return a&b}],['OR','either on',function(a,b){return a|b}],['XOR','exactly one on',function(a,b){return a^b}],['NAND','not both on',function(a,b){return 1-(a&b)}],['NOT A','opposite of A',function(a){return 1-a}]];
  function paint(){
    box.innerHTML='<div class="gate-in"><button type="button" data-g="a" aria-pressed="'+!!st.a+'">A = '+st.a+'</button><button type="button" data-g="b" aria-pressed="'+!!st.b+'">B = '+st.b+'</button></div>'+G.map(function(g){var v=g[2](st.a,st.b); return '<div class="gate-row"><b>'+g[0]+'</b><small>'+g[1]+'</small><span class="lamp'+(v?' on':'')+'">'+v+'</span></div>'}).join('');
  }
  box.addEventListener('click',function(e){var b=e.target.closest('[data-g]'); if(!b) return; st[b.dataset.g]^=1; paint()});
  paint(); el.insertBefore(box,el.firstChild); return {destroy:function(){}};
};

/* ---------- a 4-bit adder ---------- */
FIG.adder=function(el,o){
  var A=[0,1,1,0], B=[0,0,1,1], box=document.createElement('div'); box.className='adder';
  function val(x){return x[0]*8+x[1]*4+x[2]*2+x[3]}
  function row(name,bits,key){return '<div class="add-row"><b>'+name+'</b>'+bits.map(function(v,i){return key?'<button type="button" data-k="'+key+'" data-i="'+i+'" aria-pressed="'+!!v+'">'+v+'</button>':'<span class="'+(v?'on':'')+'">'+v+'</span>'}).join('')+'</div>'}
  function paint(){
    var c=0, sum=[0,0,0,0], car=[0,0,0,0], i;
    for(i=3;i>=0;i--){var s=A[i]+B[i]+c; sum[i]=s&1; c=s>>1; if(i>0) car[i-1]=c}
    box.innerHTML='<div class="add-row carry"><b>carry</b>'+car.map(function(v){return '<span class="'+(v?'on':'')+'">'+(v||'')+'</span>'}).join('')+'</div>'+row('A',A,'A')+row('B',B,'B')+'<div class="add-line"></div>'+row('sum',sum)+'<p class="add-eq">'+val(A)+' + '+val(B)+' = '+(val(A)+val(B))+(c?' &nbsp;(needs a fifth bit: carry out is 1)':'')+'</p>';
  }
  box.addEventListener('click',function(e){var b=e.target.closest('[data-k]'); if(!b) return; (b.dataset.k==='A'?A:B)[+b.dataset.i]^=1; paint()});
  paint(); el.insertBefore(box,el.firstChild); return {destroy:function(){}};
};

/* ---------- fetch, decode, execute ---------- */
FIG.cpu=function(el,o,ext){
  var names=['Fetch','Decode','Execute'], note=['The address in the program counter goes to memory. The instruction comes back.','The control unit reads the instruction and sets the control lines.','Registers feed the ALU. The result is written back.'];
  return canvas(el,o.h||236,function(g,w,hh,t,c){
    var stage=Math.floor(pick(ext,'stage',(t/2.6)%3))%3, bw=w*0.27, bh=40, x1=w*0.04, x2=w*0.365, x3=w*0.69, y1=44, y2=y1+bh+34;
    var B={pc:[x1,y1,'Prog. counter'],mem:[x2,y1,'Memory'],ir:[x3,y1,'Instruction'],ctl:[x3,y2,'Control unit'],reg:[x1,y2,'Registers'],alu:[x2,y2,'ALU']};
    var act=[['pc','mem','ir'],['ir','ctl'],['ctl','reg','alu']][stage];
    function mid(k,sx,sy){return [B[k][0]+bw/2+sx*bw/2,B[k][1]+bh/2+sy*bh/2]}
    function link(a,sa,b,sb,on){var p=mid(a,sa[0],sa[1]), q=mid(b,sb[0],sb[1]); arrow(g,p[0],p[1],q[0],q[1],on?c.accent:c.line,on?2.6:1.5)}
    link('pc',[1,0],'mem',[-1,0],stage===0); link('mem',[1,0],'ir',[-1,0],stage===0); link('ir',[0,1],'ctl',[0,-1],stage===1);
    link('ctl',[-1,0],'alu',[1,0],stage===2); link('reg',[1,0],'alu',[-1,0],stage===2);
    Object.keys(B).forEach(function(k){var b=B[k], on=act.indexOf(k)>=0;
      g.fillStyle=on?c.accent:c.paper; g.strokeStyle=on?c.accent:c.ink; g.lineWidth=1.8; g.beginPath(); if(g.roundRect) g.roundRect(b[0],b[1],bw,bh,9); else g.rect(b[0],b[1],bw,bh); g.fill(); g.stroke();
      text(g,b[2],b[0]+bw/2,b[1]+bh/2+4,on?c.paper:c.ink,'center',on?'700 11.5px -apple-system, sans-serif':FONT)});
    for(var i=0;i<3;i++) text(g,(i+1)+'. '+names[i],w*(0.17+i*0.33),20,i===stage?c.accent:c.muted,'center',i===stage?'700 13px -apple-system, sans-serif':FONT);
    var words=note[stage].split(' '), line='', y=y2+bh+26; g.font=FONT;
    words.forEach(function(wd){if(g.measureText(line+wd).width>w-24){text(g,line,12,y,c.ink); y+=16; line=''} line+=wd+' '}); text(g,line,12,y,c.ink);
  },{anim:true,still:0.5,label:'Block diagram of a processor stepping through fetch, decode and execute.'});
};

/* ---------- horn: sound signals you can play ---------- */
var SETS={
  man:[['One short','Starboard',[1]],['Two short','Port',[1,1]],['Three short','Engines astern',[1,1,1]],['Five short','Danger, or doubt',[1,1,1,1,1]],['One prolonged','Bend, or leaving a berth',[4]]],
  fog:[['One prolonged','Power-driven, making way',[4]],['Two prolonged','Underway but stopped',[4,4]],['One prolonged, two short','Sailing, fishing, towing, hampered',[4,1,1]],['One prolonged, three short','Last manned vessel of a tow',[4,1,1,1]]]
};
var actx=null;
function blast(pattern){
  try{
    actx=actx||new (window.AudioContext||window.webkitAudioContext)(); if(actx.state==='suspended') actx.resume();
    var t=actx.currentTime+0.05;
    pattern.forEach(function(n){
      var len=n>1?2.0:0.45, gain=actx.createGain(), lp=actx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=700; lp.connect(gain); gain.connect(actx.destination);
      [146,220].forEach(function(f){var osc=actx.createOscillator(); osc.type='sawtooth'; osc.frequency.value=f; osc.connect(lp); osc.start(t); osc.stop(t+len+0.05)});
      gain.gain.setValueAtTime(0,t); gain.gain.linearRampToValueAtTime(0.16,t+0.05); gain.gain.setValueAtTime(0.16,t+len-0.08); gain.gain.linearRampToValueAtTime(0,t+len);
      t+=len+0.3;
    });
  }catch(e){}
}
FIG.horn=function(el,o){
  var set=SETS[o.set]||SETS.man, box=document.createElement('div'); box.className='horn';
  box.innerHTML=set.map(function(s,i){return '<button type="button" data-horn="'+i+'"><span class="horn-pat">'+s[2].map(function(n){return '<i class="'+(n>1?'long':'')+'"></i>'}).join('')+'</span><span><b>'+s[0]+'</b><small>'+s[1]+'</small></span></button>'}).join('')+'<p class="fig-cap">Tap to hear each one. Blasts are shortened here: a real short blast is about 1 second, a prolonged one 4 to 6.</p>';
  box.addEventListener('click',function(e){var b=e.target.closest('[data-horn]'); if(b) blast(set[+b.dataset.horn][2])});
  el.insertBefore(box,el.firstChild);
  return {destroy:function(){}};
};

/* ---------- static diagrams ---------- */
var SVG={
  bands:'<svg viewBox="0 0 320 190" role="img" aria-label="Energy bands. In a metal the top band is partly filled. In a semiconductor a small gap separates a full band from an empty one. In an insulator the gap is large."><g stroke="currentColor" stroke-width="1.6" fill="none"><rect x="24" y="40" width="72" height="110" rx="4"/><rect x="124" y="28" width="72" height="44" rx="4"/><rect x="124" y="96" width="72" height="54" rx="4"/><rect x="224" y="20" width="72" height="34" rx="4"/><rect x="224" y="116" width="72" height="34" rx="4"/></g><g fill="var(--tc)" opacity=".55"><rect x="25" y="96" width="70" height="53" rx="3"/><rect x="125" y="97" width="70" height="52" rx="3"/><rect x="225" y="117" width="70" height="32" rx="3"/></g><text x="60" y="172" text-anchor="middle">Metal</text><text x="160" y="172" text-anchor="middle">Semiconductor</text><text x="260" y="172" text-anchor="middle">Insulator</text><text x="60" y="86" text-anchor="middle" opacity=".7">empty states</text><text x="160" y="88" text-anchor="middle" opacity=".7">small gap</text><text x="260" y="89" text-anchor="middle" opacity=".7">large gap</text></svg>',
  forces:'<svg viewBox="0 0 320 200" role="img" aria-label="An airplane with four arrows: lift up, weight down, thrust forward, drag backward."><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M88 100Q104 87 150 86L226 90Q250 94 256 100Q246 108 224 110L124 112Q98 111 88 100Z"/><path d="M220 90L243 62L252 62L242 93Z"/><ellipse cx="152" cy="104" rx="32" ry="4.5"/></g><g stroke="var(--tc)" fill="var(--tc)" stroke-width="2.6"><path d="M152 82V34"/><path d="M152 26l-6 11h12z" stroke="none"/><path d="M152 116v48"/><path d="M152 172l-6-11h12z" stroke="none"/><path d="M84 100H40"/><path d="M32 100l11-6v12z" stroke="none"/><path d="M260 100h40"/><path d="M308 100l-11-6v12z" stroke="none"/></g><text x="162" y="38">Lift</text><text x="162" y="168">Weight</text><text x="30" y="88">Thrust</text><text x="272" y="88">Drag</text></svg>',
  divider:'<svg viewBox="0 0 320 214" role="img" aria-label="Voltage divider: 12 volts across a 3 kilohm and a 1 kilohm resistor in series. The output across the 1 kilohm resistor is 3 volts."><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M120 20V36l8 5-16 10 16 10-16 10 16 10-8 5V104"/><path d="M120 104V122l8 5-16 10 16 10-16 10 16 10-8 5V190"/><path d="M104 190h32M110 196h20M116 202h8"/><path d="M120 104H206" stroke="var(--tc)" stroke-width="2.4"/></g><circle cx="120" cy="20" r="3.5" fill="currentColor"/><circle cx="120" cy="104" r="3.5" fill="var(--tc)"/><circle cx="210" cy="104" r="4" fill="none" stroke="var(--tc)" stroke-width="2"/><text x="132" y="24">In: 12 V</text><text x="52" y="65">R1: 3 kΩ</text><text x="52" y="151">R2: 1 kΩ</text><text x="222" y="108" style="fill:var(--tc)">Out: 3 V</text></svg>',
  cgcp:'<svg viewBox="0 0 320 156" role="img" aria-label="A rocket pointing left. The center of gravity is ahead of the center of pressure, which makes it stable."><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M34 78Q62 58 96 58H252V98H96Q62 98 34 78Z"/><path d="M214 58L262 30V58M214 98L262 126V98"/></g><circle cx="150" cy="78" r="7" fill="currentColor"/><circle cx="206" cy="78" r="7" fill="none" stroke="var(--tc)" stroke-width="2.4"/><circle cx="206" cy="78" r="2" fill="var(--tc)"/><path d="M150 112H206M150 106v12M206 106v12" stroke="currentColor" stroke-width="1.2"/><text x="150" y="48" text-anchor="middle">CG</text><text x="206" y="48" text-anchor="middle" style="fill:var(--tc)">CP</text><text x="178" y="134" text-anchor="middle">Static margin</text><text x="20" y="20">Nose</text></svg>',
  buoys:'<svg viewBox="0 0 320 236" role="img" aria-label="A channel seen from above, heading in from sea. Red triangular even-numbered buoys are on the right, green square odd-numbered buoys on the left."><path d="M0 0h320v26H0z" fill="var(--dune)"/><text x="160" y="17" text-anchor="middle">Harbor</text><path d="M160 40V176" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 6" opacity=".45"/><g fill="#2E9E62"><rect x="78" y="48" width="18" height="18" rx="2"/><rect x="78" y="100" width="18" height="18" rx="2"/><rect x="78" y="152" width="18" height="18" rx="2"/></g><g fill="#D8483B"><path d="M233 46l11 20h-22z"/><path d="M233 98l11 20h-22z"/><path d="M233 150l11 20h-22z"/></g><text x="66" y="62" text-anchor="end">5</text><text x="66" y="114" text-anchor="end">3</text><text x="66" y="166" text-anchor="end">1</text><text x="254" y="62">6</text><text x="254" y="114">4</text><text x="254" y="166">2</text><path d="M160 226v-34" stroke="var(--tc)" stroke-width="2.6"/><path d="M160 182l-7 13h14z" fill="var(--tc)"/><text x="174" y="216" style="fill:var(--tc)">You, coming in from sea</text><text x="87" y="88" text-anchor="middle" opacity=".7">Port</text><text x="233" y="88" text-anchor="middle" opacity=".7">Starboard</text></svg>'
};
FIG.svg=function(el,o){el.insertAdjacentHTML('afterbegin',SVG[o.s]||''); return {destroy:function(){}}};

window.FIG={mount:function(el,o,ext){try{return (FIG[o.n]||FIG.svg)(el,o,ext)}catch(e){el.textContent='This diagram could not be drawn.'; return {destroy:function(){}}}},
  add:function(n,f){FIG[n]=f}, has:function(n){return !!FIG[n]}, names:function(){return Object.keys(FIG)}, kit:{canvas:canvas,slider:slider,text:text,arrow:arrow,dot:dot,sstep:sstep,pick:pick,plot:plot}};
})();
