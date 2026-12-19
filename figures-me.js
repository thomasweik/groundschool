/* Figures for the Mechanical course: statics, materials, strength, motion, heat, fluids, machine parts and manufacturing.
   Same kit as figures-2.js to figures-4.js. A card asks for one with fig:{n:'name'}. */
(function(){
'use strict';
var FIG=window.FIG,K=FIG.kit,text=K.text,arrow=K.arrow,ss=K.sstep,R=K.R,ln=K.ln,rr=K.rr,ci=K.ci,A=K.A,wt=K.wt,tag=K.tag,pp=K.pp,sw=K.sw,rn=K.rn,fx=K.fx,FB=K.FB,ax=K.ax;
var PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,abs=Math.abs,min=Math.min,max=Math.max,floor=Math.floor,sqrt=Math.sqrt,exp=Math.exp,hyp=Math.hypot;
function ground(g,x0,x1,y,C){ln(g,[[x0,y],[x1,y]],C.ink,2);for(var x=x0+6;x<x1;x+=10)ln(g,[[x,y+2],[x-6,y+9]],C.line,1.2)}
function wall(g,x,y0,y1,C){ln(g,[[x,y0],[x,y1]],C.ink,2);for(var y=y0+3;y<y1-4;y+=10)ln(g,[[x-2,y],[x-9,y+6]],C.line,1.2)}
function poly(g,p,fill,stroke,lw){g.beginPath();p.forEach(function(q,i){if(i)g.lineTo(q[0],q[1]);else g.moveTo(q[0],q[1])});g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1.5;g.stroke()}}
function spr(g,x1,y1,x2,y2,col,n,amp,lw){var p=[[x1,y1]],dx=x2-x1,dy=y2-y1,L=hyp(dx,dy)||1,nx=-dy/L,ny=dx/L,i;for(i=0;i<n;i++){var f=.15+.7*(i+.5)/n,s=(i%2?1:-1)*amp;p.push([x1+dx*f+nx*s,y1+dy*f+ny*s])}p.push([x2,y2]);ln(g,p,col,lw||1.6)}
function heat(T,C){return T>.72?C.bad:T>.42?C.warm:C.accent}

/* ================= forces and friction ================= */
R('fbd',204,function(g,w,H,t,C){
  var s=sw(t,11),iso=ss(.22,.36,s),cx=w/2,gy=H-66,bw=78,bh=54,by=gy-bh,L=44,k=function(a){return ss(a,a+.07,s)};
  A(g,1-.9*iso,function(){ground(g,16,w-16,gy,C);rr(g,cx-bw/2-44,by+18,40,18,8,C.line);text(g,'Hand',cx-bw/2-24,by+12,C.muted,'center')});
  rr(g,cx-bw/2,by,bw,bh,6,C.paper,C.ink,2);
  A(g,k(.38),function(){arrow(g,cx+14,by+bh/2,cx+14,gy+L,C.bad,2.6);text(g,'Weight',cx+22,gy+L-2,C.bad)});
  A(g,k(.5),function(){arrow(g,cx-14,gy,cx-14,by-L+10,C.good,2.6);text(g,'Floor pushes up',cx-22,by-L+16,C.good,'right')});
  A(g,k(.62),function(){arrow(g,cx-bw/2-L-8,by+bh/2,cx-bw/2-3,by+bh/2,C.accent,2.6);text(g,'Push',cx-bw/2-L-8,by+bh/2-8,C.accent)});
  A(g,k(.74),function(){arrow(g,cx+bw/2+L+8,gy-5,cx+bw/2+3,gy-5,C.warm,2.6);text(g,'Friction',cx+bw/2+L+8,gy-13,C.warm,'right')});
  text(g,s<.22?'The real scene':s<.38?'Step 1: cut the crate free of everything it touches':'Step 2: draw one force for each thing you removed',w/2,H-5,C.muted,'center');
},'A crate pushed along a floor, then drawn alone with its four forces: weight, the floor pushing up, the push, and friction');
R('asper',196,function(g,w,H,t,C){
  var p=pp(t,7),mid=H/2-4,gap=13*p,x,m,
    lo=function(x){return mid+13-7*sin(x*.085)-5*sin(x*.21+1)-3*sin(x*.47+2)},
    hi=function(x){return mid-13+gap+7*sin(x*.073+2)+5*sin(x*.19)+3*sin(x*.43+1)};
  A(g,.28,function(){g.fillStyle=C.accent;g.beginPath();g.moveTo(0,22);for(x=0;x<=w;x+=3){m=(hi(x)+lo(x))/2;g.lineTo(x,min(hi(x),m))}g.lineTo(w,22);g.closePath();g.fill()});
  g.fillStyle=C.line;g.beginPath();g.moveTo(0,H-34);for(x=0;x<=w;x+=3){m=(hi(x)+lo(x))/2;g.lineTo(x,max(lo(x),m))}g.lineTo(w,H-34);g.closePath();g.fill();
  for(x=0;x<=w;x+=3){if(hi(x)>lo(x)){m=(hi(x)+lo(x))/2;ln(g,[[x-1.5,m],[x+1.5,m]],C.bad,3.5)}}
  arrow(g,w/2,2,w/2,16+12*p,C.ink,2.5);text(g,'Load',w/2+10,14,C.ink);
  text(g,'Upper part',8,36,C.accent);text(g,'Lower part',8,H-40,C.muted);
  text(g,'Red: the only places that truly touch. More load, more of them.',w/2,H-5,C.muted,'center');
},'Two surfaces magnified: they touch only at the tips of their roughness, and more load flattens more tips into contact');

/* ================= inside a solid ================= */
R('bondspr',190,function(g,w,H,t,C){
  var p=pp(t,5),nx=7,ny=4,e=.17*p,sx=min(36,(w-96)/(nx-1)),sy=30,cx=w/2,cy=H/2-12,i,j,a,
    P=function(i,j){return [cx+(i-(nx-1)/2)*sx*(1+e),cy+(j-(ny-1)/2)*sy*(1-.3*e)]};
  for(j=0;j<ny;j++)for(i=0;i<nx;i++){a=P(i,j);if(i<nx-1){var b=P(i+1,j);spr(g,a[0],a[1],b[0],b[1],C.accent,4,4,1.6)}if(j<ny-1){var c=P(i,j+1);ln(g,[a,c],C.line,1.6)}}
  for(j=0;j<ny;j++)for(i=0;i<nx;i++){a=P(i,j);ci(g,a[0],a[1],7,C.paper,C.ink,1.8)}
  var xl=P(0,0)[0]-12,xr=P(nx-1,0)[0]+12,La=6+24*p;
  arrow(g,xl,cy,xl-La,cy,C.bad,2.5);arrow(g,xr,cy,xr+La,cy,C.bad,2.5);
  text(g,'Pull, and every bond stretches a hair. Let go, and they all pull back.',w/2,H-5,C.muted,'center');
},'A block of atoms joined by springs: pulling stretches every bond slightly and releasing lets them all return');
var SEED=[[.13,.3,.5],[.42,.2,2.1],[.76,.27,1.2],[.24,.76,2.7],[.57,.68,.25],[.89,.78,1.8]];
function near(u,v){var b=0,bd=9,i;for(i=0;i<SEED.length;i++){var d=hyp((u-SEED[i][0])*1.7,v-SEED[i][1]);if(d<bd){bd=d;b=i}}return b}
R('grains',200,function(g,w,H,t,C){
  var T=8,B=H-30,L=8,Rr=w-8,st=9,x,y,k,W=Rr-L,Hh=B-T,q;
  for(y=T+5;y<B-2;y+=st)for(x=L+5;x<Rr-2;x+=st){k=near((x-L)/W,(y-T)/Hh);var a=SEED[k][2],kx=near((x+st-L)/W,(y-T)/Hh),ky=near((x-L)/W,(y+st-T)/Hh);
    A(g,.5,function(){ln(g,[[x-3.4*cos(a),y-3.4*sin(a)],[x+3.4*cos(a),y+3.4*sin(a)]],k%2?C.accent:C.muted,1.3)});
    if(kx!==k&&x+st<Rr-2)ln(g,[[x+st/2,y-st/2],[x+st/2,y+st/2]],C.ink,1.8);
    if(ky!==k&&y+st<B-2)ln(g,[[x-st/2,y+st/2],[x+st/2,y+st/2]],C.ink,1.8)}
  rr(g,L,T,W,Hh,6,null,C.ink,2);
  [1,4,3].forEach(function(id,n){var s=SEED[id],a=s[2],px=L+s[0]*W,py=T+s[1]*Hh,bx=px,by=py,steps=0;
    px-=cos(a)*22;py-=sin(a)*22;bx=px;by=py;
    for(q=0;q<80;q++){var nx=bx+cos(a)*3,ny=by+sin(a)*3;if(nx<L+6||nx>Rr-6||ny<T+6||ny>B-6||near((nx-L)/W,(ny-T)/Hh)!==id)break;bx=nx;by=ny;steps++}
    var f=min(1,sw(t+n*1.6,5)*1.6),ex=px+(bx-px)*f,ey=py+(by-py)*f;
    ln(g,[[px,py],[ex,ey]],C.bad,2.4);ci(g,ex,ey,4.5,C.bad);if(f>=1)ci(g,ex,ey,8,null,C.bad,1.5)});
  text(g,'Each patch is one crystal. Slip runs across it, then jams at the boundary.',w/2,H-5,C.muted,'center');
},'A metal seen as a patchwork of crystal grains with different orientations. Slip lines cross a grain and stop at its boundary.');
R('crack',204,function(g,w,H,t,C){
  var s=sw(t,10),fast=s>.8,a=fast?.42+.56*ss(.8,.93,s):.1+.32*(s/.8),x0=w*.2,pw=w*.6,T=22,B=H-44,cy=(T+B)/2,tip=x0+a*pw,n=12,i,y,m=0,sg=14+34*a;
  rr(g,x0,T,pw,B-T,3,C.paper,C.ink,2);
  for(i=0;i<n;i++)if(x0+pw*(i+.5)/n<tip)m++;
  for(i=0;i<n;i++){var xb=x0+pw*(i+.5)/n,X=tip+4+3.4*i,p=[];if(X>x0+pw-3)X=x0+pw-3;if(xb>X)X=xb;
    for(y=T;y<=B;y+=3)p.push([xb+(X-xb)*exp(-Math.pow((y-cy)/sg,2)),y]);
    ln(g,p,X-tip<16&&!fast?C.bad:C.accent,1.5)}
  poly(g,[[x0-1,cy-4-5*a],[tip,cy],[x0-1,cy+4+5*a]],C.ink);
  arrow(g,w/2,T-2,w/2,T-18,C.ink,2.2);arrow(g,w/2,B+2,w/2,B+18,C.ink,2.2);
  var bx=x0+pw+10,bl=w-bx-8;if(bl>30){text(g,'Tip stress',bx,T+10,C.muted);rr(g,bx,T+16,bl,8,4,C.line);rr(g,bx,T+16,bl*min(1,.25+1.1*sqrt(a)*(fast?1.3:1)),8,4,C.bad)}
  text(g,fast?'Long enough: now it runs, at kilometers per second':'Force cannot cross the gap, so it crowds around the tip',w/2,H-5,fast?C.bad:C.muted,'center');
},'A plate with an edge crack under tension: lines of force bend around the crack tip and crowd together there, until the crack runs');
R('fatigue',200,function(g,w,H,t,C){
  var s=sw(t,11),cx=w*.27,cy=H/2-6,Rr=min(62,w*.21),grow=min(1,s/.8),n=floor(grow*10),i,brk=s>.82,oy=cy-Rr,rmax=Rr*1.45*grow;
  ci(g,cx,cy,Rr,C.paper,C.ink,2);
  g.save();g.beginPath();g.arc(cx,cy,Rr-1,0,TAU);g.clip();
  A(g,.16,function(){ci(g,cx,oy,rmax,C.accent)});
  for(i=1;i<=n;i++)ci(g,cx,oy,Rr*1.45*i/10,null,C.accent,1.4);
  if(brk)A(g,ss(.82,.86,s),function(){for(i=0;i<150;i++){var x=cx-Rr+rn(i)*2*Rr,y=cy-Rr+rn(i+200)*2*Rr;if(hyp(x-cx,y-oy)>rmax+3)ci(g,x,y,1.7,C.bad)}});
  g.restore();
  ci(g,cx,oy,4,C.bad);text(g,'Starts at a scratch',cx,oy-9,C.bad,'center');
  var gx=w*.54,gw=w-gx-10,gy=42;ln(g,[[gx,gy],[gx+gw,gy]],C.line,1);fx(g,function(x){return gy-15*sin((x-gx)*.3)},gx,gx+gw*grow,brk?C.bad:C.accent,2);
  text(g,'Load, over and over',gx,gy-22,C.muted);
  var cyc=Math.pow(10,2+4*grow),lab=cyc>=1e6?'1,000,000':String(Math.round(cyc)).replace(/\B(?=(\d{3})+(?!\d))/g,',');
  text(g,'Cycles: '+lab,gx,gy+34,C.ink,'left',FB);
  wt(g,brk?'What is left cannot carry the load. It snaps all at once.':n>1?'Each ring marks the crack creeping a little farther.':'Every load is far below the yield strength.',gx+gw/2,gy+72,gw,brk?C.bad:C.ink);
  text(g,'The broken face of a shaft, seen end on',w/2,H-5,C.muted,'center');
},'A fatigue fracture surface: a crack starts at a scratch, creeps inward leaving rings, and the remaining metal finally snaps');
R('quench',206,function(g,w,H,t,C){
  var L=30,T=12,b=H-36,Rr=w-10,s=sw(t,13),X=function(u){return L+u*(Rr-L)},Y=function(c){return b-c/960*(b-T)},
    P=[[0,20],[.2,860],[.33,860],[.39,40],[.52,40],[.6,450],[.8,450],[.94,20]],i,p=[],q=[],dx,dy;
  ax(g,L,T,Rr,b,'Time','Temperature',C);
  ln(g,[[L,Y(727)],[X(.46),Y(727)]],C.line,1,[3,4]);text(g,'727 °C',X(.46)+4,Y(727)+4,C.muted);
  P.forEach(function(k){p.push([X(k[0]),Y(k[1])])});ln(g,p,C.line,2);
  for(i=0;i<P.length;i++){if(P[i][0]<=s)q.push(p[i]);else{var a=P[i-1],f=(s-a[0])/(P[i][0]-a[0]);dx=X(a[0])+(p[i][0]-X(a[0]))*f;dy=Y(a[1])+(p[i][1]-Y(a[1]))*f;q.push([dx,dy]);break}}
  if(s>.94){dx=X(s);dy=Y(20);q.push([dx,dy])}
  ln(g,q,s>.33&&s<.56?C.bad:C.accent,2.8);ci(g,dx,dy,5,C.ink);
  var hard=.25+.75*ss(.33,.39,s)-.28*ss(.6,.8,s),tough=.8-.68*ss(.33,.39,s)+.46*ss(.6,.8,s),bx=X(.63),bw=Rr-bx-2;
  text(g,'Hardness',bx,T+9,C.muted);rr(g,bx,T+13,bw,7,3.5,C.line);rr(g,bx,T+13,bw*hard,7,3.5,C.accent);
  text(g,'Toughness',bx,T+36,C.muted);rr(g,bx,T+40,bw,7,3.5,C.line);rr(g,bx,T+40,bw*tough,7,3.5,C.warm);
  text(g,s<.2?'Heat: the iron atoms rearrange and carbon dissolves into them':s<.33?'Hold, so the carbon spreads out evenly':s<.39?'Quench: far too fast for the carbon to get back out':s<.56?'Martensite: very hard, and brittle as glass':s<.82?'Temper: a gentle reheat trades some hardness for toughness':'Finished: hard and tough',w/2,H-5,C.muted,'center');
},'Heat treating steel: heat, hold, quench and temper, with hardness and toughness changing at each step');

/* ================= how parts carry load ================= */
R('shearjoint',204,function(g,w,H,t,C){
  var p=pp(t,5),d=5*p,cx=w/2,pl=min(120,w*.34),th=13,y1=52,y2=H-66,
    bolt=function(y0,y1b,off){rr(g,cx-6+off,y0,12,y1b-y0,0,C.muted)};
  text(g,'Single shear: one cut plane carries it all',cx,16,C.ink,'center');
  rr(g,cx-pl-d,y1-th,pl+26,th,2,C.line,C.ink,1.5);rr(g,cx-26+d,y1,pl+26,th,2,C.paper,C.ink,1.5);
  rr(g,cx-12-d,y1-th-7,24,7,2,C.ink);bolt(y1-th,y1,-d);bolt(y1,y1+th,d);rr(g,cx-12+d,y1+th,24,7,2,C.ink);
  ln(g,[[cx-22,y1],[cx+22,y1]],C.bad,2,[4,3]);
  arrow(g,cx-pl-d-4,y1-th/2,cx-pl-d-24,y1-th/2,C.ink,2.2);arrow(g,cx+pl+d+4,y1+th/2,cx+pl+d+24,y1+th/2,C.ink,2.2);
  text(g,'Double shear: two planes share it',cx,y2-th*1.5-18,C.ink,'center');
  rr(g,cx-pl-d,y2-th*1.5,pl+26,th,2,C.line,C.ink,1.5);rr(g,cx-pl-d,y2+th*.5,pl+26,th,2,C.line,C.ink,1.5);rr(g,cx-26+d,y2-th*.5,pl+26,th,2,C.paper,C.ink,1.5);
  rr(g,cx-12-d,y2-th*1.5-7,24,7,2,C.ink);bolt(y2-th*1.5,y2-th*.5,-d);bolt(y2-th*.5,y2+th*.5,d);bolt(y2+th*.5,y2+th*1.5,-d);rr(g,cx-12-d,y2+th*1.5,24,7,2,C.ink);
  ln(g,[[cx-22,y2-th*.5],[cx+22,y2-th*.5]],C.bad,2,[4,3]);ln(g,[[cx-22,y2+th*.5],[cx+22,y2+th*.5]],C.bad,2,[4,3]);
  arrow(g,cx-pl-d-4,y2,cx-pl-d-24,y2,C.ink,2.2);arrow(g,cx+pl+d+4,y2,cx+pl+d+24,y2,C.ink,2.2);
  text(g,'Same bolt, same pull: half the shear stress',w/2,H-5,C.muted,'center');
},'A bolt in single shear, cut across one plane, and in double shear, where two planes share the load');
R('cantL',200,function(g,w,H,t,C){
  var p=pp(t,5),x0=24,L2=w-64,L1=L2/2,y1=46,y2=106,d=5*p,
    sh=function(L,y,D){return function(x){var u=(x-x0)/L;return y+D*(1.5*u*u-.5*u*u*u)}};
  wall(g,x0,22,H-34,C);
  fx(g,sh(L1,y1,d),x0,x0+L1,C.accent,6);arrow(g,x0+L1,y1+d-26,x0+L1,y1+d-6,C.bad,2.4);text(g,'Sag: 1×',x0+L1+10,y1+d+4,C.ink);
  fx(g,sh(L2,y2,8*d),x0,x0+L2,C.accent,6);arrow(g,x0+L2,y2+8*d-26,x0+L2,y2+8*d-6,C.bad,2.4);text(g,'8×',x0+L2+8,y2+8*d+4,C.ink,'left',FB);
  ln(g,[[x0,y2],[x0+L2,y2]],C.line,1,[3,4]);
  text(g,'Same bar, same load, twice the length: eight times the sag',w/2,H-5,C.muted,'center');
},'Two bars fixed at a wall with the same load on the end: the one twice as long sags eight times as far');

/* ================= motion ================= */
R('flywheel',200,function(g,w,H,t,C){
  var tt=sw(t,7)*7,cy=H/2-14,r1=min(27,w*.085),r2=2*r1,x1=w*.22,x2=w*.68,a1=.25*tt*tt,a2=a1/4,
    wheel=function(x,r,a,lw){ci(g,x,cy,r,null,C.accent,lw);for(var i=0;i<3;i++){var b=a+i*PI/3;ln(g,[[x-r*cos(b),cy-r*sin(b)],[x+r*cos(b),cy+r*sin(b)]],C.line,1.6)}ci(g,x+r*cos(a),cy+r*sin(a),4.5,C.bad);ci(g,x,cy,4,C.ink)};
  wheel(x1,r1,a1,9);wheel(x2,r2,a2,4.5);
  text(g,Math.round(tt*.5*9.55*4)+' rpm',x1,cy+r2+20,C.ink,'center',FB);text(g,Math.round(tt*.5*9.55)+' rpm',x2,cy+r2+20,C.ink,'center',FB);
  text(g,'Rim close in',x1,cy-r2-8,C.muted,'center');text(g,'Rim twice as far out',x2,cy-r2-8,C.muted,'center');
  text(g,'Same mass, same twist. Mass twice as far out is four times harder to spin up.',w/2,H-5,C.muted,'center');
},'Two wheels of equal mass under the same torque: the one with its mass twice as far from the axle spins up four times more slowly');
R('fourbar',204,function(g,w,H,t,C){
  var sc=min(1.1,w/330),gy=H-50,O2=[w/2-72*sc,gy],O4=[w/2+68*sc,gy],a=32*sc,b=116*sc,c=76*sc,th=t*1.5,i,tr=[],
    pos=function(th){var Ax=O2[0]+a*cos(th),Ay=O2[1]-a*sin(th),dx=O4[0]-Ax,dy=O4[1]-Ay,d=hyp(dx,dy),l=(b*b-c*c+d*d)/(2*d),h=sqrt(max(0,b*b-l*l)),mx=Ax+l*dx/d,my=Ay+l*dy/d,Bx=mx+h*dy/d,By=my-h*dx/d,ux=(Bx-Ax)/b,uy=(By-Ay)/b;
      return [[Ax,Ay],[Bx,By],[Ax+ux*b*.5+uy*44*sc,Ay+uy*b*.5-ux*44*sc]]};
  for(i=0;i<=60;i++)tr.push(pos(i/60*TAU)[2]);ln(g,tr,C.warm,1.6,[4,4]);
  var q=pos(th);
  ground(g,O2[0]-22,O2[0]+22,gy+9,C);ground(g,O4[0]-22,O4[0]+22,gy+9,C);
  poly(g,[q[0],q[1],q[2]],null,C.ink,3);A(g,.12,function(){poly(g,[q[0],q[1],q[2]],C.ink)});
  ln(g,[O2,q[0]],C.accent,6);ln(g,[O4,q[1]],C.muted,6);
  [O2,O4,q[0],q[1]].forEach(function(k){ci(g,k[0],k[1],5,C.paper,C.ink,2)});ci(g,q[2][0],q[2][1],5,C.warm);
  text(g,'Crank',O2[0]-12,gy-a-8,C.accent,'right');text(g,'Rocker',O4[0]+14,gy-c*.5,C.muted);text(g,'Coupler',(q[0][0]+q[1][0])/2,min(q[0][1],q[1][1])-52*sc,C.ink,'center');
  text(g,'The crank turns full circles. The rocker sweeps, and a point on the coupler draws a loop.',w/2,H-5,C.muted,'center');
},'A four-bar linkage: a rotating crank drives a coupler and a rocker, and a point on the coupler traces a closed curve');
R('crank',196,function(g,w,H,t,C){
  var th=t*2.2,r=min(26,w*.08),l=r*3,ox=w*.2,oy=H/2-16,Ax=ox+r*cos(th),Ay=oy-r*sin(th),px=Ax+sqrt(l*l-(Ay-oy)*(Ay-oy)),x0=ox+l-r-10,x1=ox+l+r+46,bw=38,hh=20;
  ln(g,[[x0,oy-hh],[x1,oy-hh],[x1,oy+hh],[x0,oy+hh]],C.ink,2.5);
  A(g,.18,function(){rr(g,px+bw-10,oy-hh+1,max(0,x1-px-bw+9),2*hh-2,0,C.accent)});
  ci(g,ox,oy,r+9,null,C.line,2);ln(g,[[ox,oy],[Ax,Ay]],C.accent,7);ln(g,[[Ax,Ay],[px,oy]],C.muted,5);
  rr(g,px-10,oy-hh+2,bw,2*hh-4,4,C.paper,C.ink,2);
  ci(g,ox,oy,5,C.ink);ci(g,Ax,Ay,4.5,C.paper,C.ink,2);ci(g,px,oy,4.5,C.paper,C.ink,2);
  text(g,'Crank',ox,oy+r+26,C.accent,'center');text(g,'Rod',ox+l*.55,oy+hh+18,C.muted,'center');text(g,'Piston',ox+l+18,oy-hh-8,C.ink,'center');
  var gx0=w*.14,gx1=w*.86,gy=H-42,u=((th%TAU)+TAU)%TAU/TAU;
  fx(g,function(x){var a=(x-gx0)/(gx1-gx0)*TAU;return gy+9*cos(a)+9*.33*.5*(1-cos(2*a))*.5},gx0,gx1,C.line,2);
  var a=u*TAU;ci(g,gx0+u*(gx1-gx0),gy+9*cos(a)+9*.33*.25*(1-cos(2*a)),4.5,C.accent);
  text(g,'One turn of the crank: the piston goes out and back once',w/2,H-5,C.muted,'center');
},'A slider-crank: a rotating crank and a connecting rod move a piston back and forth in a cylinder');
function lift(a){a=((a%TAU)+TAU)%TAU;var q=a/TAU;return q<.25?ss(0,.25,q):q<.5?1:q<.75?1-ss(.5,.75,q):0}
R('cam',204,function(g,w,H,t,C){
  var rot=t*1.3,cx=w*.24,cy=H/2+22,rb=24,Lh=18,i,p=[],at=rot-PI/2,rt=rb+Lh*lift(at),fy=cy-rt;
  for(i=0;i<72;i++){var a=i/72*TAU,r=rb+Lh*lift(a),f=a-rot;p.push([cx+r*cos(f),cy+r*sin(f)])}
  poly(g,p,C.paper,C.accent,3);ci(g,cx,cy,4.5,C.ink);
  ci(g,cx,fy-5,5,C.paper,C.ink,2);rr(g,cx-3,fy-10-46,6,46,2,C.ink);
  rr(g,cx-15,cy-rb-Lh-44,9,20,2,C.line);rr(g,cx+6,cy-rb-Lh-44,9,20,2,C.line);
  text(g,'Follower',cx+20,cy-rb-Lh-28,C.muted);text(g,'Cam',cx,cy+rb+Lh+14,C.accent,'center');
  var x0=w*.5,x1=w-12,b=cy+6,T=b-48,q=((at%TAU)+TAU)%TAU/TAU;
  ax(g,x0,T-8,x1,b,'One turn of the cam','',C);
  fx(g,function(x){return b-(b-T)*lift((x-x0)/(x1-x0)*TAU)},x0,x1,C.accent,2.4);
  ci(g,x0+q*(x1-x0),b-(b-T)*lift(at),5,C.ink);
  ['Rise','Hold','Fall','Rest'].forEach(function(s,i){text(g,s,x0+(i+.5)/4*(x1-x0),T-14,floor(q*4)===i?C.ink:C.muted,'center')});
  text(g,'The shape of the cam is the motion program',w/2,H-5,C.muted,'center');
},'A rotating cam lifting a follower, beside the lift curve its shape produces: rise, hold, fall, rest');

/* ================= heat and engines ================= */
function tri(u){return abs(((u%2)+2)%2-1)}
R('hotcold',190,function(g,w,H,t,C){
  var tc=sw(t,12)*12,a=1.8,b=9.6,m=max(0,min(1,(tc-a)/(b-a))),M=tc<a?0:tc<b?(tc-a)*(tc-a)/(2*(b-a)):(b-a)/2+(tc-b),
    pL=tc-.45*M,pR=.2*tc+.45*M,TL=1-.45*m,TR=.1+.45*m,x0=10,x1=w-10,mid=w/2,T=26,B=H-30,i;
  rr(g,x0,T,x1-x0,B-T,6,C.paper,C.ink,2);
  A(g,.1+.12*TL,function(){rr(g,x0+1,T+1,mid-x0-2,B-T-2,5,C.bad)});A(g,.1+.12*TR,function(){rr(g,mid+1,T+1,x1-mid-2,B-T-2,5,TR>.42?C.bad:C.accent)});
  ln(g,[[mid,T],[mid,B]],C.ink,3);
  for(i=0;i<14;i++){var u=tri(rn(i)*2+pL*(.5+rn(i+40)*.5)*.9),v=tri(rn(i+9)*2+pL*(.4+rn(i+60)*.6)*.8);ci(g,x0+8+u*(mid-x0-18),T+8+v*(B-T-16),4,heat(TL,C))}
  for(i=0;i<14;i++){var u2=tri(rn(i+100)*2+pR*(.5+rn(i+140)*.5)*.9),v2=tri(rn(i+109)*2+pR*(.4+rn(i+160)*.6)*.8);ci(g,mid+10+u2*(x1-mid-18),T+8+v2*(B-T-16),4,heat(TR,C))}
  text(g,m<.97?'Hot':'Same temperature',x0+4,T-8,heat(TL,C));text(g,m<.97?'Cold':'Same temperature',x1-4,T-8,heat(TR,C),'right');
  if(m>.02&&m<.97)arrow(g,mid-22,T-12,mid+22,T-12,C.warm,2.4);
  text(g,'Fast molecules hammer the wall, the wall hammers the slow ones. That hand-off is heat.',w/2,H-5,C.muted,'center');
},'Two boxes of gas share a wall: the fast hot molecules slow down and the slow cold ones speed up until both sides match');

R('fourstroke',214,function(g,w,H,t,C){
  var q=sw(t,10)*4,k=floor(q),f=q-k,th=q*PI,cx=min(92,w*.28),cyc=H-62,r=24,l=60,
    py=cyc-(r*cos(th)+sqrt(l*l-r*r*sin(th)*sin(th))),top=py-12,hd=cyc-(r+l)-30,bw=26,
    inOpen=k===0?ss(0,.12,f)*(1-ss(.88,1,f)):0,exOpen=k===3?ss(0,.12,f)*(1-ss(.88,1,f)):0,
    names=['Intake','Compression','Power','Exhaust'],
    say=['Intake: the piston drops and pulls in air and fuel','Compression: both valves shut, the charge is squeezed hot','Power: the spark lights it and hot gas shoves the piston down','Exhaust: the piston pushes the burned gas out'],
    col=k===2?C.bad:k===3?C.muted:C.accent,al=k===0?.22:k===1?.22+.45*f:k===2?.8-.45*f:.3;
  A(g,al,function(){rr(g,cx-bw,hd,bw*2,top-hd,0,col)});
  ln(g,[[cx-bw,cyc-r-1],[cx-bw,hd],[cx+bw,hd],[cx+bw,cyc-r-1]],C.ink,2.5);
  ci(g,cx,cyc,r,null,C.line,2);
  var px=cx+r*sin(th),pyc=cyc-r*cos(th);
  ln(g,[[cx,cyc],[px,pyc]],C.accent,5);ln(g,[[px,pyc],[cx,py]],C.muted,4);
  rr(g,cx-bw+2,top,bw*2-4,22,3,C.paper,C.ink,2);ci(g,cx,py,3.5,C.paper,C.ink,1.6);ci(g,cx,cyc,4,C.ink);ci(g,px,pyc,3.5,C.paper,C.ink,1.6);
  rr(g,cx-19,hd-3+6*inOpen,12,5,1,C.ink);ln(g,[[cx-13,hd-14],[cx-13,hd-2+6*inOpen]],C.ink,2);
  rr(g,cx+7,hd-3+6*exOpen,12,5,1,C.ink);ln(g,[[cx+13,hd-14],[cx+13,hd-2+6*exOpen]],C.ink,2);
  if(inOpen>.3)arrow(g,cx-44,hd-10,cx-22,hd+2,C.accent,2);if(exOpen>.3)arrow(g,cx+22,hd+2,cx+44,hd-10,C.muted,2);
  text(g,'In',cx-48,hd-12,C.muted,'right');text(g,'Out',cx+48,hd-12,C.muted);
  if(k===2&&f<.16){var j;for(j=0;j<6;j++)ln(g,[[cx,hd+7],[cx+9*cos(j*1.05+t*9),hd+7+9*sin(j*1.05+t*9)]],C.warm,2)}
  names.forEach(function(n,i){tag(g,n,w-min(70,w*.21)-6,34+i*31,min(128,w*.4),24,i===k,C)});
  text(g,say[k],w/2,H-5,C.muted,'center');
},'A four-stroke piston engine going through intake, compression, power and exhaust, with valves opening and the crank turning twice');

R('fridge',212,function(g,w,H,t,C){
  var xl=w*.3,xr=w*.7,yt=38,yb=H-56,cx=w/2,P=[[cx,yb],[xr,yb],[xr,yt],[cx,yt],[xl,yt],[xl,yb],[cx,yb]],i;
  A(g,.13,function(){rr(g,4,14,cx-22,H-54,8,C.accent)});text(g,'Inside the fridge',10,28,C.accent);text(g,'Kitchen',w-8,28,C.muted,'right');
  ln(g,P,C.line,7);
  for(i=0;i<5;i++){var y=yt+14+i*(yb-yt-28)/4;ln(g,[[xl-9,y],[xl+9,y]],C.accent,3);ln(g,[[xr-9,y],[xr+9,y]],C.bad,3)}
  for(i=0;i<16;i++){var q=K.along(P,i/16+t*.05),hot=q[0]>cx+1&&q[1]>yt+1||q[1]>=yb-1&&q[0]>cx,liq=q[1]<=yt+1&&q[0]>cx;
    ci(g,q[0],q[1],hot?3.4:liq?2.6:3,hot?C.bad:liq?C.warm:C.accent)}
  ci(g,cx,yb,13,C.paper,C.ink,2);ln(g,[[cx-6,yb-5],[cx+7,yb],[cx-6,yb+5]],C.ink,2);text(g,'Compressor',cx,yb+28,C.ink,'center');
  poly(g,[[cx-10,yt-7],[cx+10,yt+7],[cx+10,yt-7],[cx-10,yt+7]],C.paper,C.ink,2);text(g,'Valve',cx,yt-13,C.ink,'center');
  var a=4*sin(t*3);
  arrow(g,xl-48+a,(yt+yb)/2-14,xl-16+a,(yt+yb)/2-14,C.accent,2.4);arrow(g,xl-48+a,(yt+yb)/2+14,xl-16+a,(yt+yb)/2+14,C.accent,2.4);
  arrow(g,xr+16+a,(yt+yb)/2-14,xr+48+a,(yt+yb)/2-14,C.bad,2.4);arrow(g,xr+16+a,(yt+yb)/2+14,xr+48+a,(yt+yb)/2+14,C.bad,2.4);
  text(g,'Heat in',xl-32,(yt+yb)/2+36,C.accent,'center');text(g,'Heat out',xr+32,(yt+yb)/2+36,C.bad,'center');
  text(g,'It never makes cold. It picks heat up inside and dumps it outside, and that uphill trip costs work.',w/2,H-5,C.muted,'center');
},'A refrigerator loop: cold refrigerant soaks up heat inside, the compressor squeezes it hot, and it gives the heat off to the kitchen before a valve drops it cold again');

/* ================= fluids ================= */
R('jack',200,function(g,w,H,t,C){
  var p=pp(t,6),base=H-42,ch=20,x0=34,sw1=22,bw=min(120,w*.38),xr0=w-34-bw,y1=62+45*p,y2=96-45*p*sw1/bw,k=Math.round(bw/sw1);
  A(g,.3,function(){g.fillStyle=C.accent;g.fillRect(x0,y1,sw1,base-ch-y1);g.fillRect(x0,base-ch,w-2*x0,ch);g.fillRect(xr0,y2,bw,base-ch-y2)});
  ln(g,[[x0,44],[x0,base],[w-x0,base],[w-x0,58]],C.ink,2.5);ln(g,[[x0+sw1,44],[x0+sw1,base-ch],[xr0,base-ch],[xr0,58]],C.ink,2.5);
  rr(g,x0+1.5,y1-9,sw1-3,9,2,C.ink);ln(g,[[x0+sw1/2,y1-9],[x0+sw1/2,y1-34]],C.ink,3);
  arrow(g,x0+sw1/2,y1-62,x0+sw1/2,y1-38,C.bad,2.6);text(g,'100 N',x0+sw1+8,y1-48,C.bad);
  rr(g,xr0+1.5,y2-9,bw-3,9,2,C.ink);rr(g,xr0+bw/2-30,y2-39,60,30,4,C.line,C.ink,1.5);text(g,k*100+' N',xr0+bw/2,y2-20,C.ink,'center');
  text(g,'Area × '+k,xr0+bw/2,base+15,C.muted,'center');text(g,'Area × 1',x0+sw1/2+2,base+15,C.muted,'center');
  text(g,'The pressure is the same everywhere in the oil, so a wider piston collects more force. It moves less in return.',w/2,H-5,C.muted,'center');
},'A hydraulic jack: a small push on a narrow piston lifts a heavy load on a wide piston, which rises only a little');

/* ================= machine parts ================= */
R('boltpre',210,function(g,w,H,t,C){
  var s=sw(t,11),pre=ss(.02,.36,s),P=s>.46?.45*(.5-.5*cos(TAU*(s-.46)/.18)):0,Fb=.6*pre+.2*P,Fc=max(0,.6*pre-.8*P),
    cx=min(86,w*.27),yc=H/2-12,th=24,pw=118,st=4*pre+1.5*P,bx=w*.56,bw=w-bx-10,
    bar=function(y,l,v,c){text(g,l,bx,y,C.muted);rr(g,bx,y+5,bw,8,4,C.line);if(v>.01)rr(g,bx,y+5,bw*v,8,4,c)};
  rr(g,cx-pw/2,yc-th,pw,th,2,C.line,C.ink,1.6);rr(g,cx-pw/2,yc,pw,th,2,C.paper,C.ink,1.6);
  rr(g,cx-6,yc-th-1,12,2*th+2,0,C.paper);spr(g,cx,yc-th-3-st,cx,yc+th+3+st,C.accent,7,5,2.2);
  rr(g,cx-15,yc-th-12-st,30,10,2,C.ink);rr(g,cx-13,yc+th+2+st,26,10,2,C.ink);
  if(pre>.05){arrow(g,cx-34,yc-th-16,cx-34,yc-th-2,C.good,2.2);arrow(g,cx-34,yc+th+16,cx-34,yc+th+2,C.good,2.2);arrow(g,cx+34,yc-th-16,cx+34,yc-th-2,C.good,2.2);arrow(g,cx+34,yc+th+16,cx+34,yc+th+2,C.good,2.2)}
  if(P>.03){arrow(g,cx+52,yc-th/2,cx+52,yc-th/2-14-30*P,C.bad,2.6);arrow(g,cx+52,yc+th/2,cx+52,yc+th/2+14+30*P,C.bad,2.6)}
  bar(36,'Bolt tension',Fb,C.accent);bar(74,'Clamp on the joint',Fc,C.good);bar(112,'Outside load',P,C.bad);
  text(g,s<.42?'Tightening stretches the bolt like a very stiff spring. Its pull clamps the joint.':'An outside load mostly just relaxes the clamp. The bolt hardly feels the difference.',w/2,H-5,C.muted,'center');
},'A bolt tightened so it stretches and clamps two plates, then an outside load that mainly unloads the clamp while bolt tension barely rises');

R('journal',204,function(g,w,H,t,C){
  var s=sw(t,10),u=ss(.08,.6,s)*(1-ss(.9,1,s)),cx=min(104,w*.32),cy=H/2-12,Rb=64,Rs=50,c=Rb-Rs,e=1-.55*u,ph=.9*u,
    sx=cx+c*e*sin(ph),sy=cy+c*e*cos(ph),a=t*(.6+7*u),i;
  ci(g,cx,cy,Rb+12,C.line);ci(g,cx,cy,Rb,C.paper,C.ink,2);A(g,.45,function(){ci(g,cx,cy,Rb-1,C.warm)});
  ci(g,sx,sy,Rs,C.paper,C.ink,2);
  for(i=0;i<3;i++)ln(g,[[sx,sy],[sx+(Rs-6)*cos(a+i*TAU/3),sy+(Rs-6)*sin(a+i*TAU/3)]],C.line,2);ci(g,sx,sy,4,C.ink);
  for(i=0;i<5;i++){var an=PI/2+ph-.25+(i-2)*.3,L=22*u*(1-abs(i-2)*.28);if(L>2)arrow(g,cx+(Rb+L+2)*cos(an),cy+(Rb+L+2)*sin(an),cx+(Rb+1)*cos(an),cy+(Rb+1)*sin(an),C.bad,2)}
  arrow(g,sx,sy-34,sx,sy-8,C.ink,2.4);text(g,'Load',sx+7,sy-24,C.ink);
  var bx=w*.66,bw=w-bx-10;text(g,floor(u*30)*100+' rpm',bx,34,C.ink,'left','700 15px system-ui,sans-serif');
  text(g,'Oil film',bx,66,C.muted);rr(g,bx,71,bw,8,4,C.line);if(u>.02)rr(g,bx,71,bw*u,8,4,C.warm);
  text(g,'Wear',bx,104,C.muted);rr(g,bx,109,bw,8,4,C.line);if(u<.98)rr(g,bx,109,bw*(1-u)*(1-u),8,4,C.bad);
  text(g,u<.12?'At rest the shaft sits on the metal. Starts and stops are when bearings wear.':'Spinning drags oil into the narrowing gap. The squeezed oil pushes back and floats the shaft.',w/2,H-5,C.muted,'center');
},'A shaft in a plain bearing: at rest it sits on the metal, and as it spins it drags oil into a wedge that lifts it clear');

/* ================= making things ================= */
R('chip',204,function(g,w,H,t,C){
  var tx=w*.56,y0=92,d=20,y1=y0+d,B=H-34,x,off=(t*26)%22,i;
  var ch=[],n=22;for(i=0;i<=n;i++){var f=i/n,ang=-1.38-f*2.1,rx=tx-13+f*4,ry=y0+2;ch.push(f<.45?[tx-15+18*f/.45*.35,y1-10-(y1-34)*f/.45*.9]:[tx-8.7-26+26*cos((f-.45)/.55*2.6),y1-10-(y1-34)*.9-26*sin((f-.45)/.55*2.6)])}
  g.lineJoin='round';ln(g,ch,C.ink,30);ln(g,ch,C.warm,26);
  A(g,.5,function(){for(i=0;i<9;i++){var q=K.along(ch,(i/9+t*.09)%1*.96+.02),q2=K.along(ch,min(.999,(i/9+t*.09)%1*.96+.03)),dx=q2[0]-q[0],dy=q2[1]-q[1],L=hyp(dx,dy)||1;ln(g,[[q[0]-dy/L*11,q[1]+dx/L*11],[q[0]+dy/L*11,q[1]-dx/L*11]],C.ink,1.2)}});
  g.fillStyle=C.line;g.beginPath();g.moveTo(0,y0);g.lineTo(tx-30,y0);g.lineTo(tx,y1);g.lineTo(w,y1);g.lineTo(w,B);g.lineTo(0,B);g.closePath();g.fill();
  A(g,.35,function(){for(x=off-22;x<w;x+=22){if(x<0)continue;var yt=x<tx-30?y0:x<tx?y0+(x-(tx-30))/30*d:y1;ln(g,[[x,yt+2],[x,B-2]],C.paper,1.5)}});
  ln(g,[[0,y0],[tx-30,y0]],C.ink,2);ln(g,[[tx,y1],[w,y1]],C.ink,2);
  poly(g,[[tx,y1],[tx+17,y1-84],[tx+86,y1-84],[tx+86,y1-16]],C.muted,C.ink,2);text(g,'Tool',tx+52,y1-52,C.paper,'center');
  ln(g,[[tx,y1],[tx-30,y0]],C.bad,3,[5,3]);text(g,'Shear zone',tx-36,y0+34,C.bad,'right');ln(g,[[tx-34,y0+30],[tx-17,y0+12]],C.bad,1.2);
  text(g,'Chip',tx-36,74,C.warm,'right');arrow(g,14,B-16,58,B-16,C.ink,2.2);text(g,'Work moves',64,B-12,C.ink);
  text(g,'The metal is not split like wood. It is sheared off, sliver by sliver, along the red line.',w/2,H-5,C.muted,'center');
},'Metal cutting seen from the side: the work moves into the tool, shears along a thin zone, and the sheared metal slides up the tool face as a chip');

R('tolstack',196,function(g,w,H,t,C){
  var n=floor(t/1.4),jam=n%7===4,nom=[.3,.4,.25],Ls=min(w-40,300),x0=(w-Ls)/2,gapN=.05*Ls,tol=.03*Ls,e=[],i,x=x0,yb=96,bh=38,
    cols=[C.accent,C.muted,C.warm];
  for(i=0;i<3;i++)e.push(jam?tol*(.7+.1*i):(rn(n*3+i)-.55)*2*tol*.75);
  ln(g,[[x0-3,yb-bh-10],[x0-3,yb+2],[x0+Ls+3,yb+2],[x0+Ls+3,yb-bh-10]],C.ink,3);
  for(i=0;i<3;i++){var bw=nom[i]*Ls+e[i];A(g,.8,function(){rr(g,x,yb-bh,bw,bh,3,cols[i],C.ink,1.5)});text(g,(e[i]>=0?'+':'−')+abs(e[i]/tol*.1).toFixed(2),x+bw/2,yb-bh/2+4,C.paper,'center');x+=bw}
  var gap=x0+Ls-x;
  if(gap>=0){rr(g,x,yb-bh,gap,bh,0,C.good);text(g,'Gap',x0+Ls+3,yb-bh-8,C.good,'right')}else{rr(g,x0+Ls-1,yb-bh,-gap+2,bh,0,C.bad);text(g,'Will not fit',x0+Ls,yb-bh-8,C.bad,'right')}
  text(g,'Each part is within ±0.10 mm',w/2,yb+24,C.ink,'center');
  text(g,'Built: '+(n+1)+'     Jammed: '+floor((n+3)/7),w/2,yb+46,jam?C.bad:C.muted,'center');
  text(g,'Every part passes inspection. Stacked up, their small errors add, and now and then the last one will not go in.',w/2,H-5,C.muted,'center');
},'Three parts in a slot, each a little over or under size: usually a gap is left, but when all three run large the stack will not fit');

/* ================= designing and analysing ================= */
R('feamesh',206,function(g,w,H,t,C){
  var p=pp(t,6),cx=w/2,cy=H/2-14,a=min(118,w*.36),b=58,Rh=22,N=24,M=4,i,j,
    P=function(i,j){var th=i/N*TAU,c=cos(th),s=sin(th),e=min(a/max(abs(c),1e-6),b/max(abs(s),1e-6)),r=Rh+(e-Rh)*j/M;return [cx+r*c*(1+.09*p),cy+r*s*(1-.03*p),r,th]};
  for(i=0;i<N;i++)for(j=0;j<M;j++){var q=[P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1)],r=(q[0][2]+q[2][2])/2,th=(i+.5)/N*TAU,v=max(0,min(1,-cos(2*th)*(Rh*Rh)/(r*r)*2.2));
    poly(g,q,C.paper);A(g,.12+.1*p,function(){poly(g,q,C.accent)});if(v>.02)A(g,v*(.25+.75*p),function(){poly(g,q,C.bad)});poly(g,q,null,C.muted,.8)}
  var xr=cx+a*(1+.09*p),xl=cx-a*(1+.09*p),L=10+22*p;
  [-30,0,30].forEach(function(d){arrow(g,xr+3,cy+d,xr+3+L,cy+d,C.ink,2.2);arrow(g,xl-3,cy+d,xl-3-L,cy+d,C.ink,2.2)});
  text(g,'Red: where the stress piles up',cx,cy+b+22,C.bad,'center');
  text(g,'The computer cuts the part into small, simple pieces, solves each one, and stitches the answers together.',w/2,H-5,C.muted,'center');
},'A plate with a hole divided into a mesh of small elements and pulled: the elements beside the hole turn red where stress concentrates');

