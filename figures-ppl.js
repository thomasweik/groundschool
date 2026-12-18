/* Figures, part 5: the private pilot course. Instruments, weather, airspace, airports and navigation. */
(function(){
'use strict';
var FIG=window.FIG,K=FIG.kit,text=K.text,arrow=K.arrow,ss=K.sstep,R=K.R,ln=K.ln,rr=K.rr,ci=K.ci,A=K.A,wt=K.wt,tag=K.tag,pp=K.pp,sw=K.sw,rn=K.rn,fx=K.fx,along=K.along,FB=K.FB;
var PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,abs=Math.abs,min=Math.min,max=Math.max,floor=Math.floor,round=Math.round,sqrt=Math.sqrt;
var WHITE='#FFFFFF';
function cloud(g,x,y,s,col,a){A(g,a==null?.5:a,function(){ci(g,x-s*.9,y+s*.15,s*.62,col);ci(g,x-s*.25,y-s*.3,s*.8,col);ci(g,x+s*.55,y-s*.05,s*.7,col);ci(g,x+s*1.15,y+s*.2,s*.5,col);rr(g,x-s*1.3,y+s*.1,s*2.8,s*.62,s*.3,col)})}
/* a small airplane seen from above, nose toward angle a (0 = right, measured clockwise on screen) */
function plane(g,x,y,a,col,s){s=s||1;g.save();g.translate(x,y);g.rotate(a);g.fillStyle=col;g.beginPath();g.moveTo(11*s,0);g.lineTo(-8*s,-2.6*s);g.lineTo(-8*s,2.6*s);g.closePath();g.fill();rr(g,-1.5*s,-10*s,4.5*s,20*s,1.5*s,col);rr(g,-9*s,-4.5*s,3*s,9*s,1*s,col);g.restore()}
function pad(n,k){n=String(n);while(n.length<k)n='0'+n;return n}
function rain(g,x,y,wd,h,t,col,n){for(var i=0;i<n;i++){var px=x+rn(i+3)*wd,py=y+((rn(i+40)*h+t*46)%h);ln(g,[[px,py],[px-2,py+7]],col,1.3)}}

/* ================= how it flies ================= */
R('pfactor',196,function(g,w,H,t,C){
  var cx=w/2,cy=H/2-10,r=min(56,H*.3),a=t*2.4;
  A(g,.26,function(){g.fillStyle=C.accent;g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,r,-PI/2,PI/2);g.closePath();g.fill()});
  A(g,.09,function(){g.fillStyle=C.accent;g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,r,PI/2,PI*1.5);g.closePath();g.fill()});
  ci(g,cx,cy,r,null,C.line,1.5);ln(g,[[cx-r*cos(a),cy-r*sin(a)],[cx+r*cos(a),cy+r*sin(a)]],C.ink,4);ci(g,cx,cy,5,C.ink);
  arrow(g,cx+r+8,cy-18,cx+r+8,cy+18,C.accent,2);arrow(g,cx-r-8,cy+18,cx-r-8,cy-18,C.muted,2);
  text(g,'Going down:',cx+r+18,cy-6,C.accent);text(g,'bigger bite',cx+r+18,cy+9,C.accent);
  text(g,'Going up:',cx-r-18,cy-6,C.muted,'right');text(g,'smaller bite',cx-r-18,cy+9,C.muted,'right');
  arrow(g,cx+26,cy-r-12,cx-26,cy-r-12,C.bad,2.2);text(g,'Nose yaws left',cx,cy-r-20,C.bad,'center');
  text(g,'The propeller seen from the cockpit, nose high in a climb',w/2,H-6,C.muted,'center');
},'A propeller disc seen from the cockpit in a climb: the descending blade on the right produces more thrust, yawing the nose left');

