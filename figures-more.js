/* Figures for the added units (content/more-*.js). Same pattern as figures-4.js: one block per course. */

/* ================= aero ================= */
/* Figures for the added aerospace units: pitch stability, shock systems, flutter, quadcopter control, reaction wheels. */
(function(){
'use strict';
var FIG=window.FIG,K=FIG.kit,text=K.text,arrow=K.arrow,ss=K.sstep,R=K.R,ln=K.ln,rr=K.rr,ci=K.ci,A=K.A,wt=K.wt,tag=K.tag,pp=K.pp,sw=K.sw,rn=K.rn,fx=K.fx,along=K.along,FB=K.FB;
var PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,tan=Math.tan,abs=Math.abs,min=Math.min,max=Math.max,floor=Math.floor,sqrt=Math.sqrt,exp=Math.exp,DEG=PI/180;
function poly(g,p,fill,stroke,lw){g.beginPath();for(var i=0;i<p.length;i++){if(i)g.lineTo(p[i][0],p[i][1]);else g.moveTo(p[i][0],p[i][1])}g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1.5;g.stroke()}}
/* where the ray from point p along direction d meets the line through q with direction e */
function hit(p,d,q,e){var den=d[0]*e[1]-d[1]*e[0],s=((q[0]-p[0])*e[1]-(q[1]-p[1])*e[0])/den;return [p[0]+d[0]*s,p[1]+d[1]*s]}
function dir(a){return [cos(a*DEG),-sin(a*DEG)]}

/* ---------- pitch stability: CG ahead of or behind the neutral point ---------- */
R('aero_static',200,function(g,w,H,t,C,o){
  var bad=o.s==='unstable',p=sw(t,8),u=max(0,(p-.26)/.74),gust=ss(.1,.26,p),th;
  if(bad)th=12*gust*min(3.2,exp(2.6*u));else th=12*gust*(u>0?exp(-5*u)*cos(7.5*u):1);
  var fade=bad?1-ss(.9,1,p):1,cx=w*.5,cy=H*.52,L=min(230,w*.66),xn=(bad?-1:1)*L*.14,a=th*DEG,i;
  for(i=0;i<5;i++){var sx=(sw(t*.22+rn(i),1))*w,sy=22+i*(H-70)/4.4;A(g,.5,function(){ln(g,[[sx,sy],[sx+16,sy]],C.line,2)})}
  A(g,fade,function(){
    g.save();g.translate(cx,cy);g.rotate(a);
    g.fillStyle=C.ink;g.beginPath();g.ellipse(L*.05,0,L*.5,8.5,0,0,TAU);g.fill();
    poly(g,[[L*.43,-6],[L*.55,-30],[L*.5,-30],[L*.36,-6]],C.ink);
    g.fillStyle=C.accent;g.beginPath();g.ellipse(L*.02,3,L*.13,4.5,0,0,TAU);g.fill();
    g.beginPath();g.ellipse(L*.47,-2,L*.06,3,0,0,TAU);g.fill();
    g.restore();
    var nx=cx+xn*cos(a),ny=cy+xn*sin(a),len=min(46,abs(th)*3.4);
    if(len>3)arrow(g,nx,ny-(th>0?10:-10),nx,ny-(th>0?10+len:-10-len),C.bad,3);
    ci(g,cx,cy,5.5,C.paper,C.ink,2.5);ci(g,nx,ny,4.5,C.bad);
    text(g,'CG',cx,cy+27,C.ink,'center',FB);
    text(g,'Neutral point',nx+(bad?-14:-10),ny+27+(bad?0:0),C.bad,bad?'right':'left');
    if(len>12)text(g,'extra lift',nx+(bad?-8:8),ny-18-len*.5,C.bad,bad?'right':'left');
  });
  var msg=p<.1?'Trimmed and level':p<.26?'A gust pitches the nose up':bad?'Extra lift acts ahead of the CG: the pitch-up grows':'Extra lift acts behind the CG: the nose comes back';
  text(g,msg,w/2,14,C.ink,'center',FB);
  text(g,bad?'CG behind the neutral point: unstable':'CG ahead of the neutral point: stable',w/2,H-6,C.muted,'center');
},'An airplane pitched up by a gust: with the center of gravity ahead of the neutral point the extra lift swings the nose back, with it behind the pitch-up grows');

/* ---------- shock systems: wedge and expansion fan, a ramp inlet, sharp against blunt ---------- */
function streak(g,P,ph,n,cols,brk){var i,q;for(i=0;i<n;i++){q=along(P,ph+i/n);var c=cols[0],k;for(k=0;k<brk.length;k++)if(q[0]>brk[k])c=cols[k+1];ci(g,q[0],q[1],2.6,c)}}
R('aero_shocks',200,function(g,w,H,t,C,o){
  var s=o.s||'wedge',i;
  if(s==='wedge'){
    var b=H-52,x1=w*.2,x2=w*.52,rise=(x2-x1)*tan(10*DEG),S=[x2,b-rise],top=30,be=39.3;
    poly(g,[[0,b],[x1,b],[x2,b-rise],[w,b-rise],[w,H-24],[0,H-24]],C.line);
    ln(g,[[0,b],[x1,b],[x2,b-rise],[w,b-rise]],C.ink,2);
    g.save();g.beginPath();g.rect(0,top-4,w,b-top+4);g.clip();
    var sh=hit([x1,b],dir(be),[0,top],[1,0]);ln(g,[[x1,b],sh],C.bad,3);
    [47.6,41.5,35.5,30].forEach(function(an){var e=hit(S,dir(an),[0,top],[1,0]);if(e[0]>w-4)e=hit(S,dir(an),[w-4,0],[0,1]);ln(g,[S,e],C.accent,1.4,[4,4])});
    [14,38,62,86].forEach(function(h,k){var P=[[0,b-h]],q=hit(P[0],[1,0],[x1,b],dir(be));P.push(q);
      var q2=hit(q,dir(10),S,dir(47.6));P.push(q2);var q3=hit(q2,dir(5),S,dir(30));P.push(q3);P.push([w+10,q3[1]]);
      ln(g,P,C.line,1.2);streak(g,P,t*.11+k*.07,7,[C.accent,C.warm,C.accent],[q[0],q3[0]])});
    g.restore();
    text(g,'Mach 2',8,18,C.accent,'left',FB);text(g,'Oblique shock',sh[0]-14,18,C.bad,'center');text(g,'Expansion fan',w-6,18,C.accent,'right');
    text(g,'Mach 2',8,H-33,C.ink);text(g,'Mach 1.64, pressure \u00D71.7',(x1+x2)/2+18,H-33,C.ink,'center');text(g,'Mach 2 again',w-8,H-33,C.ink,'right');
    text(g,'Turn into the flow: a shock. Turn away: a smooth fan.',w/2,H-6,C.muted,'center');
  }else if(s==='inlet'){
    var by=H-52,T0=[w*.07,by],r1=w*.23,T1=[T0[0]+r1,by-r1*tan(10*DEG)],lip=hit(T0,dir(39.3),T1,dir(59.4)),nd=[sin(20*DEG),cos(20*DEG)];
    var foot=hit(lip,nd,T1,dir(20)),xe=w-26,yt=lip[1]+12,yb=by-8;
    poly(g,[[0,by],T0,T1,foot,[foot[0]+w*.1,foot[1]+3],[xe,yb],[w,yb],[w,H-26],[0,H-26]],C.line);
    ln(g,[[0,by],T0,T1,foot,[foot[0]+w*.1,foot[1]+3],[xe,yb],[w,yb]],C.ink,2);
    poly(g,[lip,[xe,yt],[w,yt],[w,yt-9],[lip[0]+30,lip[1]-9]],C.line,C.ink,1.5);
    rr(g,xe,yt,9,yb-yt,2,C.ink);
    ln(g,[T0,lip],C.bad,2.6);ln(g,[T1,lip],C.bad,2.6);ln(g,[lip,foot],C.bad,3.4);
    [.2,.45,.7,.92].forEach(function(f,k){var y0=lip[1]+f*(by-lip[1]),P=[[0,y0]],q=hit(P[0],[1,0],T0,dir(39.3));P.push(q);
      var q2=hit(q,dir(10),T1,dir(59.4));P.push(q2);var q3=hit(q2,dir(20),lip,nd);P.push(q3);
      var ye=yt+f*(yb-yt);P.push([q3[0]+(xe-q3[0])*.45,(q3[1]+ye)/2-3]);P.push([xe,ye]);
      streak(g,P,t*.1+k*.09,6,[C.accent,C.accent,C.warm,C.bad],[q[0],q2[0],q3[0]])});
    var ry=H-31;text(g,'Mach 2',4,ry,C.ink,'left',FB);text(g,'1.64',(T0[0]+T1[0])/2+16,ry,C.ink,'center',FB);text(g,'1.28',(T1[0]+foot[0])/2+6,ry,C.ink,'center',FB);
    text(g,'0.79',foot[0]+30,ry,C.ink,'center',FB);text(g,'0.5 at engine',w-4,ry,C.ink,'right',FB);
    text(g,'Two ramp shocks, then one weak normal shock',w/2,13,C.ink,'center',FB);
    text(g,'Total pressure kept: 95%. One normal shock alone: 72%.',w/2,H-6,C.muted,'center');
  }else{
    var cy=H*.46,hw=w/2,ax=hw*.2,bl=hw*.62,half=13*DEG,gl=.5+.5*sin(t*4);
    /* sharp */
    poly(g,[[ax,cy],[ax+bl,cy-bl*tan(half)],[ax+bl,cy+bl*tan(half)]],C.ink);
    [1,-1].forEach(function(sg){ln(g,[[ax,cy],[ax+bl+8,cy-sg*(bl+8)*tan(24*DEG)]],C.bad,2.6)});
    A(g,.45+.4*gl,function(){ci(g,ax+3,cy,9,C.bad)});
    for(i=0;i<8;i++){var y0=cy+(i-3.5)*13,f=sw(t*.3+rn(i),1),x=f*(hw-8),xs=ax+abs(y0-cy)/tan(24*DEG),yy=y0;
      if(x>xs)yy=y0+(y0>cy?1:-1)*(x-xs)*tan(13*DEG);if(x>ax+bl+6)continue;ci(g,x,yy,2.5,x>xs?C.warm:C.accent)}
    /* blunt */
    var bx=hw+hw*.6,Rb=46,face=function(y){return bx+y*y/(2*90)},sk=function(y){return bx-15+y*y/(2*64)},p=[],q=[];
    for(i=-20;i<=20;i++){var y=i/20*Rb;p.push([face(y),cy+y])}
    poly(g,p.concat([[face(Rb)+26,cy+Rb*.7],[face(Rb)+26,cy-Rb*.7]]),C.ink);
    for(i=-20;i<=20;i++){var ys=i/20*(Rb+16);q.push([sk(ys),cy+ys])}
    g.beginPath();q.forEach(function(v,k){if(k)g.lineTo(v[0],v[1]);else g.moveTo(v[0],v[1])});for(i=p.length-1;i>=0;i--)g.lineTo(p[i][0],p[i][1]);g.closePath();A(g,.28+.14*gl,function(){g.fillStyle=C.warm;g.fill()});
    ln(g,q,C.bad,3);
    for(i=0;i<8;i++){var yb0=(i-3.5)*12,sg=yb0>0?1:-1,P=[[hw+6,cy+yb0],[sk(yb0),cy+yb0]],k;
      for(k=1;k<=4;k++){var yk=yb0+(sg*(Rb+8)-yb0)*k/4;P.push([(face(yk)+sk(yk))/2,cy+yk])}
      P.push([w-2,cy+sg*(Rb+17)]);var ph=sw(t*.16+rn(i+9),1),pt=along(P,ph);ci(g,pt[0],pt[1],2.5,pt[0]>sk(yb0)+1||abs(pt[1]-cy)>abs(yb0)+1?C.warm:C.accent)}
    ln(g,[[hw,24],[hw,H-44]],C.line,1,[3,4]);
    text(g,'Sharp',hw*.5,14,C.ink,'center',FB);text(g,'Blunt',hw*1.5,14,C.ink,'center',FB);
    text(g,'Shock sits on the tip',hw*.5,H-36,C.ink,'center');text(g,'Shock stands off',hw*1.5,H-36,C.ink,'center');
    text(g,'Tip takes the heat',hw*.5,H-21,C.bad,'center');text(g,'Hot air flows away',hw*1.5,H-21,C.bad,'center');
    text(g,'A blunt nose leaves most of the heat in the air',w/2,H-5,C.muted,'center');
  }
},'Supersonic flow meeting a wedge, a ramp inlet or a blunt body, with the shock waves each one makes');

/* ---------- flutter: twist in step with the motion pumps energy in ---------- */
R('aero_flutter',204,function(g,w,H,t,C){
  var p=sw(t,8),om=TAU*1.15,cy=H*.46,c=min(78,w*.22);
  [0,1].forEach(function(k){var cx=w*(k?.75:.25),amp=k?min(30,5*exp(3*p)):30*exp(-2.2*p)+3,fade=k?1-ss(.92,1,p):1-ss(.92,1,p),
      z=amp*cos(om*t),v=-sin(om*t),th=(k?1:-1)*v*13*DEG*(amp/30),vl=v*(8+20*amp/30),y=cy-z;
    ln(g,[[cx-c*.8,cy],[cx+c*.8,cy]],C.line,1,[3,4]);
    A(g,fade,function(){
      g.save();g.translate(cx,y);g.rotate(th);K.foil(g,0,0,c,0,C.ink);g.restore();
      var lx=cx-c*.22,ll=(k?1:-1)*v*(8+24*amp/30);if(abs(ll)>3)arrow(g,lx,y-(ll>0?9:-9),lx,y-(ll>0?9+ll:-9+ll),C.accent,3);
      var vx=cx+c*.72;if(abs(vl)>3)arrow(g,vx,y,vx,y-vl,C.muted,2);
    });
    text(g,k?'Above flutter speed':'Below flutter speed',cx,14,C.ink,'center',FB);
    text(g,k?'Lift pushes with the motion':'Lift pushes against the motion',cx,H-38,k?C.bad:C.ink,'center');
    text(g,k?'It grows':'It dies out',cx,H-23,k?C.bad:C.muted,'center');
  });
  ln(g,[[w/2,24],[w/2,H-48]],C.line,1,[3,4]);
  text(g,'Blue: lift from the twist. Gray: which way the wing is moving.',w/2,H-5,C.muted,'center');
},'A wing section bending and twisting: when the twist is timed so lift pushes against the motion it dies out, when lift pushes with the motion it grows');

/* ---------- quadcopter from above: spin directions, and how speed changes steer it ---------- */
R('aero_quad',214,function(g,w,H,t,C,o){
  var hov=o.m==='hover',T=12,p=hov?0:sw(t,T),mode=hov?0:floor(p*4),u=hov?0:p*4-mode,cx=w/2,cy=H*.47,arm=min(56,H*.27),r=min(22,arm*.4);
  var e=ss(.1,.3,u)*(1-ss(.72,.92,u)),yawd=mode===1?(u<.5?1:-1):0,ye=mode===1?(u<.5?ss(.06,.2,u)*(1-ss(.36,.48,u)):ss(.54,.68,u)*(1-ss(.84,.96,u))):0;
  var yaw=0;if(mode===1){var f=function(x){return x<.5?ss(.08,.46,x):1-ss(.56,.94,x)};yaw=-20*DEG*f(u)}
  /* motors: front-left cw, front-right ccw, rear-left ccw, rear-right cw; front is up the screen */
  var M=[[-1,-1,1],[1,-1,-1],[-1,1,-1],[1,1,1]],sp=M.map(function(m){var d=0;if(mode===1)d=m[2]*yawd*ye;if(mode===2)d=m[1]*e;if(mode===3)d=-m[0]*e;return d});
  var dx=mode===3?e*14:0,dy=mode===2?-e*14:0;
  g.save();g.translate(cx+dx,cy+dy);g.rotate(yaw);
  M.forEach(function(m){ln(g,[[0,0],[m[0]*arm*.72,m[1]*arm*.72]],C.ink,5)});
  rr(g,-13,-17,26,34,6,C.ink);poly(g,[[0,-27],[-7,-17],[7,-17]],C.ink);
  M.forEach(function(m,i){var x=m[0]*arm*.72,y=m[1]*arm*.72,col=m[2]>0?C.accent:C.warm,d=sp[i],ang=m[2]*t*(7+d*5)+i;
    A(g,.16+.2*max(0,d)+(d<0?-.08:0),function(){ci(g,x,y,r,col)});ci(g,x,y,r,null,col,d>0.3?3.5:1.8);
    ln(g,[[x-r*.9*cos(ang),y-r*.9*sin(ang)],[x+r*.9*cos(ang),y+r*.9*sin(ang)]],col,3);ci(g,x,y,3,C.ink);
    if(abs(d)>.3){g.save();g.translate(x,y);g.rotate(-yaw);ci(g,0,0,8.5,C.paper,col,1.5);ln(g,[[-4.5,0],[4.5,0]],C.ink,2.4);if(d>0)ln(g,[[0,-4.5],[0,4.5]],C.ink,2.4);g.restore()}
    var a0=m[2]>0?-2.2:-.9,a1=m[2]>0?-.9:-2.2;g.strokeStyle=col;g.lineWidth=1.8;g.beginPath();g.arc(x,y,r+5,a0,a1,m[2]<0);g.stroke();
    var hx=x+(r+5)*cos(a1),hy=y+(r+5)*sin(a1),tg=a1+(m[2]>0?PI/2:-PI/2);poly(g,[[hx+5*cos(tg),hy+5*sin(tg)],[hx+4*cos(tg+2.3),hy+4*sin(tg+2.3)],[hx+4*cos(tg-2.3),hy+4*sin(tg-2.3)]],col);
  });
  g.restore();
  ci(g,10,12,4.5,C.accent);text(g,'clockwise',19,16,C.muted);ci(g,w-10,12,4.5,C.warm);text(g,'counter-clockwise',w-19,16,C.muted,'right');
  var L1=['Hover','Yaw','Pitch','Roll'][mode],L2=hov?'Two spin each way, so their reaction torques cancel':['All four equal: torques cancel, thrust equals weight','Plus pair faster: the frame twists the opposite way','Rear pair faster: the tail rises and it flies forward','Left pair faster: the left side rises, it slides right'][mode];
  if(!hov)text(g,L1,w/2,H-22,C.ink,'center',FB);
  text(g,L2,w/2,H-6,C.muted,'center');
},'A quadcopter seen from above: two propellers spin clockwise and two counter-clockwise, and changing their speeds in pairs makes it yaw, pitch or roll');

/* ---------- reaction wheel: the wheel spins one way, the spacecraft turns the other ---------- */
R('aero_wheel',204,function(g,w,H,t,C){
  var T=12,p=sw(t,T),half=p<.5?0:1,u=p*2-half,sgn=half?-1:1,cx=w*.33,cy=H*.47,i;
  var wsp=function(x){return ss(.1,.3,x)*(1-ss(.6,.8,x))},om=wsp(u),I=0,n=40;for(i=0;i<n;i++)I+=wsp(u*(i+.5)/n)*u/n;
  var tot=0;for(i=0;i<n;i++)tot+=wsp((i+.5)/n)/n;
  var frac=I/tot,body=-(half?1-frac:frac)*70*DEG,wh=(half?tot-I:I)*60+(half?0:0),bw=min(40,w*.12);
  /* targets */
  var Rr=min(74,H*.36);[[-90,'A'],[-160,'B']].forEach(function(d){var a=d[0]*DEG;ci(g,cx+Rr*cos(a),cy+Rr*sin(a),3.5,C.muted);text(g,d[1],cx+(Rr+12)*cos(a),cy+(Rr+12)*sin(a)+4,C.muted,'center')});
  g.save();g.translate(cx,cy);g.rotate(body);
  rr(g,-bw*1.9,-5,bw*1.15,10,2,C.accent);rr(g,bw*.75,-5,bw*1.15,10,2,C.accent);
  rr(g,-bw*.75,-bw*.75,bw*1.5,bw*1.5,7,C.paper,C.ink,2.5);
  ln(g,[[0,-bw*.75],[0,-bw*1.35]],C.ink,4);poly(g,[[0,-bw*1.6],[-6,-bw*1.3],[6,-bw*1.3]],C.ink);
  g.restore();
  g.save();g.translate(cx,cy);g.rotate(body+wh*sgn*.9);ci(g,0,0,bw*.52,null,C.warm,4);for(i=0;i<3;i++){var a=i*TAU/3;ln(g,[[0,0],[bw*.52*cos(a),bw*.52*sin(a)]],C.warm,3)}ci(g,0,0,3,C.warm);g.restore();
  /* momentum bars */
  var bx=w*.74,base=cy,hgt=om*sgn*44,gw=min(30,w*.085);
  ln(g,[[bx-gw*1.7,base],[bx+gw*1.7,base]],C.ink,1.2);
  rr(g,bx-gw*1.3,hgt>0?base-hgt:base,gw,abs(hgt),2,C.warm);rr(g,bx+gw*.3,hgt>0?base:base+hgt,gw,abs(hgt),2,C.accent);
  text(g,'Angular momentum',bx,16,C.ink,'center',FB);text(g,'wheel',bx-gw*.8,base+62,C.warm,'center');text(g,'body',bx+gw*.8,base+62,C.accent,'center');
  text(g,'total: zero',bx,base-56,C.muted,'center');
  var msg=u<.1?'At rest, pointing at '+(half?'B':'A'):u<.3?'Wheel spins up: body starts turning':u<.6?'Wheel steady: body turns steadily':u<.8?'Wheel brakes: body slows':'Stopped, now pointing at '+(half?'A':'B');
  text(g,msg,w/2,H-22,C.ink,'center',FB);
  text(g,'Whatever spin the wheel gains, the body gets the opposite.',w/2,H-6,C.muted,'center');
},'A spacecraft with a reaction wheel inside: the wheel spins up one way and the body turns the other way, then both stop with the spacecraft pointing in a new direction');
})();