/* ================= heat transfer ================= */
R('filmh',204,function(g,w,H,t,C){
  var p=pp(t,9),wy=H-52,d=50-32*p,U=26+44*p,k,i,top=18;
  for(k=0;k<12;k++)A(g,.42*(1-k/12),function(){g.fillStyle=C.bad;g.fillRect(0,wy-d*(k+1)/12,w,d/12+.6)});
  rr(g,0,wy,w,14,0,C.bad);text(g,'Hot plate',8,wy+11,C.paper);
  for(i=0;i<26;i++){var y=wy-4-rn(i)*(wy-top-6),h=wy-y,v=U*(1-exp(-3*h/d)),x=((rn(i+50)*w+t*v*1.6)%w+w)%w;A(g,.55,function(){ln(g,[[x,y],[x+4+v*.16,y]],C.accent,1.6)})}
  var xa=w*.16;[.12,.3,.5,.72,.95].forEach(function(f){var y=wy-f*(wy-top),v=U*(1-exp(-3*(wy-y)/d));arrow(g,xa,y,xa+max(3,v),y,C.ink,2)});ln(g,[[xa,wy],[xa,top]],C.ink,1.2);
  ln(g,[[0,wy-d],[w,wy-d]],C.bad,1.2,[4,4]);text(g,'Film: nearly still fluid',w-8,wy-d-6,C.bad,'right');
  var n=3+floor(5*p);for(i=0;i<n;i++){var hx=w*.42+i*(w*.5)/n;arrow(g,hx,wy-2,hx,wy-12-14*p,C.warm,2.2)}
  text(g,p<.5?'Slow flow: a thick film, and heat trickles through':'Fast flow: the film is scrubbed thin, and heat pours through',w/2,H-22,C.ink,'center');
  text(g,'Heat must cross the still film by conduction, and fluids conduct badly. The film is the bottleneck.',w/2,H-5,C.muted,'center');
},'Air flowing over a hot plate: a thin film of nearly still fluid at the surface insulates it, and faster flow thins the film so more heat gets through');