/* ================= instruments ================= */
R('pitotstatic',204,function(g,w,H,t,C){
  var xs=[w*.2,w*.5,w*.8],y=62,r=min(27,w*.085),nm=['Airspeed','Altimeter','Vertical speed'],bus=128,py=160,i;
  for(i=0;i<3;i++){ci(g,xs[i],y,r,C.paper,C.ink,1.6);var a=-PI*.75+pp(t+i*1.3,6)*PI*1.3;ln(g,[[xs[i],y],[xs[i]+(r-7)*cos(a),y+(r-7)*sin(a)]],C.ink,2.2);ci(g,xs[i],y,2.5,C.ink);text(g,nm[i],xs[i],y-r-9,C.ink,'center',FB)}
  ln(g,[[w*.06,bus],[xs[2]+8,bus]],C.warm,2.4);for(i=0;i<3;i++)ln(g,[[xs[i]+8,bus],[xs[i]+8,y+r]],C.warm,2.4);
  ln(g,[[w*.02,py],[xs[0]-8,py],[xs[0]-8,y+r]],C.accent,2.4);
  rr(g,w*.02-2,py-5,22,10,3,C.accent);
  for(i=0;i<3;i++){var p=along([[w*.02,py],[xs[0]-8,py],[xs[0]-8,y+r]],sw(t+i*.9,2.7));ci(g,p[0],p[1],3,C.accent)}
  ci(g,w*.06,bus,5,C.paper,C.warm,2);
  text(g,'Pitot tube: air rammed in by motion',w*.02+26,py+15,C.accent);
  text(g,'Static port: still outside air',xs[0]+18,bus+15,C.warm);
},'The pitot-static system: the pitot tube feeds only the airspeed indicator, the static port feeds the airspeed indicator, altimeter and vertical speed indicator');
R('altim',200,function(g,w,H,t,C){
  var gy=H-30,x0=14,x1=w-14,ya=50,yb=104,f=sw(t,9),u=min(1,f*1.25),px=x0+(x1-x0)*u,py=ya+(yb-ya)*u,i;
  ln(g,[[x0,gy],[x1,gy]],C.ink,1.6);g.fillStyle=C.line;g.beginPath();g.moveTo(w*.62,gy);g.quadraticCurveTo(w*.82,gy-58,x1,gy-44);g.lineTo(x1,gy);g.closePath();g.fill();
  for(i=0;i<3;i++)ln(g,[[x0,ya+i*22+22],[x1,yb+i*22+22]],C.line,1,[3,4]);
  ln(g,[[x0,ya],[x1,ya]],C.muted,1.2,[5,4]);ln(g,[[x0,ya],[x1,yb]],C.accent,2.4);
  plane(g,px,py-3,.11,C.ink,.9);
  text(g,'Where the altimeter says you are',x1,ya-8,C.muted,'right');
  text(g,'Altimeter: 3,000 ft',x0,ya+34,C.ink,'left',FB);text(g,'Really: '+(3000-round(u*5)*100).toLocaleString('en-US')+' ft',x0,ya+50,u>.5?C.bad:C.ink,'left',FB);
  text(g,'HIGH pressure',x0,gy+16,C.muted);text(g,'LOW pressure',x1,gy+16,C.muted,'right');
},'An airplane holding a constant altimeter reading follows a pressure surface that slopes down toward low pressure, bringing it closer to rising ground');
R('asi',214,function(g,w,H,t,C){
  var cx=w/2,cy=H/2-10,r=min(72,H*.34),ang=function(v){return -PI/2+(v/200)*TAU*.9},arc=function(a,b,rad,col,lw){g.strokeStyle=col;g.lineWidth=lw;g.lineCap='butt';g.beginPath();g.arc(cx,cy,rad,ang(a),ang(b));g.stroke();g.lineCap='round'};
  ci(g,cx,cy,r+9,C.paper,C.line,1.5);
  arc(48,129,r,C.good||'#3B7A4C',9);arc(129,163,r,'#D9A514',9);arc(40,85,r-10,C.ink===WHITE?'#888':'#B9C4CC',6);
  var a=ang(163);ln(g,[[cx+(r-8)*cos(a),cy+(r-8)*sin(a)],[cx+(r+7)*cos(a),cy+(r+7)*sin(a)]],C.bad,4);
  for(var v=40;v<=180;v+=20){var b=ang(v);text(g,String(v),cx+(r-26)*cos(b),cy+(r-26)*sin(b)+4,C.muted,'center')}
  var sp=40+pp(t,10)*123,n=ang(sp);ln(g,[[cx,cy],[cx+(r-14)*cos(n),cy+(r-14)*sin(n)]],C.ink,3);ci(g,cx,cy,5,C.ink);
  var zone=sp<48?'White arc only: flaps down, near the stall':sp<85?'White and green: flaps may be used':sp<129?'Green arc: normal operating range':sp<160?'Yellow arc: smooth air only':'Red line: never exceed';
  text(g,zone,w/2,H-5,sp>=160?C.bad:C.ink,'center',FB);
  text(g,'knots',cx,cy+26,C.muted,'center');
},'An airspeed indicator with its white, green and yellow arcs and red line, the needle sweeping through each range');
R('compassvar',196,function(g,w,H,t,C){
  var px=w*.36,py=H-34,L=H-64,s=sin(t*.7),va=s*.3,tx=w*.6;
  arrow(g,px,py,px,py-L,C.ink,2.2);arrow(g,px,py,px+L*sin(va),py-L*cos(va),C.bad,2.2);
  text(g,'True north',px,py-L-8,C.ink,'center',FB);text(g,'Magnetic north',px+L*sin(va)+(s>0?8:-8),py-L*cos(va)+16,C.bad,s>0?'left':'right');
  g.strokeStyle=C.muted;g.lineWidth=1.5;g.beginPath();g.arc(px,py,L*.45,-PI/2+min(0,va),-PI/2+max(0,va));g.stroke();
  ci(g,px,py,5,C.ink);
  var d=round(abs(s)*12);
  text(g,'Variation '+d+'° '+(s>0?'East':'West'),tx,py-L*.62,C.ink,'left',FB);
  text(g,s>0?'Magnetic = true − '+d+'°':'Magnetic = true + '+d+'°',tx,py-L*.62+20,C.ink);
  text(g,s>0?'East is least':'West is best',tx,py-L*.62+40,C.accent,'left',FB);
  text(g,'The compass points at the magnetic pole, the chart at the true one',w/2,H-6,C.muted,'center');
},'True north and magnetic north seen from one place: the angle between them is variation, subtracted when east and added when west');