/* ================= ee ================= */
/* Figures for the added electrical lessons: bipolar transistor, buck converter, H-bridge, transmission-line reflections, QAM constellation. */
(function(){
'use strict';
var FIG=window.FIG,K=FIG.kit,text=K.text,arrow=K.arrow,ss=K.sstep,R=K.R,ln=K.ln,rr=K.rr,ci=K.ci,A=K.A,wt=K.wt,tag=K.tag,pp=K.pp,sw=K.sw,rn=K.rn,fx=K.fx,along=K.along,FB=K.FB;
var PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,abs=Math.abs,min=Math.min,max=Math.max,floor=Math.floor,sqrt=Math.sqrt,exp=Math.exp;

/* An NPN transistor: electrons from the emitter cross the thin base; most are swept into the collector, a few recombine and are replaced through the base lead. */
R('ee_bjt',226,function(g,w,H,t,C){
  var s=sw(t,10),drive=s<.12?0:s<.3?ss(.12,.3,s):s<.82?1:1-ss(.82,.95,s),on=drive>.5;
  var T=34,B=H-104,x0=10,xb=w*.44,bw=max(16,w*.07),x1=w-10,bx=xb+bw/2,i;
  rr(g,x0,T,xb-x0,B-T,7,C.paper,C.accent,2);rr(g,xb+bw,T,x1-xb-bw,B-T,7,C.paper,C.accent,2);rr(g,xb,T,bw,B-T,0,C.paper,C.warm,2);
  A(g,.16,function(){rr(g,xb,T,bw,B-T,0,C.warm)});
  text(g,'Emitter (N)',x0+4,T-8,C.accent);text(g,'Base (P)',bx,T-8,C.warm,'center');text(g,'Collector (N)',x1-4,T-8,C.accent,'right');
  /* base lead */
  ln(g,[[bx,B],[bx,B+26]],C.warm,2.5);ci(g,bx,B+28,4,C.warm);
  if(drive>.02){A(g,drive,function(){
    for(i=0;i<21;i++){
      var f=sw(t*.22+i/21,1),lost=i%7===3,y=T+10+rn(i+3)*(B-T-20),stop=(bx-x0)/(x1-x0);
      if(!lost){ci(g,x0+f*(x1-x0),y,3.4,C.accent);continue}
      if(f<stop)ci(g,x0+f*(x1-x0),y,3.4,C.accent);
      else if(f<stop+.12){var k=(f-stop)/.12;A(g,drive*(1-k),function(){ci(g,bx,y,3.4+5*k,null,C.warm,2)})}
      /* the hole that will meet it rises from the base lead */
      if(f>stop-.16&&f<stop){var q=(f-stop+.16)/.16;ci(g,bx,B-(B-y)*q,3.4,null,C.warm,2)}
    }
    arrow(g,x0+8,B+10,xb-8,B+10,C.accent,2);arrow(g,xb+bw+8,B+10,x1-8,B+10,C.accent,2);
    text(g,'Base: small current',bx-10,B+32,C.warm,'right');text(g,'Collector: 100\u00D7 larger',bx+10,B+32,C.accent);
  })}
  else{for(i=0;i<8;i++){ci(g,x0+14+rn(i)*(xb-x0-30)+sin(t*3+i)*3,T+10+rn(i+9)*(B-T-20),3.4,C.accent);ci(g,xb+bw+16+rn(i+20)*(x1-xb-bw-32)+cos(t*3+i)*3,T+10+rn(i+31)*(B-T-20),3.4,C.accent)}
    text(g,'Base lead',bx+10,B+32,C.warm)}
  text(g,on?'Base drive on: electrons flood the thin base':'No base drive: both junctions block',w/2,B+54,C.ink,'center');
  rr(g,x0,B+62,w-20,8,4,C.line);rr(g,x0,B+62,(w-20)*drive,8,4,on?C.warm:C.muted);
  text(g,on?'Most are swept into the collector. A few meet a hole.':'Dots are electrons. Rings are holes.',w/2,H-8,C.muted,'center');
},'An NPN transistor in cross-section: electrons from the emitter cross the thin base and are collected, while a few recombine and are replaced through the base lead');

/* A buck converter: the switch connects the input, then the coil keeps current flowing through the diode. */
function coil(g,x1,x2,y,col){var n=4,d=(x2-x1)/n;g.strokeStyle=col;g.lineWidth=2.5;g.beginPath();for(var i=0;i<n;i++){g.moveTo(x1+i*d+d,y);g.arc(x1+i*d+d/2,y,d/2,0,PI,true)}g.stroke()}
R('ee_buck',226,function(g,w,H,t,C){
  var P=3.2,D=.4,s=sw(t,P),on=s<D,yt=46,yb=104,xs=24,xw1=50,xw2=84,xn=102,xl1=122,xl2=w*.56,xc=w*.7,xr=w-30,i;
  /* wires */
  ln(g,[[xs,yt],[xw1,yt]],C.line,2.5);ln(g,[[xw2,yt],[xl1,yt]],C.line,2.5);ln(g,[[xl2,yt],[xr,yt],[xr,yt+16]],C.line,2.5);ln(g,[[xr,yb-16],[xr,yb],[xs,yb]],C.line,2.5);
  ln(g,[[xs,yt],[xs,yt+18]],C.line,2.5);ln(g,[[xs,yb-18],[xs,yb]],C.line,2.5);
  /* source */
  ln(g,[[xs-10,yt+22],[xs+10,yt+22]],C.ink,2.5);ln(g,[[xs-5,yt+30],[xs+5,yt+30]],C.ink,2.5);ln(g,[[xs,yt+18],[xs,yt+22]],C.line,2.5);ln(g,[[xs,yt+30],[xs,yb-18]],C.line,2.5);
  text(g,'16 V',xs+14,yt+31,C.muted);
  /* switch */
  ci(g,xw1,yt,3,C.ink);ci(g,xw2,yt,3,C.ink);ln(g,[[xw1,yt],on?[xw2,yt]:[xw2-6,yt-15]],on?C.accent:C.ink,3);text(g,'Switch',(xw1+xw2)/2,yt-20,on?C.accent:C.muted,'center');
  /* diode from the bottom rail up to the switch node */
  ln(g,[[xn,yb],[xn,yb-18]],C.line,2.5);ln(g,[[xn,yt+18],[xn,yt]],C.line,2.5);
  g.fillStyle=on?C.muted:C.warm;g.beginPath();g.moveTo(xn-9,yb-18);g.lineTo(xn+9,yb-18);g.lineTo(xn,yt+20);g.closePath();g.fill();ln(g,[[xn-9,yt+19],[xn+9,yt+19]],on?C.muted:C.warm,2.5);
  text(g,'Diode',xn+13,(yt+yb)/2+4,on?C.muted:C.warm);
  /* coil */
  coil(g,xl1,xl2,yt,C.ink);text(g,'Coil',(xl1+xl2)/2,yt-20,C.ink,'center');
  /* capacitor */
  ln(g,[[xc,yt],[xc,yt+24]],C.line,2.5);ln(g,[[xc,yt+32],[xc,yb]],C.line,2.5);ln(g,[[xc-9,yt+24],[xc+9,yt+24]],C.ink,2.5);ln(g,[[xc-9,yt+32],[xc+9,yt+32]],C.ink,2.5);text(g,'C',xc-14,yt+32,C.muted,'right');
  /* load */
  rr(g,xr-8,yt+16,16,yb-yt-32,3,C.paper,C.ink,2);text(g,'5 V',xr-12,yt+32,C.ink,'right');text(g,'load',xr-12,yt+46,C.muted,'right');
  /* moving charge */
  var path=on?[[xs,yb],[xs,yt],[xr,yt],[xr,yb],[xs,yb]]:[[xn,yb],[xn,yt],[xr,yt],[xr,yb],[xn,yb]],n=on?9:7;
  for(i=0;i<n;i++){var q=along(path,t*.3+i/n);ci(g,q[0],q[1],3.4,on?C.accent:C.warm)}
  text(g,on?'Switch on: the input drives current through the coil':'Switch off: the coil keeps its current going through the diode',w/2,14,C.ink,'center');
  /* inductor current trace */
  var L=40,Rr=w-14,ty=yb+26,tb=H-26,X=function(u){return L+u*(Rr-L)},Y=function(v){return tb-(.25+.5*v)*(tb-ty)},cur=function(u){var f=u-floor(u);return f<D?f/D:1-(f-D)/(1-D)},p=[],k;
  for(k=0;k<3;k++)A(g,.14,function(){rr(g,X(k/3),ty,(Rr-L)/3*D,tb-ty,0,C.accent)});
  ln(g,[[L,ty],[L,tb],[Rr,tb]],C.ink,1.2);
  for(i=0;i<=120;i++){var u=i/120*3;p.push([X(u/3),Y(cur(u))])}ln(g,p,C.ink,2.2);
  var u2=sw(t,3*P)*3;ci(g,X(u2/3),Y(cur(u2)),5,on?C.accent:C.warm);
  ln(g,[[L,Y(.5)],[Rr,Y(.5)]],C.muted,1.2,[4,4]);
  g.save();g.translate(14,(ty+tb)/2);g.rotate(-PI/2);text(g,'Coil current',0,0,C.muted,'center');g.restore();
  text(g,'Shaded: switch on. The current only ripples around its average.',w/2,H-8,C.muted,'center');
},'A buck converter: with the switch on the input drives current through the coil to the load; with it off the coil keeps the current flowing through the diode, and the coil current ripples up and down around its average');

/* An H-bridge driving a motor forward, braking, and in reverse. */
R('ee_hbridge',214,function(g,w,H,t,C){
  var ph=floor(sw(t,12)*4),f=sw(t,3),yt=38,yb=H-52,xL=w*.26,xR=w*.74,m=(yt+yb)/2,cx=w/2,i;
  var st=[[1,0,0,1],[0,1,0,1],[0,1,1,0],[0,1,0,1]];
  var on=st[ph],names=['Q1','Q2','Q3','Q4'],lab=['Q1 and Q4 on: current runs left to right','Q2 and Q4 on: the motor is shorted and brakes','Q3 and Q2 on: current runs right to left','Q2 and Q4 on: the motor is shorted and brakes'];
  ln(g,[[xL-40,yt],[xR+40,yt]],C.line,2.5);ln(g,[[xL-40,yb],[xR+40,yb]],C.line,2.5);text(g,'Battery +',xL-40,yt-7,C.muted);text(g,'Ground',xL-40,yb+15,C.muted);
  ln(g,[[xL,yt],[xL,yb]],C.line,2.5);ln(g,[[xR,yt],[xR,yb]],C.line,2.5);ln(g,[[xL,m],[xR,m]],C.line,2.5);
  /* current */
  var path=ph===0?[[xL-40,yt],[xL,yt],[xL,m],[xR,m],[xR,yb],[xR+40,yb]]:ph===2?[[xR+40,yt],[xR,yt],[xR,m],[xL,m],[xL,yb],[xL-40,yb]]:ph===1?[[xR,m],[xL,m],[xL,yb],[xR,yb],[xR,m]]:[[xL,m],[xR,m],[xR,yb],[xL,yb],[xL,m]];
  var n=slow?6:8;A(g,slow?max(0,1-f*1.4):1,function(){for(i=0;i<n;i++){var q=along(path,(slow?(f-.5*f*f)*.9:t*.35)+i/n);ci(g,q[0],q[1],3.6,slow?C.warm:C.accent)}});
  [[xL,(yt+m)/2],[xL,(m+yb)/2],[xR,(yt+m)/2],[xR,(m+yb)/2]].forEach(function(p,k){rr(g,p[0]-17,p[1]-12,34,24,6,on[k]?C.accent:C.paper,on[k]?null:C.ink,1.5);text(g,names[k],p[0],p[1]+4,on[k]?'#fff':C.muted,'center',FB);
    text(g,on[k]?'on':'off',p[0]+(k<2?-24:24),p[1]+4,on[k]?C.accent:C.muted,k<2?'right':'left')});
  /* motor */
  var spin=ph===0?1:ph===2?-1:0,slow=ph===1||ph===3,sp=slow?max(0,1-f*1.6):1,dir=ph===1?1:ph===3?-1:spin,ang=dir*(slow?(f-.8*f*f)*14:t*5);
  ci(g,cx,m,21,C.paper,C.ink,2);g.save();g.translate(cx,m);g.rotate(ang);ln(g,[[-13,0],[13,0]],C.ink,3);ln(g,[[0,-13],[0,13]],C.muted,2);g.restore();text(g,'Motor',cx,m-28,C.ink,'center');
  text(g,lab[ph],w/2,14,C.ink,'center');
  text(g,ph===0?'Forward':ph===2?'Reverse':'Brake',cx,m+38,ph%2?C.warm:C.accent,'center',FB);
  text(g,'Q1 with Q2, or Q3 with Q4, would short the battery',w/2,H-8,C.bad,'center');
},'An H-bridge: two diagonal switches drive the motor one way, the other diagonal reverses it, and the two lower switches together short the motor to brake it');

/* A pulse on a transmission line reflecting from an open end, a shorted end and a matched load. */
R('ee_tline',204,function(g,w,H,t,C){
  var per=5,k=floor(sw(t,3*per)*3),s=sw(t,per),G=[1,-1,0][k],x0=34,x1=w-46,L=x1-x0,y0=96,yb=142,amp=26,sig=L*.07;
  var xp=-L*.2+s*L*2.4,v=function(x){var a=x-x0,inc=exp(-(a-xp)*(a-xp)/(2*sig*sig)),ref=G*exp(-(a-(2*L-xp))*(a-(2*L-xp))/(2*sig*sig));return inc+ref};
  ln(g,[[x0,y0],[x1,y0]],C.line,3);ln(g,[[x0,yb],[x1,yb]],C.line,3);
  /* source */
  ci(g,x0-14,(y0+yb)/2,11,C.paper,C.ink,2);ln(g,[[x0-14,y0],[x0,y0]],C.line,3);ln(g,[[x0-14,yb],[x0,yb]],C.line,3);ln(g,[[x0-14,y0],[x0-14,(y0+yb)/2-11]],C.line,3);ln(g,[[x0-14,yb],[x0-14,(y0+yb)/2+11]],C.line,3);
  fx(g,function(x){return (y0+yb)/2-4*sin((x-x0+14)*.5)},x0-20,x0-8,C.ink,1.5);
  /* end */
  if(k===1)ln(g,[[x1,y0],[x1,yb]],C.ink,3);
  if(k===2){ln(g,[[x1,y0],[x1+14,y0],[x1+14,y0+10]],C.line,3);ln(g,[[x1,yb],[x1+14,yb],[x1+14,yb-10]],C.line,3);rr(g,x1+7,y0+10,14,yb-y0-20,3,C.paper,C.ink,2)}
  if(k===0){ci(g,x1,y0,3.5,C.ink);ci(g,x1,yb,3.5,C.ink)}
  text(g,['Open end','Shorted end','Matched load'][k],x1+26,yb+18,C.ink,'right');
  /* voltage along the line */
  var p=[],i;for(i=0;i<=120;i++){var x=x0+L*i/120;p.push([x,y0-amp*v(x)])}ln(g,p,C.accent,2.6);
  var back=xp>L;
  if(xp>L*.05&&xp<L*.9)arrow(g,x0+xp-10,y0-amp-12,x0+xp+14,y0-amp-12,C.accent,2);
  if(G&&back&&2*L-xp>L*.1&&2*L-xp<L*.95){var xr=x0+2*L-xp;arrow(g,xr+10,y0-G*amp-(G>0?12:-12),xr-14,y0-G*amp-(G>0?12:-12),C.warm,2)}
  text(g,'Source',x0-26,yb+18,C.muted);
  text(g,['Open end: the pulse bounces back the same way up','Shorted end: the pulse bounces back upside down','Load equals the line impedance: all of it is absorbed'][k],w/2,14,C.ink,'center');
  text(g,['Reflection +1. For a moment the end sees double the voltage.','Reflection \u22121. The voltage at a short must stay zero.','Reflection 0. Nothing comes back.'][k],w/2,H-8,C.muted,'center');
  text(g,'Voltage along the line',x0,y0+16,C.muted);
},'A voltage pulse traveling down a transmission line: it reflects upright from an open end, inverted from a shorted end, and is fully absorbed by a load equal to the line impedance');

/* A 16-QAM constellation: noise smears each point into a cloud until neighbors overlap. */
R('ee_qam',214,function(g,w,H,t,C){
  var p=pp(t,11),sg=.1+.5*ss(.08,.92,p),S=min(H-44,w*.5),cx=12+S/2,cy=22+S/2,u=S/8.6,i,bad=0,N=96;
  var cell=function(v){return max(-3,min(3,2*Math.round((v-1)/2)+1))};
  ln(g,[[cx-S/2,cy],[cx+S/2,cy]],C.ink,1.2);ln(g,[[cx,cy-S/2],[cx,cy+S/2]],C.ink,1.2);
  [-2,2].forEach(function(d){ln(g,[[cx+d*u,cy-S/2],[cx+d*u,cy+S/2]],C.line,1,[3,4]);ln(g,[[cx-S/2,cy+d*u],[cx+S/2,cy+d*u]],C.line,1,[3,4])});
  g.save();g.beginPath();g.rect(cx-S/2-3,cy-S/2-3,S+6,S+6);g.clip();
  for(i=0;i<N;i++){var kx=(i%4)*2-3,ky=(floor(i/4)%4)*2-3,r=sqrt(-2*Math.log(max(1e-4,rn(i+1)))),a=TAU*rn(i+201),nx=r*cos(a)*sg,ny=r*sin(a)*sg,wrong=cell(kx+nx)!==kx||cell(ky+ny)!==ky;
    if(wrong)bad++;ci(g,cx+(kx+nx)*u,cy-(ky+ny)*u,2.6,wrong?C.bad:C.accent)}
  g.restore();
  for(i=0;i<16;i++){var px=cx+((i%4)*2-3)*u,py=cy-((floor(i/4))*2-3)*u;ln(g,[[px-4,py],[px+4,py]],C.ink,1.5);ln(g,[[px,py-4],[px,py+4]],C.ink,1.5)}
  var tx=cx+S/2+16,snr=10*Math.log(10/(2*sg*sg))/Math.LN10;
  text(g,'16-QAM',tx,34,C.ink,'left',FB);text(g,'16 points',tx,54,C.muted);text(g,'4 bits per symbol',tx,70,C.muted);
  text(g,'SNR '+Math.round(snr)+' dB',tx,100,C.ink,'left',FB);
  text(g,bad?'Symbols read wrong: '+bad:'Every symbol read right',tx,120,bad?C.bad:C.accent);
  text(g,'Each + is a symbol sent.',tx,152,C.muted);text(g,'Dots are what arrives.',tx,168,C.muted);
  text(g,bad?'Noise pushes dots across the dashed boundaries: bit errors':'Low noise: every dot stays inside its own square',w/2,H-6,C.ink,'center');
},'A 16-QAM constellation: as noise grows, the received dots spread out from their ideal points until some cross into a neighboring square and are read as the wrong symbol');
})();