R('fins',200,function(g,w,H,t,C){
  var s=sw(t,10),gr=ss(.3,.55,s)*(1-ss(.92,1,s)),bx=w*.14,bw=w*.72,by=H-64,bh=16,n=7,fh=78*gr,i,k;
  rr(g,bx,by,bw,bh,2,C.bad,C.ink,1.6);text(g,'Hot chip underneath',w/2,by+bh+14,C.muted,'center');
  for(i=0;i<n;i++){var fxx=bx+6+i*(bw-12-8)/(n-1);
    if(fh>2){rr(g,fxx,by-fh,8,fh,1,C.warm);for(k=0;k<8;k++)A(g,.85*(1-k/8),function(){g.fillStyle=C.bad;g.fillRect(fxx,by-fh*(k+1)/8,8,fh/8+.5)});rr(g,fxx,by-fh,8,fh+1,1,null,C.ink,1.4)}
    if(i<n-1){var gx=fxx+8+(bw-12-8)/(n-1)/2-4,ph=sw(t+i*.37,1.6);if(fh>20)A(g,1-ph,function(){arrow(g,gx,by-6-ph*fh*.9,gx,by-16-ph*fh*.9,C.accent,1.8)});else if(i%3===1)A(g,1-ph,function(){arrow(g,gx,by-4-ph*22,gx,by-14-ph*22,C.accent,1.8)})}}
  var v=.14+.86*gr,qx=w*.2,qw=w*.6;text(g,'Heat shed to the air',qx,20,C.muted);rr(g,qx,25,qw,8,4,C.line);rr(g,qx,25,qw*v,8,4,C.accent);
  text(g,gr<.5?'A bare plate: very little surface for the air to touch':'Fins: the same base, many times the surface',w/2,H-22,C.ink,'center');
  text(g,'Convection is weak per square centimetre, so the cure is more square centimetres. Fin tips run cooler than the roots.',w/2,H-5,C.muted,'center');
},'A heat sink growing fins: the bare plate sheds little heat, and adding fins multiplies the surface the air can carry heat away from');

