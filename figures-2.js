/* Figures, part 2: shared drawing kit, data-driven figures (flow, ring, stack, bars, grid2, time,
   spectrum, venn, pareto, curve) and the aerospace and electrical animations.
   A card asks for one with fig:{n:'name', ...options}. Options must be plain data (no functions). */
(function(){
'use strict';
var FIG=window.FIG,K=FIG.kit,canvas=K.canvas,rawText=K.text,arrow=K.arrow,dot=K.dot,ss=K.sstep,NOTES=null;
var PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,abs=Math.abs,min=Math.min,max=Math.max,floor=Math.floor;
var F='600 11px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
var FB='700 12.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

/* text that never runs off the canvas: it is nudged inward, and a centered line too long to fit is shown under the figure instead */
function text(g,s,x,y,col,align,font){
  g.font=font||F;var w=g.canvas.clientWidth||300,tw=g.measureText(s).width,a=align||'left';
  if(g.getTransform&&g.getTransform().b){rawText(g,s,x,y,col,a,font||F);return}
  if(tw>w-6){if(a==='center'&&NOTES){NOTES.push(s);return}g.fillStyle=col;g.textAlign='left';g.fillText(s,3,y,w-6);return}
  if(a==='left')x=Math.max(3,Math.min(x,w-3-tw));else if(a==='right')x=Math.min(w-3,Math.max(x,3+tw));else x=Math.max(3+tw/2,Math.min(x,w-3-tw/2));
  rawText(g,s,x,y,col,a,font||F);
}
K.text=text;
function R(n,h,d,lab){FIG.add(n,function(el,o){var note=null,last='';
  var c=canvas(el,o.h||h,function(g,w,H,t,C){g.lineCap='round';g.lineJoin='round';NOTES=[];d(g,w,H,t,C,o);var s=NOTES.join(' ');NOTES=null;
    if(s!==last){last=s;if(!note&&s){note=document.createElement('div');note.className='fig-cap fig-note';var cv=el.querySelector('canvas');el.insertBefore(note,cv?cv.nextSibling:null)}if(note)note.textContent=s}
  },{anim:true,still:o.still==null?2.2:o.still,label:o.label||lab||'Animated diagram'});return c})}
function ln(g,p,col,lw,dash){g.strokeStyle=col;g.lineWidth=lw||2;g.setLineDash(dash||[]);g.beginPath();for(var i=0;i<p.length;i++){if(i)g.lineTo(p[i][0],p[i][1]);else g.moveTo(p[i][0],p[i][1])}g.stroke();g.setLineDash([])}
function rr(g,x,y,w,h,r,fill,stroke,lw){g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r||0);else g.rect(x,y,w,h);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1.5;g.stroke()}}
function ci(g,x,y,r,fill,stroke,lw){g.beginPath();g.arc(x,y,max(0,r),0,TAU);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1.5;g.stroke()}}
function A(g,a,f){g.save();g.globalAlpha=max(0,min(1,a));f();g.restore()}
function wt(g,s,x,y,mw,col,font){g.font=font||F;var L=[],c='';String(s).split(' ').forEach(function(wd){var n=c?c+' '+wd:wd;if(c&&g.measureText(n).width>mw){L.push(c);c=wd}else c=n});L.push(c);L.forEach(function(l,i){text(g,l,x,y+4+(i-(L.length-1)/2)*13,col,'center',font||F)})}
function tag(g,s,x,y,w,h,on,C){rr(g,x-w/2,y-h/2,w,h,9,on?C.accent:C.paper,on?null:C.line);wt(g,s,x,y,w-8,on?'#fff':C.ink)}
function pp(t,p){return .5-.5*cos(TAU*t/p)}
function sw(t,p){return ((t%p)+p)%p/p}
function rn(i){var x=sin(i*127.1+311.7)*43758.5453;return x-floor(x)}
function fx(g,f,a,b,col,lw,dash){var p=[];for(var i=0;i<=64;i++){var x=a+(b-a)*i/64;p.push([x,f(x)])}ln(g,p,col,lw,dash)}
function along(p,f){var L=[],T=0,i;for(i=1;i<p.length;i++){var d=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);L.push(d);T+=d}var s=sw(f,1)*T;for(i=0;i<L.length;i++){if(s<=L[i]){var k=L[i]?s/L[i]:0;return [p[i][0]+(p[i+1][0]-p[i][0])*k,p[i][1]+(p[i+1][1]-p[i][1])*k]}s-=L[i]}return p[p.length-1]}
function foil(g,x,y,c,a,fill,stroke){g.save();g.translate(x,y);g.rotate(-(a||0));g.beginPath();g.moveTo(-c/2,0);g.bezierCurveTo(-c/2,-c*.16,-c*.1,-c*.17,c/2,0);g.bezierCurveTo(c*.1,c*.05,-c/2,c*.07,-c/2,0);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=1.5;g.stroke()}g.restore()}
function zig(g,x,y,len,col){var p=[[x,y]],n=6;for(var i=0;i<n;i++)p.push([x+len*(i+.5)/n,y+(i%2?5:-5)]);p.push([x+len,y]);ln(g,p,col,2)}
K.R=R;K.ln=ln;K.rr=rr;K.ci=ci;K.A=A;K.wt=wt;K.tag=tag;K.pp=pp;K.sw=sw;K.rn=rn;K.fx=fx;K.along=along;K.foil=foil;K.zig=zig;K.F=F;K.FB=FB;