/* ================= sea ================= */
/* Figures for the added Maritime lessons: plan views of vessels, lights at night, fixes, anchor scope, a cyclone. */
(function(){
'use strict';
var FIG=window.FIG,K=FIG.kit,text=K.text,arrow=K.arrow,ss=K.sstep,R=K.R,ln=K.ln,rr=K.rr,ci=K.ci,A=K.A,wt=K.wt,tag=K.tag,pp=K.pp,sw=K.sw,rn=K.rn,fx=K.fx,along=K.along,FB=K.FB;
var PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,abs=Math.abs,min=Math.min,max=Math.max,floor=Math.floor,sqrt=Math.sqrt,D2R=PI/180;
var NIGHT='#10283B',HULL='#2B4A63',RED='#D8483B',GRN='#2E9E62',WHT='#FFFFFF',YEL='#F2C230';

function boat(g,x,y,h,col,s){g.save();g.translate(x,y);g.rotate(h);s=s||1;g.fillStyle=col;g.beginPath();g.moveTo(0,-17*s);g.quadraticCurveTo(9*s,-5*s,7*s,14*s);g.lineTo(-7*s,14*s);g.quadraticCurveTo(-9*s,-5*s,0,-17*s);g.fill();g.restore()}
function brg(a,b){var d=Math.atan2(b[0]-a[0],-(b[1]-a[1]))/D2R;return (d+360)%360}
function d3(n){n=Math.round(n)%360;return ('00'+n).slice(-3)+'\u00B0'}
function cross(p1,p2,p3,p4){var d=(p1[0]-p2[0])*(p3[1]-p4[1])-(p1[1]-p2[1])*(p3[0]-p4[0]),a=p1[0]*p2[1]-p1[1]*p2[0],b=p3[0]*p4[1]-p3[1]*p4[0];return [(a*(p3[0]-p4[0])-(p1[0]-p2[0])*b)/d,(a*(p3[1]-p4[1])-(p1[1]-p2[1])*b)/d]}
function lab(g,s,x,y,col,C,al,font){g.font=font||K.F;var tw=g.measureText(s).width,w=g.canvas.clientWidth||340,x0=al==='left'?x:al==='right'?x-tw:x-tw/2;x0=max(3,min(x0,w-3-tw));A(g,.86,function(){rr(g,x0-3,y-11,tw+6,15,3,C.paper)});text(g,s,x0,y,col,'left',font)}
function mark(g,p,C){ci(g,p[0],p[1],5,C.paper,C.ink,2);ci(g,p[0],p[1],1.6,C.ink)}

/* ---------- plan views: steady bearing, traffic lanes, Rule 19, Williamson turn ---------- */
var WT=null;
function wpath(){
  if(WT)return WT;
  var best=null,Lg;
  for(Lg=4;Lg<70;Lg++){var c=wrun(Lg);if(!best||abs(c.x)<abs(best.x))best=c}
  WT=best;return WT;
}
function wrun(Lg){
  var Rr=30,r=180/(PI*Rr),p=[],h=0,x=0,y=0,rate=0,st=0,d=0,iA=0,iB=0,i;
  function step(){x+=sin(h*D2R);y+=cos(h*D2R);h+=rate;p.push([x,y,h,st])}
  for(i=0;i<16;i++){rate=0;step()}
  st=1;while(h<60){rate=r;step()}iA=p.length-1;
  st=2;for(d=0;d<Lg;d++){rate=r-2*r*(d+1)/Lg;step()}
  while(h>-160){rate=-r;step()}iB=p.length-1;
  st=3;var n=Math.round(40/r);for(d=0;d<n;d++){rate=-r*(1-(d+.5)/n);step()}
  st=4;h=-180;rate=0;i=0;while(y>12&&i++<400)step();
  return {p:p,a:iA,b:iB,x:x};
}
R('sea_plan',220,function(g,w,H,t,C,o){
  var m=o.m||'cbdr',i;
  if(m==='cbdr'){
    var s=sw(t,14),ph=s<.5?0:1,u=ph?(s-.5)*2:s*2,f=min(1,u/.8)*.86,x0=w*.2,yb=H-34,yP=58,xr=w*.9,
      own=function(q){return [x0,yb-(yb-yP)*q]},oth=function(q){return [x0+(xr-x0)*(1-(ph?.55:1)*q),yP]},
      rel=function(q){var a=own(q),b=oth(q);return Math.atan2(b[0]-a[0],a[1]-b[1])/D2R},smp=[.08,.34,.6],bs=[];
    ln(g,[[x0,yb+10],[x0,yP-14]],C.line,1.5,[4,5]);ln(g,[[xr+6,yP],[x0-20,yP]],C.line,1.5,[4,5]);
    smp.forEach(function(q){if(f>=q){ln(g,[own(q),oth(q)],C.muted,1.3,[3,4]);ci(g,own(q)[0],own(q)[1],2.5,C.accent);ci(g,oth(q)[0],oth(q)[1],2.5,C.warm);bs.push(d3(rel(q)))}});
    var a=own(f),b=oth(f);ln(g,[a,b],ph?C.good:C.bad,2);
    boat(g,a[0],a[1],0,C.accent,.85);boat(g,b[0],b[1],-PI/2,C.warm,.85);
    text(g,'You',a[0]-12,a[1]+6,C.accent,'right');text(g,'Her',b[0],b[1]-13,C.warm,'center');
    text(g,ph?'Bearing drawing aft':'Bearing steady, range closing',w/2,15,ph?C.good:C.bad,'center',FB);
    text(g,ph?'She will pass astern of you.':'Collision course. Act now.',w/2,32,C.ink,'center');
    text(g,'Her bearing off your bow: '+bs.concat([d3(rel(f))]).join('  '),w/2,H-6,C.muted,'center');
  }
  else if(m==='tss'){
    var top=52,bot=H-22,l1=w*.2,l2=w*.38,z2=w*.5,r2=w*.68,cst=w*.9,s2=sw(t,12);
    A(g,.35,function(){rr(g,cst,top,w-cst,bot-top,0,C.line)});
    A(g,.2,function(){rr(g,l2,top,z2-l2,bot-top,0,C.bad)});
    [l1,l2,z2,r2].forEach(function(x){ln(g,[[x,top],[x,bot]],C.muted,1.2,[5,4])});
    [.3,.72].forEach(function(q){var y=top+(bot-top)*q;A(g,.5,function(){arrow(g,(l1+l2)/2,y-12,(l1+l2)/2,y+12,C.muted,2);arrow(g,(z2+r2)/2,y+12,(z2+r2)/2,y-12,C.muted,2)})});
    boat(g,(z2+r2)/2+10,bot-8-s2*(bot-top-16),0,C.muted,.7);
    var cy=top+(bot-top)*.5,cx=w*.84-ss(.05,.8,s2)*w*.76;boat(g,cx,cy,-PI/2,C.accent,.8);
    var q2=ss(.1,.9,s2),jx=w*.07+(l1+(l2-l1)*.45-w*.07)*ss(0,.75,q2),jy=top+6+(bot-top-14)*q2,
      q3=min(1,q2+.02),jx3=w*.07+(l1+(l2-l1)*.45-w*.07)*ss(0,.75,q3),jy3=top+6+(bot-top-14)*q3;
    boat(g,jx,jy,Math.atan2(jx3-jx,-(jy3-jy)),C.warm,.8);
    text(g,'Shaded: separation zone. Keep out of it.',6,13,C.bad);
    text(g,'Blue: crossing, heading at right angles to the lanes.',6,28,C.accent);
    text(g,'Gold: joining her lane at a small angle.',6,43,C.warm);
    text(g,'One-way lanes. Small craft may use the inshore zone, right.',w/2,H-6,C.muted,'center');
  }
  else if(m==='r19'){
    var k=floor(t/4.5)%3,ux=sw(t,4.5),ox=w*.23,oy=H*.54,Rr=50,
      cs=[[330,'Blip on your port bow','Forward of the beam:','do not turn to port.','Go to starboard, or slow.',1],
          [45,'Blip on your starboard bow','Forward of the beam:','do not turn to port.','Go to starboard, or slow.',1],
          [135,'Blip on your starboard quarter','Abaft the beam:','do not turn toward her.','If you turn, turn to port.',-1]][k],
      ba=cs[0]*D2R,bx=ox+Rr*.86*sin(ba),by=oy-Rr*.86*cos(ba),ok=cs[5];
    ci(g,ox,oy,Rr,C.paper,C.line,1.5);ci(g,ox,oy,Rr*.55,null,C.line,1);
    ln(g,[[ox-Rr-8,oy],[ox+Rr+8,oy]],C.muted,1.2,[4,4]);
    text(g,'ahead',ox,oy-Rr-5,C.muted,'center');text(g,'beam',ox+Rr-5,oy-4,C.muted,'right');text(g,'astern',ox,oy+Rr+14,C.muted,'center');
    A(g,.3+.3*pp(t,1.2),function(){ci(g,bx,by,10,C.warm)});ci(g,bx,by,4.5,C.warm);
    function turn(sg,col,lw,bad){var p=[],rad=24,e=70*ss(0,.6,ux);for(var j=0;j<=14;j++){var an=e*j/14*D2R;p.push([ox+sg*(rad-rad*cos(an)),oy-20-rad*sin(an)])}
      ln(g,p.slice(0,14),col,lw);var q=p[13],z=p[14];if(e>8)arrow(g,q[0],q[1],z[0],z[1],col,lw);
      if(bad&&e>30){ln(g,[[z[0]-5,z[1]-11],[z[0]+5,z[1]-1]],col,2.4);ln(g,[[z[0]+5,z[1]-11],[z[0]-5,z[1]-1]],col,2.4)}}
    turn(-ok,C.bad,2,true);turn(ok,C.good,2.8,false);
    boat(g,ox,oy,0,C.accent,.8);
    var tx=w*.5;text(g,cs[1],w/2,16,C.warm,'center',FB);text(g,cs[2],tx,82,C.ink);text(g,cs[3],tx,99,C.bad,'left',FB);text(g,cs[4],tx,126,C.good,'left',FB);
    text(g,'Seen on radar only,',tx,154,C.muted);text(g,'not by eye.',tx,169,C.muted);
    text(g,'Rule 19(d): in fog the usual give-way roles do not apply',w/2,H-6,C.muted,'center');
  }
  else{
    var W=wpath(),P=W.p,n=P.length,minx=1e9,maxx=-1e9,maxy=0;
    for(i=0;i<n;i++){minx=min(minx,P[i][0]);maxx=max(maxx,P[i][0]);maxy=max(maxy,P[i][1])}
    var sc=min((H-66)/maxy,(w*.42)/(maxx-minx)),X0=w*.07-minx*sc,Y0=H-26,
      pt=function(q){return [X0+q[0]*sc,Y0-q[1]*sc]},fr=min(1,sw(t,13)/.86),ki=min(n-1,floor(fr*(n-1))),cur=P[ki],pts=[];
    ln(g,[pt([0,0]),pt([0,maxy])],C.line,1.5,[4,5]);
    for(i=0;i<=ki;i++)pts.push(pt(P[i]));if(pts.length>1)ln(g,pts,C.accent,2.4);
    var man=pt(P[10]);ci(g,man[0],man[1],4.5,C.bad);text(g,'Person',man[0]+8,man[1]+12,C.bad);
    var pa=pt(P[W.a]),pb=pt(P[W.b]);if(ki>=W.a){ci(g,pa[0],pa[1],3.5,C.warm);text(g,'60\u00B0',pa[0]+8,pa[1]+2,C.warm)}
    if(ki>=W.b){ci(g,pb[0],pb[1],3.5,C.warm);text(g,'20\u00B0 short',pb[0]+8,pb[1]-4,C.warm)}
    var c=pt(cur);boat(g,c[0],c[1],cur[2]*D2R,C.ink,.75);
    var st=cur[3],tx2=w*.53,L=[['1','Rudder toward person'],['2','At 60\u00B0: shift rudder'],['3','20\u00B0 short: amidships'],['4','Back down the wake']];
    L.forEach(function(d,j){var on=(st<=1?0:st-1)===j;text(g,d[0],tx2,62+j*24,on?C.accent:C.muted,'left',FB);text(g,d[1],tx2+14,62+j*24,on?C.ink:C.muted,'left',on?FB:undefined)});
    text(g,'Started on 000\u00B0',tx2,160,C.muted);text(g,'Heading now '+d3(st>=4?180:(cur[2]+360)%360),tx2,176,C.ink);
    text(g,'Williamson turn',w/2,16,C.ink,'center',FB);
    text(g,'It ends on the reciprocal course, on the original track',w/2,H-6,C.muted,'center');
  }
},'A plan view of vessels showing how they move relative to one another');

/* ---------- lights at night: everything a vessel carries, seen from her port side ---------- */
var SETS={
 tow:[
  {t:'Towing astern, tow 200 m or less',n:['Two masthead lights, sidelights, sternlight,','and a yellow towing light above the sternlight.'],h:[['t',.1,.36,.19],['l',.36,.62],['b',.62,.9]],
   L:[[.19,44,WHT],[.19,58,WHT],[.15,86,RED],[.35,86,WHT],[.35,72,YEL],[.64,88,RED],[.89,88,WHT]]},
  {t:'Towing astern, tow over 200 m',n:['Three masthead lights when the tow exceeds 200 m.','The vessel towed shows sidelights and a sternlight.'],h:[['t',.1,.36,.19],['l',.36,.62],['b',.62,.9]],
   L:[[.19,30,WHT],[.19,44,WHT],[.19,58,WHT],[.15,86,RED],[.35,86,WHT],[.35,72,YEL],[.64,88,RED],[.89,88,WHT]]},
  {t:'Pushing ahead: International',n:['Two masthead lights, sidelights and a sternlight.','The barge shows sidelights at her forward end.'],h:[['b',.1,.5],['t',.51,.78,.6]],
   L:[[.6,44,WHT],[.6,58,WHT],[.56,86,RED],[.77,86,WHT],[.12,88,RED]]},
  {t:'Pushing ahead: Inland',n:['Two yellow towing lights in place of the sternlight.','A special flashing light at the head of the tow.'],h:[['b',.1,.5],['t',.51,.78,.6]],
   L:[[.6,44,WHT],[.6,58,WHT],[.56,86,RED],[.77,86,YEL],[.77,72,YEL],[.12,88,RED],[.12,74,YEL,1]]}],
 work:[
  {t:'Fishing, not trawling',n:['Red over white.','Sidelights and sternlight only when making way.'],h:[['t',.24,.76,.46]],L:[[.46,30,RED],[.46,44,WHT],[.3,86,RED],[.75,86,WHT]]},
  {t:'Trawling',n:['Green over white.','50 m or longer: a masthead light aft of and above it.'],h:[['t',.24,.76,.46]],L:[[.46,30,GRN],[.46,44,WHT],[.3,86,RED],[.75,86,WHT]]},
  {t:'Not under command',n:['Two reds. Making way: sidelights and sternlight.','Never masthead lights.'],h:[['t',.24,.76,.46]],L:[[.46,30,RED],[.46,44,RED],[.3,86,RED],[.75,86,WHT]]},
  {t:'Restricted in ability to maneuver',n:['Red, white, red.','Making way: masthead light, sidelights, sternlight.'],h:[['t',.24,.76,.46]],L:[[.46,18,RED],[.46,32,WHT],[.46,46,RED],[.34,62,WHT],[.3,86,RED],[.75,86,WHT]]},
  {t:'Constrained by draft',n:['Three reds, plus normal power-driven lights.','International Rules only.'],h:[['t',.24,.76,.46]],L:[[.46,18,RED],[.46,32,RED],[.46,46,RED],[.34,62,WHT],[.3,86,RED],[.75,86,WHT]]},
  {t:'Pilot vessel on duty',n:['White over red at the masthead.','Underway: sidelights and sternlight.'],h:[['t',.24,.76,.46]],L:[[.46,30,WHT],[.46,44,RED],[.3,86,RED],[.75,86,WHT]]}],
 still:[
  {t:'At anchor, under 50 m',n:['One all-round white light,','where it can best be seen.'],h:[['t',.3,.7,.46]],L:[[.46,44,WHT]]},
  {t:'At anchor, 50 m or longer',n:['An all-round white light forward,','and a second, lower one near the stern.'],h:[['t',.14,.86,.3]],L:[[.3,40,WHT],[.82,66,WHT]]},
  {t:'Aground',n:['Anchor lights, plus two all-round reds.','By day: three balls.'],h:[['t',.14,.86,.3]],L:[[.3,40,WHT],[.82,66,WHT],[.52,30,RED],[.52,44,RED]]}]
};
R('sea_night',196,function(g,w,H,t,C,o){
  var S=SETS[o.set]||SETS.work,k=floor(t/3.4)%S.length,c=S[k],px=8,pw=w-16;
  rr(g,px,6,pw,118,12,NIGHT);ln(g,[[px+6,102],[px+pw-6,102]],'#35607F',1.5);
  c.h.forEach(function(d){var x0=px+pw*d[1],x1=px+pw*d[2];g.fillStyle=HULL;
    if(d[0]==='t'){g.beginPath();g.moveTo(x0,92);g.lineTo(x0+10,101);g.lineTo(x1,101);g.lineTo(x1,92);g.closePath();g.fill();var mx=px+pw*d[3];rr(g,mx-4,80,min(34,(x1-x0)*.4),12,2,HULL);ln(g,[[mx,80],[mx,14]],HULL,2)}
    else if(d[0]==='b'){rr(g,x0,93,x1-x0,8,1,HULL)}
    else ln(g,[[x0,96],[x1,96]],HULL,1.5)});
  c.L.forEach(function(d){var x=px+pw*d[0],y=d[1],on=!d[3]||(t%1.0)<.5;if(!on)return;A(g,.25,function(){ci(g,x,y,9,d[2])});ci(g,x,y,4,d[2])});
  text(g,c.t,w/2,142,C.ink,'center',FB);text(g,c.n[0],w/2,158,C.muted,'center');text(g,c.n[1],w/2,172,C.muted,'center');
  for(var i=0;i<S.length;i++)ci(g,w/2+(i-(S.length-1)/2)*12,186,3,i===k?C.accent:C.line);
},'A vessel at night with every light she carries, stepping through several kinds of vessel');

/* ---------- lines of position: cocked hat, running fix, danger bearing, range circles ---------- */
R('sea_fix',214,function(g,w,H,t,C,o){
  var m=o.m||'hat',i;
  if(m==='hat'){
    var Lm=[[w*.14,58,'Tower',3.2],[w*.8,50,'Light',-3.4],[w*.86,164,'Stack',3]],P=[w*.44,128],s=t%10,E=[],N=[];
    Lm.forEach(function(d){var a=Math.atan2(P[1]-d[1],P[0]-d[0])+d[3]*D2R,len=Math.hypot(P[0]-d[0],P[1]-d[1])+46;E.push([d[0]+len*cos(a),d[1]+len*sin(a)])});
    var V=[cross(Lm[0],E[0],Lm[1],E[1]),cross(Lm[1],E[1],Lm[2],E[2]),cross(Lm[0],E[0],Lm[2],E[2])];
    if(s>6.4)A(g,.35+.25*pp(t,1.6),function(){g.fillStyle=C.warm;g.beginPath();g.moveTo(V[0][0],V[0][1]);g.lineTo(V[1][0],V[1][1]);g.lineTo(V[2][0],V[2][1]);g.closePath();g.fill()});
    Lm.forEach(function(d,j){var f=ss(j*2,j*2+1.6,s);if(f>0){ln(g,[[d[0],d[1]],[d[0]+(E[j][0]-d[0])*f,d[1]+(E[j][1]-d[1])*f]],C.accent,2);N.push(j)}
      mark(g,d,C);text(g,d[2]+(f>0?' bears '+d3(brg(P,d)):''),d[0],d[1]-11,f>0?C.accent:C.ink,'center')});
    text(g,s>6.4?'The triangle is the cocked hat':'Three bearings, three lines',w/2,16,C.ink,'center',FB);
    text(g,'Small triangle: a good fix. Large: find the mistake.',w/2,H-6,C.muted,'center');
  }
  else if(m==='run'){
    var Lk=[w*.56,50],y=156,P1=[w*.2,y],P2=[w*.62,y],s3=t%13,d=P2[0]-P1[0],bxp=P1[0]+d*ss(2.6,6,s3),
      ext=function(a,b,k){return [a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]};
    ln(g,[[w*.06,y],[w*.94,y]],C.line,1.5,[4,5]);
    var f1=ss(.3,2.2,s3);if(f1>0)ln(g,[Lk,ext(Lk,P1,1.22*f1)],C.accent,2);
    var f2=ss(6.2,7.8,s3);if(f2>0)ln(g,[Lk,ext(Lk,P2,1.22*f2)],C.accent,2);
    var f3=ss(8.2,10,s3);if(f3>0){var sh=d*f3;ln(g,[[Lk[0]+sh,Lk[1]],ext([Lk[0]+sh,Lk[1]],[P1[0]+sh,y],1.22)],C.warm,2,[6,4]);arrow(g,P1[0]+10,y+16,P1[0]+10+max(12,sh-20),y+16,C.warm,1.6)}
    if(s3>10.2){ci(g,P2[0],P2[1],9,null,C.ink,2);text(g,'R FIX',P2[0]+14,y-8,C.ink,'left',FB)}
    mark(g,Lk,C);text(g,'Light',Lk[0],Lk[1]-10,C.ink,'center');boat(g,bxp,y,PI/2,C.ink,.7);
    text(g,s3<2.6?'1000: first bearing':s3<6.2?'Run on a steady course and speed':s3<8.2?'1018: second bearing':s3<10.2?'Slide the first line forward by the run':'The crossing is the running fix',w/2,16,C.ink,'center',FB);
    text(g,'Dashed: the first line, advanced by course and distance run',w/2,H-6,C.muted,'center');
  }
  else if(m==='danger'){
    var Lt=[w*.84,54],T=[w*.5,98],sc=[w*.62,122],k2=3.2,far=[Lt[0]+(T[0]-Lt[0])*k2,Lt[1]+(T[1]-Lt[1])*k2],s4=sw(t,10),
      B0=[w*.06,128],B1=[w*.66,42],bp=[B0[0]+(B1[0]-B0[0])*s4,B0[1]+(B1[1]-B0[1])*s4],db=brg(far,Lt),nb=brg(bp,Lt);
    A(g,.3,function(){g.fillStyle=C.bad;g.beginPath();g.ellipse(sc[0],sc[1],w*.135,26,0,0,TAU);g.fill()});
    g.strokeStyle=C.bad;g.lineWidth=1.3;g.setLineDash([2,3]);g.beginPath();g.ellipse(sc[0],sc[1],w*.135,26,0,0,TAU);g.stroke();g.setLineDash([]);
    text(g,'Shoal',sc[0],sc[1]+4,C.bad,'center',FB);
    ln(g,[Lt,far],C.bad,2);ln(g,[B0,B1],C.line,1.5,[4,5]);ln(g,[bp,Lt],C.good,1.6,[3,4]);
    mark(g,Lt,C);text(g,'Light',Lt[0],Lt[1]-10,C.ink,'center');boat(g,bp[0],bp[1],Math.atan2(B1[0]-B0[0],-(B1[1]-B0[1])),C.ink,.7);
    text(g,'Danger bearing '+d3(db),w*.04,H-34,C.bad);
    text(g,'Light bears '+d3(nb)+': more than '+d3(db)+', so you are clear',w/2,16,C.good,'center',FB);
    text(g,'One number to watch. No fix needed.',w/2,H-6,C.muted,'center');
  }
  else{
    var gps=m==='gps',St=[[w*.16,64],[w*.84,58],[w*.6,176]],Pp=[w*.46,112],s5=t%(gps?14:10),msg,
      err=gps?(s5<8.4?0:s5<10.6?16*ss(8.4,9.2,s5):16*(1-ss(10.6,12.6,s5))):0;
    g.save();g.beginPath();g.rect(0,26,w,H-48);g.clip();
    St.forEach(function(d,j){var f=ss(j*2.2+.2,j*2.2+1.8,s5);if(f<=0)return;var rad=(Math.hypot(Pp[0]-d[0],Pp[1]-d[1])+err)*f;A(g,.85,function(){ci(g,d[0],d[1],rad,null,err>1?C.bad:C.accent,2)})});
    g.restore();
    St.forEach(function(d,j){if(gps){rr(g,d[0]-7,d[1]-5,14,10,2,C.ink);ln(g,[[d[0]-14,d[1]],[d[0]+14,d[1]]],C.ink,3)}else mark(g,d,C)});
    if(s5>6.4&&err<1){ci(g,Pp[0],Pp[1],4.5,C.ink);ci(g,Pp[0],Pp[1],9,null,C.ink,1.6)}
    msg=s5<2.4?'One range: somewhere on a circle':s5<4.6?'Two ranges: one of two points':s5<8.4?'Three ranges: one point':s5<10.6?'Clock fast: every range too long. No meeting.':'Correct the clock until they meet';
    lab(g,msg,w/2,16,err>1?C.bad:C.ink,C,'center',FB);
    lab(g,gps?'A fourth satellite pins down the clock error':'Each range is a circle of position around a charted object',w/2,H-6,C.muted,C,'center');
  }
},'Lines of position on a chart crossing to give a fix');

/* ---------- anchor scope ---------- */
function acosh(x){return Math.log(x+sqrt(x*x-1))}
function anch(g,x,y,C){ln(g,[[x,y-9],[x,y+1]],C.ink,2.4);g.strokeStyle=C.ink;g.lineWidth=2.4;g.beginPath();g.arc(x,y-5,7,.15*PI,.85*PI);g.stroke()}
function hullS(g,x,y,C){g.fillStyle=C.ink;g.beginPath();g.moveTo(x,y);g.lineTo(x+66,y);g.lineTo(x+58,y+13);g.lineTo(x+12,y+13);g.closePath();g.fill();rr(g,x+30,y-11,22,11,2,C.ink)}
R('sea_scope',172,function(g,w,H,t,C,o){
  var bed=H-44;
  if((o.m||'rope')==='rope'){
    var D=26,sc=3+7*pp(t,14),Lr=sc*D,hz=sqrt(Lr*Lr-D*D),bx=w-50,by=bed-D,ax=bx-hz,th=Math.asin(1/sc);
    A(g,.16,function(){rr(g,0,by+7,w,bed-by-7,0,C.accent)});ln(g,[[0,by+7],[w,by+7]],C.accent,1.5);A(g,.55,function(){rr(g,0,bed,w,20,0,C.line)});
    ln(g,[[ax,bed],[bx,by]],C.warm,2.4);hullS(g,bx-6,by-4,C);anch(g,ax,bed,C);
    var al=42,ex=ax+al*cos(th),ey=bed-al*sin(th);arrow(g,ax,bed,ex,ey,C.ink,2.4);ln(g,[[ex,bed],[ex,ey]],C.bad,2.4);
    text(g,'Scope '+sc.toFixed(1)+' to 1',w/2,16,C.ink,'center',FB);
    text(g,'Pull at the anchor: '+Math.round(th/D2R)+'\u00B0 above the seabed',w/2,33,C.ink,'center');
    text(g,'Share of the pull lifting it out (red): '+Math.round(100/sc)+'%',w/2,49,C.bad,'center');
    text(g,'Drawn to scale. More scope, flatter pull, deeper bite.',w/2,H-6,C.muted,'center');
  }else{
    var Dc=40,L=200,ax2=24,am=(L*L-Dc*Dc)/(2*Dc),p=pp(t,9),a=10+(am-10)*p*p*p,s=sqrt(Dc*Dc+2*a*Dc),xs=a*acosh(Dc/a+1),lie=L-s,lx=ax2+lie,bx2=lx+xs,by2=bed-Dc;
    A(g,.16,function(){rr(g,0,by2+8,w,bed-by2-8,0,C.accent)});ln(g,[[0,by2+8],[w,by2+8]],C.accent,1.5);A(g,.55,function(){rr(g,0,bed,w,20,0,C.line)});
    if(lie>1)ln(g,[[ax2,bed-1],[lx,bed-1]],C.warm,3.4);
    fx(g,function(x){return bed-1-a*(Math.cosh((x-lx)/a)-1)},lx,bx2,C.warm,2.6);
    hullS(g,bx2-6,by2-4,C);anch(g,ax2,bed,C);
    var pct=Math.round(100*max(0,lie)/L);
    text(g,p<.3?'Light wind':p<.8?'Wind rising: the chain lifts':'Gust: nearly all of it is off the bottom',w/2,16,C.ink,'center',FB);
    text(g,'Chain lying flat on the seabed: '+pct+'%',w/2,33,pct<12?C.bad:C.ink,'center');
    text(g,'Lifting that weight is what soaks up the surge',w/2,49,C.muted,'center');
    text(g,'While some chain lies flat, the pull on the anchor is horizontal',w/2,H-6,C.muted,'center');
  }
},'An anchored boat: how the length of rode changes the direction of pull on the anchor');

/* ---------- tropical cyclone, Northern Hemisphere ---------- */
R('sea_cyclone',228,function(g,w,H,t,C){
  var cx=w/2,cy=116,Rr=62,i,n=10;
  A(g,.18,function(){g.fillStyle=C.bad;g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,Rr,-PI/2,PI/2);g.closePath();g.fill()});
  A(g,.16,function(){g.fillStyle=C.good;g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,Rr,PI/2,PI*1.5);g.closePath();g.fill()});
  ci(g,cx,cy,Rr,null,C.muted,1.2);
  ln(g,[[cx,cy+Rr+8],[cx,cy+10]],C.muted,1.3,[4,4]);arrow(g,cx,cy-10,cx,cy-Rr-22,C.ink,2.2);text(g,'Track, 12 kt',cx+8,cy-Rr-12,C.ink);
  for(i=0;i<n;i++){var th=i*TAU/n+t*.5,rad=Rr*.68,x=cx+rad*cos(th),y=cy-rad*sin(th),dir=th+PI/2+20*D2R,len=15+7*cos(th),dx=cos(dir),dy=-sin(dir);
    arrow(g,x-dx*len/2,y-dy*len/2,x+dx*len/2,y+dy*len/2,cos(th)>0?C.bad:C.good,2)}
  ci(g,cx,cy,8,C.paper,C.ink,1.5);
  text(g,'Navigable',6,cy-18,C.good,'left',FB);text(g,'semicircle',6,cy-3,C.good,'left',FB);text(g,'90 \u2212 12 = 78 kt',6,cy+15,C.ink);
  text(g,'Dangerous',w-6,cy-18,C.bad,'right',FB);text(g,'semicircle',w-6,cy-3,C.bad,'right',FB);text(g,'90 + 12 = 102 kt',w-6,cy+15,C.ink,'right');
  text(g,'Right front quadrant: wind sets you into the path',w/2,H-22,C.bad,'center');
  text(g,'Northern Hemisphere: wind circles counterclockwise',w/2,H-6,C.muted,'center');
},'A tropical cyclone seen from above in the Northern Hemisphere, with the dangerous semicircle on the right of its track');
})();