R('condchain',186,function(g,w,H,t,C){
  var s=sw(t,10),n=floor((w-70)/22),rows=3,x0=52,y0=44,sp=(w-x0-18)/(n-1),front=s*1.35*n-1,i,j,pos=[];
  rr(g,8,y0-16,30,rows*26+6,5,C.bad);g.save();g.translate(23,y0+rows*13-10);g.rotate(-PI/2);text(g,'Hot end',0,4,C.paper,'center');g.restore();
  for(j=0;j<rows;j++){pos.push([]);for(i=0;i<n;i++){var am=.6+4.2*(1-ss(front-3,front+2.5,i))*(1-.035*i),T=am/4.8;
    pos[j].push([x0+i*sp+am*sin(t*13+i*1.9+j*2.3),y0+j*26+am*cos(t*11+i*1.3+j),T])}}
  for(j=0;j<rows;j++)for(i=0;i<n;i++){var a=pos[j][i];if(i<n-1)ln(g,[a,pos[j][i+1]],C.line,1.5);if(j<rows-1)ln(g,[a,pos[j+1][i]],C.line,1.5)}
  for(j=0;j<rows;j++)for(i=0;i<n;i++){var q=pos[j][i];ci(g,q[0],q[1],6,heat(q[2],C),C.ink,1.2)}
  for(i=0;i<7;i++){var ex=x0+((rn(i)*w+t*(60+40*rn(i+9)))%(w-x0-14)),ey=y0-8+rn(i+20)*(rows*26-6)+4*sin(t*5+i);ci(g,ex,ey,2,C.warm)}
  text(g,'Small dots: free electrons, the reason metals conduct so well',w/2,y0+rows*26+12,C.warm,'center');
  text(g,'Each atom shakes its neighbours. No atom travels down the bar. Only the shaking does.',w/2,H-5,C.muted,'center');
},'A bar of atoms heated at one end: the violent shaking at the hot end is passed from atom to atom along the bar');