/* ================= data-driven figures ================= */
FIG.add('curve',function(el,o){
  var sp={h:o.h,x:o.x,y:o.y,xt:o.xt,yt:o.yt,xl:o.xl||'',yl:o.yl,grow:o.grow===0?0:(o.grow||7),
    curves:o.c.map(function(c){return {f:new Function('x','return '+c.f),col:c.col,dash:c.dash,label:c.l,lx:c.lx==null?o.x[1]:c.lx,la:c.la||(c.lx==null?'right':'left'),ly:c.ly}}),
    marks:(o.m||[]).map(function(m){return {x:m[0],y:m[1],label:m[2],guide:m[3],left:m[4],dy:m[5]}})};
  return K.plot(el,sp,{anim:!!sp.grow,still:6,label:o.label||'Chart'});
});
FIG.add('flow',function(el,o){
  var n=o.d.length,cols=o.cols||(n>4?Math.ceil(n/2):n),rows=Math.ceil(n/cols);
  return canvas(el,rows*58+4,function(g,w,H,t,C){
    var gap=16,bw=(w-(cols-1)*gap)/cols,k=floor(t/1.3)%n;
    o.d.forEach(function(s,i){var r=floor(i/cols),c=i%cols,x=c*(bw+gap)+bw/2,y=r*58+24;
      tag(g,s,x,y,bw,44,o.fill?i<=k:i===k,C);
      if(i<n-1&&c<cols-1) arrow(g,x+bw/2+2,y,x+bw/2+gap-2,y,C.muted,1.5);
      else if(i<n-1) text(g,'\u21B5',x+bw/2-10,y+34,C.muted,'center')});
  },{anim:true,still:0,label:o.label||'Steps in order'});
});
FIG.add('ring',function(el,o){
  return canvas(el,o.h||212,function(g,w,H,t,C){
    var n=o.d.length,cx=w/2,cy=H/2,rx=w/2-54,ry=H/2-26,f=sw(t,n*1.5),k=floor(f*n+.5)%n;
    g.strokeStyle=C.line;g.lineWidth=2;g.beginPath();g.ellipse(cx,cy,rx,ry,0,0,TAU);g.stroke();
    var a=-PI/2+TAU*f;ci(g,cx+rx*cos(a),cy+ry*sin(a),5,C.accent);
    o.d.forEach(function(s,i){var b=-PI/2+TAU*i/n;tag(g,s,cx+rx*cos(b),cy+ry*sin(b),100,36,i===k,C)});
    if(o.c) wt(g,o.c,cx,cy,Math.max(70,2*(rx-56)),C.muted);
  },{anim:true,still:0,label:o.label||'A repeating cycle'});
});
FIG.add('stack',function(el,o){
  var n=o.d.length;
  return canvas(el,n*36+2,function(g,w,H,t,C){
    var k=floor(t/1.4)%n;if(o.up)k=n-1-k;if(o.hot!=null)k=o.hot;
    o.d.forEach(function(s,i){var f=o.pyr?(.42+.58*i/max(1,n-1)):1,bw=w*f,lab=Array.isArray(s)?s[0]:s;
      tag(g,lab,w/2,i*36+17,bw,30,i===k,C);
      if(Array.isArray(s)&&!o.pyr){text(g,s[1],w-12,i*36+21,i===k?'#fff':C.muted,'right')}});
  },{anim:o.hot==null,still:0,label:o.label||'Layers'});
});
FIG.add('bars',function(el,o){
  var n=o.d.length;
  var rh=o.rh||30;
  return canvas(el,n*rh+6,function(g,w,H,t,C){
    var lw=o.lw||96,mx=0;o.d.forEach(function(d){mx=max(mx,abs(d[1]))});
    var sc=function(v){return o.log?Math.log(max(1,abs(v)))/Math.log(mx):abs(v)/mx},bw=w-lw-(o.vw||58);
    o.d.forEach(function(d,i){var y=i*rh+4,p=ss(0,1,(t%9)*1.1-i*.18),L=max(3,bw*sc(d[1])*p);
      text(g,d[0],lw-8,y+rh/2,C.ink,'right');
      A(g,o.hot==null||o.hot===i?1:.4,function(){rr(g,lw,y,L,rh-10,5,d[1]<0?C.bad:C.accent)});
      text(g,d[2]!=null?d[2]:(d[1]+(o.u||'')),lw+L+7,y+rh/2,C.muted)});
  },{anim:true,still:3,label:o.label||'Bar chart'});
});
FIG.add('grid2',function(el,o){
  return canvas(el,o.h||206,function(g,w,H,t,C){
    var L=24,B=22,cw=(w-L-6)/2,ch=(H-B-6)/2,k=o.hot!=null?o.hot:floor(t/1.6)%4;
    o.c.forEach(function(s,i){var x=L+(i%2)*(cw+6)+cw/2,y=floor(i/2)*(ch+6)+ch/2;tag(g,s,x,y,cw,ch,i===k,C)});
    text(g,o.x[0],L+cw/2,H-6,C.muted,'center');text(g,o.x[1],L+cw*1.5+6,H-6,C.muted,'center');
    g.save();g.translate(13,0);g.rotate(-PI/2);text(g,o.y[1],-ch/2,0,C.muted,'center');text(g,o.y[0],-ch*1.5-6,0,C.muted,'center');g.restore();
  },{anim:o.hot==null,still:0,label:o.label||'Two-by-two grid'});
});
FIG.add('time',function(el,o){
  return canvas(el,o.h||132,function(g,w,H,t,C){
    var n=o.d.length,y=H/2,x0=28,x1=w-28,f=min(1,sw(t,n*1.2+2)*(n*1.2+2)/(n*1.2));
    ln(g,[[x0,y],[x1,y]],C.line,3);ln(g,[[x0,y],[x0+(x1-x0)*f,y]],C.accent,3);
    o.d.forEach(function(d,i){var x=x0+(x1-x0)*i/(n-1),on=f>=i/(n-1)-.01,up=i%2===0;
      ci(g,x,y,6,on?C.accent:C.paper,on?null:C.line,2);
      text(g,d[0],x,y+(up?-14:24),on?C.ink:C.muted,'center',FB);
      wt(g,d[1],min(w-46,max(46,x)),y+(up?-36:46),88,C.muted)});
  },{anim:true,still:99,label:o.label||'Timeline'});
});
FIG.add('spectrum',function(el,o){
  return canvas(el,o.h||96,function(g,w,H,t,C){
    var n=o.d.length,sw2=w/n,k=o.hot!=null?o.hot+.5:pp(t,n*1.6)*n,ki=min(n-1,floor(k));
    o.d.forEach(function(s,i){A(g,.18+.6*(o.flat?(i===ki?1:.2):i/(n-1||1)),function(){rr(g,i*sw2+1,26,sw2-2,30,6,C.accent)});
      wt(g,s,i*sw2+sw2/2,41,sw2-6,i===ki||!o.flat&&i>n/2?'#fff':C.ink)});
    var mx=k*sw2;g.fillStyle=C.ink;g.beginPath();g.moveTo(mx,22);g.lineTo(mx-6,12);g.lineTo(mx+6,12);g.closePath();g.fill();
    if(o.l)text(g,o.l,2,76,C.muted);if(o.r)text(g,o.r,w-2,76,C.muted,'right');
  },{anim:o.hot==null,still:1,label:o.label||'A range from one end to the other'});
});
FIG.add('venn',function(el,o){
  return canvas(el,o.h||172,function(g,w,H,t,C){
    var r=min(H/2-8,w*.27),d=o.inside?0:r*.62,cx=w/2,cy=H/2,p=pp(t,4);
    if(o.inside){A(g,.14+.08*p,function(){ci(g,cx,cy,r,C.accent)});ci(g,cx,cy,r,null,C.accent,2);A(g,.5-.15*p,function(){ci(g,cx+r*.2,cy+r*.15,r*.48,C.warm)});
      wt(g,o.a,cx-r*.45,cy-r*.45,r*.9,C.ink);wt(g,o.b,cx+r*.2,cy+r*.15,r*.8,C.ink)}
    else{A(g,.2,function(){ci(g,cx-d,cy,r,C.accent)});A(g,.2,function(){ci(g,cx+d,cy,r,C.warm)});ci(g,cx-d,cy,r,null,C.accent,2);ci(g,cx+d,cy,r,null,C.warm,2);
      wt(g,o.a,cx-d-r*.4,cy,r*.9,C.ink);wt(g,o.b,cx+d+r*.4,cy,r*.9,C.ink);if(o.m)A(g,.6+.4*p,function(){wt(g,o.m,cx,cy,r*.62,C.ink,FB)})}
  },{anim:true,still:1,label:o.label||'Overlapping sets'});
});
FIG.add('pareto',function(el,o){
  return canvas(el,o.h||204,function(g,w,H,t,C){
    var n=o.d.length,tot=0,mx=0,b=H-34,top=14,bw=(w-20)/n,cum=0,pts=[],p=ss(0,1.6,t%9);
    o.d.forEach(function(d){tot+=d[1];mx=max(mx,d[1])});
    o.d.forEach(function(d,i){var h=(b-top)*d[1]/tot*p,x=10+i*bw;cum+=d[1];
      A(g,i<(o.vital||2)?1:.4,function(){rr(g,x+4,b-h,bw-8,h,4,C.accent)});
      wt(g,d[0],x+bw/2,b+15,bw-4,C.muted);pts.push([x+bw/2,b-(b-top)*cum/tot*p])});
    ln(g,pts,C.ink,2);pts.forEach(function(q){ci(g,q[0],q[1],3.5,C.ink)});
    text(g,'Line: cumulative share',12,top+2,C.ink);ln(g,[[10,b],[w-10,b]],C.line,1.5);
  },{anim:true,still:5,label:o.label||'Pareto chart: a few causes account for most of the total'});
});