/* ================= int ================= */
/* Figures for the added Interview Prep units: the V model, position tolerance zones and MMC bonus, and stability margins on a Bode plot. */
(function(){
'use strict';
var FIG=window.FIG,K=FIG.kit,text=K.text,arrow=K.arrow,ss=K.sstep,R=K.R,ln=K.ln,rr=K.rr,ci=K.ci,A=K.A,wt=K.wt,tag=K.tag,pp=K.pp,sw=K.sw,rn=K.rn,fx=K.fx,along=K.along,FB=K.FB;
var PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,abs=Math.abs,min=Math.min,max=Math.max,floor=Math.floor,sqrt=Math.sqrt,atan=Math.atan,log10=function(v){return Math.log(v)/Math.LN10};

/* ---------- the V model: break down on the left, build, check upward on the right ---------- */
R('int_vee',214,function(g,w,H,t,C){
  var Lf=['Need','System requirements','Subsystem design','Part design'],Rt=['Validation','System verification','Integration tests','Part checks'],
    say=['Does it do what the user needed?','Does the system meet every requirement?','Do the pieces work together?','Does each part match its drawing?'],
    bw=min(98,w*.29),st=max(6,min(19,(w/2-14-bw-4)/3)),k=floor(t/1.25)%9,lvl=k>4?8-k:-1,i,
    xl=function(i){return 4+bw/2+i*st},y=function(i){return 18+i*37},yb=y(4)-1;
  ln(g,[[xl(0),y(0)],[xl(3),y(3)],[w/2,yb],[w-xl(3),y(3)],[w-xl(0),y(0)]],C.line,3);
  for(i=0;i<4;i++){var a=xl(i)+bw/2+3,b=w-xl(i)-bw/2-3,on=i===lvl;
    if(on){arrow(g,b,y(i),a,y(i),C.accent,2.2)}else ln(g,[[a,y(i)],[b,y(i)]],C.muted,1.2,[4,4]);
    tag(g,Lf[i],xl(i),y(i),bw,30,k===i||on,C);tag(g,Rt[i],w-xl(i),y(i),bw,30,on,C)}
  tag(g,'Build',w/2,yb,min(76,bw),26,k===4,C);
  text(g,k<4?'Going down: each level is split into the next':k===4?'The parts are made':say[lvl],w/2,H-6,k>4?C.accent:C.muted,'center');
},'The V model: a need is broken down into requirements, subsystems and parts on the left, the parts are built at the bottom, and each level is checked against its partner on the way back up the right');

/* ---------- position tolerance: round zone against square zone, and the MMC bonus ---------- */
R('int_poszone',206,function(g,w,H,t,C,o){
  var cx=min(w*.31,106),cy=92,i,lx;
  if(o.s==='mmc'){
    var p=pp(t,8),Rb=30,c=4+8*p,Rh=Rb+c,th=t*1.5,hx=cx+c*cos(th),hy=cy+c*sin(th);
    rr(g,cx-64,cy-62,128,124,6,C.line,C.ink,1.6);
    ci(g,hx,hy,Rh,C.paper,C.ink,2);
    ci(g,cx,cy,Rb,C.muted);
    g.setLineDash([3,3]);ci(g,cx,cy,c,null,C.paper,1.6);g.setLineDash([]);
    ci(g,hx,hy,3,C.accent);
    ln(g,[[cx-5,cy],[cx+5,cy]],C.paper,1.4);ln(g,[[cx,cy-5],[cx,cy+5]],C.paper,1.4);
    lx=cx+64+12;
    text(g,'Hole size',lx,46,C.muted);text(g,'\u2300 '+(10+.2*p).toFixed(2),lx,64,C.ink,'left',FB);
    text(g,'Position allowed',lx,90,C.muted);text(g,'\u2300 '+(.1+.2*p).toFixed(2),lx,108,C.accent,'left',FB);
    ci(g,lx+4,130,4,C.muted);text(g,'Largest bolt',lx+13,134,C.ink);
    ci(g,lx+4,148,3,C.accent);text(g,'Hole center',lx+13,152,C.ink);
    text(g,'A bigger hole clears the bolt from farther off center.',w/2,H-6,C.muted,'center');
    return;
  }
  var a=40,Rz=a*Math.SQRT2,n=floor(sw(t,13)*44)+1,nb=0,nc=0,nf=0;
  A(g,.1,function(){ci(g,cx,cy,Rz,C.accent)});ci(g,cx,cy,Rz,null,C.accent,2);
  g.strokeStyle=C.ink;g.lineWidth=1.6;g.strokeRect(cx-a,cy-a,2*a,2*a);
  ln(g,[[cx-5,cy],[cx+5,cy]],C.muted,1.2);ln(g,[[cx,cy-5],[cx,cy+5]],C.muted,1.2);
  for(i=0;i<n;i++){var r=Rz*1.16*sqrt(rn(i*2+3)),q=TAU*rn(i*2+4),x=r*cos(q),y=r*sin(q),inS=abs(x)<=a&&abs(y)<=a,inC=r<=Rz,col=inS?C.good:inC?C.warm:C.bad;
    if(inS)nb++;else if(inC)nc++;else nf++;ci(g,cx+x,cy+y,3,col)}
  lx=cx+Rz*1.16+14;
  text(g,'Square: \u00B10.10 each way',lx,40,C.ink);text(g,'Circle: \u2300 0.28',lx,58,C.accent);
  ci(g,lx+4,86,4,C.good);text(g,'Passes both: '+nb,lx+13,90,C.ink);
  ci(g,lx+4,106,4,C.warm);text(g,'Round zone only: '+nc,lx+13,110,C.ink);
  ci(g,lx+4,126,4,C.bad);text(g,'Fails both: '+nf,lx+13,130,C.ink);
  text(g,'The extra holes are no farther off than a corner.',w/2,H-6,C.muted,'center');
},'Hole centers landing around their true position: a square plus-and-minus zone rejects holes that a round position zone through the same corners accepts');

/* ---------- gain and phase margin on a Bode plot ---------- */
R('int_bode',222,function(g,w,H,t,C){
  var Kg=Math.pow(10,.93*pp(t,11)),L=34,Rx=w-10,T1=10,B1=86,T2=96,B2=164,
    X=function(l){return L+(l+1)/2.5*(Rx-L)},
    mag=function(om){return Kg/(om*sqrt(1+om*om)*sqrt(1+om*om/100))},
    ph=function(om){return -90-(atan(om)+atan(om/10))*180/PI},
    Y1=function(d){return B1-(d+40)/80*(B1-T1)},
    Y2=function(d){return T2+(-80-d)/150*(B2-T2)},lo=-1,hi=1.5,i,m;
  for(i=0;i<40;i++){m=(lo+hi)/2;if(mag(Math.pow(10,m))>1)lo=m;else hi=m}
  var wg=Math.pow(10,lo),pm=180+ph(wg),wp=sqrt(10),gm=1/mag(wp),col=pm>=40?C.good:pm>=20?C.warm:C.bad;
  ln(g,[[L,Y1(0)],[Rx,Y1(0)]],C.muted,1.2,[5,4]);ln(g,[[L,Y2(-180)],[Rx,Y2(-180)]],C.muted,1.2,[5,4]);
  g.save();g.beginPath();g.rect(L,T1,Rx-L,B1-T1);g.clip();
  fx(g,function(x){return Y1(20*log10(mag(Math.pow(10,(x-L)/(Rx-L)*2.5-1))))},L,Rx,C.ink,2.4);g.restore();
  g.save();g.beginPath();g.rect(L,T2,Rx-L,B2-T2);g.clip();
  fx(g,function(x){return Y2(ph(Math.pow(10,(x-L)/(Rx-L)*2.5-1)))},L,Rx,C.ink,2.4);g.restore();
  rr(g,L,T1,Rx-L,B1-T1,0,null,C.line,1.2);rr(g,L,T2,Rx-L,B2-T2,0,null,C.line,1.2);
  text(g,'Loop gain',L+5,B1-6,C.ink);text(g,'Gain = 1',Rx-4,Y1(0)-5,C.muted,'right');
  text(g,'Phase lag',L+5,B2-6,C.ink);text(g,'180\u00B0',Rx-4,Y2(-180)-5,C.muted,'right');
  /* gain margin, read at the frequency where the lag reaches 180 degrees */
  var xp=X(log10(wp));ln(g,[[xp,Y1(0)],[xp,Y1(20*log10(mag(wp)))]],C.muted,5);ci(g,xp,Y2(-180),3,C.muted);
  /* phase margin, read at the frequency where the gain crosses 1 */
  var xg=X(log10(wg));ln(g,[[xg,Y1(0)],[xg,Y2(ph(wg))]],C.accent,1.4,[3,3]);ci(g,xg,Y1(0),4,C.accent);
  ln(g,[[xg,Y2(ph(wg))],[xg,Y2(-180)]],col,5);
  text(g,'Frequency, low to high',(L+Rx)/2,B2+14,C.muted,'center');
  text(g,'Phase margin '+Math.round(pm)+'\u00B0',w*.27,H-25,col,'center',FB);
  text(g,'Gain margin \u00D7'+(gm>=10?gm.toFixed(0):gm.toFixed(1)),w*.73,H-25,C.muted,'center',FB);
  text(g,'More loop gain moves the crossover toward 180\u00B0 of lag.',w/2,H-6,C.muted,'center');
},'A Bode plot of loop gain and phase lag: as the gain is raised, the frequency where gain crosses one moves right, and the phase margin left before 180 degrees of lag shrinks');
})();