/* ================= more machine parts ================= */
R('coil',206,function(g,w,H,t,C){
  var p=pp(t,5),cx=min(72,w*.22),base=H-40,L=118-52*p,top=base-L,n=6,rad=24,i,pts=[],back=[];
  for(i=0;i<=n*40;i++){var ph=i/40*TAU,x=cx+rad*cos(ph),y=top+L*i/(n*40);(sin(ph)>0?pts:back).push([x,y,i])}
  var seg=function(arr,col,lw){var cur=[];arr.forEach(function(q,k){if(k&&q[2]!==arr[k-1][2]+1){ln(g,cur,col,lw);cur=[]}cur.push(q)});ln(g,cur,col,lw)};
  seg(back,C.line,4);seg(pts,C.accent,5);
  rr(g,cx-34,top-8,68,8,2,C.ink);ground(g,cx-44,cx+44,base+1,C);
  arrow(g,cx,top-16-26*p-8,cx,top-10,C.bad,2.6);text(g,'Load',cx+8,top-22-10*p,C.bad);
  var Lx=w*.5,Rr=w-14,T=22,b=H-58;ax(g,Lx,T,Rr,b,'Squeeze','Force',C);ln(g,[[Lx,b],[Rr-6,T+8]],C.accent,2.4);
  var dx=Lx+(Rr-6-Lx)*p,dy=b-(b-T-8)*p;ln(g,[[dx,b],[dx,dy],[Lx,dy]],C.line,1,[3,3]);ci(g,dx,dy,5,C.ink);
  text(g,'Straight line: stiffness k',(Lx+Rr)/2,T,C.accent,'center');
  text(g,'Twice the load, twice the squeeze. Inside, the wire is being twisted, not bent.',w/2,H-5,C.muted,'center');
},'A coil spring squeezed by a load next to its straight-line graph of force against squeeze');