/* ================= performance ================= */
R('xwind',204,function(g,w,H,t,C){
  var rx=w*.26,y0=H*.68,L=min(104,H*.52),th=(10+pp(t,12)*80)*PI/180,V=20,hx=rx+L*sin(th),hy=y0-L*cos(th);
  rr(g,rx-17,10,34,H-20,3,C.line);ln(g,[[rx,18],[rx,H-18]],C.paper,2,[9,9]);
  ln(g,[[rx,hy],[rx,y0]],C.muted,1,[3,3]);
  arrow(g,hx,hy,rx+3,y0-3,C.ink,2.6);
  if(abs(hx-rx)>12)arrow(g,hx,hy,rx+4,hy,C.bad,2.4);
  if(abs(y0-hy)>12)arrow(g,rx,hy,rx,y0-6,C.accent,2.4);
  plane(g,rx,y0+24,-PI/2,C.ink,1);
  var tx=w*.56,d=round(th*180/PI);
  text(g,'Wind '+V+' knots, '+d+'° off',tx,H*.3,C.ink,'left',FB);
  text(g,'Crosswind: '+round(V*sin(th))+' knots',tx,H*.3+24,C.bad,'left',FB);
  text(g,'Headwind: '+round(V*cos(th))+' knots',tx,H*.3+44,C.accent,'left',FB);
  text(g,'30°: half. 45°: 0.7. 60°: 0.9.',tx,H*.3+72,C.muted);
},'Wind at an angle to a runway split into a crosswind part and a headwind part as the angle changes');
R('wbbeam',204,function(g,w,H,t,C){
  var x0=w*.1,x1=w*.94,by=H*.56,k=pp(t,9),it=[['Front seats',.3,34],['Fuel',.46,24],['Rear seats',.64,6+26*k],['Baggage',.86,4+30*k]],sum=0,mom=0,i;
  ln(g,[[x0,by-78],[x0,by+26]],C.muted,1.2,[4,4]);text(g,'Datum',x0,by-84,C.muted,'center');
  rr(g,x0,by-3,x1-x0,6,3,C.ink);
  sum=60;mom=60*.34;
  for(i=0;i<it.length;i++){var x=x0+(x1-x0)*it[i][1],h=it[i][2];rr(g,x-15,by-3-h,30,h,4,i>1?C.warm:C.accent);text(g,it[i][0],x,by-9-h,C.ink,'center');sum+=h;mom+=h*it[i][1]}
  var cg=mom/sum,lo=.35,hi=.46,gx=x0+(x1-x0)*cg,ok=cg<=hi;
  rr(g,x0+(x1-x0)*lo,by+22,(x1-x0)*(hi-lo),8,4,C.good||'#3B7A4C');text(g,'Allowed range',x0+(x1-x0)*(lo+hi)/2,by+46,C.muted,'center');
  g.fillStyle=ok?C.ink:C.bad;g.beginPath();g.moveTo(gx,by+5);g.lineTo(gx-8,by+20);g.lineTo(gx+8,by+20);g.closePath();g.fill();
  text(g,ok?'Center of gravity inside the limits':'Too much in the back: CG behind the aft limit',w/2,H-6,ok?C.ink:C.bad,'center',FB);
},'A loading beam: as weight is added to the rear seats and baggage area the balance point moves aft, past the allowed range');
R('glide',196,function(g,w,H,t,C){
  var gy=H-28,sx=18,sy=26,fx0=w*.7,fx1=w*.9,f=sw(t,7),u=min(1,f*1.2),ex=(fx0+fx1)/2,i;
  ln(g,[[8,gy],[w-8,gy]],C.ink,1.6);rr(g,fx0,gy-3,fx1-fx0,6,3,C.good||'#3B7A4C');text(g,'Field',ex,gy+16,C.ink,'center');
  for(i=0;i<5;i++){var tx=w*.36+i*w*.065;ci(g,tx,gy-9,7,C.muted);ln(g,[[tx,gy-3],[tx,gy]],C.muted,2)}
  ln(g,[[sx,sy],[w*.5,gy-16]],C.bad,1.6,[5,5]);ln(g,[[sx,sy],[ex,gy-3]],C.accent,2.2);
  var px=sx+(ex-sx)*u,py=sy+(gy-3-sy)*u,a=Math.atan2(gy-3-sy,ex-sx);plane(g,px,py-2,a,C.ink,.85);
  text(g,'Best glide speed',w*.46,sy+10,C.accent,'left',FB);text(g,'reaches the field',w*.46,sy+26,C.accent);
  text(g,'Faster or slower:',10,gy-36,C.bad);text(g,'steeper, lands short',10,gy-22,C.bad);
},'Two glide paths from the same height: at best glide speed the airplane reaches a field, at any other speed it comes down short of it');