/* ================= fe ================= */
/* Figures for the added FE Mechanical lessons: Biot number, pump cavitation, TTT diagram, planetary gear train, forced vibration regimes. */
(function(){
'use strict';
var FIG=window.FIG,K=FIG.kit,text=K.text,arrow=K.arrow,ss=K.sstep,R=K.R,ln=K.ln,rr=K.rr,ci=K.ci,A=K.A,wt=K.wt,tag=K.tag,pp=K.pp,sw=K.sw,rn=K.rn,fx=K.fx,along=K.along,FB=K.FB;
var PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,abs=Math.abs,min=Math.min,max=Math.max,floor=Math.floor,sqrt=Math.sqrt,exp=Math.exp,atan2=Math.atan2;

/* Two cooling slabs. Small Biot number: the solid stays uniform and the whole temperature drop sits in the fluid film.
   Large Biot number: the surface is already near the fluid temperature while the middle is still hot. */
R('fe_biot',214,function(g,w,H,t,C){
  var s=sw(t,9),k=s<.08?0:s<.86?(s-.08)/.78:1,gap=14,pw=(w-gap-8)/2,top=40,bot=H-58,i;
  function panel(x0,z1,A1,rate,head,sub,where){
    var sl=x0+pw*.24,sr=x0+pw*.76,mid=(sl+sr)/2,half=(sr-sl)/2,dec=A1*exp(-rate*k),p=[],q,th,surf;
    var Y=function(v){return bot-(bot-top)*max(0,min(1,v))};
    A(g,.14,function(){rr(g,sl,top-6,sr-sl,bot-top+6,0,C.warm)});
    ln(g,[[sl,top-6],[sl,bot]],C.ink,1.6);ln(g,[[sr,top-6],[sr,bot]],C.ink,1.6);
    ln(g,[[x0,Y(1)],[x0+pw,Y(1)]],C.line,1,[3,3]);text(g,'start',x0+2,Y(1)+12,C.muted);ln(g,[[x0,bot],[x0+pw,bot]],C.ink,1.2);
    surf=min(1,dec*cos(z1));
    for(i=0;i<=20;i++){q=x0+(sl-x0)*i/20;p.push([q,Y(surf*exp(-4.5*(1-i/20)))])}
    for(i=0;i<=30;i++){th=-1+2*i/30;p.push([mid+half*th,Y(min(1,dec*cos(z1*th)))])}
    for(i=0;i<=20;i++){q=sr+(x0+pw-sr)*i/20;p.push([q,Y(surf*exp(-4.5*i/20))])}
    ln(g,p,C.bad,2.6);
    text(g,head,x0+pw/2,14,C.ink,'center',FB);text(g,sub,x0+pw/2,28,C.muted,'center');
    text(g,'solid',mid,bot+13,C.muted,'center');text(g,'fluid',x0+2,bot+13,C.muted);text(g,'fluid',x0+pw-2,bot+13,C.muted,'right');
    wt(g,where,x0+pw/2,H-22,pw-6,C.accent);
  }
  panel(4,.2218,1.008,1.9,'Biot 0.05','thin metal plate','The drop is in the fluid film. The solid stays uniform.');
  panel(4+pw+gap,1.3138,1.2402,2.1,'Biot 5','thick, poor conductor','The drop is inside the solid. The middle lags far behind.');
  ln(g,[[4+pw+gap/2,8],[4+pw+gap/2,H-40]],C.line,1);
},'Temperature across two cooling slabs: with a small Biot number the solid stays at one temperature, with a large one the surface cools long before the middle');

/* A pump suction line with the pressure along it. Warm the water and the vapor pressure rises until the dip at the impeller eye falls below it: bubbles form and collapse on the blades. */
R('fe_npsh',232,function(g,w,H,t,C){
  var s=sw(t,12),k=s<.1?0:s<.55?ss(.1,.55,s):s<.85?1:1-ss(.85,.98,s),Tc=20+70*k,pv=.61094*exp(17.625*Tc/(Tc+243.04))/101.3;
  var xt=34,xe=w*.6,xf=xe-30,xd=min(w-16,xe+46),py=52,i,cav=pv>.43;
  /* schematic */
  rr(g,8,18,52,48,3,C.paper,C.ink,1.6);A(g,.25,function(){rr(g,9,30,50,35,2,C.accent)});text(g,'Tank',34,14,C.muted,'center');
  ln(g,[[60,py],[xf+8,py]],C.ink,7);ln(g,[[60,py],[xf+8,py]],C.paper,4);
  for(i=0;i<4;i++){var q=60+((t*34+i*(xf-52)/4)%(xf-52));ci(g,q,py,1.6,C.accent)}
  ci(g,xe,py,24,C.paper,C.ink,1.8);ln(g,[[xe+16,py-18],[xd,py-18]],C.ink,7);ln(g,[[xe+16,py-18],[xd,py-18]],C.paper,4);
  for(i=0;i<5;i++){var a=t*5+i*TAU/5;g.strokeStyle=C.ink;g.lineWidth=2;g.beginPath();g.moveTo(xe+6*cos(a),py+6*sin(a));g.quadraticCurveTo(xe+15*cos(a+.5),py+15*sin(a+.5),xe+21*cos(a+1.1),py+21*sin(a+1.1));g.stroke()}
  ci(g,xe,py,5,C.paper,C.ink,1.5);text(g,'Pump',xe,py-30,C.muted,'center');
  if(cav){for(i=0;i<7;i++){var f=sw(t*.9+i/7,1),ba=i*2.4+t*5,br=6+f*15,bx=xe+br*cos(ba),by=py+br*sin(ba);
    if(f<.7)ci(g,bx,by,3.2*(1-f*.9),C.paper,C.bad,1.4);else A(g,1-(f-.7)/.3,function(){ci(g,bx,by,2+10*(f-.7),null,C.bad,1.6)})}}
  text(g,'Water at '+Math.round(Tc)+' \u00B0C',w-6,14,cav?C.bad:C.ink,'right',FB);
  /* pressure along the path */
  var gt=96,gb=H-40,X=function(x){return x},Y=function(p){return gb-(gb-gt)*min(1.25,p)/1.25};
  var prof=function(x){if(x<=xf)return 1-.28*(x-xt)/(xf-xt);var u=(x-xf)/(xe+6-xf);if(u<=1)return .72-.3*(u*u*(3-2*u));var v=(x-xe-6)/28;return .42+1.2*v*v};
  ln(g,[[xt,gt-4],[xt,gb],[w-6,gb]],C.ink,1.2);
  g.save();g.translate(xt-12,(gt+gb)/2);g.rotate(-PI/2);text(g,'Absolute pressure',0,0,C.muted,'center');g.restore();
  var pts=[],xx;for(xx=xt;xx<=xe+34;xx+=2)pts.push([X(xx),Y(prof(xx))]);
  if(cav){g.fillStyle=C.bad;g.globalAlpha=.3;g.beginPath();var st=false;for(xx=xf;xx<=xe+34;xx+=1){if(prof(xx)<pv){if(!st){g.moveTo(xx,Y(pv));st=true}g.lineTo(xx,Y(prof(xx)))}else if(st){g.lineTo(xx,Y(pv));break}}g.closePath();g.fill();g.globalAlpha=1}
  ln(g,pts,C.accent,2.6);
  ln(g,[[xt,Y(pv)],[w-6,Y(pv)]],C.bad,1.8,[5,4]);text(g,'Vapor pressure',w-8,Y(pv)-5,C.bad,'right');
  ln(g,[[xf,gt],[xf,gb]],C.line,1,[2,3]);text(g,'pump inlet',xf-4,gb+13,C.muted,'right');text(g,'impeller eye',xe+2,gb+13,C.muted);
  if(!cav&&Y(pv)-Y(.72)>26){arrow(g,xf-10,Y(pv)-3,xf-10,Y(.72)+3,C.ink,1.4);arrow(g,xf-10,Y(.72)+3,xf-10,Y(pv)-3,C.ink,1.4);text(g,'NPSH available',xf-16,(Y(pv)+Y(.72))/2+4,C.ink,'right')}
  text(g,cav?'The eye is below vapor pressure: the water boils there':'Pressure stays above vapor pressure: no bubbles',w/2,H-6,cav?C.bad:C.ink,'center');
},'Pressure along a pump suction line: as the water warms, its vapor pressure rises until the pressure dip at the impeller eye falls below it and bubbles form');

/* A TTT diagram for eutectoid steel with three cooling paths. */
R('fe_ttt',238,function(g,w,H,t,C){
  var L=40,Rr=w-10,T0=16,B=H-46,X=function(x){return L+(x+1)/6*(Rr-L)},Y=function(T){return B-T/800*(B-T0)},i;
  var cs=function(T){var u=(T-550)/177;return -.1+(u>0?3*u*u+.3*u/(1.02-u):.75*u*u)};
  ln(g,[[L,T0-4],[L,B],[Rr,B]],C.ink,1.2);
  [[-1,'0.1 s'],[0,'1 s'],[1,'10 s'],[2,'100 s'],[3,'1,000 s'],[4,'3 h']].forEach(function(q){if(q[0]>-1)ln(g,[[X(q[0]),B],[X(q[0]),B+3]],C.ink,1);text(g,q[1],X(q[0]),B+14,C.muted,q[0]<0?'left':'center')});
  [[200,'200'],[400,'400'],[600,'600'],[800,'800 \u00B0C']].forEach(function(q){text(g,q[1],L-4,Y(q[0])+4,C.muted,'right')});
  ln(g,[[L,Y(727)],[Rr,Y(727)]],C.line,1.2,[4,3]);text(g,'727 \u00B0C',Rr-2,Y(727)-4,C.muted,'right');
  ln(g,[[L,Y(220)],[Rr,Y(220)]],C.accent,1.4,[4,3]);text(g,'Martensite starts',Rr-2,Y(220)+13,C.accent,'right');
  var a=[],b=[],T;for(T=232;T<=716;T+=4){var x=cs(T);if(x<5)a.push([X(x),Y(T)]);if(x+1.1<5)b.push([X(x+1.1),Y(T)])}
  ln(g,a,C.ink,2.2);ln(g,b,C.ink,2.2,[5,3]);
  text(g,'begins',X(cs(470))+3,Y(470)-2,C.ink);text(g,'complete',X(cs(470)+1.1)+4,Y(470)+12,C.ink);
  text(g,'Pearlite',X(4.25),Y(545),C.muted,'center');text(g,'Bainite',X(4.2),Y(330),C.muted,'center');
  var paths=[
    {f:function(x){return x<-.25?800-580*ss(-1,-.25,x):220-195*ss(-.25,.7,x)},x1:.7,col:C.accent,lab:'Quench: misses the nose. Martensite, hard and brittle.'},
    {f:function(x){return x<-.4?800-450*ss(-1,-.4,x):x<3?350:350-325*ss(3,4.4,x)},x1:4.4,col:C.warm,lab:'Quench to 350 \u00B0C and hold: bainite, strong and tough.'},
    {f:function(x){return 800-30*(x+1)},x1:4.8,col:C.bad,lab:'Slow furnace cool: coarse pearlite, soft.'}];
  var k=floor(sw(t,13.5)*3),f=min(1,sw(t,4.5)*1.3),P=paths[k],p=[],n=80;
  for(i=0;i<=n*f;i++){var xx=-1+(P.x1+1)*i/n;p.push([X(xx),Y(P.f(xx))])}
  paths.forEach(function(q,j){if(j!==k){var d=[];for(i=0;i<=40;i++){var x2=-1+(q.x1+1)*i/40;d.push([X(x2),Y(q.f(x2))])}A(g,.22,function(){ln(g,d,q.col,1.6)})}});
  if(p.length>1){ln(g,p,P.col,3);var e=p[p.length-1];ci(g,e[0],e[1],4.5,P.col,C.paper,1.5)}
  text(g,'Time, log scale',(L+Rr)/2,B+28,C.muted,'center');
  text(g,P.lab,w/2,H-5,C.ink,'center');
},'A time-temperature-transformation diagram for eutectoid steel with three cooling paths: a fast quench gives martensite, a hold at 350 degrees gives bainite, a slow cool gives pearlite');

/* A planetary gear train with the ring held: sun 20 teeth, planets 30, ring 80. The carrier turns once for every five turns of the sun. */
R('fe_planet',236,function(g,w,H,t,C){
  var u=min(1.12,(w*.5-8)/80),cx=8+80*u+6,cy=18+80*u,ws=1.5,ths=t*ws,thc=ths/5,thp=-ths/3,i,j;
  function gear(x,y,r,N,th,col,inner){ci(g,x,y,r,inner?null:C.paper,col,1.8);g.strokeStyle=col;g.lineWidth=1.6;g.beginPath();for(var q=0;q<N;q++){var a=th+q*TAU/N;g.moveTo(x+(r-3.2)*cos(a),y+(r-3.2)*sin(a));g.lineTo(x+(r+3.2)*cos(a),y+(r+3.2)*sin(a))}g.stroke()}
  ci(g,cx,cy,80*u+7,C.paper,C.ink,2);gear(cx,cy,80*u,80,0,C.ink,true);
  var pc=[];for(j=0;j<3;j++){var a=thc+j*TAU/3;pc.push([cx+50*u*cos(a),cy+50*u*sin(a)])}
  for(j=0;j<3;j++)gear(pc[j][0],pc[j][1],30*u,30,thp,C.muted);
  gear(cx,cy,20*u,20,ths+TAU/40,C.accent);
  ln(g,[pc[0],pc[1],pc[2],pc[0]],C.warm,3);for(j=0;j<3;j++){ln(g,[[cx,cy],pc[j]],C.warm,3);ci(g,pc[j][0],pc[j][1],3.5,C.warm)}
  ci(g,cx,cy,4.5,C.accent);ci(g,cx+13*u*cos(ths),cy+13*u*sin(ths),2.6,C.paper);
  ci(g,pc[0][0],pc[0][1],6,null,C.warm,2);
  for(j=0;j<3;j++)ci(g,pc[j][0]+20*u*cos(thp),pc[j][1]+20*u*sin(thp),2.2,C.muted);
  var tx=cx+80*u+18,ty=34,turnsS=ths/TAU,turnsC=thc/TAU;
  text(g,'Sun, 20 teeth',tx,ty,C.accent,'left',FB);text(g,(turnsS%5).toFixed(1)+' turns',tx,ty+15,C.accent);
  text(g,'Carrier',tx,ty+46,C.warm,'left',FB);text(g,(turnsC%1).toFixed(2)+' turns',tx,ty+61,C.warm);
  text(g,'Planets, 30 teeth',tx,ty+92,C.muted,'left',FB);text(g,'spin backward',tx,ty+107,C.muted);
  text(g,'Ring, 80 teeth',tx,ty+138,C.ink,'left',FB);text(g,'held still',tx,ty+153,C.ink);
  text(g,'Ring held: five turns of the sun move the carrier once',w/2,H-6,C.ink,'center');
},'A planetary gear train with the ring gear held: the sun gear turns five times for each turn of the planet carrier');

/* Three identical mass-spring-dampers pushed by the same force at three speeds: slow, at resonance, fast. */
R('fe_forced',226,function(g,w,H,t,C){
  var z=.15,wn=3.2,cases=[[.3,'Slow push','Moves with the force','The spring does the resisting'],[1,'At resonance','Huge, a quarter cycle late','Only the damper resists'],[3,'Fast push','Barely moves, opposite','The mass does the resisting']],pw=w/3,i;
  ln(g,[[4,26],[w-4,26]],C.ink,2.2);
  cases.forEach(function(c,k){
    var r=c[0],mf=1/sqrt((1-r*r)*(1-r*r)+4*z*z*r*r),ph=atan2(2*z*r,1-r*r),om=r*wn,x0=pw*k+pw/2,F=sin(om*t),xm=mf*8.2*sin(om*t-ph),ym=96+xm,p=[[x0,26]],n=9,j;
    for(j=1;j<=n;j++)p.push([x0+(j%2?9:-9),26+(ym-17-26)*(j-.5)/n]);p.push([x0,ym-17]);
    ln(g,p,C.muted,1.8);
    rr(g,x0-17,ym-17,34,34,4,C.paper,C.ink,2);
    ln(g,[[x0-pw/2+8,96],[x0-pw/2+20,96]],C.line,1.5);
    var fl=F*22;if(abs(fl)>3)arrow(g,x0+26,ym,x0+26,ym+fl,C.accent,2.4);else ci(g,x0+26,ym,2,C.accent);
    text(g,c[1],x0,152,C.ink,'center',FB);wt(g,c[2],x0,172,pw-8,k===1?C.bad:C.ink);wt(g,c[3],x0,203,pw-8,C.muted);
    if(k)ln(g,[[pw*k,34],[pw*k,H-8]],C.line,1);
  });
  text(g,'Same force size in all three',w/2,15,C.accent,'center');
},'Three identical spring-mass systems driven by the same force at low frequency, at resonance and at high frequency, showing the size and timing of each response');
})();