R('weldhaz',204,function(g,w,H,t,C){
  var s=sw(t,11),hot=ss(.03,.2,s)*(1-ss(.42,.72,s)),haz=ss(.15,.5,s),cx=w/2,y0=52,y1=106,hw=22*haz,x0=10,x1=w-10,i,
    msg=s<.32?'The arc melts both edges and the filler rod into one pool':s<.66?'Heat soaks sideways into metal that never melts':'Three zones are left, each with its own grains and its own strength';
  poly(g,[[x0,y0],[cx-20,y0],[cx-4,y1],[x0,y1]],C.line,C.ink,1.6);poly(g,[[x1,y0],[cx+20,y0],[cx+4,y1],[x1,y1]],C.line,C.ink,1.6);
  A(g,.4,function(){for(i=0;i<70;i++){var gx=x0+6+rn(i)*(x1-x0-12),gy=y0+5+rn(i+70)*(y1-y0-10);if(abs(gx-cx)>44)ci(g,gx,gy,1.6,C.muted)}});
  if(hw>1){A(g,.75,function(){poly(g,[[cx-20,y0],[cx-20-hw,y0],[cx-4-hw,y1],[cx-4,y1]],C.warm);poly(g,[[cx+20,y0],[cx+20+hw,y0],[cx+4+hw,y1],[cx+4,y1]],C.warm)});
    A(g,.5*haz,function(){for(i=0;i<10;i++){var f=rn(i+200),sgn=i%2?1:-1,hx=cx+sgn*(8+16*(1-f)+hw*(.25+.5*rn(i+220))),hy=y0+6+f*(y1-y0-12);ci(g,hx,hy,3.6,null,C.ink,1)}})}
  if(s>.2){g.fillStyle=C.muted;g.beginPath();g.moveTo(cx-20,y0);g.quadraticCurveTo(cx,y0-13,cx+20,y0);g.lineTo(cx+4,y1);g.lineTo(cx-4,y1);g.closePath();g.fill()}
  if(hot>.01)A(g,hot,function(){g.fillStyle=C.bad;g.beginPath();g.moveTo(cx-20,y0);g.quadraticCurveTo(cx,y0-13,cx+20,y0);g.lineTo(cx+4,y1);g.lineTo(cx-4,y1);g.closePath();g.fill()});
  if(s>.5&&hot<.5)A(g,1-2*hot,function(){for(i=0;i<6;i++){var f2=(i+.5)/6,yy=y0+4+f2*(y1-y0-10),hw2=18-14*f2;ln(g,[[cx-hw2,yy],[cx-2,yy-4]],C.paper,1.2);ln(g,[[cx+hw2,yy],[cx+2,yy-4]],C.paper,1.2)}});
  if(s<.3){ln(g,[[cx,8],[cx,y0-22]],C.ink,5);for(i=0;i<5;i++)ln(g,[[cx,y0-22],[cx+(i-2)*5+2*sin(t*20+i),y0-8]],C.warm,1.6)}
  var ly=y1+22;ln(g,[[cx,y1+2],[cx,ly-8]],C.ink,1);text(g,'Weld metal',cx,ly+3,C.ink,'center');
  if(haz>.6){ln(g,[[cx-12-hw*.6,y1+2],[cx-70,ly+10]],C.warm,1);text(g,'Heat-affected zone',cx-64,ly+24,C.warm,'center');ln(g,[[x1-30,y1+2],[x1-30,ly+10]],C.muted,1);text(g,'Base metal',x1-34,ly+24,C.muted,'center')}
  text(g,msg,w/2,H-5,C.muted,'center');
},'A weld in cross-section: the arc melts a pool between two plates, heat soaks into the metal beside it, and three zones with different grains are left');