/* ================= aerospace ================= */
R('press',190,function(g,w,H,t,C){
  var cx=w/2,cy=H*.52,c=w*.56,p=.75+.25*pp(t,3);
  foil(g,cx,cy,c,.09,C.ink);
  for(var i=0;i<8;i++){var u=(i+.5)/8,x=cx-c/2+c*u,top=cy-c*.13*Math.pow(sin(PI*Math.pow(u,.6)),.9)-4,L=(8+44*Math.pow(1-u,1.6)*sin(PI*min(1,u*3+.25)))*p;
    arrow(g,x,top,x,top-L,C.accent,2);
    var L2=(5+10*(1-u))*p,by=cy+c*.055+L2+4;arrow(g,x,by+2,x,by-L2,C.warm,2)}
  text(g,'Low pressure above: the bigger share of the lift',cx,14,C.accent,'center');text(g,'Slightly raised pressure below',cx,H-6,C.muted,'center');
},'Pressure around a wing: strong suction on top, a smaller push from below');
R('visc',180,function(g,w,H,t,C){
  var y0=30,y1=H-34,n=6;rr(g,10,y0-12,w-20,10,3,C.ink);rr(g,10,y1+2,w-20,10,3,C.muted);
  arrow(g,w*.3,y0-20,w*.7,y0-20,C.ink,2);text(g,'Moving plate',w*.72,y0-16,C.ink);text(g,'Still plate',w/2,y1+26,C.muted,'center');
  for(var r=0;r<n;r++){var f=1-(r+.5)/n,y=y0+(y1-y0)*(r+.5)/n;
    for(var i=0;i<7;i++){var x=10+((i*53+r*17+t*70*f)%(w-20)),hop=sin(t*2.3+i*2.1+r)*.5+.5,dy=hop>.93?(rn(i+r*7)>.5?1:-1)*(y1-y0)/n*(hop-.93)/.07:0;
      ci(g,x,y+dy,3.2,dy?C.warm:C.accent)}
    arrow(g,14,y,14+60*f+6,y,C.line,1.5)}
},'Layers of fluid between a moving and a still plate. Molecules that hop between layers carry momentum with them.');
R('bl',180,function(g,w,H,t,C){
  var b=H-26,tr=w*.52,d=function(x){return x<tr?4+1.9*Math.sqrt(x):4+1.9*Math.sqrt(tr)+(x-tr)*.16+3*sin(x*.25-t*6)*(x>tr?1:0)};
  rr(g,0,b,w,8,2,C.ink);fx(g,function(x){return b-d(x)},0,w,C.accent,2,[5,4]);
  for(var i=0;i<26;i++){var yy=6+rn(i)*(b-12),x=(rn(i+50)*w+t*90*function(){var dd=d(w*.5);return min(1,.15+(b-yy)/dd)}())%w,turb=x>tr&&b-yy<d(x);
    ci(g,x,yy+(turb?sin(t*9+i)*4:0),2.6,turb?C.warm:C.accent)}
  [w*.3,w*.82].forEach(function(x){for(var k=1;k<=4;k++){var h=d(x)*k/4,f=x<tr?min(1,1.5*k/4-.5*Math.pow(k/4,3)):Math.pow(k/4,1/7);arrow(g,x,b-h,x+34*f,b-h,C.ink,1.5)}});
  text(g,'Laminar: thin, smooth',w*.05,16,C.ink);text(g,'Turbulent: thick, mixing',w*.95,16,C.ink,'right');
},'A boundary layer growing along a surface, smooth at first and then turbulent');
R('tipvortex',180,function(g,w,H,t,C){
  var cx=w/2,cy=H*.48,s=w*.3;rr(g,cx-s,cy-4,2*s,8,4,C.ink);ci(g,cx,cy,11,C.ink);
  text(g,'Low pressure',cx,cy-26,C.accent,'center');text(g,'High pressure',cx,cy+34,C.warm,'center');
  [-1,1].forEach(function(sd){var x=cx+sd*s;for(var k=0;k<3;k++){var r=12+k*11;A(g,.8-k*.22,function(){g.strokeStyle=C.accent;g.lineWidth=2;g.beginPath();g.arc(x,cy,r,0,TAU);g.stroke();var a=-sd*t*(3.2-k*.8)+k;arrow(g,x+r*cos(a),cy+r*sin(a),x+r*cos(a-sd*.5),cy+r*sin(a-sd*.5),C.accent,2)})}});
  for(var i=-2;i<=2;i++)arrow(g,cx+i*s*.28,H-34,cx+i*s*.28,H-16-2*pp(t+i,2),C.muted,1.5);text(g,'Downwash behind the wing',cx,H-3,C.muted,'center');
},'A wing seen from behind: air spills around each tip from below to above and trails off as a vortex');
R('flap',190,function(g,w,H,t,C){
  var p=pp(t,5),cx=w*.42,cy=H*.42,c=w*.46,a=.07,hx=cx+c*.33,hy=cy+c*.33*-.07+6,fa=p*.62,sl=p*10;
  for(var i=0;i<5;i++){var y0=cy-34+i*17;fx(g,function(x){var u=(x-(cx-c/2))/c,dn=u>0?ss(0,1.3,u)*(8+34*p):0;return y0+dn-18*Math.exp(-Math.pow((x-cx)/(c*.45),2))*(i<2?1:-.3)},0,w,C.line,1.5)}
  foil(g,cx-c*.06,cy,c*.78,a,C.ink);
  g.save();g.translate(hx,hy);g.rotate(fa);rr(g,0,-5,c*.26,10,5,C.accent);g.restore();
  g.save();g.translate(cx-c*.46-sl,cy+2+sl*.4);g.rotate(-.5);rr(g,-12,-4,22,8,4,C.warm);g.restore();
  text(g,'Slat',cx-c*.5-sl,cy-12,C.warm,'center');text(g,'Flap',hx+c*.2,hy+26+p*18,C.accent,'center');
  var bx=14,by=H-22;text(g,'Maximum lift',bx,by-6,C.muted);rr(g,bx,by,w-28,10,5,C.line);rr(g,bx,by,(w-28)*(.5+.5*p),10,5,C.accent);
},'Flaps and slats extending: more camber, more air turned downward, more lift at low speed');
R('axes',170,function(g,w,H,t,C){
  var s=sin(t*1.6)*.4,cw=w/3,cy=H*.42;
  [['Roll','ailerons'],['Pitch','elevator'],['Yaw','rudder']].forEach(function(d,i){var cx=cw*i+cw/2;g.save();g.translate(cx,cy);g.rotate(s);
    g.strokeStyle=C.ink;g.fillStyle=C.ink;g.lineWidth=5;
    if(i===0){ln(g,[[-cw*.38,0],[cw*.38,0]],C.ink,5);ci(g,0,0,10,C.ink);ln(g,[[0,-8],[0,-26]],C.ink,4);ln(g,[[-14,-24],[14,-24]],C.ink,3)}
    if(i===1){g.beginPath();g.ellipse(0,0,cw*.36,8,0,0,TAU);g.fill();ln(g,[[cw*.3,0],[cw*.36,-22]],C.ink,4);ln(g,[[-8,2],[14,2]],C.accent,4)}
    if(i===2){ln(g,[[0,-cw*.36],[0,cw*.36]],C.ink,7);ln(g,[[-cw*.36,-6],[cw*.36,-6]],C.ink,5);ln(g,[[-14,cw*.32],[14,cw*.32]],C.ink,4)}
    g.restore();text(g,d[0],cx,H-24,C.ink,'center',FB);text(g,d[1],cx,H-8,C.muted,'center')});
},'The three rotations of an aircraft: roll seen from behind, pitch from the side, yaw from above');
R('prop',196,function(g,w,H,t,C){
  var cx=w*.27,cy=H/2,Rr=min(w*.22,H*.42),a=t*5,f=.25+.7*pp(t,6);
  ci(g,cx,cy,Rr,null,C.line,1.5);
  [0,PI].forEach(function(k){g.save();g.translate(cx,cy);g.rotate(a+k);g.fillStyle=C.ink;g.beginPath();g.ellipse(Rr/2,0,Rr/2,7,0,0,TAU);g.fill();g.restore()});
  ci(g,cx,cy,5,C.muted);ci(g,cx+Rr*f*cos(a),cy+Rr*f*sin(a),5,C.accent);
  var ox=w*.56,oy=H-40,vr=20+110*f*(w>330?1:.8),vf=56;
  arrow(g,ox,oy,ox+vr,oy,C.accent,2.5);arrow(g,ox+vr,oy,ox+vr,oy-vf,C.muted,2.5);arrow(g,ox,oy,ox+vr,oy-vf,C.ink,2.5);
  text(g,'Rotation speed here',ox,oy+18,C.accent);text(g,'Forward',ox+vr+6,oy-vf/2,C.muted);
  text(g,'Air meets blade at '+Math.round(Math.atan2(vf,vr)*180/PI)+'\u00B0',ox,22,C.ink);text(g,(f<.45?'Near the hub: steep':'Near the tip: shallow'),ox,38,C.muted);
},'Why a propeller blade is twisted: the rotation speed grows toward the tip, so the air arrives at a shallower angle there');
R('nozzle',186,function(g,w,H,t,C){
  var cy=H*.5,hw=function(x){var u=x/w;return u<.42?46-30*ss(0,.42,u):16+42*ss(.42,1,u)*.8};
  fx(g,function(x){return cy-hw(x)},0,w,C.ink,3);fx(g,function(x){return cy+hw(x)},0,w,C.ink,3);
  for(var i=0;i<34;i++){var s=sw(t*.22+rn(i),1),u=s<.5?s*.84*ss(-.4,.5,s)/ss(-.4,.5,.5):.42+(s-.5)*1.16,x=u*w,y=cy+(rn(i+9)*2-1)*hw(x)*.8;ci(g,x,y,2.8,u<.42?C.accent:C.warm)}
  ln(g,[[w*.42,cy-22],[w*.42,cy+22]],C.muted,1.5,[4,4]);
  text(g,'Subsonic: narrowing speeds it up',6,14,C.accent);text(g,'Mach 1',w*.42,cy-24,C.muted,'center');text(g,'Supersonic: widening speeds it up',w-6,H-6,C.warm,'right');
},'A converging-diverging nozzle: gas speeds up to Mach 1 at the throat and keeps accelerating as the bell widens');
R('vn',204,function(g,w,H,t,C){
  var L=34,b=H-30,X=function(v){return L+v/4.4*(w-L-14)},Y=function(n){return b-(n+2)/7*(b-14)},p=[],i;
  for(i=0;i<=20;i++){var v=2*i/20;p.push([X(v),Y(v*v)])}p.push([X(4),Y(4)],[X(4),Y(-1.5)],[X(1.22),Y(-1.5)]);for(i=20;i>=0;i--){v=1.22*i/20;p.push([X(v),Y(-v*v)])}
  A(g,.14,function(){g.fillStyle=C.accent;g.beginPath();p.forEach(function(q,j){j?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.fill()});ln(g,p,C.accent,2.5);
  ln(g,[[L,14],[L,b]],C.ink,1.2);ln(g,[[L,Y(0)],[w-10,Y(0)]],C.ink,1.2);ln(g,[[L,Y(1)],[w-10,Y(1)]],C.line,1,[3,4]);
  var q=along(p,t*.07);ci(g,q[0],q[1],5,C.ink);
  text(g,'Stall limit',X(.9),Y(2.4),C.ink,'right');text(g,'Structural limit',X(3),Y(4)-6,C.ink,'center');text(g,'Never-exceed speed',X(4)-6,Y(1.6),C.ink,'right');text(g,'1 g',w-12,Y(1)-4,C.muted,'right');
  text(g,'Airspeed',w/2,H-6,C.muted,'center');g.save();g.translate(12,H/2);g.rotate(-PI/2);text(g,'Load factor, g',0,0,C.muted,'center');g.restore();
},'The flight envelope: the wing stalls on the left edge, the structure limits the top, speed limits the right');
R('stage',204,function(g,w,H,t,C){
  var T=sw(t,10)*10,st=T<3.2?0:T<6.4?1:2,cx=w*.3,y=H-50-T*9,hs=[46,30,20],ws=[22,18,14],yy=y,i;
  for(i=2;i>=st;i--){rr(g,cx-ws[i]/2,yy-hs[i],ws[i],hs[i],3,i===st?C.accent:C.ink);yy-=hs[i]+2}
  g.fillStyle=C.ink;g.beginPath();g.moveTo(cx-7,yy);g.lineTo(cx,yy-14);g.lineTo(cx+7,yy);g.fill();
  if(T<9.4){g.fillStyle=C.warm;g.beginPath();g.moveTo(cx-ws[st]/2+2,y+1);g.lineTo(cx,y+16+8*sin(t*30));g.lineTo(cx+ws[st]/2-2,y+1);g.fill()}
  for(i=0;i<st;i++){var dt=T-(i+1)*3.2,dy=H-50-(i+1)*3.2*9+dt*dt*22;A(g,max(0,1-dt/2.4),function(){g.save();g.translate(cx+(i?14:-14)*dt,dy);g.rotate(dt*(i?1:-1));rr(g,-ws[i]/2,-hs[i]/2,ws[i],hs[i],3,C.muted);g.restore()})}
  var bx=w*.56,dv=[3.2,6.4,9.4];text(g,'Speed gained',bx,22,C.muted);
  ['Stage 1','Stage 2','Stage 3'].forEach(function(s,k){var f=max(0,min(1,(T-(k?dv[k-1]:0))/3.1));text(g,s,bx,52+k*40,k===st?C.ink:C.muted);rr(g,bx,58+k*40,w-bx-12,10,5,C.line);rr(g,bx,58+k*40,(w-bx-12)*f,10,5,C.accent)});
  text(g,'Empty tanks are dropped, not carried',w/2,H-6,C.muted,'center');
},'A three-stage rocket: each empty stage falls away so the next one pushes less dead weight');
R('shock',176,function(g,w,H,t,C){
  var sx=w*.5;A(g,.5+.3*pp(t,1.2),function(){rr(g,sx-2,8,4,H-44,2,C.bad)});
  for(var i=0;i<46;i++){var s=sw(t*.16+rn(i),1),up=s<.42,x=up?s/.42*sx:sx+(s-.42)/.58*(w-sx),y=12+rn(i+3)*(H-56),j=up?0:4;
    ci(g,x+(up?0:sin(t*17+i)*j),y+(up?0:cos(t*13+i*2)*j),2.8,up?C.accent:C.warm)}
  text(g,'Before: fast, cold, thin',8,H-24,C.accent);text(g,'After: slower, hot, dense',w-8,H-24,C.warm,'right');text(g,'The shock is a few molecular collisions thick',w/2,H-6,C.muted,'center');
},'A shock wave: fast orderly flow piles up across a very thin region into slower, hotter, denser gas');
R('combust',196,function(g,w,H,t,C){
  var p=ss(.25,.75,pp(t,7)),mix=function(a,b){return [a[0]+(b[0]-a[0])*p,a[1]+(b[1]-a[1])*p]},X=function(u){return u*w},Y=function(v){return v*H};
  var a=[[.22,.36],[.14,.24],[.3,.24],[.14,.48],[.3,.48],[.16,.76],[.23,.76],[.36,.76],[.43,.76]];
  var b=[[.74,.34],[.57,.68],[.67,.68],[.79,.68],[.89,.68],[.63,.34],[.85,.34],[.62,.76],[.84,.76]];
  var kind=['C','H','H','H','H','O','O','O','O'];
  A(g,sin(PI*p)*.5,function(){ci(g,w/2,H*.5,30+40*sin(PI*p),C.warm)});
  kind.forEach(function(k,i){var q=mix(a[i],b[i]),x=X(q[0])+sin(t*5+i)*1.5,y=Y(q[1])+cos(t*4+i*2)*1.5;ci(g,x,y,k==='H'?6:k==='C'?12:10,k==='H'?C.muted:k==='C'?C.ink:C.bad);text(g,k,x,y+4,'#fff','center')});
  text(g,p<.5?'Methane + 2 oxygen':'Carbon dioxide + 2 water',w/2,16,C.ink,'center',FB);text(g,'Same atoms, stronger bonds: the difference leaves as heat',w/2,H-6,C.muted,'center');
},'Combustion of methane: the same nine atoms rearrange into carbon dioxide and water, releasing energy');

/* ================= electrical ================= */
R('drift',170,function(g,w,H,t,C){
  rr(g,6,24,w-12,H-64,10,C.paper,C.line);var i,r,c;
  for(r=0;r<3;r++)for(c=0;c<8;c++)A(g,.35,function(){ci(g,30+c*(w-60)/7+sin(t*20+r*3+c)*1.2,46+r*(H-108)/2,6,C.muted)});
  for(i=0;i<14;i++){var x=6+((rn(i)*w+t*9)%(w-12)),k=t*3+i*1.7,y=34+rn(i+20)*(H-84);ci(g,x+10*sin(k*2.3)+6*sin(k*5.1),y+9*cos(k*1.9)+5*sin(k*4.3),3,C.accent)}
  arrow(g,w*.3,H-22,w*.7,H-22,C.accent,2);text(g,'Net drift: a fraction of a millimeter per second',w/2,H-4,C.muted,'center');text(g,'Electrons scatter off the vibrating lattice',w/2,15,C.ink,'center');
},'Electrons in a wire: fast random motion, constant collisions, and a very slow net drift');
R('kcl',180,function(g,w,H,t,C){
  var cx=w/2,cy=H/2+6,P=[[[14,cy],[cx,cy]],[[cx,12],[cx,cy]],[[cx,cy],[w-14,cy]]],n=[2,1,3];
  P.forEach(function(p,i){ln(g,p,C.line,6);for(var k=0;k<n[i]*2;k++){var q=along(p,t*.5+k/(n[i]*2));ci(g,q[0],q[1],3.4,i<2?C.accent:C.warm)}});
  ci(g,cx,cy,8,C.ink);text(g,'2 A in',40,cy-12,C.accent);text(g,'1 A in',cx+10,24,C.accent);text(g,'3 A out',w-40,cy-12,C.warm,'right');
  text(g,'What flows in must flow out',cx,H-8,C.muted,'center');
},'Kirchhoff’s current law at a junction: two amps and one amp in, three amps out');
R('serpar',190,function(g,w,H,t,C){
  var par=o_par(arguments[5]),L=24,Rr=w-24,T=30,B=H-30,m=(T+B)/2;
  ln(g,[[L,T],[Rr,T],[Rr,B],[L,B],[L,T]],C.line,4);ln(g,[[L-9,m-8],[L+9,m-8]],C.ink,3);ln(g,[[L-5,m+2],[L+5,m+2]],C.ink,3);rr(g,L-10,m-10,20,14,0,C.paper);ln(g,[[L-10,m-6],[L+10,m-6]],C.ink,3);ln(g,[[L-5,m+4],[L+5,m+4]],C.ink,3);
  if(!par){[w*.38,w*.68].forEach(function(x,i){rr(g,x-26,T-9,52,18,4,C.paper,C.ink,2);text(g,i?'R2':'R1',x,T+4,C.ink,'center')});
    for(var k=0;k<8;k++){var q=along([[L,T],[Rr,T],[Rr,B],[L,B],[L,T]],t*.12+k/8);ci(g,q[0],q[1],3.4,C.accent)}
    text(g,'Series: one path, the same current through both',w/2,H-6,C.muted,'center')}
  else{var x2=w*.6;ln(g,[[x2,T],[x2,B]],C.line,4);[[x2,'R1'],[Rr,'R2']].forEach(function(d){rr(g,d[0]-9,m-24,18,48,4,C.paper,C.ink,2);g.save();g.translate(d[0]+4,m);g.rotate(-PI/2);text(g,d[1],0,0,C.ink,'center');g.restore()});
    for(var j=0;j<10;j++){var pth=j%2?[[L,T],[x2,T],[x2,B],[L,B],[L,T]]:[[L,T],[Rr,T],[Rr,B],[L,B],[L,T]],q2=along(pth,t*.12+j/10);ci(g,q2[0],q2[1],3.4,j%2?C.accent:C.warm)}
    text(g,'Parallel: the current splits, the voltage is shared',w/2,H-6,C.muted,'center')}
},'Current flowing around a circuit with two resistors');
function o_par(o){return o&&o.s==='p'}
R('efield',186,function(g,w,H,t,C){
  var ax=w*.22,bx=w*.78,cy=H/2;
  for(var k=-3;k<=3;k++){var cyk=cy+k*34;g.strokeStyle=C.line;g.lineWidth=1.5;g.beginPath();g.moveTo(ax,cy);g.quadraticCurveTo(w/2,cyk+k*8,bx,cy);g.stroke();
    var s=sw(t*.3+k*.13,1),x=(1-s)*(1-s)*ax+2*s*(1-s)*w/2+s*s*bx,y=(1-s)*(1-s)*cy+2*s*(1-s)*(cyk+k*8)+s*s*cy;if(s>.08&&s<.92)ci(g,x,y,3,C.accent)}
  ci(g,ax,cy,15,C.bad);text(g,'+',ax,cy+5,'#fff','center',FB);ci(g,bx,cy,15,C.ink);text(g,'\u2212',bx,cy+5,'#fff','center',FB);
  text(g,'A small positive test charge is pushed along the lines',w/2,H-5,C.muted,'center');
},'Electric field lines run from positive charge to negative charge');
R('induct',186,function(g,w,H,t,C){
  var cy=H*.46,cx=w*.58,ph=sw(t,6),mv=ph<.4?ss(0,.4,ph):ph<.55?1:ph<.9?1-ss(.55,.9,ph):0,vel=ph<.4?sin(PI*ph/.4):ph>.55&&ph<.9?-sin(PI*(ph-.55)/.35):0,mx=w*.06+mv*w*.3;
  rr(g,mx,cy-13,70,26,4,C.bad);rr(g,mx+35,cy-13,35,26,4,C.ink);text(g,'S',mx+17,cy+4,'#fff','center');text(g,'N',mx+52,cy+4,'#fff','center');
  for(var i=0;i<7;i++){g.strokeStyle=C.accent;g.lineWidth=2.5;g.beginPath();g.ellipse(cx-36+i*12,cy,7,28,0,0,TAU);g.stroke()}
  var gx=w*.86,gy=cy;ln(g,[[cx-36,cy+28],[cx-36,H-30],[gx,H-30],[gx,gy+18]],C.line,2);ln(g,[[cx+36,cy-28],[cx+36,16],[gx,16],[gx,gy-18]],C.line,2);
  ci(g,gx,gy,18,C.paper,C.ink,2);ln(g,[[gx,gy+8],[gx+15*sin(vel*1.1),gy+8-15*cos(vel*1.1)]],C.bad,2.5);
  text(g,abs(vel)>.05?'Magnet moving: current flows':'Magnet still: no current',w/2,H-6,abs(vel)>.05?C.ink:C.muted,'center');
},'A magnet moving through a coil drives a current. A stationary magnet drives none.');
R('pn',200,function(g,w,H,t,C){
  var fwd=sw(t,8)<.5,T=28,B=H-50,m=w/2,dz=fwd?8:44,i;
  rr(g,10,T,m-10,B-T,8,C.paper,C.line);rr(g,m,T,m-10,B-T,8,C.paper,C.line);A(g,.25,function(){rr(g,m-dz,T,2*dz,B-T,0,C.muted)});
  text(g,'P side: holes',14,T-8,C.warm);text(g,'N side: electrons',w-14,T-8,C.accent,'right');
  for(i=0;i<12;i++){var y=T+10+rn(i)*(B-T-20),jx=sin(t*3+i*2)*4;
    if(fwd){var xe=w-14-((rn(i+5)*w*.9+t*50)%(w*.46+20));ci(g,xe,y,3.4,C.accent);var xh=14+((rn(i+9)*w*.9+t*50)%(w*.46+20));ci(g,xh,T+B-y,3.4,null,C.warm,2)}
    else{ci(g,m+dz+8+rn(i+5)*(m-dz-26)+jx,y,3.4,C.accent);ci(g,m-dz-8-rn(i+9)*(m-dz-26)+jx,T+B-y,3.4,null,C.warm,2)}}
  text(g,fwd?'+':'\u2212',20,H-26,C.ink,'center',FB);text(g,fwd?'\u2212':'+',w-20,H-26,C.ink,'center',FB);
  text(g,fwd?'Forward bias: the barrier shrinks and current flows':'Reverse bias: the empty zone widens and blocks',w/2,H-8,C.ink,'center');text(g,'Depletion zone',m,B+14,C.muted,'center');
},'A p-n junction under forward bias, then reverse bias');
R('dope',190,function(g,w,H,t,C){
  var cols=5,rows=3,dx=(w-60)/(cols-1),dy=(H-74)/(rows-1),r,c;
  for(r=0;r<rows;r++)for(c=0;c<cols;c++){var x=30+c*dx,y=26+r*dy;if(c<cols-1)ln(g,[[x+11,y-3],[x+dx-11,y-3]],C.line,2),ln(g,[[x+11,y+3],[x+dx-11,y+3]],C.line,2);if(r<rows-1)ln(g,[[x-3,y+11],[x-3,y+dy-11]],C.line,2),ln(g,[[x+3,y+11],[x+3,y+dy-11]],C.line,2)}
  for(r=0;r<rows;r++)for(c=0;c<cols;c++){var P=r===1&&c===2;ci(g,30+c*dx,26+r*dy,11,P?C.warm:C.muted);text(g,P?'P':'Si',30+c*dx,30+r*dy,'#fff','center')}
  var k=t*.5,ex=30+2*dx+dx*1.5*sin(k)+dx*.4*sin(k*2.7),ey=26+dy+dy*.5*sin(k*1.7+1)+8*cos(k*3.3);ci(g,ex,ey+dy*.48*0+0,4.5,C.accent);
  text(g,'Phosphorus brings a fifth electron with no bond to sit in. It wanders free.',w/2,H-6,C.muted,'center');
},'Doped silicon: one phosphorus atom in the lattice donates a free electron');
R('domains',190,function(g,w,H,t,C){
  var p=pp(t,7),cols=8,rows=4,dx=(w-20)/cols,dy=(H-60)/rows;
  for(var r=0;r<rows;r++)for(var c=0;c<cols;c++){var a0=rn(r*9+c)*TAU,a=a0*(1-ss(.15+rn(c+r*3)*.4,.95,p)),x=10+c*dx+dx/2,y=8+r*dy+dy/2,L=min(dx,dy)*.36;
    rr(g,10+c*dx+1,8+r*dy+1,dx-2,dy-2,4,C.paper,C.line,1);arrow(g,x-L*cos(a),y-L*sin(a),x+L*cos(a),y+L*sin(a),abs(sin(a))<.2&&cos(a)>0?C.accent:C.muted,2)}
  text(g,'Applied field',10,H-26,C.muted);rr(g,10,H-18,w-20,10,5,C.line);rr(g,10,H-18,(w-20)*p,10,5,C.accent);
},'Magnetic domains in iron swing into line as an outside field is applied');
R('hyst',200,function(g,w,H,t,C){
  var cx=w/2,cy=H/2-4,sx=w*.4,sy=H*.36,up=function(h){return Math.tanh((h-.28)*3.2)},dn=function(h){return Math.tanh((h+.28)*3.2)};
  ln(g,[[cx-sx,cy],[cx+sx,cy]],C.ink,1.2);ln(g,[[cx,cy-sy-8],[cx,cy+sy+8]],C.ink,1.2);
  fx(g,function(x){return cy-sy*up((x-cx)/sx)},cx-sx,cx+sx,C.accent,2.5);fx(g,function(x){return cy-sy*dn((x-cx)/sx)},cx-sx,cx+sx,C.accent,2.5);
  var s=sw(t,6),h=s<.5?-1+4*s:3-4*s,b=s<.5?up(h):dn(h);ci(g,cx+sx*h,cy-sy*b,5.5,C.ink);
  text(g,'Applied field',cx+sx,cy+16,C.muted,'right');text(g,'Magnetization',cx+6,cy-sy-2,C.muted);text(g,'Saturation',cx+sx,cy-sy+20,C.ink,'right');
  text(g,'It stays magnetized after the field is gone. The loop area is lost as heat.',cx,H-5,C.muted,'center');
},'A hysteresis loop: magnetization lags behind the applied field and saturates');
R('liion',204,function(g,w,H,t,C){
  var dis=sw(t,10)<.5,T=44,B=H-30,L=w*.12,Rx=w*.72,ew=w*.16,i;
  [L,Rx].forEach(function(x,k){rr(g,x,T,ew,B-T,6,C.paper,k?C.accent:C.ink,2);for(i=1;i<5;i++)ln(g,[[x+4,T+(B-T)*i/5],[x+ew-4,T+(B-T)*i/5]],C.line,1.5)});
  text(g,'Graphite',L+ew/2,B+16,C.ink,'center');text(g,'Metal oxide',Rx+ew/2,B+16,C.accent,'center');
  for(i=0;i<10;i++){var s=sw(t*.2+i/10,1);s=dis?s:1-s;ci(g,L+ew/2+(Rx-L)*s,T+12+rn(i)*(B-T-24)+sin(t*2+i)*3,5,C.warm)}
  var wire=[[L+ew/2,T],[L+ew/2,16],[Rx+ew/2,16],[Rx+ew/2,T]];ln(g,wire,C.line,3);
  for(i=0;i<6;i++){var q=along(wire,dis?t*.25+i/6:-(t*.25+i/6));ci(g,q[0],q[1],3,C.accent)}
  rr(g,w/2-30,6,60,20,6,dis?C.warm:C.paper,C.ink,1.5);text(g,dis?'Load':'Charger',w/2,20,C.ink,'center');
  text(g,(dis?'Discharging':'Charging')+': lithium ions cross inside, electrons go around',w/2,H-2,C.muted,'center');
},'Inside a lithium-ion cell: ions move through the electrolyte while electrons take the outside wire');
R('fet',204,function(g,w,H,t,C){
  var vg=pp(t,6),on=vg>.45,T=74,i;
  rr(g,10,T,w-20,H-T-34,8,C.paper,C.line);text(g,'P-type silicon',w/2,H-44,C.muted,'center');
  rr(g,18,T,w*.22,34,6,C.accent);rr(g,w-18-w*.22,T,w*.22,34,6,C.accent);text(g,'Source (N)',18+w*.11,T+21,'#fff','center');text(g,'Drain (N)',w-18-w*.11,T+21,'#fff','center');
  rr(g,w*.3,T-8,w*.4,8,0,C.warm);rr(g,w*.3,T-30,w*.4,22,4,C.ink);text(g,'Gate',w/2,T-15,'#fff','center');text(g,'Oxide: an insulator',w/2,T-36,C.muted,'center');
  if(on){A(g,(vg-.45)/.55,function(){rr(g,w*.26,T+1,w*.48,9,3,C.accent)});for(i=0;i<7;i++){var s=sw(t*.5+i/7,1);ci(g,18+w*.2+s*(w*.6-36),T+5.5,2.6,'#fff')}}
  rr(g,10,H-22,w-20,10,5,C.line);rr(g,10,H-22,(w-20)*vg,10,5,on?C.accent:C.muted);text(g,on?'Gate voltage above threshold: a channel forms, current flows':'Gate voltage low: no channel, switch off',w/2,12,C.ink,'center');
},'A MOSFET in cross-section: gate voltage pulls electrons up under the oxide to form a conducting channel');
R('opamp',186,function(g,w,H,t,C){
  var cy=H/2-6,G=o_n(arguments[5],'g',-4),a=11;
  fx(g,function(x){return cy+a*sin(x*.11-t*4)},8,w*.32,C.accent,2.5);
  g.fillStyle=C.paper;g.strokeStyle=C.ink;g.lineWidth=2;g.beginPath();g.moveTo(w*.38,cy-34);g.lineTo(w*.38,cy+34);g.lineTo(w*.58,cy);g.closePath();g.fill();g.stroke();text(g,'\u00D7'+G,w*.445,cy+4,C.ink,'center',FB);
  fx(g,function(x){return cy+a*G*sin((x-w*.3)*.11-t*4)},w*.64,w-8,C.warm,2.5);
  text(g,'Input',8,H-28,C.accent);text(g,'Output: '+(G<0?'flipped and ':'')+abs(G)+' times larger',w-8,H-28,C.warm,'right');text(g,'The gain is set by two resistors, not by the chip',w/2,H-6,C.muted,'center');
},'An amplifier: a small input wave becomes a larger output wave');
function o_n(o,k,d){return o&&o[k]!=null?o[k]:d}
R('bits',150,function(g,w,H,t,C){
  var n=floor(t/.9)%16,bw=min(54,(w-110)/4),x0=10;
  [8,4,2,1].forEach(function(v,i){var on=!!(n&v),x=x0+i*(bw+8);text(g,String(v),x+bw/2,22,C.muted,'center');rr(g,x,32,bw,bw,10,on?C.accent:C.paper,on?null:C.line);text(g,on?'1':'0',x+bw/2,32+bw/2+7,on?'#fff':C.muted,'center','700 20px -apple-system, sans-serif')});
  text(g,'=',x0+4*(bw+8)+8,32+bw/2+7,C.muted,'center',FB);text(g,String(n),w-34,32+bw/2+10,C.ink,'center','700 30px -apple-system, sans-serif');
  text(g,'Each place is worth twice the one to its right',w/2,H-8,C.muted,'center');
},'A four-bit binary counter counting from 0 to 15');
R('sample',196,function(g,w,H,t,C){
  var fs=10,f=1+11*pp(t,16),fa=f-fs*Math.round(f/fs),cy=H*.42,a=H*.26,X=function(u){return 10+u*(w-20)};
  fx(g,function(x){return cy-a*sin(TAU*f*(x-10)/(w-20))},10,w-10,C.line,2);
  if(f>fs/2)fx(g,function(x){return cy-a*sin(TAU*fa*(x-10)/(w-20))},10,w-10,C.bad,2,[5,4]);
  for(var k=0;k<=fs;k++){var u=k/fs,y=cy-a*sin(TAU*f*u);ln(g,[[X(u),cy],[X(u),y]],C.accent,1.5);ci(g,X(u),y,4,C.accent)}
  text(g,'Signal: '+f.toFixed(1)+' cycles   Samples: '+fs,10,H-26,C.ink);text(g,f>fs/2?'Too few samples: it reads as a false, slower wave':'More than two samples per cycle: captured',10,H-8,f>fs/2?C.bad:C.muted);
},'Sampling a wave. Below two samples per cycle, the samples trace out a false slower wave.');
R('uart',170,function(g,w,H,t,C){
  var bits=[1,0,1,0,0,0,0,0,1,0,1,1],lab=['idle','start','1','0','0','0','0','0','1','0','stop','idle'],bw=(w-16)/12,hi=40,lo=92,p=[],i;
  for(i=0;i<12;i++){var y=bits[i]?hi:lo;p.push([8+i*bw,y],[8+(i+1)*bw,y])}ln(g,p,C.ink,2.5);
  var cur=sw(t,7)*12,ci2=min(11,floor(cur));A(g,.16,function(){rr(g,8+ci2*bw,hi-12,bw,lo-hi+24,4,C.accent)});
  for(i=0;i<12;i++){text(g,lab[i],8+i*bw+bw/2,lo+28,i===ci2?C.accent:C.muted,'center');if(i)ln(g,[[8+i*bw,hi-10],[8+i*bw,lo+12]],C.line,1,[2,4])}
  text(g,'The letter A, least significant bit first',w/2,16,C.ink,'center');text(g,'No clock wire: both ends agree on the bit time in advance',w/2,H-6,C.muted,'center');
},'One byte on a UART line: a start bit, eight data bits, a stop bit');
R('resp',204,function(g,w,H,t,C,o){
  var L=30,b=H-34,T=16,X=function(u){return L+u*(w-L-10)},Y=function(v){return b-v/1.6*(b-T)},p=min(1,sw(t,9)*1.35);
  var set=o.set==='zeta'?[[.2,1,'Underdamped: \u03B6 = 0.2','accent'],[1,1,'Critical: \u03B6 = 1','ink'],[2.2,1,'Overdamped: \u03B6 = 2.2','muted']]:[[.28,.78,'P only: settles short of the target','muted'],[.22,1,'P + I: gets there, but rings','warm'],[.75,1,'P + I + D: fast and calm','accent']];
  ln(g,[[L,T],[L,b],[w-8,b]],C.ink,1.2);ln(g,[[L,Y(1)],[w-8,Y(1)]],C.muted,1.5,[5,4]);text(g,'Target',w-10,Y(1)-5,C.muted,'right');
  set.forEach(function(s,i){var z=s[0],K2=s[1],wn=9;fx(g,function(x){var u=(x-L)/(w-L-10)*1.6,y;if(z<1){var wd=wn*Math.sqrt(1-z*z);y=1-Math.exp(-z*wn*u)*(cos(wd*u)+z/Math.sqrt(1-z*z)*sin(wd*u))}else if(z===1){y=1-Math.exp(-wn*u)*(1+wn*u)}else{var q=Math.sqrt(z*z-1),s1=wn*(z-q),s2=wn*(z+q);y=1-(s2*Math.exp(-s1*u)-s1*Math.exp(-s2*u))/(s2-s1)}return Y(K2*y)},L,L+(w-L-10)*p,C[s[3]],2.5);
});
  var lx=L+ (w-L-10)*.36;set.forEach(function(s,i){ci(g,lx,b-18-(2-i)*15,4,C[s[3]]);text(g,s[2],lx+9,b-14-(2-i)*15,C.ink)});
  text(g,'Time after a step change',w/2,H-6,C.muted,'center');
},'Step responses compared');
R('bldc',196,function(g,w,H,t,C){
  var cx=w*.34,cy=H/2,Rr=min(w*.26,H*.42),a=t*1.6,k=floor(((a%TAU)+TAU)%TAU/(TAU/6));
  ci(g,cx,cy,Rr,null,C.line,2);
  for(var i=0;i<6;i++){var b=i*TAU/6+TAU/12,on=(i===(k+1)%6)||(i===(k+4)%6),x=cx+Rr*cos(b),y=cy+Rr*sin(b);g.save();g.translate(x,y);g.rotate(b);rr(g,-9,-12,18,24,5,on?C.warm:C.paper,C.ink,1.5);g.restore()}
  g.save();g.translate(cx,cy);g.rotate(a);rr(g,-Rr*.62,-11,Rr*.62,22,5,C.bad);rr(g,0,-11,Rr*.62,22,5,C.ink);text(g,'S',-Rr*.3,4,'#fff','center');text(g,'N',Rr*.3,4,'#fff','center');g.restore();
  var tx=w*.64;text(g,'Coils switch on',tx,cy-28,C.ink);text(g,'just ahead of the',tx,cy-12,C.ink);text(g,'magnet. It chases.',tx,cy+4,C.ink);text(g,'The controller',tx,cy+30,C.muted);text(g,'does the switching.',tx,cy+46,C.muted);
},'A brushless motor: the controller energizes coils in sequence and the magnet rotor follows');
R('invsq',190,function(g,w,H,t,C){
  var sx=24,cy=H/2-8;for(var i=0;i<5;i++){var r=sw(t*.25+i/5,1)*(w-30);A(g,max(0,1-r/(w-30))*.8,function(){g.strokeStyle=C.accent;g.lineWidth=2.5;g.beginPath();g.arc(sx,cy,r,-.5,.5);g.stroke()})}
  ci(g,sx,cy,7,C.ink);
  [1,2,3].forEach(function(k){var x=sx+k*(w-60)/3,s=11*k;A(g,1/(k*k)*.9+.1,function(){rr(g,x-4,cy-s,8,2*s,2,C.accent)});text(g,k===1?'1':'1/'+k*k,x,cy+s+18,C.ink,'center',FB);text(g,k+'\u00D7 distance',x,H-6,C.muted,'center')});
},'The same power spreads over an area that grows with distance squared, so intensity falls to a quarter at twice the distance');
R('phasor',200,function(g,w,H,t,C,o){
  var phi=(o.phi==null?55:o.phi)*PI/180,cx=w*.2,cy=H/2-6,Rr=min(w*.16,H*.36),a=t*1.8,x0=w*.42,x1=w-8;
  ci(g,cx,cy,Rr,null,C.line,1.5);arrow(g,cx,cy,cx+Rr*cos(a),cy-Rr*sin(a),C.accent,2.5);arrow(g,cx,cy,cx+Rr*.72*cos(a-phi),cy-Rr*.72*sin(a-phi),C.warm,2.5);
  ln(g,[[x0,cy],[x1,cy]],C.line,1.2);
  fx(g,function(x){return cy-Rr*sin(a-(x-x0)*.05)},x0,x1,C.accent,2.5);fx(g,function(x){return cy-Rr*.72*sin(a-phi-(x-x0)*.05)},x0,x1,C.warm,2.5);
  ln(g,[[cx+Rr*cos(a),cy-Rr*sin(a)],[x0,cy-Rr*sin(a)]],C.accent,1,[3,4]);
  text(g,'Voltage',x0,16,C.accent);text(g,'Current, '+Math.round(phi*180/PI)+'\u00B0 behind',x0+60,16,C.warm);text(g,'An inductor makes current lag. A capacitor makes it lead.',w/2,H-6,C.muted,'center');
},'Two rotating arrows and the waves they trace: current lagging behind voltage');
R('tube',160,function(g,w,H,t,C){
  var cy=62,n=14,sp=(w-80)/n,s=sw(t,2.4),sh=ss(0,.35,s)*sp;
  rr(g,30,cy-13,w-80,26,13,C.paper,C.line,2);
  g.save();g.beginPath();g.rect(30,cy-14,w-80,28);g.clip();for(var i=-1;i<=n;i++)ci(g,30+sp/2+i*sp+sh,cy,sp*.36,i===-1||i===n-1?C.warm:C.accent);g.restore();
  var lit=s>.02&&s<.6;A(g,lit?1:.25,function(){ci(g,w-28,cy,13,C.warm)});text(g,'Push one in here',34,cy+36,C.ink);text(g,'One leaves here at once',w-52,cy+36,C.ink,'right');
  text(g,'Each electron barely moves. The push travels at nearly light speed.',w/2,H-8,C.muted,'center');
},'A tube packed with marbles: push one in and another pops out the far end immediately');
})();