/* ================= comp ================= */
/* Figures for the added computer engineering lessons: two's complement wheel, Hamming (7,4) correction, the call stack, page tables, a race condition. */
(function(){
'use strict';
var FIG=window.FIG,K=FIG.kit,text=K.text,arrow=K.arrow,ss=K.sstep,R=K.R,ln=K.ln,rr=K.rr,ci=K.ci,A=K.A,wt=K.wt,tag=K.tag,pp=K.pp,sw=K.sw,rn=K.rn,fx=K.fx,along=K.along,FB=K.FB;
var PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,abs=Math.abs,min=Math.min,max=Math.max,floor=Math.floor;
var BIG='700 22px -apple-system, BlinkMacSystemFont, sans-serif';
var MONO='700 15px ui-monospace, SFMono-Regular, Menlo, monospace';
function b4(k){return (k>>3&1)+''+(k>>2&1)+(k>>1&1)+(k&1)}
function sg(v){return String(v).replace('-','\u2212')}

/* Four-bit two's complement: the sixteen patterns on a wheel. Adding one steps clockwise; the labels jump from 7 to -8 at the bottom. */
R('comp_wheel',226,function(g,w,H,t,C){
  var cx=w*.33,cy=H/2-8,Rr=min(76,w*.22),n=16,step=.9,k=floor(t/step)%n,f=ss(.5,1,(t/step)%1),i;
  ci(g,cx,cy,Rr,null,C.line,2);
  /* the seam where signed overflow happens */
  var as=-PI/2+TAU*7.5/n;ln(g,[[cx+(Rr-12)*cos(as),cy+(Rr-12)*sin(as)],[cx+(Rr+24)*cos(as),cy+(Rr+24)*sin(as)]],C.bad,2,[3,3]);
  for(i=0;i<n;i++){var a=-PI/2+TAU*i/n,neg=i>=8,v=neg?i-16:i,on=i===k;
    ci(g,cx+Rr*cos(a),cy+Rr*sin(a),on?5:3,neg?C.warm:C.accent);
    text(g,sg(v),cx+(Rr+15)*cos(a),cy+(Rr+15)*sin(a)+4,on?C.ink:neg?C.warm:C.accent,'center',on?FB:undefined)}
  var ap=-PI/2+TAU*(k+f)/n;ln(g,[[cx,cy],[cx+(Rr-9)*cos(ap),cy+(Rr-9)*sin(ap)]],C.ink,3);ci(g,cx,cy,4,C.ink);
  var tx=w*.66,sv=k>=8?k-16:k,over=(k===7&&f>.5)||(k===8&&f<.5);
  text(g,'Bit pattern',tx,cy-52,C.muted);text(g,b4(k),tx,cy-26,C.ink,'left',BIG);
  text(g,'Signed: '+sg(sv),tx,cy-2,k>=8?C.warm:C.accent,'left',FB);text(g,'Unsigned: '+k,tx,cy+16,C.muted);
  if(over){text(g,'Overflow:',tx,cy+42,C.bad,'left',FB);text(g,'7 + 1 gives \u22128',tx,cy+58,C.bad)}
  else{text(g,'Add 1: one step',tx,cy+42,C.ink);text(g,'clockwise',tx,cy+58,C.ink)}
  text(g,'A leading 1 means negative. The adder is unchanged.',w/2,H-5,C.muted,'center');
},'The sixteen four-bit patterns on a wheel, labeled 0 to 7 and then minus 8 to minus 1. Adding one steps clockwise and overflows from 7 to minus 8.');

/* Hamming (7,4): the word 0110011 is sent, one bit flips, three parity checks fail in a pattern that spells the position, and the bit is flipped back. */
R('comp_hamming',222,function(g,w,H,t,C){
  var P=10,loop=floor(t/P),s=(t%P)/P,errs=[5,3,6,2,7,1,4],e=errs[loop%7],sent=[0,1,1,0,0,1,1],i,r;
  var flipped=s>=.12&&s<.72,fixed=s>=.72,chk=s>=.2&&s<.72;
  var bits=sent.map(function(b,j){return flipped&&j+1===e?1-b:b});
  var x0=62,x1=w-34,bw=(x1-x0)/7,yb=30,bh=32;
  text(g,'Position',4,22,C.muted);text(g,'Bit',4,yb+bh/2+4,C.muted);
  for(i=0;i<7;i++){var par=i===0||i===1||i===3,x=x0+i*bw,hot=i+1===e&&(flipped||fixed);
    text(g,String(i+1),x+bw/2,22,par?C.warm:C.muted,'center');
    rr(g,x+3,yb,bw-6,bh,6,hot&&flipped?C.bad:C.paper,hot&&fixed?C.good:par?C.warm:C.accent,hot&&fixed?3:2);
    text(g,String(bits[i]),x+bw/2,yb+bh/2+5,hot&&flipped?'#fff':C.ink,'center',MONO)}
  var rows=[[1,[1,3,5,7]],[2,[2,3,6,7]],[4,[4,5,6,7]]],res=[];
  rows.forEach(function(rw,ri){var y=yb+bh+26+ri*26,sum=0,pts=[];rw[1].forEach(function(p){sum^=bits[p-1];pts.push([x0+(p-1)*bw+bw/2,y])});res.push(sum);
    var bad=sum===1,col=bad?C.bad:C.muted;
    text(g,'Check '+rw[0],4,y+4,bad?C.bad:C.ink);ln(g,pts,col,bad?2.5:1.5);
    pts.forEach(function(q){ci(g,q[0],q[1],bad?5:4,bad?C.bad:C.paper,col,1.5)});
    text(g,bad?'fails':'ok',x1+4,y+4,bad?C.bad:C.good||C.muted)});
  var y2=H-28,code=''+res[2]+res[1]+res[0];
  if(s<.12)text(g,'Sent: every check counts an even number of 1s',w/2,y2,C.ink,'center');
  else if(!chk&&!fixed)text(g,'A bit flips on the way',w/2,y2,C.bad,'center',FB);
  else if(chk)text(g,'Checks 4, 2, 1 read '+code+' in binary: position '+e,w/2,y2,C.bad,'center',FB);
  else text(g,'Flip position '+e+' back. The word is repaired.',w/2,y2,C.good||C.ink,'center',FB);
  text(g,'Orange positions hold the parity bits',w/2,H-6,C.muted,'center');
},'A seven-bit Hamming codeword. One bit flips, the three parity checks that cover it fail, their results spell the position in binary, and the bit is corrected.');

/* The call stack while fact(3) runs: a frame is pushed for each call and the stack pointer moves down; returns move it back up and leave the old bytes behind. */
R('comp_callstack',232,function(g,w,H,t,C){
  var ST=[[0,'main is running','Its frame sits at the top'],[1,'main calls fact(3)','Push a frame: sp moves down'],[2,'fact(3) calls fact(2)','Another frame, another saved ra'],[3,'fact(2) calls fact(1)','Three calls are waiting'],
    [2,'fact(1) returns 1','Pop: sp moves back up'],[1,'fact(2) returns 2 \u00D7 1 = 2','Its frame is abandoned'],[0,'fact(3) returns 3 \u00D7 2 = 6','Back in main with the answer'],[0,'main has 6','The old bytes are still there']];
  var step=1.5,k=floor(t/step)%8,f=ss(0,.45,(t/step)%1),prev=ST[(k+7)%8][0],cur=ST[k][0],depth=prev+(cur-prev)*f,ghost=k>=4?3:0,i;
  var cxL=w*.6,cw=w-cxL-10,y0=34,fh=36,names=['main','fact, n = 3','fact, n = 2','fact, n = 1'];
  text(g,'Higher addresses',cxL+cw/2,y0-10,C.muted,'center');
  rr(g,cxL,y0,cw,fh*4+18,6,null,C.line,1.5);
  for(i=0;i<4;i++){var y=y0+i*fh,live=i<=depth+.01,wasUsed=i<=ghost;
    if(!live&&!wasUsed)continue;
    if(live){rr(g,cxL+3,y+3,cw-6,fh-6,5,i===0?C.paper:C.accent,i===0?C.ink:null,1.5);text(g,names[i],cxL+cw/2,y+fh/2-2,i===0?C.ink:'#fff','center',FB);text(g,i===0?'locals':'saved ra, locals',cxL+cw/2,y+fh/2+11,i===0?C.muted:'#fff','center')}
    else A(g,.45,function(){rr(g,cxL+3,y+3,cw-6,fh-6,5,null,C.muted,1.5);text(g,names[i],cxL+cw/2,y+fh/2-2,C.muted,'center');text(g,'stale bytes',cxL+cw/2,y+fh/2+11,C.muted,'center')})}
  var sy=y0+(depth+1)*fh;arrow(g,cxL-26,sy,cxL-3,sy,C.bad,2.5);text(g,'sp',cxL-29,sy+4,C.bad,'right',FB);
  text(g,'Lower addresses',cxL+cw/2,y0+fh*4+32,C.muted,'center');
  var lx=6,ly=62,tw=cxL-62;wt(g,ST[k][1],lx+tw/2,ly,tw,C.ink,FB);wt(g,ST[k][2],lx+tw/2,ly+40,tw,C.muted);
  text(g,'fact(n) = n \u00D7 fact(n \u2212 1)',lx,H-58,C.muted);
  text(g,'Last called, first to return',w/2,H-6,C.muted,'center');
},'The stack during a recursive call. Each call pushes a frame and moves the stack pointer down. Each return moves it back up, leaving the old bytes in place.');

/* Two processes, each with virtual pages 0 to 3, mapped by their own page tables onto scattered frames of physical memory. */
R('comp_pages',236,function(g,w,H,t,C){
  var mapA=[5,2,7,-1],mapB=[1,6,3,0],seq=[[0,0],[1,0],[0,2],[1,2],[0,3],[1,3]],step=1.7,k=floor(t/step)%6,who=seq[k][0],pg=seq[k][1],i;
  var vw=min(72,w*.2),xa=8,xb=w-8-vw,fw=min(64,w*.18),xf=w/2-fw/2,fy=30,fh=19,vy=52,vh=27;
  text(g,'Process A',xa+vw/2,20,C.accent,'center',FB);text(g,'RAM frames',w/2,20,C.ink,'center',FB);text(g,'Process B',xb+vw/2,20,C.warm,'center',FB);
  var own={};mapA.forEach(function(f){if(f>=0)own[f]=0});mapB.forEach(function(f){own[f]=1});
  for(i=0;i<8;i++){var o=own[i],hit=(who===0?mapA:mapB)[pg]===i;
    rr(g,xf,fy+i*fh,fw,fh-3,4,C.paper,o===0?C.accent:o===1?C.warm:C.line,hit?3:1.5);
    if(o!=null)A(g,hit?.5:.16,function(){rr(g,xf,fy+i*fh,fw,fh-3,4,o===0?C.accent:C.warm)});
    text(g,o==null?'free':String(i),xf+fw/2,fy+i*fh+12,o==null?C.muted:C.ink,'center')}
  [0,1].forEach(function(p){var mp=p?mapB:mapA,col=p?C.warm:C.accent,x=p?xb:xa;
    for(i=0;i<4;i++){var act=who===p&&pg===i,y=vy+i*vh,fr=mp[i],sx=p?x:x+vw,ex=p?xf+fw:xf;
      rr(g,x,y,vw,vh-5,5,act?col:C.paper,col,1.5);text(g,'page '+i,x+vw/2,y+15,act?'#fff':C.ink,'center');
      if(fr>=0){var pth=[[sx,y+(vh-5)/2],[ex,fy+fr*fh+(fh-3)/2]];ln(g,pth,col,act?3:1.2,act?[]:[2,4]);
        if(act){var q=along(pth,(t/step)%1*.999);ci(g,q[0],q[1],4.5,col)}}
      else{ln(g,[[sx,y+(vh-5)/2],[sx+(p?-1:1)*16,y+(vh-5)/2]],C.bad,act?3:1.5);text(g,'\u2715',sx+(p?-1:1)*23,y+(vh-5)/2+4,C.bad,'center',FB)}}});
  var fr2=(who?mapB:mapA)[pg],nm=who?'B':'A';
  text(g,fr2>=0?nm+' reads its page '+pg+': the table sends it to frame '+fr2:nm+' reads its page '+pg+': not in RAM. Page fault.',w/2,H-28,fr2>=0?C.ink:C.bad,'center',FB);
  text(g,'Same page numbers, different frames',w/2,H-6,C.muted,'center');
},'Two processes each number their pages 0 to 3. Separate page tables map those pages to different frames of physical memory, and one page is not present.');

/* A race: two threads load, add and store the same counter and one update is lost. Then the same work with a lock. */
R('comp_race',240,function(g,w,H,t,C){
  /* each step: [count, reg1, reg2, arrow (0 none, 1 T1 load, 2 T2 load, 3 T1 store, 4 T2 store), lock holder (-1 n/a, 0 free, 1, 2), line 1, line 2, tone] */
  var S=[[5,null,null,0,-1,'Both threads want to add 1','count = count + 1 is three steps',0],
    [5,5,null,1,-1,'Thread 1 loads 5','',0],[5,5,5,2,-1,'Thread 2 loads 5 too','It has not seen any change yet',0],
    [5,6,5,0,-1,'Thread 1 adds: 6','',0],[5,6,6,0,-1,'Thread 2 adds: 6','',0],
    [6,6,6,3,-1,'Thread 1 stores 6','',0],[6,6,6,4,-1,'Thread 2 stores 6','Two additions, but count rose by one',1],[6,6,6,0,-1,'One update was lost','Nothing crashed. The answer is just wrong.',1],
    [5,null,null,0,1,'Again, with a lock','Thread 1 takes it. Thread 2 must wait.',0],[5,5,null,1,1,'Thread 1 loads 5','',0],[6,6,null,3,1,'Thread 1 adds and stores 6','',0],
    [6,6,6,2,2,'Lock passes to thread 2','It loads the new value, 6',0],[7,6,7,4,2,'Thread 2 adds and stores 7','',2],[7,6,7,0,0,'count = 7. Correct.','One thread at a time in the critical steps',2]];
  var step=1.25,k=floor(t/step)%S.length,ph=(t/step)%1,st=S[k],cx=w/2,cy=38,bw=min(112,w*.32),x1=10,x2=w-10-bw,ty=98,th=58;
  text(g,st[4]<0?'No lock':'With a lock',6,16,st[4]<0?C.bad:C.good||C.ink,'left',FB);
  rr(g,cx-52,cy-22,104,44,8,C.paper,C.ink,2);text(g,'Shared memory',cx,cy-6,C.muted,'center');text(g,'count = '+st[0],cx,cy+13,st[7]===1?C.bad:st[7]===2?C.good||C.ink:C.ink,'center',FB);
  if(st[4]>=0)text(g,st[4]===0?'lock: free':'lock: thread '+st[4],cx,cy+38,C.muted,'center');
  [[x1,'Thread 1',st[1],1],[x2,'Thread 2',st[2],2]].forEach(function(d){var wait=st[4]>0&&st[4]!==d[3]&&k>=8&&k<11,col=d[3]===1?C.accent:C.warm;
    rr(g,d[0],ty,bw,th,8,C.paper,col,2);text(g,d[1],d[0]+bw/2,ty+18,col,'center',FB);
    text(g,wait?'waiting':'register: '+(d[2]==null?'\u2013':d[2]),d[0]+bw/2,ty+40,wait?C.muted:C.ink,'center')});
  if(st[3]){var left=st[3]===1||st[3]===3,load=st[3]<=2,col2=left?C.accent:C.warm,tx=left?x1+bw*.6:x2+bw*.4,mx=left?cx-52:cx+52,a=[mx,cy+6],b=[tx,ty-3],p0=load?a:b,p1=load?b:a,q=ss(.05,.7,ph);
    arrow(g,p0[0],p0[1],p1[0],p1[1],col2,2.5);ci(g,p0[0]+(p1[0]-p0[0])*q,p0[1]+(p1[1]-p0[1])*q,5,col2);
    text(g,load?'load':'store',left?(a[0]+b[0])/2-8:(a[0]+b[0])/2+8,(a[1]+b[1])/2-2,col2,left?'right':'left')}
  var tone=st[7]===1?C.bad:st[7]===2?C.good||C.ink:C.ink;
  text(g,st[5],cx,H-42,tone,'center',FB);if(st[6])text(g,st[6],cx,H-24,C.muted,'center');
  rr(g,10,H-10,w-20,4,2,C.line);rr(g,10,H-10,(w-20)*(k+ph)/S.length,4,2,st[4]<0?C.bad:C.good||C.accent);
},'Two threads each load a shared counter, add one and store it. Without a lock both store the same value and one update is lost. With a lock they take turns and the count is right.');
})();

/* ================= chem ================= */
/* Figures for the added chemistry and nano lessons: a two-beaker electrochemical cell, micelle self-assembly,
   an atomic layer deposition cycle, a plasmon in a metal nanoparticle, and three transistor gate geometries. */