R('fdm',204,function(g,w,H,t,C){
  var s=sw(t,13),q=min(5.999,s*7.2),k=floor(q),f=q-k,bed=H-52,lh=12,xa=w*.16,xb=w*.74,i,nx,ny;
  rr(g,xa-16,bed,xb-xa+32,7,2,C.ink);text(g,'Heated bed',(xa+xb)/2,bed+21,C.muted,'center');
  for(i=0;i<k;i++)rr(g,xa,bed-(i+1)*lh+1,xb-xa,lh-2,5,C.accent,null);
  var dir=k%2===0,xe=dir?xa+(xb-xa)*f:xb-(xb-xa)*f;ny=bed-(k+1)*lh;nx=xe;
  if(s*7.2<6){if(dir)rr(g,xa,ny+1,max(2,xe-xa),lh-2,5,C.warm);else rr(g,xe,ny+1,max(2,xb-xe),lh-2,5,C.warm);
    A(g,.9,function(){ci(g,nx,ny+lh/2,5,C.bad)})}
  else{nx=xb+10;ny=bed-6*lh-10;var mx=xb+30;ln(g,[[mx,bed-6*lh+2],[mx,bed-2]],C.bad,2);arrow(g,mx,bed-3*lh,mx,bed-6*lh+1,C.bad,2);arrow(g,mx,bed-3*lh,mx,bed-1,C.bad,2);text(g,'Weak',mx+7,bed-3*lh-2,C.bad);text(g,'way',mx+7,bed-3*lh+12,C.bad)}
  poly(g,[[nx-11,ny-26],[nx+11,ny-26],[nx+11,ny-12],[nx+3,ny],[nx-3,ny],[nx-11,ny-12]],C.muted,C.ink,1.6);rr(g,nx-4,ny-5,8,5,1,C.bad);
  ln(g,[[nx,ny-26],[nx,10]],C.accent,3.5);text(g,'Filament',nx+8,18,C.accent);text(g,'Hot nozzle',nx+16,ny-16,C.ink);
  text(g,'Each bead only partly melts into the one below. The part is strong along the beads and weaker across the layers.',w/2,H-5,C.muted,'center');
},'A 3D printer nozzle laying down molten plastic one layer at a time, with the finished stack weakest across its layers');

