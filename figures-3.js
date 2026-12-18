/* Figures, part 3: mechanics, materials, fluids, thermodynamics, heat transfer, controls and math. */
(function(){
'use strict';
var FIG=window.FIG,K=FIG.kit,text=K.text,arrow=K.arrow,ss=K.sstep,R=K.R,ln=K.ln,rr=K.rr,ci=K.ci,A=K.A,wt=K.wt,tag=K.tag,pp=K.pp,sw=K.sw,rn=K.rn,fx=K.fx,along=K.along,FB=K.FB;
var PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,abs=Math.abs,min=Math.min,max=Math.max,floor=Math.floor,sqrt=Math.sqrt,exp=Math.exp;
function ax(g,L,T,Rr,b,xl,yl,C){ln(g,[[L,T],[L,b],[Rr,b]],C.ink,1.2);if(xl)text(g,xl,(L+Rr)/2,b+16,C.muted,'center');if(yl){g.save();g.translate(L-9,(T+b)/2);g.rotate(-PI/2);text(g,yl,0,0,C.muted,'center');g.restore()}}
function tri(g,x,y,s,col){g.fillStyle=col;g.beginPath();g.moveTo(x,y);g.lineTo(x-s,y+s*1.4);g.lineTo(x+s,y+s*1.4);g.closePath();g.fill()}
K.ax=ax;

/* ---------- materials and mechanics ---------- */
function sig(e){return e<.08?e/.08*.55:.55+.35*sin(PI/2*min(1,(e-.08)/.5))-(e>.62?.18*Math.pow((e-.62)/.38,1.6):0)}
R('tens',204,function(g,w,H,t,C){
  var e=min(1,sw(t,9)*1.15),L=w*.4,b=H-30,T=16,X=function(u){return L+u*(w-L-12)},Y=function(v){return b-v*(b-T)},broke=e>=1;
  var cx=w*.16,len=70+e*46,nk=e>.62?(e-.62)/.38:0,top=H/2-len/2-6;
  rr(g,cx-16,top-12,32,12,3,C.ink);rr(g,cx-16,top+len,32,12,3,C.ink);
  g.fillStyle=C.accent;g.beginPath();g.moveTo(cx-9,top);g.lineTo(cx+9,top);g.quadraticCurveTo(cx+9-nk*13,top+len/2,cx+9,top+len);g.lineTo(cx-9,top+len);g.quadraticCurveTo(cx-9+nk*13,top+len/2,cx-9,top);g.fill();
  if(broke)rr(g,cx-12,top+len/2-2,24,4,0,C.paper);arrow(g,cx,top-14,cx,top-30,C.ink,2);arrow(g,cx,top+len+14,cx,top+len+30,C.ink,2);
  ax(g,L,T,w-10,b,'Strain (stretch)','Stress',C);fx(g,function(x){return Y(sig((x-L)/(w-L-12)))},L,X(e),C.accent,2.6);ci(g,X(e),Y(sig(e)),5,C.ink);
  [[.04,'Elastic'],[.1,'Yield'],[.58,'Ultimate'],[1,'Fracture']].forEach(function(m,i){if(e>=m[0])text(g,m[1],X(m[0])+(i===3?-4:i?0:6),Y(sig(m[0]))+(i===0?14:-9),C.ink,i===3?'right':i?'center':'left')});
},'A tensile test: the bar stretches elastically, yields, necks and breaks while the stress-strain curve is drawn');
R('twist',190,function(g,w,H,t,C){
  var p=pp(t,5),x0=14,x1=w*.6,cy=H/2-6,r=30,i;
  rr(g,x0-6,cy-r-6,8,2*r+12,2,C.ink);rr(g,x0,cy-r,x1-x0,2*r,4,C.paper,C.ink,2);
  for(i=0;i<5;i++){var ph=i*TAU/5;fx(g,function(x){var a=ph+p*1.5*(x-x0)/(x1-x0);return cy+r*sin(a)},x0,x1,C.accent,1.6)}
  g.strokeStyle=C.ink;g.lineWidth=2;g.beginPath();g.arc(x1+12,cy,r*.8,-1.2,1.2);g.stroke();arrow(g,x1+12+r*.8*cos(1.1),cy+r*.8*sin(1.1),x1+12+r*.8*cos(1.3)-4,cy+r*.8*sin(1.3)+2,C.ink,2);text(g,'Torque',x1+10,cy-r-4,C.ink,'center');
  var cx=w*.84,Rr=min(40,w*.12);ci(g,cx,cy,Rr,C.paper,C.ink,2);
  for(i=1;i<=3;i++){var rad=Rr*i/3,L=(4+18*i/3)*(.3+.7*p);[0,PI/2,PI,3*PI/2].forEach(function(a){var x=cx+rad*cos(a),y=cy+rad*sin(a);arrow(g,x,y,x-L*sin(a),y+L*cos(a),C.warm,1.6)})}
  text(g,'Shear stress: zero at the center, greatest at the surface',w/2,H-6,C.muted,'center');
},'A shaft twisting under torque, and the shear stress across its section');
R('beam',214,function(g,w,H,t,C){
  var L=w-40,x0=20,by=52,a=.18+.64*pp(t,8),b=1-a,X=function(u){return x0+u*L},P=10;
  var defl=function(u){return u<a?b*u*(1-b*b-u*u):a*(1-u)*(1-a*a-(1-u)*(1-u))};
  fx(g,function(x){return by+defl((x-x0)/L)*150},x0,x0+L,C.ink,5);tri(g,x0,by+4,7,C.muted);tri(g,x0+L,by+4,7,C.muted);
  arrow(g,X(a),by-34+defl(a)*150,X(a),by-5+defl(a)*150,C.bad,2.5);text(g,P+' kN',X(a),by-38,C.bad,'center');
  text(g,(P*b).toFixed(1)+' kN',x0,by+26,C.accent);text(g,(P*a).toFixed(1)+' kN',x0+L,by+26,C.accent,'right');
  var vy=124,my=H-18;ln(g,[[x0,vy],[x0+L,vy]],C.line,1);ln(g,[[x0,vy-b*22],[X(a),vy-b*22],[X(a),vy+a*22],[x0+L,vy+a*22]],C.accent,2.5);text(g,'Shear',w/2,vy-26,C.muted,'center');
  ln(g,[[x0,my-44],[x0+L,my-44]],C.line,1);A(g,.2,function(){g.fillStyle=C.warm;g.beginPath();g.moveTo(x0,my-44);g.lineTo(X(a),my-44+a*b*170);g.lineTo(x0+L,my-44);g.fill()});ln(g,[[x0,my-44],[X(a),my-44+a*b*170],[x0+L,my-44]],C.warm,2.5);text(g,'Bending moment: peaks under the load',x0,my+14,C.muted);
},'A simply supported beam with a load moving across it, with its reactions, shear diagram and moment diagram');
R('flex',190,function(g,w,H,t,C){
  var p=.35+.65*pp(t,4),cx=w*.33,cy=H/2-4,Rr=260/p,th=.34*p*1.6,h=22,i;
  g.strokeStyle=C.ink;g.lineWidth=2;g.fillStyle=C.paper;g.beginPath();g.arc(cx,cy+Rr,Rr+h,-PI/2-th,-PI/2+th);g.arc(cx,cy+Rr,Rr-h,-PI/2+th,-PI/2-th,true);g.closePath();g.fill();g.stroke();
  g.setLineDash([5,4]);g.strokeStyle=C.muted;g.beginPath();g.arc(cx,cy+Rr,Rr,-PI/2-th,-PI/2+th);g.stroke();g.setLineDash([]);
  text(g,'Top fibers squeezed',cx,cy-h-16,C.warm,'center');text(g,'Bottom fibers stretched',cx,cy+h+34,C.accent,'center');
  var sx=w*.78,sy=cy;rr(g,sx-3,sy-44,6,88,0,C.ink);
  for(i=-3;i<=3;i++){if(!i)continue;var L=i/3*46*p,y=sy+i*13;arrow(g,i<0?sx+3-L:sx+3,y,i<0?sx+3:sx+3+L,y,i<0?C.warm:C.accent,2)}
  ln(g,[[sx-20,sy],[sx+56,sy]],C.muted,1,[4,4]);text(g,'Neutral axis',sx+18,sy-5,C.muted,'center');text(g,'Stress grows with distance from the neutral axis',w/2,H-5,C.muted,'center');
},'Bending: compression on one side, tension on the other, zero at the neutral axis');
R('mohr',210,function(g,w,H,t,C){
  var th=sw(t,10)*PI,sx=80,sy=20,txy=30,c=(sx+sy)/2,Rr=sqrt(Math.pow((sx-sy)/2,2)+txy*txy),a0=Math.atan2(txy,(sx-sy)/2);
  var ex=w*.22,ey=H/2-8,s=30;g.save();g.translate(ex,ey);g.rotate(-th);rr(g,-s,-s,2*s,2*s,3,C.paper,C.ink,2);
  var sn=c+Rr*cos(a0-2*th),tn=Rr*sin(a0-2*th),k=.42;arrow(g,s+3,0,s+3+abs(sn)*k,0,C.accent,2.5);arrow(g,-s-3,0,-s-3-abs(sn)*k,0,C.accent,2.5);
  arrow(g,s+8,tn>0?-s*.7:s*.7,s+8,tn>0?s*.7:-s*.7,C.warm,2);arrow(g,-s-8,tn>0?s*.7:-s*.7,-s-8,tn>0?-s*.7:s*.7,C.warm,2);g.restore();
  text(g,'Turn the element '+Math.round(th*180/PI)+'\u00B0',ex,H-22,C.ink,'center');
  var ox=w*.5,sc=(w*.46)/(c+Rr+12),X=function(v){return ox+v*sc},cy=H/2-8;
  ln(g,[[ox-6,cy],[w-6,cy]],C.ink,1.2);ln(g,[[ox,cy-Rr*sc-14],[ox,cy+Rr*sc+14]],C.ink,1.2);ci(g,X(c),cy,Rr*sc,null,C.accent,2.2);
  ln(g,[[X(c),cy],[X(sn),cy+tn*sc]],C.muted,1.5);ci(g,X(sn),cy+tn*sc,5.5,C.ink);ci(g,X(c+Rr),cy,3.5,C.bad);ci(g,X(c-Rr),cy,3.5,C.bad);
  text(g,'\u03C3',w-6,cy+14,C.muted,'right');text(g,'\u03C4',ox+6,cy-Rr*sc-6,C.muted);text(g,'Red: principal stresses',(ox+w)/2,H-22,C.bad,'center');text(g,'The circle point turns twice as far as the element',w/2,H-5,C.muted,'center');
},'Mohr’s circle: rotating a stress element moves a point around a circle at twice the angle');
R('buckle',200,function(g,w,H,t,C){
  var p=ss(.3,1,pp(t,5)),T=34,b=H-40,Lc=b-T;
  [['Pinned both ends','K = 1',function(u){return sin(PI*u)}],['Fixed and free','K = 2',function(u){return 1-cos(PI*u/2)}],['Fixed both ends','K = 0.5',function(u){return (1-cos(TAU*u))/2}]].forEach(function(d,i){
    var cx=w*(i+.5)/3;rr(g,cx-22,b,44,6,2,C.ink);if(i!==1)rr(g,cx-22,T-6,44,6,2,C.ink);
    var pts=[];for(var k=0;k<=30;k++){var u=k/30;pts.push([cx+d[2](i===1?1-u:u)*24*p*(i===1?1:1),T+u*Lc])}ln(g,pts,C.accent,4);
    arrow(g,pts[0][0],T-28,pts[0][0],T-8,C.bad,2.5);text(g,d[0],cx,H-20,C.ink,'center');text(g,d[1],cx,H-5,C.muted,'center')});
},'Three columns buckling: the end conditions set the effective length and so the load each can carry');
R('vessel',196,function(g,w,H,t,C){
  var p=.6+.4*pp(t,3),cx=w*.27,cy=H/2-6,Rr=min(56,w*.17),i;
  ci(g,cx,cy,Rr,null,C.ink,7);for(i=0;i<10;i++){var a=i*TAU/10;arrow(g,cx+12*cos(a),cy+12*sin(a),cx+(12+(Rr-22)*p)*cos(a),cy+(12+(Rr-22)*p)*sin(a),C.accent,1.8)}
  arrow(g,cx-Rr,cy-4,cx-Rr,cy-4-30*p,C.bad,2.5);arrow(g,cx+Rr,cy-4,cx+Rr,cy-4-30*p,C.bad,2.5);ln(g,[[cx-Rr-10,cy],[cx+Rr+10,cy]],C.muted,1,[4,4]);
  var tx=w*.56;text(g,'Hoop stress',tx,cy-40,C.bad,FB);text(g,'pressure \u00D7 radius / wall',tx,cy-24,C.ink);text(g,'Axial stress',tx,cy+6,C.ink);text(g,'half of that',tx,cy+22,C.ink);
  text(g,'So a pipe or tank splits along its length first',w/2,H-5,C.muted,'center');
},'A pressurized cylinder: the wall tension that resists the pressure is the hoop stress');
R('moment',180,function(g,w,H,t,C){
  var px=w*.18,py=H*.52,d=.3+.6*pp(t,6),L=w*.64,fxp=px+L*d,F=46;
  rr(g,px-6,py-7,L+16,14,7,C.paper,C.ink,2);ci(g,px,py,13,C.ink);ci(g,px,py,5,C.paper);
  arrow(g,fxp,py-12-F,fxp,py-10,C.bad,2.8);text(g,'50 N',fxp,py-F-18,C.bad,'center');
  ln(g,[[px,py+26],[fxp,py+26]],C.accent,2);ln(g,[[px,py+20],[px,py+32]],C.accent,2);ln(g,[[fxp,py+20],[fxp,py+32]],C.accent,2);text(g,'arm '+(d*0.4).toFixed(2)+' m',(px+fxp)/2,py+44,C.accent,'center');
  text(g,'Moment = force \u00D7 perpendicular distance = '+(50*d*.4).toFixed(1)+' N\u00B7m',w/2,H-6,C.ink,'center');
},'A wrench: the same force farther from the bolt gives a larger moment');
R('truss',200,function(g,w,H,t,C){
  var p=.35+.65*pp(t,4),A_=[30,H-44],B=[w-30,H-44],Cn=[w/2,H-44],D=[w/2,40],th=function(k){return 2+7*k*p};
  ln(g,[A_,D],C.warm,th(1));ln(g,[B,D],C.warm,th(1));ln(g,[A_,Cn],C.accent,th(.7));ln(g,[Cn,B],C.accent,th(.7));ln(g,[Cn,D],C.accent,th(1));
  [A_,B,Cn,D].forEach(function(q){ci(g,q[0],q[1],6,C.ink)});tri(g,A_[0],A_[1]+6,7,C.muted);tri(g,B[0],B[1]+6,7,C.muted);
  arrow(g,Cn[0],Cn[1]+8,Cn[0],Cn[1]+12+22*p,C.bad,2.8);text(g,'Load',Cn[0]+10,Cn[1]+30,C.bad);
  text(g,'Compression',w*.2,60,C.warm,'center');text(g,'Tension',w*.72,H-56,C.accent,'center');text(g,'Each member only pushes or pulls along its length',w/2,14,C.muted,'center');
},'A truss under load: sloping members in compression, the tie and hanger in tension');
R('incline',196,function(g,w,H,t,C){
  var mu=.5,s=sw(t,9),th=min(.7,s*1.0),slip=Math.tan(th)>mu,x0=20,y0=H-36,L=w-60,x1=x0+L*cos(th),y1=y0-L*sin(th);
  g.fillStyle=C.paper;g.strokeStyle=C.ink;g.lineWidth=2;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.lineTo(x1,y0);g.closePath();g.fill();g.stroke();
  var sl=slip?min(.42,(s-.4636)*1.6):0,u=.62-sl,bx=x0+L*u*cos(th),byy=y0-L*u*sin(th);
  g.save();g.translate(bx,byy);g.rotate(-th);rr(g,-22,-30,44,30,4,C.accent);arrow(g,0,-15,0,-58,C.ink,2);if(!slip||1)arrow(g,0,-2,34*min(1,Math.tan(th)/mu),-2,C.warm,2.5);g.restore();
  arrow(g,bx-15*sin(th),byy-15*cos(th),bx-15*sin(th),byy-15*cos(th)+44,C.bad,2.5);
  text(g,'Angle '+Math.round(th*180/PI)+'\u00B0',x0,18,C.ink);text(g,slip?'tan(angle) > 0.5: it slides':'Friction holds (coefficient 0.5)',x0,36,slip?C.bad:C.muted);
  text(g,'Weight',bx+8,byy+34,C.bad);text(g,'Friction',w-12,H-8,C.warm,'right');text(g,'Normal',w-74,H-8,C.ink,'right');
},'A block on a ramp that slowly steepens until friction can no longer hold it');
R('projectile',190,function(g,w,H,t,C){
  var b=H-24,x0=18,sc=(w-36)/1,s=sw(t,5);ln(g,[[6,b],[w-6,b]],C.ink,1.5);
  [[30,'muted'],[45,'accent'],[60,'warm']].forEach(function(d){var th=d[0]*PI/180,Rg=sin(2*th),Tf=sin(th),f=function(u){var tt=u*Tf;return [x0+cos(th)*tt*sc,b-(sin(th)*tt-tt*tt/2)*sc]};
    var pts=[];for(var k=0;k<=40;k++){var q=f(k/40*2);pts.push([q[0],q[1]])}ln(g,pts,C[d[1]],1.5,[4,4]);var q2=f(min(2,s*2.4));if(s*2.4<=2)ci(g,q2[0],q2[1],5,C[d[1]]);
    text(g,d[0]+'\u00B0',x0+Rg*sc*.5,b-(sin(th)*sin(th)/2)*sc-6,C[d[1]],'center')});
  text(g,'Same launch speed. 45\u00B0 goes farthest; 30\u00B0 and 60\u00B0 land together.',w/2,H-6,C.muted,'center');
},'Three projectiles launched at the same speed at 30, 45 and 60 degrees');
R('circmo',186,function(g,w,H,t,C){
  var cx=w*.34,cy=H/2,Rr=min(60,H*.36),a=t*1.5,x=cx+Rr*cos(a),y=cy+Rr*sin(a);
  ci(g,cx,cy,Rr,null,C.line,2);ci(g,cx,cy,3,C.muted);arrow(g,x,y,x-44*sin(a),y+44*cos(a),C.accent,2.5);arrow(g,x,y,x-30*cos(a),y-30*sin(a),C.bad,2.5);ci(g,x,y,7,C.ink);
  var tx=w*.62;text(g,'Velocity',tx,cy-30,C.accent,'left',FB);text(g,'along the tangent',tx,cy-14,C.ink);text(g,'Acceleration',tx,cy+12,C.bad,'left',FB);text(g,'toward the center,',tx,cy+28,C.ink);text(g,'v\u00B2 / r',tx,cy+44,C.ink);
},'Circular motion: velocity along the tangent, acceleration toward the center');
R('collide',190,function(g,w,H,t,C){
  var el=sw(t,10)<.5,s=sw(t,5),y=H*.44,hit=.42,xc=w*.5,v=w*.9,x1,x2;
  if(s<hit){x1=xc-28-(hit-s)*v;x2=xc+28}else if(el){x1=xc-28;x2=xc+28+(s-hit)*v}else{x1=xc-28+(s-hit)*v/2;x2=x1+56}
  ln(g,[[6,y+22],[w-6,y+22]],C.ink,1.5);[[x1,C.accent],[x2,C.warm]].forEach(function(d){rr(g,d[0]-26,y-14,52,30,5,d[1]);ci(g,d[0]-14,y+18,5,C.ink);ci(g,d[0]+14,y+18,5,C.ink)});
  text(g,el?'Elastic: they bounce, kinetic energy is kept':'Perfectly inelastic: they stick, some energy becomes heat',w/2,18,C.ink,'center');
  var by=H-30;text(g,'Momentum',10,by+9,C.muted);rr(g,84,by,w-96,10,5,C.accent);text(g,'Kinetic energy',10,by+25,C.muted);rr(g,84,by+16,(w-96)*(s<hit||el?1:.5),10,5,C.warm);
},'Two carts colliding: momentum is conserved either way, kinetic energy only if they bounce');
R('pend',196,function(g,w,H,t,C){
  var a=.9*cos(t*2.2),px=w*.32,py=16,L=H-70,x=px+L*sin(a),y=py+L*cos(a),pe=(1-cos(a))/(1-cos(.9)),ke=1-pe;
  ln(g,[[px-30,py],[px+30,py]],C.ink,3);ln(g,[[px,py],[x,y]],C.muted,2);ci(g,x,y,13,C.accent);
  var bx=w*.66,bw=24,b=H-40;[['Height',pe,C.warm],['Speed',ke,C.accent]].forEach(function(d,i){rr(g,bx+i*56,b-90,bw,90,5,C.line);rr(g,bx+i*56,b-90*d[1],bw,90*d[1],5,d[2]);text(g,d[0],bx+i*56+bw/2,b+16,C.ink,'center')});
  text(g,'Energy trades back and forth. The total stays put.',w/2,H-6,C.muted,'center');
},'A pendulum trading potential energy for kinetic energy and back');
R('roll',180,function(g,w,H,t,C){
  var Rr=38,b=H-40,x=((t*46)%(w+2*Rr))-Rr,a=t*46/Rr,i;
  ln(g,[[0,b],[w,b]],C.ink,2);ci(g,x,b-Rr,Rr,C.paper,C.ink,2.5);for(i=0;i<4;i++)ln(g,[[x,b-Rr],[x+Rr*cos(a+i*PI/2),b-Rr+Rr*sin(a+i*PI/2)]],C.line,2);
  arrow(g,x,b-2*Rr,x+68,b-2*Rr,C.accent,2.5);arrow(g,x,b-Rr,x+34,b-Rr,C.accent,2.5);ci(g,x,b,5,C.bad);
  text(g,'Top: 2v',x+72,b-2*Rr+4,C.accent);text(g,'Center: v',x+38,b-Rr+4,C.accent);text(g,'Contact point: momentarily at rest (the instant center)',w/2,H-8,C.bad,'center');
},'A wheel rolling without slipping: the top moves at twice the center speed and the contact point is at rest');
R('msd',196,function(g,w,H,t,C,o){
  var z=o.z==null?.12:o.z,T=sw(t,8)*8,wn=5,y=exp(-z*wn*T)*cos(wn*sqrt(1-z*z)*T),cx=w*.16,top=12,my=H*.5+y*34,i,p=[[cx,top]];
  rr(g,cx-30,top-6,60,6,2,C.ink);for(i=1;i<=9;i++)p.push([cx+(i%2?10:-10),top+(my-18-top)*i/10]);p.push([cx,my-18]);ln(g,p,C.muted,2);rr(g,cx-22,my-18,44,36,6,C.accent);
  var L=w*.36,X=function(u){return L+u*(w-L-10)};ln(g,[[L,H*.5],[w-8,H*.5]],C.line,1.2);
  fx(g,function(x){var u=(x-L)/(w-L-10)*8;return H*.5+exp(-z*wn*u)*cos(wn*sqrt(1-z*z)*u)*34},L,X(T/8),C.accent,2.2);ci(g,X(T/8),my,4.5,C.ink);
  fx(g,function(x){var u=(x-L)/(w-L-10)*8;return H*.5-exp(-z*wn*u)*34},L,w-10,C.muted,1.2,[4,4]);
  text(g,z?'Damping shrinks each swing; the frequency barely changes':'No damping: it would ring forever',w/2,H-6,C.muted,'center');
},'A mass on a spring oscillating, with its motion traced against time');
function gear(g,x,y,r,n,a,fill,C){g.save();g.translate(x,y);g.rotate(a);g.fillStyle=fill;g.beginPath();for(var i=0;i<n;i++){var b=i*TAU/n,d=TAU/n;g.lineTo((r-5)*cos(b),(r-5)*sin(b));g.lineTo((r+5)*cos(b+d*.15),(r+5)*sin(b+d*.15));g.lineTo((r+5)*cos(b+d*.4),(r+5)*sin(b+d*.4));g.lineTo((r-5)*cos(b+d*.55),(r-5)*sin(b+d*.55))}g.closePath();g.fill();ci(g,0,0,r*.22,C.paper);rr(g,-2,-r*.6,4,r*.3,2,C.paper);g.restore()}
R('gears',190,function(g,w,H,t,C){
  var r1=28,r2=56,cx=w/2-30,cy=H/2-8,a=t*1.6;gear(g,cx-r1,cy,r1,12,a,C.accent,C);gear(g,cx+r2,cy,r2,24,-a/2+TAU/48,C.ink,C);
  text(g,'12 teeth',cx-r1,H-24,C.accent,'center');text(g,'24 teeth',cx+r2,H-24,C.ink,'center');text(g,'Twice the teeth: half the speed, twice the torque, opposite direction',w/2,H-5,C.muted,'center');
},'Two meshing gears: the larger turns at half the speed in the opposite direction');
R('yieldenv',208,function(g,w,H,t,C){
  var cx=w*.4,cy=H/2-4,s=min(62,H*.3),ang=t*.5,P=function(a,b){return [cx+a*s,cy-b*s]},i,pts=[];
  ln(g,[[cx-s*1.5,cy],[cx+s*1.5,cy]],C.ink,1.2);ln(g,[[cx,cy-s*1.5],[cx,cy+s*1.5]],C.ink,1.2);
  for(i=0;i<=60;i++){var a=i*TAU/60,u=sqrt(2)*cos(a),v=sqrt(2/3)*sin(a);pts.push(P((u-v)/sqrt(2),(u+v)/sqrt(2)))}ln(g,pts,C.accent,2.4);
  ln(g,[P(1,0),P(1,1),P(0,1),P(-1,0),P(-1,-1),P(0,-1),P(1,0)],C.warm,2.2,[5,4]);
  var dx=cos(ang),dy=sin(ang),rv=1/sqrt(dx*dx-dx*dy+dy*dy),k=rv*(.25+.75*pp(t,3)),q=P(dx*k,dy*k);ln(g,[[cx,cy],q],C.muted,1.5);ci(g,q[0],q[1],5.5,k>rv*.985?C.bad:C.ink);
  text(g,'\u03C3\u2081',cx+s*1.5,cy+14,C.muted,'right');text(g,'\u03C3\u2082',cx+6,cy-s*1.5+8,C.muted);
  var tx=w*.72;text(g,'von Mises',tx,cy-22,C.accent,'left',FB);text(g,'Tresca',tx,cy-4,C.warm,'left',FB);text(g,'Inside: elastic',tx,cy+22,C.ink);text(g,'On the line: yield',tx,cy+38,C.bad);
},'Yield envelopes in principal stress space: the von Mises ellipse and the slightly smaller Tresca hexagon');
R('kt',196,function(g,w,H,t,C){
  var cx=w*.36,cy=H/2-6,Rr=20,pw=w*.56,i;rr(g,cx-pw/2,cy-56,pw,112,4,C.paper,C.ink,2);
  for(i=-4;i<=4;i++){if(!i)continue;var y0=cy+i*12.5;fx(g,function(x){var d=x-cx,push=Rr*Rr*1.25/(d*d+Rr*Rr)*(Rr+6-abs(y0-cy)*.28);return y0+(i>0?1:-1)*max(0,push)},cx-pw/2+2,cx+pw/2-2,C.accent,1.5)}
  ci(g,cx,cy,Rr,C.paper,C.ink,2);for(i=0;i<3;i++){var s=sw(t*.3+i/3,1);arrow(g,cx-pw/2-18,cy-40+i*40,cx-pw/2-4,cy-40+i*40,C.muted,2);arrow(g,cx+pw/2+4,cy-40+i*40,cx+pw/2+18,cy-40+i*40,C.muted,2)}
  var px=w*.76,b=cy+56,pl=.7+.3*pp(t,3);ln(g,[[px,cy-56],[px,b]],C.ink,1.2);
  var pts=[];for(i=0;i<=30;i++){var yy=cy+Rr+(36)*i/30,rrat=Rr/(yy-cy),sg=1+rrat*rrat/2+1.5*Math.pow(rrat,4);pts.push([px+sg*20*pl,yy])}ln(g,pts,C.bad,2.5);
  text(g,'3\u00D7 at the edge',px+4,cy+Rr-6,C.bad);text(g,'1\u00D7 far away',px+24,b+2,C.muted);text(g,'Lines of force crowd around a hole. Cracks start there.',w/2,H-5,C.muted,'center');
},'Stress concentration: force flow bunches up beside a hole, tripling the local stress');
R('sections',200,function(g,w,H,t,C){
  var p=pp(t,5),by=44;
  [['Flat',1,function(x,y){rr(g,x-26,y-4,52,8,2,C.ink)}],['On edge',.12,function(x,y){rr(g,x-4,y-26,8,52,2,C.ink)}],['I-beam',.05,function(x,y){rr(g,x-16,y-26,32,5,1,C.ink);rr(g,x-16,y+21,32,5,1,C.ink);rr(g,x-2,y-22,4,44,0,C.ink)}]].forEach(function(d,i){
    var cx=w*(i+.5)/3,hw=w/6-12;fx(g,function(x){var u=(x-(cx-hw))/(2*hw);return by+d[1]*p*46*sin(PI*u)},cx-hw,cx+hw,C.accent,3.5);tri(g,cx-hw,by+3,5,C.muted);tri(g,cx+hw,by+3,5,C.muted);arrow(g,cx,by-24,cx,by-5+d[1]*p*46,C.bad,2);
    d[2](cx,H-76);text(g,d[0],cx,H-22,C.ink,'center');text(g,['sags most','far less','least of all'][i],cx,H-6,C.muted,'center')});
},'The same amount of material arranged three ways: putting it far from the neutral axis makes the beam far stiffer');
R('fit',170,function(g,w,H,t,C){
  var k=floor(t/2)%3;[['Clearance','always slides',6],['Transition','could be either',0],['Interference','must be pressed',-6]].forEach(function(d,i){var cx=w*(i+.5)/3,cy=64,on=i===k;
    A(g,on?1:.45,function(){rr(g,cx-34,cy-30,68,60,6,C.ink);ci(g,cx,cy,20,C.paper);ci(g,cx,cy,20-d[2]/2-1,C.accent);if(d[2]<0)ci(g,cx,cy,20,null,C.bad,2.5)});
    text(g,d[0],cx,cy+50,on?C.ink:C.muted,'center',FB);text(g,d[1],cx,cy+66,C.muted,'center')});
  text(g,'Shaft size relative to the hole decides the fit',w/2,H-6,C.muted,'center');
},'Three kinds of fit between a shaft and a hole');

/* ---------- fluids ---------- */
R('hydro',196,function(g,w,H,t,C){
  var L=30,T=24,b=H-28,Rx=w*.55,d=pp(t,6),i;rr(g,L,T,Rx-L,b-T,0,null,C.ink,2.5);A(g,.2,function(){rr(g,L+1,T+10,Rx-L-2,b-T-11,0,C.accent)});
  for(i=1;i<=6;i++){var y=T+10+(b-T-14)*i/6,len=8+54*i/6;arrow(g,Rx-4-len,y,Rx-4,y,C.accent,2)}
  var gy=T+10+(b-T-14)*d;ci(g,L+26,gy,6,C.bad);text(g,'depth '+(d*10).toFixed(1)+' m',Rx+12,T+26,C.ink);text(g,'pressure '+Math.round(d*98.1)+' kPa',Rx+12,T+44,C.bad);
  text(g,'Pressure grows in',Rx+12,T+78,C.muted);text(g,'step with depth, and',Rx+12,T+94,C.muted);text(g,'pushes in all directions.',Rx+12,T+110,C.muted);
},'Hydrostatic pressure on a tank wall increasing linearly with depth');
R('mano',190,function(g,w,H,t,C){
  var p=pp(t,5),cx=w*.4,b=H-30,h0=H*.42,d=44*p,lw=18;
  ln(g,[[cx-40,20],[cx-40,b],[cx+40,b],[cx+40,20]],C.ink,lw+6);ln(g,[[cx-40,20],[cx-40,b],[cx+40,b],[cx+40,20]],C.paper,lw);
  ln(g,[[cx-40,h0+d],[cx-40,b],[cx+40,b],[cx+40,h0-d]],C.accent,lw);
  arrow(g,cx-40,2,cx-40,18+0*p,C.bad,2.5+2*p);text(g,'Higher pressure',cx-40,H-6,C.bad,'center');
  ln(g,[[cx+56,h0-d],[cx+56,h0+d]],C.ink,1.5);ln(g,[[cx+50,h0-d],[cx+62,h0-d]],C.ink,1.5);ln(g,[[cx+50,h0+d],[cx+62,h0+d]],C.ink,1.5);
  text(g,'h',cx+66,h0+4,C.ink);text(g,'Pressure difference',cx+84,h0-20,C.ink);text(g,'= density \u00D7 g \u00D7 h',cx+84,h0-4,C.ink);
},'A U-tube manometer: the height difference between the two legs measures a pressure difference');
R('venturi',200,function(g,w,H,t,C){
  var cy=H*.66,hw=function(x){var u=x/w;return 28-16*(ss(.22,.4,u)-ss(.6,.82,u))},i;
  fx(g,function(x){return cy-hw(x)},0,w,C.ink,3);fx(g,function(x){return cy+hw(x)},0,w,C.ink,3);
  for(i=0;i<30;i++){var pos=rn(i),k;for(k=0;k<1;k++){}var s=sw(t*.2+pos,1),u=s,x;u=s<.3?s*.8:s<.55?.24+(s-.3)*1.52:.62+(s-.55)*.844;x=u*w;ci(g,x,cy+(rn(i+7)*2-1)*hw(x)*.78,2.8,u>.36&&u<.64?C.warm:C.accent)}
  [[.12,1],[.5,.38],[.9,.92]].forEach(function(d){var x=d[0]*w,top=cy-hw(x),hh=70*d[1];rr(g,x-6,top-78,12,78,0,C.paper,C.ink,1.5);rr(g,x-5,top-hh,10,hh,0,C.accent)});
  text(g,'Slow, high pressure',w*.12,H-6,C.accent,'center');text(g,'Fast, low pressure',w*.5,H-6,C.warm,'center');
},'A venturi: the fluid speeds up through the narrow throat and its pressure drops');
R('pipeflow',200,function(g,w,H,t,C){
  [[34,'Laminar: smooth layers, parabolic profile',0],[122,'Turbulent: eddies mix it, blunt profile',1]].forEach(function(d){var cy=d[0]+26,hh=24,i;
    ln(g,[[6,cy-hh],[w-6,cy-hh]],C.ink,2.5);ln(g,[[6,cy+hh],[w-6,cy+hh]],C.ink,2.5);
    for(i=0;i<16;i++){var r=(i%8+.5)/8*2-1,v=d[2]?Math.pow(1-abs(r),1/7):1-r*r,x=6+((rn(i+d[2]*20)*w+t*80*v)%(w-12));ci(g,x,cy+r*hh*.9+(d[2]?sin(t*10+i*3)*3.5:0),2.8,d[2]?C.warm:C.accent)}
    var px=w*.72,pts=[];for(i=0;i<=20;i++){r=i/10-1;v=d[2]?Math.pow(1-abs(r)+.001,1/7):1-r*r;pts.push([px+v*40,cy+r*hh])}ln(g,pts,C.ink,2);ln(g,[[px,cy-hh],[px,cy+hh]],C.ink,1);
    text(g,d[1],8,d[0]-10+0,C.ink)});
},'Laminar and turbulent pipe flow compared');
/* ---------- thermodynamics and heat ---------- */
R('piston',204,function(g,w,H,t,C){
  var p=pp(t,6),v=.3+.7*p,cx=w*.2,b=H-30,T=20,cw=64,ph=b-(b-T-20)*v-10,i;
  ln(g,[[cx-cw/2,T],[cx-cw/2,b],[cx+cw/2,b],[cx+cw/2,T]],C.ink,3);rr(g,cx-cw/2+2,ph-10,cw-4,10,2,C.muted);rr(g,cx-3,ph-34,6,26,0,C.muted);
  for(i=0;i<14;i++){var k=t*(2.5/v)+i*9;ci(g,cx+(cw/2-8)*sin(k*1.3+i),ph+6+(b-ph-12)*(.5+.5*sin(k*.9+i*2)),2.8,C.accent)}
  var L=w*.46,X=function(u){return L+(u-.2)/.9*(w-L-12)},Y=function(q){return b-q/3.6*(b-T)};K.ax(g,L,T,w-8,b,'Volume','Pressure',C);
  A(g,.18,function(){g.fillStyle=C.accent;g.beginPath();g.moveTo(X(.3),b);for(i=0;i<=30;i++){var u=.3+(v-.3)*i/30;g.lineTo(X(u),Y(1/u))}g.lineTo(X(v),b);g.fill()});
  fx(g,function(x){var u=.2+(x-L)/(w-L-12)*.9;return Y(1/u)},X(.3),X(1),C.accent,2.5);ci(g,X(v),Y(1/v),5.5,C.ink);text(g,'Shaded area = work done',w-10,T+10,C.ink,'right');
},'A gas expanding in a cylinder, with its pressure-volume curve. The area under the curve is the work.');
R('dome',204,function(g,w,H,t,C){
  var L=30,b=H-30,T=14,X=function(s){return L+s*(w-L-10)},Y=function(v){return b-v*(b-T)},dm=function(s){return .85-5.88*(s-.55)*(s-.55)};
  K.ax(g,L,T,w-8,b,'Specific volume (or entropy)','Temperature',C);A(g,.12,function(){g.fillStyle=C.accent;g.beginPath();for(var i=0;i<=40;i++){var s=.2+.7*i/40;g.lineTo(X(s),Y(max(0,dm(s))))}g.fill()});
  fx(g,function(x){var s=(x-L)/(w-L-10);return Y(max(0,dm(s)))},X(.17),X(.93),C.accent,2.2);
  var path=[[X(.3),Y(.2)],[X(.36),Y(.64)],[X(.74),Y(.64)],[X(.9),Y(.95)]],f=min(.999,sw(t,9)*1.12),q=along(path,f);ln(g,path,C.warm,2.2);ci(g,q[0],q[1],6,C.ink);
  var xq=(q[0]-X(.36))/(X(.74)-X(.36));text(g,'Liquid',X(.22),Y(.5),C.ink,'center');text(g,'Liquid + vapor',X(.55),Y(.4),C.ink,'center');text(g,'Vapor',X(.9),Y(.5),C.ink,'right');
  text(g,xq<=0?'Heating the liquid':xq<1?'Boiling at constant temperature: quality '+xq.toFixed(2):'Superheating the vapor',X(.55),T+4,C.warm,'center');
},'Heating water at constant pressure: it warms, boils at constant temperature across the dome, then superheats');
R('engine',204,function(g,w,H,t,C,o){
  var pump=o.s==='pump',cx=w*.36,cy=H/2,i;rr(g,cx-70,8,140,26,6,C.bad);text(g,pump?'Warm room':'Hot source',cx,25,'#fff','center');rr(g,cx-70,H-34,140,26,6,C.accent);text(g,pump?'Cold outdoors':'Cold sink',cx,H-17,'#fff','center');
  ci(g,cx,cy,26,C.paper,C.ink,2.5);text(g,pump?'Pump':'Engine',cx,cy+4,C.ink,'center');
  var dir=pump?-1:1,wq=pump?[7,3,4]:[9,3.6,5.4];ln(g,[[cx,36],[cx,cy-28]],C.bad,wq[0]);ln(g,[[cx,cy+28],[cx,H-36]],C.accent,wq[2]);ln(g,[[cx+28,cy],[cx+92,cy]],C.warm,wq[1]);
  for(i=0;i<3;i++){var s=sw(dir*t*.6+i/3,1);ci(g,cx,36+s*(cy-64),3,'#fff');ci(g,cx,cy+28+s*(H-64-cy),3,'#fff');ci(g,cx+28+(pump?1-s:s)*64,cy,2.4,'#fff')}
  var tx=cx+100;text(g,pump?'Work in: 1':'Work out: 40',tx,cy+4,C.ink,'left',FB);text(g,pump?'Heat delivered: 4':'Heat in: 100',cx+80,30,C.ink);text(g,pump?'Heat gathered: 3':'Heat rejected: 60',cx+80,H-14,C.ink);
},'Energy flows through a heat engine or heat pump between a hot and a cold reservoir');
function cyc(c){var p=[[],[],[],[]],i,v,N=24,n=1.4,lab,xr,yl='Pressure',xl='Volume';
  if(c==='otto'){for(i=0;i<=N;i++){v=1-.82*i/N;p[0].push([v,.08*Math.pow(1/v,n)])}var p2=p[0][N][1];p[1]=[[.18,p2],[.18,p2*2.6]];for(i=0;i<=N;i++){v=.18+.82*i/N;p[2].push([v,p2*2.6*Math.pow(.18/v,n)])}p[3]=[[1,p[2][N][1]],[1,.08]];lab=['Compression','Combustion at constant volume','Power stroke','Exhaust'];xr=1.05}
  else if(c==='diesel'){for(i=0;i<=N;i++){v=1-.9*i/N;p[0].push([v,.05*Math.pow(1/v,n)])}p2=p[0][N][1];p[1]=[[.1,p2],[.24,p2]];for(i=0;i<=N;i++){v=.24+.76*i/N;p[2].push([v,p2*Math.pow(.24/v,n)])}p[3]=[[1,p[2][N][1]],[1,.05]];lab=['Compression (air only)','Fuel burns at constant pressure','Power stroke','Exhaust'];xr=1.05}
  else if(c==='brayton'){for(i=0;i<=N;i++){var q=.1+.9*i/N;p[0].push([Math.pow(.1/q,1/n),q])}p[1]=[[p[0][N][0],1],[.5,1]];for(i=0;i<=N;i++){q=1-.9*i/N;p[2].push([.5*Math.pow(1/q,1/n),q])}p[3]=[[p[2][N][0],.1],[1,.1]];lab=['Compressor','Combustor: constant pressure','Turbine','Exhaust cools outside'];xr=2.75}
  else{p[0]=[[.23,.25],[.23,.28],[.38,.68]];p[1]=[[.38,.68],[.72,.68],[.82,.92]];p[2]=[[.82,.92],[.82,.25]];p[3]=[[.82,.25],[.23,.25]];lab=['Pump, then heat the water','Boil and superheat','Turbine: steam expands','Condenser'];xr=1;yl='Temperature';xl='Entropy'}
  return {p:p,lab:lab,xr:xr,yl:yl,xl:xl,ts:c==='rankine'}}
R('cycle',214,function(g,w,H,t,C,o){
  var c=cyc(o.c||'otto'),L=30,b=H-30,T=30,ym=0;c.p.forEach(function(s){s.forEach(function(q){ym=max(ym,q[1])})});
  var X=function(v){return L+v/c.xr*(w-L-12)},Y=function(q){return b-q/(ym*1.08)*(b-T)},k=floor(sw(t,10)*4),f=min(.999,sw(t,2.5)*1.15);
  K.ax(g,L,T,w-8,b,c.xl,c.yl,C);
  if(c.ts)fx(g,function(x){var s=(x-L)/(w-L-12);return Y(max(0,.85-5.88*(s-.55)*(s-.55)))},X(.17),X(.93),C.line,2);
  c.p.forEach(function(s,i){ln(g,s.map(function(q){return [X(q[0]),Y(q[1])]}),i===k?C.accent:C.muted,i===k?3.2:1.8)});
  var q=along(c.p[k].map(function(q){return [X(q[0]),Y(q[1])]}),f);ci(g,q[0],q[1],6,C.ink);
  c.p.forEach(function(s,i){var a=s[0];text(g,String(i+1),X(a[0])+(i===1||i===2&&!c.ts?-10:8),Y(a[1])+(i<2?-4:12),C.ink,'center',FB)});
  text(g,(k+1)+' \u2192 '+((k+1)%4+1)+': '+c.lab[k],w/2,16,C.ink,'center',FB);
},'A thermodynamic cycle traced step by step on its state diagram');
R('wall',196,function(g,w,H,t,C){
  var L=30,T=22,b=H-36,ws=[.4,.34,.26],ks=['Brick','Insulation','Plaster'],dT=[.16,.76,.08],x=L,temp=0,pts=[[L-18,T+8],[L,T+12]],W=w-2*L,i;
  ws.forEach(function(f,k){A(g,k===1?.18:.4,function(){rr(g,x,T,W*f,b-T,0,k===1?C.warm:C.muted)});rr(g,x,T,W*f,b-T,0,null,C.ink,1.5);text(g,ks[k],x+W*f/2,b+16,C.ink,'center');temp+=dT[k];x+=W*f;pts.push([x,T+12+(b-T-24)*temp])});
  pts.push([w-L+18,b-8]);ln(g,pts,C.bad,3);text(g,'20 \u00B0C inside',L-18,T-6,C.bad);text(g,'0 \u00B0C outside',w-L+18,T-6,C.accent,'right');
  for(i=0;i<5;i++){var s=sw(t*.25+i/5,1);ci(g,L+s*W,T+30+i*((b-T-50)/4),3,C.bad)}
  text(g,'Most of the temperature drop happens across the best insulator',w/2,H-4,C.muted,'center');
},'Temperature through a layered wall: the steepest drop is across the insulation');
R('hx',204,function(g,w,H,t,C){
  var counter=sw(t,10)>=.5,L=34,b=H-46,T=30,X=function(u){return L+u*(w-L-12)},Y=function(v){return b-v*(b-T)},i;
  K.ax(g,L,T,w-8,b,'Position along the exchanger','Temperature',C);
  var hot=function(u){return counter?.95-.5*u:.95-.42*(1-exp(-2.6*u))/(1-exp(-2.6))},cold=function(u){return counter?.72-.52*u:.1+.36*(1-exp(-2.6*u))/(1-exp(-2.6))};
  fx(g,function(x){return Y(hot((x-L)/(w-L-12)))},L,w-12,C.bad,2.8);fx(g,function(x){return Y(cold((x-L)/(w-L-12)))},L,w-12,C.accent,2.8);
  for(i=0;i<4;i++){var s=sw(t*.3+i/4,1),sc=counter?1-s:s;ci(g,X(s),Y(hot(s)),4,C.bad);ci(g,X(sc),Y(cold(sc)),4,C.accent)}
  text(g,counter?'Counterflow':'Parallel flow',w/2,16,C.ink,'center',FB);text(g,counter?'An even temperature gap: the cold side can leave hotter than the hot side leaves':'The gap closes fast: the two can only meet in the middle',w/2,H-6,C.muted,'center');
},'Temperature profiles in a parallel-flow and a counterflow heat exchanger');
R('modes3',186,function(g,w,H,t,C){
  var cw=w/3,cy=H*.44,i;
  rr(g,14,cy-9,cw-28,18,4,C.paper,C.ink,1.5);for(i=0;i<7;i++){var x=22+i*(cw-44)/6,hot=max(0,1-i/7-.12+.12*sin(t*2));ci(g,x+sin(t*(6+12*hot)+i)*2.5*hot,cy,5,hot>.45?C.bad:hot>.2?C.warm:C.muted)}
  var cx=cw*1.5;rr(g,cx-30,cy+40,60,7,3,C.bad);for(i=0;i<8;i++){var s=sw(t*.25+i/8,1),a=s*TAU,sd=i%2?1:-1;ci(g,cx+sd*(16-16*cos(a)),cy+32-34*sin(a)*(sin(a)>0?1:.25)-16*(1-cos(a))*.0,3.2,sin(a)>0&&cos(a)>-.2?C.bad:C.accent)}
  var rx=cw*2.5-34;ci(g,rx,cy,15,C.warm);for(i=-1;i<=1;i++){fx(g,function(x){return cy+i*20*(x-rx)/60+4*sin((x-rx)*.4-t*8)},rx+18,rx+66,C.bad,2)}rr(g,rx+70,cy-28,7,56,2,C.ink);
  ['Conduction','Convection','Radiation'].forEach(function(s,k){text(g,s,cw*(k+.5),H-26,C.ink,'center',FB);text(g,['atom to atom','moving fluid','light itself'][k],cw*(k+.5),H-9,C.muted,'center')});
},'The three ways heat moves: conduction, convection and radiation');
R('glow',180,function(g,w,H,t,C){
  var p=pp(t,7),T=300+1500*p,cx=w*.24,cy=H/2-8,r=Math.round(60+195*min(1,p*1.6)),gr=Math.round(40+170*max(0,p-.35)/.65),bl=Math.round(40+120*max(0,p-.7)/.3);
  A(g,.25*p,function(){ci(g,cx,cy,44+16*p,'rgb('+r+','+gr+','+bl+')')});ci(g,cx,cy,34,'rgb('+r+','+gr+','+bl+')');text(g,Math.round(T)+' K',cx,cy+62,C.ink,'center',FB);
  var bx=w*.5,pw=Math.pow(T/1800,4);text(g,'Radiated power',bx,cy-22,C.muted);rr(g,bx,cy-14,w-bx-12,14,7,C.line);rr(g,bx,cy-14,max(4,(w-bx-12)*pw),14,7,C.bad);
  text(g,'Double the temperature,',bx,cy+24,C.ink);text(g,'16 times the power.',bx,cy+40,C.ink);
},'A body heated from 300 to 1,800 kelvin: its radiated power climbs with the fourth power of temperature');
/* ---------- measurement and control ---------- */
R('target',204,function(g,w,H,t,C){
  var n=floor(sw(t,7)*9);[['Accurate and precise',0,0,.12],['Precise, not accurate',.5,-.4,.12],['Accurate, not precise',0,0,.6],['Neither',-.45,.4,.55]].forEach(function(d,i){
    var cx=w*(i%2?.74:.26),cy=(i<2?.26:.76)*(H-10)-4,r=min(34,H*.17),k;[1,.66,.33].forEach(function(f){ci(g,cx,cy,r*f,f===.33?C.line:C.paper,C.line,1.5)});
    for(k=0;k<min(7,n);k++)ci(g,cx+r*(d[1]+d[3]*(rn(i*11+k)*2-1)),cy+r*(d[2]+d[3]*(rn(i*17+k+5)*2-1)),3.2,C.accent);
    text(g,d[0],cx,cy+r+14,C.ink,'center')});
},'Four targets showing accuracy and precision as separate things');
R('fbk',190,function(g,w,H,t,C,o){
  var d=o.d||['Controller','System','Sensor'],y=52,yb=H-44,xs=w*.14,xc=w*.4,xp=w*.72,bw=w*.24;
  var path=[[4,y],[xs,y],[xc,y],[xp,y],[w-8,y],[w-8,yb],[xp,yb],[xs,yb],[xs,y+12]];ln(g,path.slice(0,5),C.line,2.5);ln(g,[[w-22,y],[w-22,yb],[xs,yb],[xs,y+12]],C.line,2.5);
  ci(g,xs,y,12,C.paper,C.ink,2);text(g,'\u2212',xs-4,y+24,C.ink,'center');tag(g,d[0],xc,y,bw,36,false,C);tag(g,d[1],xp,y,bw,36,false,C);tag(g,d[2],(xc+xp)/2,yb,bw,32,false,C);
  var q=along([[4,y],[xs,y],[xc,y],[xp,y],[w-22,y],[w-22,yb],[xs,yb],[xs,y+12]],t*.14);ci(g,q[0],q[1],5,C.accent);
  text(g,'Target',4,y-12,C.muted);text(g,'Output',w-6,y-12,C.muted,'right');text(g,'Error = target \u2212 measured. The loop acts until it is zero.',w/2,H-6,C.muted,'center');
},'A feedback loop: the output is measured, compared with the target, and the difference drives the controller');
R('poles',204,function(g,w,H,t,C){
  var sg=-1.3+1.9*pp(t,9),cx=w*.24,cy=H/2-8,s=w*.16;
  A(g,.1,function(){rr(g,cx,cy-62,s*1.1,124,0,C.bad)});ln(g,[[cx-s*1.3,cy],[cx+s*1.1,cy]],C.ink,1.2);ln(g,[[cx,cy-62],[cx,cy+62]],C.ink,1.2);
  [-1,1].forEach(function(k){var x=cx+sg*s*.8,y=cy+k*36;ln(g,[[x-6,y-6],[x+6,y+6]],C.accent,3);ln(g,[[x-6,y+6],[x+6,y-6]],C.accent,3)});
  text(g,'Stable side',cx-s*.65,cy-50,C.ink,'center');text(g,'Unstable',cx+s*.55,cy-50,C.bad,'center');
  var L=w*.52;ln(g,[[L,cy],[w-8,cy]],C.line,1.2);fx(g,function(x){var u=(x-L)/(w-L-8)*4;return cy-max(-58,min(58,22*exp(sg*u)*cos(7*u)))},L,w-8,sg>0?C.bad:C.accent,2.4);
  text(g,sg<-.05?'Poles on the left: the response dies away':sg>.05?'Poles on the right: it grows without limit':'On the axis: it rings forever',w/2,H-6,sg>.05?C.bad:C.ink,'center');
},'A pair of poles sliding across the s-plane, with the time response that goes with each position');
R('phase',210,function(g,w,H,t,C){
  var L=32,b=H-44,T=14,Rx=w*.64,X=function(c){return L+c*(Rx-L)},Y=function(v){return b-v*(b-T)},liq=function(c){return .28+.5*c+.14*sin(PI*c)},sol=function(c){return .28+.5*c-.14*sin(PI*c)};
  K.ax(g,L,T,Rx,b,'Composition: A \u2192 B','Temperature',C);fx(g,function(x){return Y(liq((x-L)/(Rx-L)))},L,Rx,C.bad,2.4);fx(g,function(x){return Y(sol((x-L)/(Rx-L)))},L,Rx,C.accent,2.4);
  text(g,'Liquid',X(.3),Y(.82),C.bad,'center');text(g,'Solid',X(.72),Y(.3),C.accent,'center');
  var c0=.5,tv=.86-.6*pp(t,10),inb=tv<liq(c0)&&tv>sol(c0),cl,cs,i;ci(g,X(c0),Y(tv),6,C.ink);ln(g,[[X(c0),Y(.9)],[X(c0),Y(.2)]],C.muted,1,[3,4]);
  var fs=tv>=liq(c0)?0:tv<=sol(c0)?1:0;
  if(inb){for(cl=0,i=0;i<=100;i++){if(liq(i/100)<=tv)cl=i/100}for(cs=1,i=100;i>=0;i--){if(sol(i/100)>=tv)cs=i/100}ln(g,[[X(cl),Y(tv)],[X(cs),Y(tv)]],C.ink,2);ci(g,X(cl),Y(tv),3.5,C.bad);ci(g,X(cs),Y(tv),3.5,C.accent);fs=(c0-cl)/(cs-cl)}
  var bx=Rx+18,bh=b-T-20;text(g,'Fraction solid',bx,T+6,C.muted);rr(g,bx,T+14,26,bh,5,C.bad);rr(g,bx,T+14+bh*(1-fs),26,bh*fs,5,C.accent);text(g,Math.round(fs*100)+'%',bx+34,T+14+bh*(1-fs)+4,C.ink);
  text(g,inb?'Two phases: the tie line gives each composition':tv>.6?'All liquid':'All solid',w/2,H-4,C.ink,'center');
},'Cooling an alloy through a two-phase region, with the lever rule giving the fraction that has solidified');
/* ---------- economics and math ---------- */
R('cashflow',200,function(g,w,H,t,C,o){
  var n=5,y=H*.5,x0=34,dx=(w-60)/n,k=floor(sw(t,9)*(n+2)),r=o.r||.1,i;ln(g,[[x0-12,y],[w-10,y]],C.ink,1.5);
  arrow(g,x0,y+2,x0,y+62,C.bad,3);text(g,'\u22121,000',x0+6,y+62,C.bad);
  for(i=1;i<=n;i++){var x=x0+i*dx,pv=300/Math.pow(1+r,i);ln(g,[[x,y-4],[x,y+4]],C.ink,1.5);text(g,'Yr '+i,x,y+18,C.muted,'center');A(g,.3,function(){arrow(g,x,y-2,x,y-62,C.accent,3)});
    if(k>=i){arrow(g,x-7,y-2,x-7,y-62*pv/300,C.accent,3);text(g,String(Math.round(pv)),x-7,y-62*pv/300-6,C.ink,'center')}else text(g,'300',x,y-68,C.muted,'center')}
  var tot=0;for(i=1;i<=min(n,k);i++)tot+=300/Math.pow(1+r,i);text(g,'Each 300 is worth less the later it arrives (at '+Math.round(r*100)+'%).',w/2,14,C.ink,'center');text(g,'Present value so far: '+Math.round(tot)+(k>=n?'  \u2192  net '+(Math.round(tot)-1000):''),w/2,H-6,C.ink,'center',FB);
},'A cash flow diagram: one cost now, five payments later, each discounted back to today');
R('cross',200,function(g,w,H,t,C){
  var ox=w*.16,oy=H-50,a=70,b=62,th=.25+1.25*pp(t,7),bx=ox+b*cos(th),by=oy-b*sin(th);
  A(g,.18,function(){g.fillStyle=C.warm;g.beginPath();g.moveTo(ox,oy);g.lineTo(ox+a,oy);g.lineTo(bx+a,by);g.lineTo(bx,by);g.fill()});
  arrow(g,ox,oy,ox+a,oy,C.ink,2.8);arrow(g,ox,oy,bx,by,C.accent,2.8);ln(g,[[bx,by],[bx,oy]],C.muted,1.2,[3,4]);ln(g,[[ox,oy+8],[ox+b*cos(th),oy+8]],C.accent,4);
  text(g,'A',ox+a+6,oy+4,C.ink,'left',FB);text(g,'B',bx+4,by-6,C.accent,'left',FB);
  var tx=w*.56;text(g,'Angle '+Math.round(th*180/PI)+'\u00B0',tx,40,C.muted);text(g,'Dot product',tx,68,C.accent,'left',FB);text(g,'A\u00B7B = |A||B| cos \u03B8 = '+(a*b*cos(th)/a/b).toFixed(2),tx,84,C.ink);text(g,'how much B lies along A',tx,100,C.muted);
  text(g,'Cross product size',tx,128,C.warm,'left',FB);text(g,'|A||B| sin \u03B8 = '+sin(th).toFixed(2),tx,144,C.ink);text(g,'the shaded area',tx,160,C.muted);
},'Two vectors with a changing angle: the dot product is the projection, the cross product is the parallelogram area');
R('unitc',196,function(g,w,H,t,C){
  var cx=w*.22,cy=H/2-6,Rr=min(58,H*.36),a=t*1.2,x=cx+Rr*cos(a),y=cy-Rr*sin(a),x0=w*.46;
  ci(g,cx,cy,Rr,null,C.line,2);ln(g,[[cx-Rr-6,cy],[cx+Rr+6,cy]],C.line,1);ln(g,[[cx,cy-Rr-6],[cx,cy+Rr+6]],C.line,1);
  ln(g,[[cx,cy],[x,y]],C.ink,2.2);ln(g,[[x,cy],[x,y]],C.accent,3);ln(g,[[cx,cy],[x,cy]],C.warm,3);ci(g,x,y,5,C.ink);
  ln(g,[[x0,cy],[w-8,cy]],C.line,1);fx(g,function(xx){return cy-Rr*sin(a-(xx-x0)*.045)},x0,w-8,C.accent,2.4);ln(g,[[x,y],[x0,y]],C.accent,1,[3,4]);
  text(g,'sin = height',x0,16,C.accent);text(g,'cos = width',x0+84,16,C.warm);text(g,'A point going around a circle draws a sine wave',w/2,H-6,C.muted,'center');
},'The unit circle: the height of a rotating point traces a sine wave');
R('tangent',196,function(g,w,H,t,C){
  var L=24,b=H-34,f=function(u){return .5+.38*sin(u*2.3+.3)-.1*u},df=function(u){return .38*2.3*cos(u*2.3+.3)-.1},X=function(u){return L+u/3*(w-L-10)},Y=function(v){return b-v*(b-14)};
  K.ax(g,L,14,w-8,b,'x','',C);fx(g,function(x){return Y(f((x-L)/(w-L-10)*3))},L,w-10,C.accent,2.6);
  var u=.2+2.6*pp(t,10),m=df(u),d=.5/sqrt(1+m*m*.5);ln(g,[[X(u-d),Y(f(u)-m*d)],[X(u+d),Y(f(u)+m*d)]],C.ink,2.2);ci(g,X(u),Y(f(u)),5.5,abs(m)<.06?C.bad:C.ink);
  text(g,'Slope of the tangent = derivative = '+m.toFixed(2),w/2,H-6,C.ink,'center');if(abs(m)<.1)text(g,'Slope zero: a maximum or minimum',X(u),Y(f(u))-12,C.bad,'center');
},'A tangent line sliding along a curve. Its slope is the derivative, and it is zero at each peak and valley.');
R('riemann',196,function(g,w,H,t,C){
  var L=24,b=H-34,f=function(u){return .25+.6*sin(u*1.1+.2)},X=function(u){return L+u/2.4*(w-L-10)},Y=function(v){return b-v*(b-14)},ns=[4,8,16,48],n=ns[floor(sw(t,8)*4)],i,sum=0;
  for(i=0;i<n;i++){var u=2.4*(i+.5)/n,v=f(u);sum+=v*2.4/n;A(g,.3,function(){rr(g,X(2.4*i/n),Y(v),X(2.4/n)-L,b-Y(v),0,C.accent)});rr(g,X(2.4*i/n),Y(v),X(2.4/n)-L,b-Y(v),0,null,C.accent,1)}
  K.ax(g,L,14,w-8,b,'','',C);fx(g,function(x){return Y(f((x-L)/(w-L-10)*2.4))},L,w-10,C.ink,2.6);
  text(g,n+' strips: area \u2248 '+sum.toFixed(3),w/2,H-18,C.ink,'center',FB);text(g,'Thinner strips close in on the exact integral',w/2,H-3,C.muted,'center');
},'An integral as the limit of thinner and thinner strips under a curve');
R('ptri',190,function(g,w,H,t,C){
  var phi=.2+.9*pp(t,7),ox=w*.14,oy=H-50,S=min(w*.5,150),px=ox+S*cos(phi),py=oy-S*sin(phi);
  arrow(g,ox,oy,px,oy,C.accent,3);arrow(g,px,oy,px,py,C.warm,3);arrow(g,ox,oy,px,py,C.ink,3);
  text(g,'Real power (does work)',ox,oy+18,C.accent);text(g,'Reactive',px+6,(oy+py)/2,C.warm);text(g,'Apparent',(ox+px)/2-34,(oy+py)/2-10,C.ink);
  text(g,'Power factor = cos '+Math.round(phi*180/PI)+'\u00B0 = '+cos(phi).toFixed(2),w/2,16,C.ink,'center',FB);text(g,'The utility must supply the long side. Only the bottom side does work.',w/2,H-5,C.muted,'center');
},'The power triangle: real, reactive and apparent power, and the power factor angle between them');
})();