/* ================= weather ================= */
R('hilow',196,function(g,w,H,t,C){
  var cs=[[w*.26,H/2-8,1],[w*.74,H/2-8,-1]],Rr=min(62,w*.19),c,i,j;
  for(c=0;c<2;c++){var cx=cs[c][0],cy=cs[c][1],dir=cs[c][2],col=c?C.bad:C.accent;
    for(i=0;i<5;i++){var p=[],a0=i*TAU/5;for(j=0;j<=20;j++){var s=j/20,r=dir>0?Rr*(.25+.75*s):Rr*(1-.75*s),a=a0+dir*s*1.5;p.push([cx+r*cos(a),cy+r*sin(a)])}
      ln(g,p,C.line,1.4);var q=sw(t*.35+i*.2,1),k=min(19,floor(q*20));arrow(g,p[k][0],p[k][1],p[k+1][0],p[k+1][1],col,2)}
    text(g,c?'L':'H',cx,cy+8,col,'center','700 24px -apple-system, BlinkMacSystemFont, sans-serif');
    text(g,c?'Low: inward, rising':'High: outward, sinking',cx,H-22,C.ink,'center',FB);text(g,c?'Cloud and rain':'Clear and settled',cx,H-6,C.muted,'center')}
},'Wind in the northern hemisphere spiralling clockwise out of a high and counterclockwise into a low');
R('fronts',212,function(g,w,H,t,C){
  var gy=H-34,warm=floor(sw(t,12)*2)===1,d=(sw(t,6)-.5)*14,i;
  ln(g,[[6,gy],[w-6,gy]],C.ink,1.6);
  if(!warm){var bx=w*.48+d;A(g,.2,function(){g.fillStyle=C.accent;g.beginPath();g.moveTo(6,gy);g.lineTo(bx,gy);g.quadraticCurveTo(bx+6,gy-70,bx-70,gy-128);g.lineTo(6,gy-128);g.closePath();g.fill()});
    g.strokeStyle=C.accent;g.lineWidth=2.6;g.beginPath();g.moveTo(bx,gy);g.quadraticCurveTo(bx+6,gy-70,bx-70,gy-128);g.stroke();
    cloud(g,bx+26,gy-104,15,C.muted,.55);cloud(g,bx+30,gy-80,17,C.muted,.6);cloud(g,bx+34,gy-56,19,C.muted,.65);rain(g,bx+6,gy-40,56,38,t,C.accent,9);
    arrow(g,bx-74,gy-18,bx-30,gy-18,C.accent,2.2);arrow(g,bx+14,gy-14,bx+34,gy-42,C.bad,2);
    text(g,'Cold air',w*.12,gy-60,C.accent,'left',FB);text(g,'Warm air',w*.8,gy-22,C.bad,'center',FB);
    text(g,'Cold front: steep and fast. Towering cloud, showers, then clear.',w/2,H-8,C.ink,'center',FB)}
  else{var b0=w*.34+d,b1=w-10;A(g,.2,function(){g.fillStyle=C.accent;g.beginPath();g.moveTo(b0,gy);g.lineTo(b1,gy);g.lineTo(b1,gy-96);g.closePath();g.fill()});
    ln(g,[[b0,gy],[b1,gy-96]],C.bad,2.6);
    for(i=0;i<4;i++){var u=.2+i*.2,x=b0+(b1-b0)*u,y=gy-96*u-16;A(g,.55,function(){rr(g,x-30,y-7,62,13,6,C.muted)})}
    rain(g,b0+30,gy-34,w*.3,32,t*.6,C.accent,10);
    arrow(g,b0-70,gy-18,b0-26,gy-18,C.bad,2.2);arrow(g,b0+20,gy-26,b0+62,gy-46,C.bad,2);
    text(g,'Warm air',w*.1,gy-60,C.bad,'left',FB);text(g,'Cold air',w*.84,gy-18,C.accent,'center',FB);
    text(g,'Warm front: shallow and slow. Layered cloud and steady rain.',w/2,H-8,C.ink,'center',FB)}
},'A cold front wedging steeply under warm air with towering cloud, then a warm front sliding up a shallow slope with layered cloud');
R('tstorm',216,function(g,w,H,t,C){
  var gy=H-40,k=floor(sw(t,10.5)*3),nm=['Cumulus','Mature','Dissipating'],sub=['Updrafts only','Up and down, rain, hail','Downdrafts only'],i,j;
  ln(g,[[6,gy],[w-6,gy]],C.ink,1.6);
  for(i=0;i<3;i++){var cx=w*(.18+.32*i),on=i===k,al=on?.62:.28,top=i===0?gy-92:gy-140,s=min(20,w*.06);
    for(j=0;j<(i===0?3:5);j++)cloud(g,cx-4,top+12+j*24,s*(i===0?.8+.12*j:1-.06*abs(j-2)),C.muted,al);
    if(i>0)A(g,al,function(){rr(g,cx-s*2.6,top-4,s*5.2,13,6,C.muted)});
    var ph=sw(t,1.4)*10;
    if(i<2){arrow(g,cx-(i?12:0),gy-30-ph,cx-(i?12:0),gy-66-ph,on?C.bad:C.line,2.2)}
    if(i>0){arrow(g,cx+(i===1?12:0),gy-70+ph,cx+(i===1?12:0),gy-34+ph,on?C.accent:C.line,2.2)}
    if(i>0&&on)rain(g,cx-18,gy-24,40,22,t,C.accent,i===1?9:4);
    text(g,nm[i],cx,gy+16,on?C.ink:C.muted,'center',FB)}
  text(g,sub[k],w/2,H-6,C.ink,'center');
},'The three stages of a thunderstorm: a growing cumulus with updrafts, a mature storm with updrafts, downdrafts and rain, and a dissipating storm with only downdrafts');
var MET=[['KMLB','Station: Melbourne, Florida'],['181553Z','Day 18 of the month, 15:53 UTC'],['09012G18KT','Wind from 090° at 12, gusting 18 knots'],['10SM','Visibility 10 statute miles'],['SCT035','Scattered cloud at 3,500 ft'],['BKN250','Broken cloud at 25,000 ft'],['27/19','Temperature 27°C, dew point 19°C'],['A3002','Altimeter 30.02 inches']];
R('metar',150,function(g,w,H,t,C){
  var k=floor(sw(t,MET.length*2.2)*MET.length),gap=6,bw=(w-gap*3)/4,i;
  for(i=0;i<MET.length;i++){var c=i%4,r=floor(i/4);tag(g,MET[i][0],c*(bw+gap)+bw/2,20+r*42,bw,34,i===k,C)}
  text(g,MET[k][1],w/2,H-18,C.ink,'center',FB);
},'A METAR weather report with each group highlighted in turn and its meaning shown');

/* ================= airspace ================= */
var ASP=[['A','Class A: 18,000 ft and up. Instrument flight only.'],['B','Class B: busiest airports. Clearance required.'],['C','Class C: radar airports. Radio contact required.'],['D','Class D: a control tower. Radio contact required.'],['E','Class E: controlled, but VFR needs no contact.'],['G','Class G: uncontrolled, near the ground.']];
R('airspace',236,function(g,w,H,t,C){
  var gy=H-30,k=floor(sw(t,15)*6),on=function(i){return i===k},al=function(i){return on(i)?.5:.16},bx=w*.24,cxx=w*.58,dx=w*.85,u=w/330;
  A(g,al(4),function(){rr(g,4,34,w-8,gy-34-14,0,C.accent)});
  A(g,al(0),function(){rr(g,4,8,w-8,24,4,C.ink)});text(g,'A',w/2,25,on(0)?WHITE:C.ink,'center',FB);
  A(g,on(5)?.6:.25,function(){rr(g,4,gy-14,w-8,14,0,C.warm)});
  var solid=function(i,x,y,wd,h){g.fillStyle=C.paper;g.fillRect(x,y,wd,h);A(g,on(i)?.75:.3,function(){g.fillStyle=i===1?C.accent:i===2?(C.bad):C.ink;g.fillRect(x,y,wd,h)})};
  solid(1,bx-22*u,gy-52,44*u,52);solid(1,bx-44*u,gy-104,88*u,52);solid(1,bx-66*u,gy-148,132*u,44);
  solid(2,cxx-16*u,gy-96,32*u,96);solid(2,cxx-38*u,gy-96,76*u,56);
  solid(3,dx-18*u,gy-58,36*u,58);
  text(g,'B',bx,gy-120,WHITE,'center',FB);text(g,'C',cxx,gy-64,WHITE,'center',FB);text(g,'D',dx,gy-26,WHITE,'center',FB);
  text(g,'E',w*.7,gy-150,on(4)?WHITE:C.ink,'center',FB);text(g,'E',dx,gy-110,on(4)?WHITE:C.ink,'center',FB);text(g,'G',w*.42,gy-3,C.ink,'center',FB);
  ln(g,[[4,gy],[w-4,gy]],C.ink,1.8);
  text(g,ASP[k][1],w/2,H-9,C.ink,'center',FB);
},'A cross-section of the classes of airspace: A on top, B, C and D stacked around airports, E filling the rest and G near the ground');
R('cloudclr',204,function(g,w,H,t,C){
  var cx=w*.44,cy=H*.46,s=min(24,w*.075),k=floor(sw(t,9)*3),pos=[[cx,cy-s*2.9],[cx,cy+s*2.5],[cx+s*4.6,cy]],i;
  cloud(g,cx,cy,s,C.muted,.5);
  arrow(g,cx,cy-s*1.2,cx,cy-s*2.5,k===0?C.accent:C.muted,2);arrow(g,cx,cy+s*.9,cx,cy+s*2.1,k===1?C.accent:C.muted,2);arrow(g,cx+s*1.8,cy,cx+s*4.1,cy,k===2?C.accent:C.muted,2);
  text(g,'1,000 ft above',cx+10,cy-s*1.9,k===0?C.accent:C.muted,'left',k===0?FB:null);
  text(g,'500 ft below',cx+10,cy+s*1.7,k===1?C.accent:C.muted,'left',k===1?FB:null);
  text(g,'2,000 ft to the side',cx+s*1.9,cy-9,k===2?C.accent:C.muted,'left',k===2?FB:null);
  plane(g,pos[k][0]-(k<2?26:0),pos[k][1]+(k===2?16:0),0,C.ink,.85);
  text(g,'Plus 3 statute miles of visibility',w/2,H-6,C.ink,'center',FB);
},'The basic VFR cloud clearances: 1,000 feet above, 500 feet below and 2,000 feet horizontally from a cloud');