(function(){
'use strict';
var FIG=window.FIG,K=FIG.kit,text=K.text,arrow=K.arrow,ss=K.sstep,R=K.R,ln=K.ln,rr=K.rr,ci=K.ci,A=K.A,wt=K.wt,tag=K.tag,pp=K.pp,sw=K.sw,rn=K.rn,fx=K.fx,along=K.along,FB=K.FB;
var PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,abs=Math.abs,min=Math.min,max=Math.max,floor=Math.floor;

/* A zinc-copper cell in two beakers: zinc dissolves, electrons take the wire, copper ions plate out, the salt bridge closes the loop. */
R('chem_cell',212,function(g,w,H,t,C){
  var m=w/2,T=66,B=150,lx=46,rx=w-46,ew=14,wy=24,i,q,s;
  var grow=pp(t,24)*4;
  /* beakers and solutions */
  A(g,.1,function(){rr(g,14,T+8,m-36,B-T-8,5,C.muted)});A(g,.2,function(){rr(g,m+22,T+8,m-36,B-T-8,5,C.accent)});
  ln(g,[[14,T-4],[14,B],[m-22,B],[m-22,T-4]],C.ink,1.6);ln(g,[[m+22,T-4],[m+22,B],[w-14,B],[w-14,T-4]],C.ink,1.6);
  /* salt bridge */
  var br=[[m-54,B-22],[m-54,50],[m+54,50],[m+54,B-22]];ln(g,br,C.line,10);
  for(i=0;i<4;i++){q=along(br,1-sw(t*.09+i/4,1));ci(g,q[0],q[1],2.2,C.muted)}
  text(g,'Salt bridge',m,65,C.muted,'center');
  /* electrodes */
  rr(g,lx-ew/2+grow/2,40,ew-grow,B-52,2,C.muted);rr(g,rx-ew/2-grow/2,40,ew+grow,B-52,2,C.warm);
  /* wire and meter */
  var wire=[[lx,40],[lx,wy],[rx,wy],[rx,40]];ln(g,wire,C.ink,2);
  for(i=0;i<6;i++){q=along(wire,t*.16+i/6);ci(g,q[0],q[1],3,C.accent)}
  rr(g,m-27,wy-11,54,22,6,C.paper,C.ink,1.5);text(g,'1.10 V',m,wy+4,C.ink,'center',FB);
  text(g,'Electrons',(lx+m-27)/2+4,wy-8,C.accent,'center');arrow(g,(m+27+rx)/2-12,wy-11,(m+27+rx)/2+12,wy-11,C.accent,1.6);
  /* zinc ions leave the zinc */
  for(i=0;i<5;i++){s=sw(t*.2+i/5,1);(function(s,i){A(g,1-s,function(){ci(g,lx+ew/2+4+s*34,T+22+i*13,3.6,C.muted)})})(s,i)}
  /* copper ions arrive at the copper */
  for(i=0;i<5;i++){s=sw(t*.2+i/5+.37,1);(function(s,i){A(g,min(1,s*3),function(){ci(g,rx-ew/2-4-(1-s)*36,T+22+i*13,3.6,C.accent)})})(s,i)}
  text(g,'Zinc dissolves',(14+m-22)/2,B+16,C.ink,'center',FB);text(g,'Copper plates out',(m+22+w-14)/2,B+16,C.ink,'center',FB);
  text(g,'Zn \u2192 Zn\u00B2\u207A + 2e\u207B',(14+m-22)/2,B+32,C.muted,'center');text(g,'Cu\u00B2\u207A + 2e\u207B \u2192 Cu',(m+22+w-14)/2,B+32,C.muted,'center');
  text(g,'Electrons take the wire. Ions cross the bridge.',m,H-6,C.muted,'center');
},'A zinc and copper cell in two beakers: zinc dissolves into ions, its electrons travel through the wire and a voltmeter reading 1.10 volts, and copper ions plate onto the copper, while ions in a salt bridge complete the circuit');

/* Soap-like molecules wander alone, then gather into a micelle with tails inside and heads facing the water. */
R('chem_micelle',214,function(g,w,H,t,C){
  var N=14,cx=w/2,cy=104,Rm=36,s=sw(t,11),f=ss(.16,.42,s)-ss(.76,.96,s),i;
  A(g,.14*f,function(){ci(g,cx,cy,Rm-4,C.warm)});
  for(i=0;i<N;i++){
    var a=TAU*i/N,hx1=cx+Rm*cos(a),hy1=cy+Rm*sin(a),ta1=a+PI;
    var hx0=26+rn(i+1)*(w-52)+8*sin(t*.7+i*2.1),hy0=40+rn(i+17)*124+7*cos(t*.6+i*1.3),ta0=ta1+(rn(i+40)-.5)*5+.5*sin(t*.5+i);
    var hx=hx0+(hx1-hx0)*f,hy=hy0+(hy1-hy0)*f,ta=ta0+(ta1-ta0)*f,L=21,k,p=[];
    for(k=0;k<=6;k++){var u=k/6,wob=3*sin(u*PI*2+t*2.2+i)*(1-.6*f);p.push([hx+L*u*cos(ta)-wob*sin(ta),hy+L*u*sin(ta)+wob*cos(ta)])}
    ln(g,p,C.warm,2.6);ci(g,hx,hy,5.2,C.accent);
  }
  text(g,f>.5?'Together: tails hide inside, heads face the water':'Apart: each tail forces the water around it into order',w/2,16,C.ink,'center',FB);
  ci(g,w/2-112,H-12,5,C.accent);text(g,'Head: likes water',w/2-102,H-8,C.muted);
  ln(g,[[w/2+18,H-12],[w/2+36,H-12]],C.warm,2.6);text(g,'Tail: avoids it',w/2+42,H-8,C.muted);
},'Molecules with a water-loving head and an oily tail drift separately, then gather into a ball called a micelle with the tails hidden inside and the heads facing the water');

/* Atomic layer deposition: precursor A fills every site and stops, purge, precursor B converts the layer, purge. One layer per cycle. */
R('chem_ald',222,function(g,w,H,t,C){
  var P=8.8,cyc=floor(t/P)%4,s=sw(t,P),ph=floor(s*4),u=s*4-ph,n=9,x0=34,x1=w-34,dx=(x1-x0)/(n-1),base=H-44,lh=11,i,j;
  var top=base-cyc*lh;
  /* wafer and finished layers */
  rr(g,16,base,w-32,20,3,C.muted);text(g,'Wafer',w/2,base+14,'#fff','center');
  for(j=0;j<cyc;j++)for(i=0;i<n;i++)rr(g,x0+i*dx-dx/2+1,base-(j+1)*lh,dx-2,lh-1,2,C.ink);
  var names=['Pulse A: it bonds to every open site, then stops','Purge: the leftover gas is swept out','Pulse B: it reacts with the A layer, then stops','Purge: one finished layer, ready for the next'];
  text(g,names[ph],w/2,16,C.ink,'center',FB);
  /* the layer being built */
  var aOn=function(i){return ph>0?1:ss(.1+i*.06,.4+i*.06,u)},bOn=function(i){return ph<2?0:ph>2?1:ss(.1+i*.06,.4+i*.06,u)};
  for(i=0;i<n;i++){
    var x=x0+i*dx,fa=aOn(i),fb=bOn(i),done=ph===3?ss(.15,.6,u):0;
    if(done<1){
      if(fa>0)(function(x,fa){A(g,(1-done),function(){ci(g,x,top-6-(1-fa)*(top-56-rn(i+5)*30),5,C.accent)})})(x,fa);
      if(fb>0)(function(x,fb){A(g,(1-done),function(){ci(g,x,top-14-(1-fb)*(top-64-rn(i+9)*30),3.8,C.warm)})})(x,fb);
    }
    if(done>0)(function(x,done){A(g,done,function(){rr(g,x-dx/2+1,top-lh,dx-2,lh-1,2,C.ink)})})(x,done);
  }
  /* leftover gas: floats during a pulse, swept right during the purge */
  for(i=0;i<6;i++){
    var isB=ph>=2,gx=30+rn(i+21+(isB?7:0))*(w-60)+6*sin(t*1.7+i*1.9),gy=40+rn(i+33)*44+5*cos(t*1.5+i),al=1;
    if(ph===1||ph===3){gx+=u*w*.7;al=1-ss(.1,.8,u)}else al=ss(0,.2,u);
    (function(gx,gy,al,isB){A(g,al,function(){ci(g,gx,gy,isB?3.8:5,isB?C.warm:C.accent)})})(gx,gy,al,isB);
  }
  if(ph===1||ph===3)arrow(g,w*.3,32,w*.7,32,C.muted,1.5);
  ci(g,24,H-9,5,C.accent);text(g,'A',33,H-5,C.muted);ci(g,56,H-9,3.8,C.warm);text(g,'B',64,H-5,C.muted);
  text(g,'Layers grown: '+(cyc+(ph===3&&u>.4?1:0)),w-18,H-5,C.ink,'right',FB);
},'An atomic layer deposition cycle: precursor A bonds to every open surface site and stops, the leftover gas is purged, precursor B reacts with that layer and stops, a second purge follows, and exactly one layer has been added');

/* A metal nanoparticle in a light wave: the electron cloud is pushed off the fixed positive ions, pulled back, and overshoots. */
R('chem_plasmon',214,function(g,w,H,t,C){
  var cx=w/2,wy=58,cy=134,Rp=28,om=2.4,lam=w*.92,amp=18,i;
  var E=function(x){return cos(om*t-TAU*(x-cx)/lam)},e0=E(cx),d=11*sin(om*t);
  text(g,'Light: an electric field swinging up and down',w/2,16,C.ink,'center',FB);
  /* the light wave, far longer than the particle */
  ln(g,[[6,wy],[w-6,wy]],C.line,1,[3,4]);
  fx(g,function(x){return wy-amp*E(x)},6,w-6,C.muted,2);
  for(i=0;i<9;i++){var x=14+i*(w-28)/8,e=E(x);if(abs(x-cx)>8&&abs(e)>.15)arrow(g,x,wy,x,wy-amp*e,C.muted,1.2)}
  ci(g,cx,wy-amp*e0,4,C.ink);ln(g,[[cx,wy-amp*e0+6],[cx,cy-Rp-14]],C.ink,1,[2,4]);
  /* fixed ions */
  ci(g,cx,cy,Rp,C.paper,C.warm,2);
  text(g,'+',cx,cy+4,C.warm,'center',FB);for(i=0;i<6;i++){var a=TAU*i/6+.3;text(g,'+',cx+Rp*.6*cos(a),cy+Rp*.6*sin(a)+4,C.warm,'center',FB)}
  /* electron cloud, displaced */
  A(g,.5,function(){ci(g,cx,cy+d,Rp,C.accent)});ci(g,cx,cy+d,Rp,null,C.accent,1.5);
  /* field at the particle */
  var ax=cx-Rp-24;if(abs(e0)>.08)arrow(g,ax,cy,ax,cy-24*e0,C.ink,2.2);else ci(g,ax,cy,2,C.ink);
  text(g,'Field on the',ax-12,cy-2,C.ink,'right');text(g,'particle',ax-12,cy+11,C.ink,'right');
  text(g,'Electron cloud',cx+Rp+12,cy-10+d,C.accent);text(g,'Positive ions, fixed',cx+Rp+12,cy+26,C.warm);
  text(g,'The bared ions pull the cloud back. It overshoots and rings.',w/2,H-6,C.muted,'center');
},'A metal nanoparticle sitting in a light wave much longer than itself: the electron cloud is pushed up and down across the fixed positive ions, which pull it back, so the cloud oscillates');

/* Three transistors cut across the channel: the gate touches the channel on one side, three sides, then all four. */
R('chem_gate',220,function(g,w,H,t,C){
  var k=floor(t/2.8)%3,pw=(w-16)/3,i,j,by=150;
  var caps=['Planar: the gate grips one side of the channel','Fin: the gate wraps three sides','Nanosheets: the gate surrounds every sheet'];
  text(g,caps[k],w/2,16,C.ink,'center',FB);
  var names=['Planar','FinFET','Gate-all-around'],sides=['1 side','3 sides','4 sides'];
  for(i=0;i<3;i++)(function(i){
    var cx=8+pw*(i+.5),hw=min(44,pw/2-6),on=i===k,pu=on?.5+.5*sin(t*5):0;
    A(g,on?1:.42,function(){
      if(i===0){
        rr(g,cx-hw,104,2*hw,68,3,C.line);                       /* silicon body */
        rr(g,cx-30,104,60,9,0,C.accent);                        /* channel: the top skin */
        rr(g,cx-30,62,60,36,3,C.ink);                           /* gate */
        ln(g,[[cx-30,101],[cx+30,101]],C.warm,3+pu*2);          /* oxide */
      }else if(i===1){
        rr(g,cx-hw,by,2*hw,22,3,C.line);
        rr(g,cx-30,50,60,by-50,3,C.ink);                        /* gate draped over the fin */
        rr(g,cx-8,70,16,by-70+4,0,C.accent);                    /* fin */
        ln(g,[[cx-9.5,by],[cx-9.5,68.5],[cx+9.5,68.5],[cx+9.5,by]],C.warm,3+pu*2);
      }else{
        rr(g,cx-hw,by,2*hw,22,3,C.line);
        rr(g,cx-32,44,64,by-44,3,C.ink);
        for(j=0;j<3;j++){rr(g,cx-22,58+j*29,44,13,2,C.accent,C.warm,3+pu*2)}
      }
    });
    text(g,names[i],cx,by+36,on?C.ink:C.muted,'center',FB);text(g,sides[i],cx,by+49,on?C.accent:C.muted,'center');
  })(i);
  rr(g,w/2-128,H-13,9,9,2,C.ink);text(g,'Gate',w/2-115,H-5,C.muted);
  ln(g,[[w/2-74,H-9],[w/2-62,H-9]],C.warm,3);text(g,'Oxide',w/2-57,H-5,C.muted);
  rr(g,w/2-8,H-13,9,9,0,C.accent);text(g,'Channel, seen end-on',w/2+5,H-5,C.muted);
},'Three transistor cross-sections: a planar transistor with the gate on one side of the channel, a fin transistor with the gate on three sides, and stacked nanosheets with the gate all the way around each sheet');
})();

/* ================= six ================= */
/* Figures for the added Six Sigma lessons: gage repeatability and reproducibility, confidence intervals from repeated
   samples, the F ratio (between against within), a paired X-bar and R chart, and batch against one-piece flow. */
(function(){
'use strict';
var FIG=window.FIG,K=FIG.kit,text=K.text,arrow=K.arrow,ss=K.sstep,R=K.R,ln=K.ln,rr=K.rr,ci=K.ci,A=K.A,wt=K.wt,tag=K.tag,pp=K.pp,sw=K.sw,rn=K.rn,fx=K.fx,along=K.along,FB=K.FB;
var abs=Math.abs,min=Math.min,max=Math.max,floor=Math.floor;
/* a roughly normal number with mean 0 and standard deviation 1, fixed by its index */
function nz(i){return (rn(i)+rn(i+17.3)+rn(i+41.7)+rn(i+77.1)-2)*1.7320508}
function centered(seed,n){var e=[],m=0,i;for(i=0;i<n;i++){e.push(nz(seed+i*3));m+=e[i]/n}for(i=0;i<n;i++)e[i]-=m;return e}

/* Three people measure the same part eight times each. First the readings, then the scatter of each person
   (repeatability), then the gap between their averages (reproducibility). */
R('six_grr',214,function(g,w,H,t,C){
  var s=sw(t,13),ph=s<.3?0:s<.65?1:2,k=ph?8:min(8,floor(s/.3*8)+1),cy=100,sd=9,off=[-25,4,23],cols=[.2,.5,.8],nm=['Operator A','Operator B','Operator C'],j,i,xr=w-16;
  text(g,'One part, measured 8 times by each of three people',w/2,13,C.muted,'center');
  ln(g,[[8,cy],[w-8,cy]],C.muted,1.4,[5,4]);text(g,'True size',10,cy+15,C.muted);
  for(j=0;j<3;j++){var cx=w*cols[j],e=centered(j*29+2,8),my=cy+off[j],lo=1e9,hi=-1e9;
    for(i=0;i<k;i++){var y=my-e[i]*sd,x=cx-24+i*48/7;lo=min(lo,y);hi=max(hi,y);ci(g,x,y,3.6,C.accent)}
    if(ph===1){var bx=cx+34;ln(g,[[bx-5,lo],[bx,lo],[bx,hi],[bx-5,hi]],C.ink,2)}
    if(ph===2){ln(g,[[cx-30,my],[cx+30,my]],C.warm,3.5);ln(g,[[cx+30,my],[xr,my]],C.warm,1,[2,3])}
    text(g,nm[j],cx,H-34,C.ink,'center')}
  if(ph===2){arrow(g,xr,cy,xr,cy+off[0]+3,C.warm,2);arrow(g,xr,cy,xr,cy+off[2]-3,C.warm,2)}
  text(g,ph===0?'Each reading is the true size plus gauge error':ph===1?'Repeatability: one person’s scatter on one part':'Reproducibility: the gap between people’s averages',w/2,H-8,ph===2?C.warm:C.ink,'center',FB);
},'Three operators measure the same part eight times each: the scatter within one operator is repeatability, the gap between operator averages is reproducibility');

/* Twenty samples from the same process, each with its 95 percent interval. One interval in twenty misses the true mean. */
R('six_ci',240,function(g,w,H,t,C){
  var n=20,s=sw(t,15),k=min(n,floor(s*1.3*n)+1),cx=w/2,top=30,row=8.6,u=w*.088,miss=0,i;
  text(g,'True process mean',cx,13,C.ink,'center',FB);ln(g,[[cx,19],[cx,top+n*row]],C.ink,1.6,[5,4]);
  for(i=0;i<k;i++){var z=nz(i*7+312),wf=.85+.3*rn(i*3+317),h=1.96*wf*u,out=abs(z)>1.96*wf,x=cx+z*u,y=top+i*row+4,col=out?C.bad:C.accent;if(out)miss++;
    ln(g,[[x-h,y],[x+h,y]],col,out?3:2);ln(g,[[x-h,y-3],[x-h,y+3]],col,2);ln(g,[[x+h,y-3],[x+h,y+3]],col,2);ci(g,x,y,2.8,col)}
  text(g,k+(k===1?' sample, ':' samples, ')+miss+(miss===1?' interval misses':' intervals miss')+' the true mean',cx,H-24,miss?C.bad:C.ink,'center',FB);
  text(g,'Each bar is a 95% interval from a fresh sample',cx,H-7,C.muted,'center');
},'Twenty confidence intervals from twenty samples of the same process: nineteen cover the true mean and one misses');

/* Three groups whose means slide apart and back. The scatter inside each group stays the same, so F grows with the separation. */
R('six_anova',214,function(g,w,H,t,C){
  var n=7,cols=[.2,.5,.8],shape=[-1,.15,.85],nm=['Machine A','Machine B','Machine C'],cy=88,sd=9,D=2+22*ss(.08,.92,pp(t,11)),ssw=0,ssb=0,j,i;
  ln(g,[[8,cy],[w-8,cy]],C.muted,1.4,[5,4]);
  for(j=0;j<3;j++){var cx=w*cols[j],e=centered(j*31+5,n),my=cy-shape[j]*D;ssb+=n*shape[j]*shape[j]*D*D;
    for(i=0;i<n;i++){ssw+=e[i]*e[i]*sd*sd;ci(g,cx-21+i*7,my-e[i]*sd,3.4,C.accent)}
    ln(g,[[cx-30,my],[cx+30,my]],C.ink,3);
    if(abs(my-cy)>7)arrow(g,cx+38,cy,cx+38,my+(my<cy?2:-2),C.warm,2);
    text(g,nm[j],cx,H-52,C.ink,'center')}
  var F=(ssb/2)/(ssw/(3*(n-1))),big=F>3.55;
  text(g,'Dashed line: grand mean.  Bars: group means.',w/2,13,C.muted,'center');
  text(g,'F = '+(F<10?F.toFixed(1):F.toFixed(0)),w/2,H-28,big?C.warm:C.ink,'center','700 17px -apple-system, BlinkMacSystemFont, sans-serif');
  text(g,big?'The means differ by more than the noise explains':'The means differ no more than noise would make them',w/2,H-8,C.ink,'center');
},'Dot plots of three groups whose means slide apart: the F ratio compares the spread between group means with the scatter inside the groups');

/* Sixteen subgroups of five. Top: the raw parts. Middle: the mean of each subgroup. Bottom: its range.
   A shift in the mean trips the X-bar chart only, a growth in spread trips the R chart only. */
R('six_xbarr',272,function(g,w,H,t,C){
  var n=16,k=min(n,floor(sw(t,17)*20)+1),L=12,Rr=w-12,dx=(Rr-L)/n,c1=50,s1=6.5,c2=138,s2=15,b3=250,s3=6,ucl=1.342,ru=4.918,rbar=2.326,pm=[],pr=[],j,i;
  text(g,'Five parts per subgroup',L,11,C.muted);text(g,'X-bar: the mean of each five',L,98,C.muted);text(g,'R: the range of each five',L,194,C.muted);
  ln(g,[[L,c1],[Rr,c1]],C.line,1);
  ln(g,[[L,c2],[Rr,c2]],C.muted,1);[-1,1].forEach(function(d){ln(g,[[L,c2-d*ucl*s2],[Rr,c2-d*ucl*s2]],C.bad,1.4,[6,4])});text(g,'UCL',Rr,c2-ucl*s2-4,C.bad,'right');text(g,'LCL',Rr,c2+ucl*s2+12,C.bad,'right');
  ln(g,[[L,b3],[Rr,b3]],C.ink,1.2);ln(g,[[L,b3-rbar*s3],[Rr,b3-rbar*s3]],C.muted,1);ln(g,[[L,b3-ru*s3],[Rr,b3-ru*s3]],C.bad,1.4,[6,4]);text(g,'UCL',L+2,b3-ru*s3-4,C.bad);
  for(j=0;j<k;j++){var x=L+(j+.5)*dx,sh=j>=8&&j<=10?1.8:0,sp=j>=13?2.3:1,m=0,lo=1e9,hi=-1e9;
    for(i=0;i<5;i++){var v=sh+sp*nz(j*11+i*5+5082);m+=v/5;lo=min(lo,v);hi=max(hi,v);A(g,.55,function(){ci(g,x,c1-max(-5.2,min(5.2,v))*s1,2.4,C.accent)})}
    ln(g,[[x-5,c1-m*s1],[x+5,c1-m*s1]],C.ink,2);pm.push([x,c2-m*s2,abs(m)>ucl]);pr.push([x,b3-(hi-lo)*s3,hi-lo>ru])}
  ln(g,pm,C.accent,1.8);ln(g,pr,C.accent,1.8);
  pm.forEach(function(q){ci(g,q[0],q[1],q[2]?5:3.4,q[2]?C.bad:C.accent)});pr.forEach(function(q){ci(g,q[0],q[1],q[2]?5:3.4,q[2]?C.bad:C.accent)});
  text(g,k<=8?'Stable: both charts stay inside their limits':k<=13?'The mean shifted: X-bar signals, R stays quiet':'The spread grew: the R chart signals',w/2,H-7,k<=8?C.ink:C.bad,'center',FB);
},'Sixteen subgroups of five parts with their X-bar chart and R chart: a shift in the mean trips the X-bar chart, a growth in spread trips the R chart');

/* Five parts through three one-minute operations, twice: moved as a batch, and moved one at a time. */
R('six_batch',228,function(g,w,H,t,C){
  var T=sw(t,20)*20,m=min(16.5,T),sx=[w*.2,w*.45,w*.7],ox=w-18,nm=['Op 1','Op 2','Op 3'],B=5;
  function lane(y0,title,flow,first,all){
    var cy=y0+50,done=0,busy=[0,0,0],P=[],i,j;
    for(i=0;i<B;i++){var st,loc,x,y,col;
      if(flow){if(m<i){x=sx[0]-30;y=cy-15+i*7.5;col=C.muted}else if(m<i+3){st=floor(m-i);busy[st]=1;x=sx[st];y=cy;col='#fff'}else{done++;x=ox;y=cy-15+i*7.5;col=C.good}}
      else{st=min(3,floor(m/B));loc=m-B*st;
        if(st>=3||(st===2&&loc>=i+1)){done++;x=ox;y=cy-15+i*7.5;col=C.good}
        else if(loc<i){x=sx[st]-30;y=cy-15+i*7.5;col=C.muted}
        else if(loc<i+1){busy[st]=1;x=sx[st];y=cy;col='#fff'}
        else{x=sx[st]+30;y=cy-15+i*7.5;col=C.warm}}
      P.push([x,y,col])}
    text(g,title,8,y0+12,C.ink,'left',FB);
    for(j=0;j<3;j++){rr(g,sx[j]-17,cy-13,34,26,6,busy[j]?C.accent:C.paper,C.ink,1.5);text(g,nm[j],sx[j],cy-19,C.muted,'center')}
    P.forEach(function(q){ci(g,q[0],q[1],3.5,q[2])});
    text(g,'Done',ox,cy-24,C.muted,'center');
    text(g,m<first?'No finished part yet':m<all?'First part out at minute '+first:'First out: minute '+first+'.  All five: minute '+all,8,cy+34,m<first?C.muted:C.ink);
    return done}
  text(g,'Minute '+floor(m),w-8,12,C.ink,'right',FB);
  lane(4,'Batch of five',false,11,15);
  ln(g,[[8,106],[w-8,106]],C.line,1);
  lane(108,'One piece at a time',true,3,7);
  text(g,'Same machines, same work. Only the batch size differs.',w/2,H-7,C.muted,'center');
},'Five parts go through three one-minute operations. Moved as a batch, the first finished part appears at minute 11 and the last at 15. Moved one at a time, the first appears at minute 3 and the last at 7.');
})();