/* ================= measuring ================= */
R('gauge',206,function(g,w,H,t,C){
  var p=pp(t,5),e=.07*p,cx=w/2,L=min(250,w-70)*(1+e),bh=64*(1-.25*e),by=40,x0=cx-L/2,gw=L*.5,gx=cx-gw/2+8,gh=38*(1-.25*e),gy=by+(bh-gh)/2,n=7,i,pts=[];
  rr(g,x0,by,L,bh,3,C.line,C.ink,1.8);
  arrow(g,x0-2,by+bh/2,x0-8-18*p,by+bh/2,C.bad,2.6);arrow(g,x0+L+2,by+bh/2,x0+L+8+18*p,by+bh/2,C.bad,2.6);
  A(g,.85,function(){rr(g,gx-22,gy-5,gw+30,gh+10,4,C.paper,C.muted,1)});
  for(i=0;i<n;i++){var y=gy+gh*i/(n-1);if(i%2===0){pts.push([gx,y]);pts.push([gx+gw,y])}else{pts.push([gx+gw,y]);pts.push([gx,y])}}
  ln(g,pts,C.accent,2.2);rr(g,gx-16,gy-3,12,9,1,C.accent);rr(g,gx-16,gy+gh-6,12,9,1,C.accent);
  var my=H-70,mx=cx-62;ln(g,[[gx-10,gy+2],[gx-30,gy+2],[gx-30,my+12],[mx,my+12]],C.ink,1.4);ln(g,[[gx-10,gy+gh-2],[gx-22,gy+gh-2],[gx-22,my+4],[mx,my+4]],C.ink,1.4);
  rr(g,mx,my-6,124,30,5,C.paper,C.ink,1.8);text(g,(120+.24*p).toFixed(2)+' Ω',mx+62,my+14,C.ink,'center','700 15px system-ui,sans-serif');
  text(g,'Strain: '+Math.round(1000*p)+' millionths',cx,my+42,C.muted,'center');
  text(g,'Stretch a wire and it gets longer and thinner, so its resistance climbs. That tiny change is the measurement.',w/2,H-5,C.muted,'center');
},'A strain gauge glued to a bar: as the bar stretches the zigzag foil stretches with it and the meter reading of its resistance rises slightly');

/* ================= screws ================= */
R('screw',206,function(g,w,H,t,C){
  var turns=6*(1-abs(sw(t,20)*2-1)),fr=turns-floor(turns),x0=44,x1=w-20,yc=52,pit=12,off=(turns*pit)%pit,x,nx=x0+34+turns*pit;
  rr(g,x0,yc-9,x1-x0,18,2,C.line,C.ink,1.5);
  g.save();g.beginPath();g.rect(x0,yc-9,x1-x0,18);g.clip();for(x=x0-pit+off;x<x1;x+=pit)ln(g,[[x,yc-9],[x+6,yc+9]],C.ink,1.6);g.restore();
  rr(g,nx-19,yc-19,38,38,4,C.accent,C.ink,1.6);text(g,'Nut',nx,yc+4,C.paper,'center');
  ln(g,[[x0,yc],[x0-14,yc],[x0-14,yc+17*cos(turns*TAU)]],C.ink,3.5);ci(g,x0-14,yc+17*cos(turns*TAU),4.5,C.bad);
  rr(g,x1-2,yc-15,8,30,2,C.ink);
  text(g,'Turns: '+turns.toFixed(1),x0-18,yc+38,C.ink);text(g,'Travel: '+(turns*5).toFixed(0)+' mm',w-16,yc+38,C.ink,'right');
  var bx=w*.2,bw=w*.6,by=H-44,bh=30,px=bx+bw*(.1+.75*fr),py=by-bh*(.1+.75*fr);
  poly(g,[[bx,by],[bx+bw,by],[bx+bw,by-bh]],C.line,C.ink,1.5);
  g.save();g.translate(px,py);g.rotate(-Math.atan2(bh,bw));rr(g,-11,-15,22,14,2,C.accent,C.ink,1.4);g.restore();
  text(g,'One turn round the screw',bx+bw/2,by+14,C.muted,'center');text(g,'Rise',bx+bw+6,by-bh/2+4,C.muted);
  text(g,'A screw is a ramp wrapped round a rod: a long, easy path that turns into a short, mighty push.',w/2,H-5,C.muted,'center');
},'A lead screw: each turn of the handle moves the nut one thread along, shown beside the same thread unwrapped as a ramp');
})();