/* ================= airports ================= */
var RW=[[90,'east'],[40,'northeast'],[130,'southeast'],[360,'north']];
R('rwynum',204,function(g,w,H,t,C){
  var cx=w*.3,cy=H/2-8,Rr=min(76,H*.36),k=floor(sw(t,12)*4),hd=RW[k][0],a=(hd-90)*PI/180,L=Rr*.58,n1=hd/10,n2=(hd+180)%360/10||36,dirs=['N','E','S','W'],i;
  ci(g,cx,cy,Rr,null,C.line,1.5);for(i=0;i<4;i++){var b=i*PI/2-PI/2;text(g,dirs[i],cx+(Rr+11)*cos(b),cy+(Rr+11)*sin(b)+4,C.muted,'center',FB)}
  g.save();g.translate(cx,cy);g.rotate(a);rr(g,-L,-9,2*L,18,2,C.ink);ln(g,[[-L+16,0],[L-16,0]],C.paper,1.6,[7,7]);g.restore();
  text(g,String(n1),cx-(L+13)*cos(a),cy-(L+13)*sin(a)+4,C.accent,'center',FB);text(g,String(n2),cx+(L+13)*cos(a),cy+(L+13)*sin(a)+4,C.muted,'center',FB);
  var u=sw(t,3),px=cx+(-L+2*L*u)*cos(a),py=cy+(-L+2*L*u)*sin(a);plane(g,px,py,a,C.accent,.8);
  var tx=w*.62;text(g,'Heading '+pad(hd,3)+'°',tx,cy-22,C.ink,'left',FB);text(g,'Runway '+n1,tx,cy,C.accent,'left','700 20px -apple-system, BlinkMacSystemFont, sans-serif');text(g,'Pointing '+RW[k][1],tx,cy+22,C.muted);text(g,'Other end: '+n2,tx,cy+40,C.muted);
  text(g,'The number is the magnetic heading with the last zero dropped',w/2,H-6,C.muted,'center');
},'A runway turning to different headings on a compass rose, with the runway number at each end');
R('holdshort',186,function(g,w,H,t,C){
  var ty=H*.46,th=38,rx=w*.72,rw=w*.2,hx=rx-34,f=sw(t,9),px;
  rr(g,0,ty-th/2,rx,th,0,C.line);rr(g,rx,6,rw,H-34,0,C.ink);ln(g,[[rx+rw/2,14],[rx+rw/2,H-36]],C.paper,2,[10,10]);
  ln(g,[[4,ty],[hx-14,ty]],'#D9A514',2);
  ln(g,[[hx,ty-th/2],[hx,ty+th/2]],'#D9A514',2.4);ln(g,[[hx+5,ty-th/2],[hx+5,ty+th/2]],'#D9A514',2.4);
  ln(g,[[hx+11,ty-th/2],[hx+11,ty+th/2]],'#D9A514',2.4,[5,4]);ln(g,[[hx+17,ty-th/2],[hx+17,ty+th/2]],'#D9A514',2.4,[5,4]);
  px=f<.35?10+(hx-26)*f/.35:f<.65?hx-16:hx-16+(rx+rw/2-hx+16)*(f-.65)/.35;plane(g,px,ty,0,C.accent,.9);
  text(g,'Solid lines on your side: stop',hx-6,ty-th/2-10,C.ink,'right',FB);
  text(g,f<.35?'Taxiing':f<.65?'Holding short until cleared':'Cleared: cross the lines',hx-6,ty+th/2+18,f>=.35&&f<.65?C.bad:C.muted,'right');
  text(g,'Runway',rx+rw/2,H-14,C.ink,'center',FB);
},'An airplane taxiing to a runway hold line, stopping at the solid lines, then crossing once cleared');
R('papi',200,function(g,w,H,t,C){
  var gy=H-76,rx=w*.86,sx=14,sy=22,dev=sin(t*.55),u=.3+.25*sin(t*.23),px=sx+(rx-sx)*u,pathY=sy+(gy-sy)*u,py=pathY-dev*26,n=dev>.6?4:dev>.2?3:dev>-.2?2:dev>-.6?1:0,lab=['Too low','Slightly low','On the glide path','Slightly high','Too high'][n],i;
  ln(g,[[6,gy],[w-6,gy]],C.ink,1.6);rr(g,rx-8,gy-3,w-rx,6,2,C.ink);
  ln(g,[[sx,sy],[rx,gy]],C.muted,1.4,[5,5]);ln(g,[[px,py],[rx,gy]],C.line,1);
  plane(g,px,py,Math.atan2(gy-sy,rx-sx),C.ink,.85);text(g,'3° path',sx+4,sy+2,C.muted);
  var lx=w/2-66,ly=H-34;
  for(i=0;i<4;i++){var white=i<n;ci(g,lx+i*44,ly,13,white?WHITE:C.bad,C.ink,1.5)}
  text(g,lab,w/2,H-5,n===2?C.ink:C.bad,'center',FB);
  text(g,'What the pilot sees:',lx-22,ly-21,C.muted);
},'An airplane above and below a three-degree glide path, with the four PAPI lights changing from all white when high to all red when low');
R('pattern',226,function(g,w,H,t,C){
  var L=w*.2,Rt=w*.74,ry=H*.7,top=H*.26,rl=w*.32,rr2=w*.62,P=[[rl,ry],[Rt,ry],[Rt,top],[L,top],[L,ry],[rl,ry]],p=along(P,sw(t,14)),i,q;
  rr(g,rl,ry-8,rr2-rl,16,2,C.ink);ln(g,[[rl+12,ry],[rr2-12,ry]],C.paper,1.6,[8,8]);
  ln(g,P,C.accent,1.8,[6,5]);
  arrow(g,(rr2+Rt)/2-8,ry,(rr2+Rt)/2+8,ry,C.accent,2);arrow(g,Rt,(ry+top)/2+8,Rt,(ry+top)/2-8,C.accent,2);arrow(g,w/2+8,top,w/2-8,top,C.accent,2);arrow(g,L,(ry+top)/2-8,L,(ry+top)/2+8,C.accent,2);
  arrow(g,w*.72,top-34,w*.56,top-4,C.warm,2);text(g,'Entry at 45°',w*.74,top-30,C.warm,'left');
  var f=sw(t,14),ang=f<.39?0:f<.52?-PI/2:f<.8?PI:f<.93?PI/2:0;plane(g,p[0],p[1],ang,C.bad,1);
  text(g,'Downwind',w/2,top-9,C.ink,'center',FB);text(g,'Base',L-6,(ry+top)/2,C.ink,'right',FB);text(g,'Crosswind',Rt+6,(ry+top)/2,C.ink,'left',FB);
  text(g,'Final',(L+rl)/2,ry+20,C.ink,'center',FB);text(g,'Upwind',(rr2+Rt)/2,ry+20,C.ink,'center',FB);
  arrow(g,w*.62,H-16,w*.44,H-16,C.muted,2);text(g,'Wind',w*.64,H-12,C.muted);
},'A left-hand traffic pattern around a runway with an airplane flying the upwind, crosswind, downwind, base and final legs');