/* ================= fin ================= */
/* Figures for the added Finance lessons: risk pooling, bond duration as a balance point, and a start-up sale waterfall. */
(function(){
'use strict';
var FIG=window.FIG,K=FIG.kit,text=K.text,arrow=K.arrow,ss=K.sstep,R=K.R,ln=K.ln,rr=K.rr,ci=K.ci,A=K.A,wt=K.wt,tag=K.tag,pp=K.pp,sw=K.sw,rn=K.rn,fx=K.fx,along=K.along,FB=K.FB;
var min=Math.min,max=Math.max,floor=Math.floor,sqrt=Math.sqrt,pow=Math.pow;
function commas(n){n=Math.round(n);var s=String(Math.abs(n)),o='';while(s.length>3){o=','+s.slice(-3)+o;s=s.slice(0,-3)}return (n<0?'\u2212':'')+s+o}

/* ---------- risk pooling: the same odds in a pool of 10 and a pool of 400 ---------- */
R('fin_pool',214,function(g,w,H,t,C){
  var cols=40,rows=10,YEARS=36,per=1.0,tt=((t%(YEARS*per))+YEARS*per)%(YEARS*per),yr=floor(tt/per),f=tt/per-yr,L=10,cw=(w-2*L)/cols,ch=8,gy=24,i,k;
  function burns(y,i){return rn(y*457+i*13+5)<0.03}
  function count(y,n){var c=0;for(var j=0;j<n;j++)if(burns(y,j))c++;return c}
  text(g,'400 houses. Each year about 3 in 100 burn.',L,14,C.ink,'left',FB);
  for(i=0;i<cols*rows;i++){var cx=L+floor(i/rows)*cw,cy=gy+(i%rows)*ch,hit=burns(yr,i);
    rr(g,cx+1,cy+1,cw-2,ch-2,1.5,hit?C.bad:C.line);
    if(hit)A(g,.35*(1-f),function(){rr(g,cx-2,cy-2,cw+4,ch+4,3,C.bad)})}
  rr(g,L-1,gy-1,cw+2,rows*ch+2,3,null,C.accent,2);
  text(g,'Year '+(yr+1),w-L,14,C.muted,'right');
  var top=gy+rows*ch+34,base=H-26,pw=(w-2*L-18)/2,N=12,sc=(base-top)/40000;
  [[10,'Pool of 10 (boxed)'],[400,'Pool of 400']].forEach(function(p,j){var x0=L+j*(pw+18),bw=pw/N;
    text(g,p[1],x0,top-18,j?C.accent:C.ink,'left',FB);
    ln(g,[[x0,base],[x0+pw,base]],C.line,1.5);
    for(k=0;k<N;k++){var y=yr-(N-1)+k,cost=count(y,p[0])*200000/p[0],h=min(base-top+8,cost*sc)*(y===yr?ss(0,.5,f):1);
      if(cost>0)rr(g,x0+k*bw+2,base-h,bw-4,h,2,j?C.accent:C.warm);else rr(g,x0+k*bw+2,base-1.5,bw-4,1.5,0,C.muted)}
    ln(g,[[x0,base-6000*sc],[x0+pw,base-6000*sc]],C.muted,1.2,[4,3]);
    var now=count(yr,p[0])*200000/p[0];text(g,'This year: '+commas(now)+' each',x0,top-5,C.muted)});
  text(g,'Dashed: the long-run average, 6,000 a member a year.',w/2,H-6,C.muted,'center');
},'Four hundred houses with a few burning at random each year. The cost per member swings wildly in a pool of ten and barely moves in a pool of four hundred.');

/* ---------- bond duration: the balance point of the discounted payments ---------- */
R('fin_duration',204,function(g,w,H,t,C){
  var y=.02+.07*pp(t,12),n=10,c=50,F=1000,L=26,X=function(u){return L+u/n*(w-2*L)},by=112,P=0,S=0,i,pv=[];
  for(i=1;i<=n;i++){var cf=c+(i===n?F:0),v=cf/pow(1+y,i);pv.push(v);P+=v;S+=i*v}
  var D=S/P;
  text(g,'Yield '+(y*100).toFixed(1)+'%',L-16,16,C.ink,'left',FB);text(g,'Price '+commas(P),w-L+16,16,C.ink,'right',FB);
  rr(g,L-10,by,w-2*L+20,4,2,C.ink);
  for(i=1;i<=n;i++){var r=23*sqrt(pv[i-1]/1050),r0=23*sqrt((c+(i===n?F:0))/1050);
    ci(g,X(i),by-r0-1,r0,null,C.line,1.2);
    A(g,.85,function(){ci(g,X(i),by-r-1,r,i===n?C.accent:C.warm)});
    text(g,String(i),X(i),by+38,C.muted,'center')}
  text(g,'Years',L-16,by+38,C.muted,'left');
  var dx=X(D);g.fillStyle=C.bad;g.beginPath();g.moveTo(dx,by+5);g.lineTo(dx-9,by+21);g.lineTo(dx+9,by+21);g.closePath();g.fill();
  text(g,'Balance point: '+D.toFixed(1)+' years. That is the duration.',w/2,by+58,C.ink,'center',FB);
  text(g,'Discs: each payment’s value today. Rings: its face amount.',w/2,H-20,C.muted,'center');
  text(g,'A higher yield shrinks the late payments most.',w/2,H-6,C.muted,'center');
},'Ten bond payments drawn as discs on a beam, sized by present value. As the yield rises the discs shrink, the late ones most, and the balance point, which is the duration, moves earlier.');

/* ---------- start-up sale: who gets paid as the sale price changes ---------- */
R('fin_waterfall',214,function(g,w,H,t,C){
  var E=200*pp(t,14),inv=E<=40?E:(E<=100?40:.4*E),com=E-inv,L=12,W=w-2*L,you=.001/.6*com*1e6;
  text(g,'Sale price '+Math.round(E)+'M',L,15,C.ink,'left',FB);text(g,'Your 0.1%: '+commas(you),w-L,15,C.accent,'right',FB);
  rr(g,L,23,W,18,5,null,C.line,1.2);
  if(inv>0.3)rr(g,L,23,W*inv/200,18,5,C.warm);if(com>0.3)rr(g,L+W*inv/200,23,W*com/200,18,5,C.accent);
  text(g,'Investors (preferred) '+Math.round(inv)+'M',L,56,C.warm);text(g,'Common '+Math.round(com)+'M',w-L,56,C.accent,'right');
  var x0=L+30,x1=w-L-4,yb=H-44,yt=72,X=function(e){return x0+e/200*(x1-x0)},Y=function(v){return yb-v/120*(yb-yt)};
  ln(g,[[x0,yt],[x0,yb],[x1,yb]],C.ink,1.2);
  [[40,'40M'],[100,'100M'],[200,'200M']].forEach(function(q){ln(g,[[X(q[0]),yb],[X(q[0]),yt]],C.line,1,[3,4]);text(g,q[1],X(q[0]),yb+13,C.muted,'center')});
  text(g,'0',x0-5,yb+4,C.muted,'right');text(g,'120M',x0-5,Y(120)+4,C.muted,'right');
  ln(g,[[X(0),Y(0)],[X(100),Y(60)]],C.muted,1.4,[5,4]);text(g,'60% of the price',X(3),Y(60),C.muted,'left');
  ln(g,[[X(0),Y(0)],[X(40),Y(0)],[X(100),Y(60)],[X(200),Y(120)]],C.accent,2.6);
  ci(g,X(E),Y(com),5,C.ink);
  text(g,'What common receives',X(198),Y(38),C.accent,'right');
  text(g,E<=40?'Under 40M: investors are repaid first.':E<=100?'40M to 100M: common gets what is left over.':'Over 100M: investors convert and take 40%.',w/2,H-6,C.ink,'center');
},'A company sale price sweeping from zero to 200 million. Investors with a 40 million preference are repaid first, so common shareholders receive nothing below 40 million and less than their percentage until 100 million.');
})();

/* ================= phil ================= */
/* Figures for the added philosophy lessons: the regress trilemma, Achilles and the tortoise, the heap. */
(function(){
'use strict';
var FIG=window.FIG,K=FIG.kit,text=K.text,arrow=K.arrow,ss=K.sstep,R=K.R,ln=K.ln,rr=K.rr,ci=K.ci,A=K.A,wt=K.wt,tag=K.tag,pp=K.pp,sw=K.sw,rn=K.rn,fx=K.fx,along=K.along,FB=K.FB;
var PI=Math.PI,abs=Math.abs,min=Math.min,max=Math.max,floor=Math.floor,round=Math.round;

/* Agrippa's trilemma: a chain of reasons runs on forever, circles back, or stops at an unsupported claim. */
R('phil_trilemma',196,function(g,w,H,t,C){
  var cw=w/3,bw=min(84,cw-26),bh=24,ys=[28,66,104],s=floor(t/0.9)%4,i,c,x;
  var heads=['Never ends','Circles back','Just stops'];
  for(c=0;c<3;c++){
    x=cw*c+cw/2-(c===1?8:0);
    text(g,heads[c],cw*c+cw/2,H-8,C.ink,'center',FB);
    for(i=0;i<2;i++) arrow(g,x,ys[i+1]-bh/2-1,x,ys[i]+bh/2+2,C.muted,1.5);
    if(c===0){
      tag(g,'Claim',x,ys[0],bw,bh,s===0,C);tag(g,'Reason',x,ys[1],bw,bh,s===1,C);tag(g,'Its reason',x,ys[2],bw,bh,s===2,C);
      arrow(g,x,ys[2]+bh/2+16,x,ys[2]+bh/2+2,C.muted,1.5);
      for(i=0;i<3;i++) ci(g,x,ys[2]+bh/2+24+i*8,2.2,s===3?C.accent:C.muted);
    }else if(c===1){
      var k=s%3;tag(g,'Claim',x,ys[0],bw,bh,k===0,C);tag(g,'Reason',x,ys[1],bw,bh,k===1,C);tag(g,'Its reason',x,ys[2],bw,bh,k===2,C);
      var lx=x+bw/2+12,col=s===3?C.accent:C.bad;
      ln(g,[[x+bw/2+2,ys[0]],[lx,ys[0]],[lx,ys[2]]],col,1.8);arrow(g,lx,ys[2],x+bw/2+2,ys[2],col,1.8);
      text(g,'rests on the claim',cw*1.5,ys[2]+bh/2+22,C.muted,'center');
    }else{
      var m=min(s,2);tag(g,'Claim',x,ys[0],bw,bh,m===0,C);tag(g,'Reason',x,ys[1],bw,bh,m===1,C);
      rr(g,x-bw/2,ys[2]-bh/2,bw,bh,9,m===2?C.warm:C.paper,C.warm,1.8);text(g,'Assumed',x,ys[2]+4,m===2?'#fff':C.ink,'center');
      ln(g,[[x-bw/2+6,ys[2]+bh/2+10],[x+bw/2-6,ys[2]+bh/2+10]],C.warm,2,[3,4]);
      text(g,'nothing under it',x,ys[2]+bh/2+26,C.muted,'center');
    }
  }
  ln(g,[[cw,10],[cw,H-26]],C.line,1,[2,5]);ln(g,[[2*cw,10],[2*cw,H-26]],C.line,1,[2,5]);
},'Three ways a chain of reasons can end: it runs on forever, it circles back to the claim, or it stops at something assumed');

/* Zeno: Achilles at 10 m/s chases a tortoise at 1 m/s with a 100 m start. */
R('phil_zeno',196,function(g,w,H,t,C){
  var L=16,Rt=w-16,X=function(m){return L+(Rt-L)*m/122},p=sw(t,13),ts=min(1,p/0.72)*12,a=10*ts,b=100+ts,gap=b-a;
  var yA=62,yT=96,done=gap<=0;
  text(g,'Time '+ts.toFixed(1)+' s',L,16,C.ink,'left',FB);
  text(g,done?'Achilles is ahead':'Gap '+(gap>=10?gap.toFixed(0):gap.toFixed(1))+' m',Rt,16,done?C.accent:C.ink,'right',FB);
  ln(g,[[L,yA],[Rt,yA]],C.line,2);ln(g,[[L,yT],[Rt,yT]],C.line,2);
  [[100,'100 m'],[110,'110']].forEach(function(d){var on=a>=d[0];ln(g,[[X(d[0]),yA-8],[X(d[0]),yT+8]],on?C.accent:C.muted,1.2,[3,3]);text(g,d[1],X(d[0])-(d[0]===100?3:-3),yT+22,on?C.ink:C.muted,d[0]===100?'right':'left')});
  ln(g,[[X(0),yA-6],[X(0),yT+6]],C.muted,1.2);text(g,'0',X(0),yT+22,C.muted,'left');
  text(g,'Achilles, 10 m/s',L,yA-14,C.accent,'left');text(g,'Tortoise, 1 m/s',L,yT-12,C.muted,'left');
  ci(g,X(a),yA,7,C.accent);ci(g,X(b),yT,6,C.warm);
  var st=[[100,'100'],[110,'+ 10'],[111,'+ 1'],[111.1,'+ 0.1 \u2026']],bw=(w-2*L-3*6)/4;
  st.forEach(function(d,i){var on=a>=d[0],x=L+i*(bw+6);rr(g,x,138,bw,22,7,on?C.accent:C.paper,on?null:C.line);text(g,d[1],x+bw/2,153,on?'#fff':C.ink,'center')});
  text(g,done?'Level at 111.1 m, after 11.1 s':'Stages to finish, in meters: each a tenth of the last',w/2,H-8,C.muted,'center');
},'Achilles closes on a tortoise: each catch-up stage is a tenth of the one before, and he draws level at 111.1 meters after 11.1 seconds');

/* The heap: grains are removed one by one and no single grain marks the change. */
var GR=(function(){var a=[],r,j,n,Rw=15;for(r=0;r<Rw;r++){n=Rw-r;for(j=0;j<n;j++){var off=j-(n-1)/2;a.push({r:r,off:off,k:r+abs(off)+r*0.01+abs(off)*0.001})}}a.sort(function(p,q){return p.k-q.k});return a})();
R('phil_heap',196,function(g,w,H,t,C){
  var p=pp(t,16),N=max(1,round(120-119*p)),cx=w*0.3,base=118,i,d;
  ln(g,[[cx-66,base+5],[cx+66,base+5]],C.line,2);
  for(i=0;i<N;i++){d=GR[i];ci(g,cx+d.off*7.6,base-d.r*6.6,3.3,C.warm)}
  var tx=w*0.62;
  text(g,String(N),tx,52,C.ink,'left','700 30px -apple-system, BlinkMacSystemFont, sans-serif');
  text(g,N===1?'grain':'grains',tx,70,C.muted,'left');
  text(g,N>=75?'Surely a heap':N<=3?'Surely not a heap':'A heap? Hard to say',tx,94,N>=75||N<=3?C.ink:C.accent,'left',FB);
  text(g,'One grain less never',tx,114,C.muted,'left');text(g,'seems to matter',tx,128,C.muted,'left');
  var x0=16,x1=w-16,y=148,n=36,sw2=(x1-x0)/n;
  for(i=0;i<n;i++)(function(i){A(g,0.08+0.9*i/(n-1),function(){rr(g,x0+i*sw2,y,sw2+0.6,10,0,C.accent)})})(i);
  var mx=x0+(x1-x0)*(N-1)/119;g.fillStyle=C.ink;g.beginPath();g.moveTo(mx,y-2);g.lineTo(mx-5,y-10);g.lineTo(mx+5,y-10);g.closePath();g.fill();
  text(g,'Not a heap',x0,H-12,C.muted,'left');text(g,'Heap',x1,H-12,C.muted,'right');text(g,'no sharp line',w/2,H-12,C.ink,'center');
},'A pile of sand losing grains one at a time: it is clearly a heap at the start and clearly not at the end, with no single grain marking the change');
})();