/* ================= navigation ================= */
R('windtri',204,function(g,w,H,t,C){
  var ax=w*.1,ay=H*.62,tas=w*.62,k=.12+.3*pp(t,10),wv=tas*k,hx=ax+sqrt(tas*tas-wv*wv),hy=ay-wv,wca=round(Math.asin(k)*180/PI);
  ln(g,[[ax,ay],[w-8,ay]],C.muted,1.2,[5,5]);
  arrow(g,ax,ay,hx,hy,C.accent,2.6);arrow(g,hx,hy,hx,ay-3,C.bad,2.6);arrow(g,ax,ay+1,hx-4,ay+1,C.ink,2.6);
  plane(g,ax+(hx-ax)*.5,ay,-Math.asin(k),C.ink,.9);
  text(g,'Heading and airspeed',ax+10,hy-12+(ay-hy)*.5-16,C.accent,'left',FB);
  text(g,'Wind',hx+8,(hy+ay)/2+4,C.bad,'left',FB);
  text(g,'Track and ground speed',ax+8,ay+20,C.ink,'left',FB);
  text(g,'Wind correction angle: '+wca+'°',ax+8,ay+40,C.muted);
  text(g,'Point the nose into the wind so that the track stays on the course',w/2,H-6,C.muted,'center');
},'The wind triangle: heading and airspeed plus wind give the track and ground speed, with the crab angle growing as the wind strengthens');
R('vor',220,function(g,w,H,t,C){
  var cx=w*.3,cy=H/2-6,Rr=min(78,H*.36),i,brg=(t*14+40)%360,a=(brg-90)*PI/180,pr=Rr*.78,px=cx+pr*cos(a),py=cy+pr*sin(a),rad=round(brg/5)*5%360,to=(rad+180)%360;
  for(i=0;i<12;i++){var b=i*PI/6;ln(g,[[cx,cy],[cx+Rr*cos(b),cy+Rr*sin(b)]],C.line,1)}
  ci(g,cx,cy,Rr,null,C.line,1.5);text(g,'N',cx,cy-Rr-5,C.muted,'center',FB);text(g,'E',cx+Rr+9,cy+4,C.muted,'center',FB);text(g,'S',cx,cy+Rr+14,C.muted,'center',FB);text(g,'W',cx-Rr-9,cy+4,C.muted,'center',FB);
  ln(g,[[cx,cy],[cx+Rr*cos(a),cy+Rr*sin(a)]],C.accent,2.6);
  g.fillStyle=C.ink;g.beginPath();for(i=0;i<6;i++){var h=i*PI/3;g.lineTo(cx+7*cos(h),cy+7*sin(h))}g.closePath();g.fill();
  plane(g,px,py,a+PI/2,C.ink,.85);
  var tx=w*.63;text(g,'You are on the',tx,cy-34,C.muted);text(g,pad(rad||360,3)+' radial',tx,cy-12,C.accent,'left','700 19px -apple-system, BlinkMacSystemFont, sans-serif');
  text(g,'Course to the station:',tx,cy+16,C.muted);text(g,pad(to||360,3)+'°',tx,cy+38,C.ink,'left','700 19px -apple-system, BlinkMacSystemFont, sans-serif');
  text(g,'Radials are named by direction from the station',w/2,H-6,C.muted,'center');
},'An airplane circling a VOR station: the radial it is on is the direction from the station, and the course to the station is the opposite');
/* ================= on the ground, takeoffs and landings, maneuvers ================= */
var TX=[[-.75,-.8,'Wind from the front left','Yoke left, elevator neutral'],[.75,-.8,'Wind from the front right','Yoke right, elevator neutral'],[.75,.8,'Wind from behind on the right','Yoke left and forward'],[-.75,.8,'Wind from behind on the left','Yoke right and forward']];
R('taxiwind',204,function(g,w,H,t,C){
  var cx=w*.26,cy=H/2-12,k=floor(sw(t,14)*4),q=TX[k],r0=min(72,H*.36),wx=cx+q[0]*r0,wy=cy+q[1]*r0;
  ci(g,cx,cy,r0+6,null,C.line,1,null);
  plane(g,cx,cy,-PI/2,C.ink,2.1);
  arrow(g,wx,wy,cx+q[0]*r0*.42,cy+q[1]*r0*.42,C.accent,3);text(g,'Wind',wx+(q[0]<0?-4:4),wy+(q[1]<0?-6:14),C.accent,q[0]<0?'right':'left',FB);
  var up=q[1]<0?(q[0]<0?-1:1):(q[0]<0?1:-1);
  rr(g,cx+22*up-7,cy-6,14,6,1,C.bad);rr(g,cx-22*up-7,cy-6,14,6,1,C.good);
  var tx=w*.55;text(g,q[2],tx,cy-34,C.ink,'left',FB);text(g,q[3],tx,cy-12,C.accent,'left',FB);
  ci(g,tx+8,cy+18,5,C.bad);text(g,'aileron up',tx+18,cy+22,C.muted);ci(g,tx+8,cy+36,5,C.good);text(g,'aileron down',tx+18,cy+40,C.muted);
  text(g,q[1]<0?'Climb into a headwind':'Dive away from a tailwind',w/2,H-6,C.ink,'center',FB);
},'An airplane seen from above with the wind from each quarter in turn, and where to hold the yoke for each');
R('slip',214,function(g,w,H,t,C){
  var xs=[w*.27,w*.73],nm=['Crab','Sideslip'],sub=['Wings level, nose into the wind','Wing down into the wind, opposite rudder'],i;
  for(i=0;i<2;i++){var x=xs[i];rr(g,x-20,34,40,H-70,3,C.line);ln(g,[[x,42],[x,H-44]],C.paper,2,[9,9]);
    var y=H-70-sw(t,6)*(H-150);
    if(i===0)plane(g,x,y,-PI/2-.3,C.ink,1.5);
    else{plane(g,x,y,-PI/2,C.ink,1.5);rr(g,x-17,y-5,9,5,1,C.bad);ci(g,x-22,y+2,3,C.bad);text(g,'low wing',x-28,y+5,C.bad,'right')}
    text(g,nm[i],x,20,C.ink,'center',FB);wt(g,sub[i],x,H-20,w*.42,C.muted)}
  arrow(g,w*.04,H*.4,w*.04+34,H*.4,C.accent,2.6);text(g,'Wind',w*.04,H*.4-9,C.accent,'left',FB);
  arrow(g,w/2-17,H*.56,w/2+17,H*.56,C.accent,2.6);
},'Two ways to track a runway centerline in a crosswind: a crab with the nose into the wind, and a sideslip with the upwind wing low and the nose straight');
R('aimpoint',206,function(g,w,H,t,C){
  var k=floor(sw(t,13.5)*3),f=sw(t,4.5),hy=H*.3,cx=w/2,d=k===0?0:k===1?-1:1,ay=H*.6+d*f*26,s=1+f*.5,top=hy+4,bw=w*.34*s,tw=w*.05,by=H-26,
      lab=['Aim point holds still: you will land on it','Aim point slides up: you will land short','Aim point slides down: you will land long'][k];
  rr(g,0,0,w,hy,0,C.paper);ln(g,[[0,hy],[w,hy]],C.muted,1.4);
  g.fillStyle=C.ink;g.beginPath();g.moveTo(cx-tw,top+(d<0?f*10:0));g.lineTo(cx+tw,top+(d<0?f*10:0));g.lineTo(cx+bw,by);g.lineTo(cx-bw,by);g.closePath();g.fill();
  ln(g,[[cx,top+10],[cx,by-6]],C.paper,2,[8,10]);
  ci(g,cx,ay,7,null,k?C.bad:C.good,2.6);ln(g,[[cx-12,ay],[cx+12,ay]],k?C.bad:C.good,1.6);ln(g,[[cx,ay-12],[cx,ay+12]],k?C.bad:C.good,1.6);
  if(d)arrow(g,cx+26,ay-d*4,cx+26,ay+d*14,C.bad,2.2);
  ln(g,[[8,H*.6],[26,H*.6]],C.muted,2);ln(g,[[w-26,H*.6],[w-8,H*.6]],C.muted,2);
  text(g,lab,w/2,H-6,k?C.bad:C.ink,'center',FB);
},'The view of a runway on final approach: the aim point stays still when you will reach it, slides up when you will land short and slides down when you will land long');
R('obstacle',200,function(g,w,H,t,C){
  var gy=H-30,x0=w*.08,xl=w*.3,ox=w*.72,oh=62,f=sw(t,8),i;
  ln(g,[[6,gy],[w-6,gy]],C.ink,1.6);rr(g,x0,gy-3,w*.5,6,2,C.ink);
  for(i=0;i<3;i++){ci(g,ox+i*13,gy-oh+12,11,C.good);ln(g,[[ox+i*13,gy-oh+22],[ox+i*13,gy]],C.muted,2.5)}
  ln(g,[[ox-12,gy-oh-6],[ox+40,gy-oh-6]],C.muted,1,[3,3]);text(g,'50 ft',ox+42,gy-oh-2,C.muted);
  var vx=[[x0,gy-6],[xl,gy-6],[ox+13,gy-oh-26],[w-10,gy-oh-48]],vy=[[x0,gy-6],[xl+12,gy-6],[ox+13,gy-oh+14],[w-10,gy-oh-6]];
  ln(g,vy,C.bad,1.8,[5,5]);ln(g,vx,C.accent,2.4);
  var p=along(vx,f),q=along(vx,min(.999,f+.02));plane(g,p[0],p[1]-3,Math.atan2(q[1]-p[1],q[0]-p[0]),C.ink,.85);
  text(g,'Vx: steepest climb, clears the trees',10,22,C.accent,'left',FB);
  text(g,'Vy: more height per minute, less per foot of ground',10,40,C.bad);
  text(g,'Full power before brake release, lift off, hold Vx until clear',w/2,H-6,C.muted,'center');
},'A short-field takeoff: the climb at best angle speed clears a 50 foot obstacle that the shallower climb at best rate speed would not');
R('aroundpoint',214,function(g,w,H,t,C){
  var cx=w*.36,cy=H/2-4,r0=min(70,H*.34),a=t*.7,px=cx+r0*cos(a),py=cy+r0*sin(a),tang=a+PI/2,gs=90-20*sin(tang-PI/2+PI/2)*0-20*cos(tang-PI),bank;
  gs=90+20*sin(tang);bank=round(Math.atan(.9*gs*gs/12100)*180/PI);
  ci(g,cx,cy,r0,null,C.line,1.5);ci(g,cx,cy,5,C.ink);text(g,'Point',cx,cy-10,C.ink,'center');
  arrow(g,w*.04,22,w*.04,58,C.accent,2.6);text(g,'Wind',w*.04+8,34,C.accent,'left',FB);
  g.save();g.translate(px,py);g.rotate(tang);var sq=1-bank/90;g.fillStyle=C.ink;g.beginPath();g.moveTo(11,0);g.lineTo(-8,-2.6);g.lineTo(-8,2.6);g.closePath();g.fill();rr(g,-1.5,-11*sq,4.5,22*sq,1.5,C.ink);g.restore();
  var tx=w*.68;text(g,'Ground speed',tx,cy-34,C.muted);text(g,round(gs)+' knots',tx,cy-14,C.ink,'left','700 19px -apple-system, BlinkMacSystemFont, sans-serif');
  text(g,'Bank needed',tx,cy+12,C.muted);text(g,bank+'°',tx,cy+34,C.accent,'left','700 19px -apple-system, BlinkMacSystemFont, sans-serif');
  text(g,'Fastest over the ground downwind, so steepest there',w/2,H-6,C.muted,'center');
},'An airplane circling a point in a wind: its ground speed is highest flying downwind, where the bank must be steepest, and lowest into the wind');
var SC=['Airspeed','Attitude','Altimeter','Turn','Heading','Vertical speed'];
R('scan',204,function(g,w,H,t,C){
  var cw=w/3,chh=(H-30)/2,r0=min(30,cw*.36,chh*.42),seq=[0,2,4,3,5],k=floor(sw(t,10)*10),on=k%2===0?1:seq[floor(k/2)],i,pos=[];
  for(i=0;i<6;i++)pos.push([cw*(i%3+.5),chh*(floor(i/3)+.5)+2]);
  for(i=0;i<6;i++){if(i===1)continue;ln(g,[pos[1],pos[i]],C.line,1.5,[4,4])}
  if(on!==1)arrow(g,pos[1][0],pos[1][1],pos[1][0]+(pos[on][0]-pos[1][0])*.62,pos[1][1]+(pos[on][1]-pos[1][1])*.62,C.accent,2.2);
  for(i=0;i<6;i++){var p=pos[i],hot=i===on;ci(g,p[0],p[1],r0,C.paper,hot?C.accent:C.ink,hot?3.5:1.5);
    if(i===1){g.save();g.beginPath();g.arc(p[0],p[1],r0-3,0,TAU);g.clip();g.translate(p[0],p[1]);g.rotate(sin(t*.8)*.12);A(g,.35,function(){g.fillStyle=C.accent;g.fillRect(-r0,-r0,2*r0,r0)});A(g,.35,function(){g.fillStyle=C.warm;g.fillRect(-r0,0,2*r0,r0)});g.restore();ln(g,[[p[0]-12,p[1]],[p[0]-4,p[1]],[p[0],p[1]+4],[p[0]+4,p[1]],[p[0]+12,p[1]]],C.ink,2.2)}
    else{var a=-PI/2+sin(t*.6+i)*.7;ln(g,[p,[p[0]+(r0-8)*cos(a),p[1]+(r0-8)*sin(a)]],C.ink,2)}
    text(g,SC[i],p[0],p[1]+r0+13,hot?C.accent:C.muted,'center',hot?FB:null)}
  text(g,'Out to one instrument, back to the attitude indicator, out to the next',w/2,H-5,C.muted,'center');
},'The six main flight instruments with the scan moving from the attitude indicator out to each instrument and back');
R('trilat',206,function(g,w,H,t,C){
  var px=w*.5,py=H*.64,S=[[w*.16,34],[w*.5,20],[w*.84,34]],k=min(3,floor(sw(t,12)*4)+1),i,cols=[C.accent,C.bad,C.good];
  ln(g,[[6,H-26],[w-6,H-26]],C.ink,1.6);
  for(i=0;i<3;i++){var s=S[i],d=Math.hypot(px-s[0],py-s[1]),on=i<k;
    rr(g,s[0]-7,s[1]-5,14,10,2,on?cols[i]:C.muted);rr(g,s[0]-19,s[1]-3,10,6,1,on?cols[i]:C.muted);rr(g,s[0]+9,s[1]-3,10,6,1,on?cols[i]:C.muted);
    if(on){A(g,.9,function(){g.strokeStyle=cols[i];g.lineWidth=2;g.setLineDash([]);g.beginPath();g.arc(s[0],s[1],d,.05*PI,.95*PI);g.stroke()});
      var u=sw(t+i*.4,1.6);ci(g,s[0]+(px-s[0])*u,s[1]+(py-s[1])*u,2.6,cols[i])}}
  plane(g,px,py,0,C.ink,1);
  text(g,k===1?'One satellite: somewhere on a sphere':k===2?'Two: somewhere on a ring':'Three: one point. A fourth fixes the clock.',w/2,H-7,C.ink,'center',FB);
},'GPS position finding: each satellite gives a distance, and the spheres of distance from three satellites cross at the receiver');
})();
