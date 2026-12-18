/* Figures, part 4: chemistry and nanoscale, computing, seamanship, statistics and quality, finance, and ideas. */
(function(){
'use strict';
var FIG=window.FIG,K=FIG.kit,text=K.text,arrow=K.arrow,ss=K.sstep,R=K.R,ln=K.ln,rr=K.rr,ci=K.ci,A=K.A,wt=K.wt,tag=K.tag,pp=K.pp,sw=K.sw,rn=K.rn,fx=K.fx,along=K.along,FB=K.FB,ax=K.ax;
var PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,abs=Math.abs,min=Math.min,max=Math.max,floor=Math.floor,sqrt=Math.sqrt,exp=Math.exp;
var BIG='700 22px -apple-system, BlinkMacSystemFont, sans-serif';
function wavy(g,x1,y1,x2,y2,col,ph){var L=Math.hypot(x2-x1,y2-y1),a=Math.atan2(y2-y1,x2-x1),p=[];for(var i=0;i<=40;i++){var s=L*i/40,o=4*sin(s*.5-(ph||0));p.push([x1+s*cos(a)-o*sin(a),y1+s*sin(a)+o*cos(a)])}ln(g,p,col,2)}
function bellf(z){return exp(-z*z/2)}

/* ================= chemistry and nanoscale ================= */
R('orbital',190,function(g,w,H,t,C){
  var ns=[1,2,3,2.5],k=floor(sw(t,12)*4),n=ns[k],cx=w*.3,cy=H/2-6,Rr=min(52,H*.3),bad=n%1!==0,p=[],i;
  ci(g,cx,cy,Rr,null,C.line,1.5,[3,4]);ci(g,cx,cy,5,C.ink);
  for(i=0;i<=120;i++){var a=i/120*TAU,r=Rr+15*sin(n*a)*cos(t*4)*(bad?1:1);p.push([cx+r*cos(a),cy+r*sin(a)])}ln(g,p,bad?C.bad:C.accent,2.6);
  var tx=w*.56;text(g,n+' wave'+(n===1?'':'s')+' around',tx,cy-22,C.ink,'left',FB);text(g,bad?'Does not join up:':'Joins up with itself:',tx,cy,bad?C.bad:C.ink);text(g,bad?'it cancels. Not allowed.':'an allowed energy level.',tx,cy+16,bad?C.bad:C.ink);
  text(g,'Only whole numbers of waves fit. That is why energy comes in steps.',w/2,H-5,C.muted,'center');
},'An electron as a standing wave around the nucleus: only whole numbers of wavelengths fit');
var EL=['H','He','Li','Be','B','C','N','O','F','Ne','Na','Mg','Al','Si','P','S','Cl','Ar'];
R('shells',200,function(g,w,H,t,C){
  var Z=1+floor(sw(t,18)*18),cx=w*.32,cy=H/2-4,cap=[2,8,8],rs=[22,44,66],left=Z,i,k;ci(g,cx,cy,9,C.bad);
  for(k=0;k<3;k++){ci(g,cx,cy,rs[k]*min(1,H/170),null,C.line,1.5);var n=min(cap[k],left);left-=n;for(i=0;i<n;i++){var a=i*TAU/cap[k]+t*(.5-k*.15)+k;ci(g,cx+rs[k]*min(1,H/170)*cos(a),cy+rs[k]*min(1,H/170)*sin(a),4.2,n===cap[k]?C.accent:C.warm)}}
  var tx=w*.66;text(g,EL[Z-1],tx,cy-8,C.ink,'left','700 34px -apple-system, sans-serif');text(g,Z+' electron'+(Z>1?'s':''),tx,cy+16,C.muted);
  var full=Z===2||Z===10||Z===18;text(g,full?'Outer shell full: inert':Z===1||Z===3||Z===11?'One loose outer electron: reactive':Z===9||Z===17?'One short of full: grabs one':'',tx,cy+38,full?C.accent:C.ink);
  text(g,'Shells fill from the inside out: 2, then 8, then 8',w/2,H-5,C.muted,'center');
},'Electron shells filling from hydrogen to argon');
R('bondE',200,function(g,w,H,t,C){
  var L=30,b=H-52,T=12,X=function(r){return L+(r-.8)/1.8*(w-L-10)},U=function(r){var s=1/r;return 4*(Math.pow(s,12)-Math.pow(s,6))},Y=function(u){return T+(.9-u)/2.1*(b-T)};
  ax(g,L,T,w-8,b,'','Energy',C);ln(g,[[L,Y(0)],[w-8,Y(0)]],C.line,1,[3,4]);fx(g,function(x){return max(T,Y(U(.8+(x-L)/(w-L-10)*1.8)))},X(.93),w-10,C.accent,2.6);
  var ph=sw(t,8),r=ph<.5?2.5-1.38*ss(0,.5,ph):1.12+.07*sin((ph-.5)*50)*(1-ph)*2;ci(g,X(r),Y(U(r)),5.5,C.ink);
  var ay=H-24;ci(g,w/2-r*34,ay,13,C.accent);ci(g,w/2+r*34,ay,13,C.accent);text(g,'Too close: nuclei repel',X(.95),T+12,C.bad);text(g,'Lowest energy: the bond length',X(1.3),Y(-.72),C.ink);text(g,'Far apart: no pull',w-10,Y(0)-6,C.muted,'right');
},'Energy of two atoms against their separation: a valley at the bond length, a wall when too close');
R('ionic',186,function(g,w,H,t,C){
  var s=sw(t,8),hop=ss(.15,.45,s),pull=ss(.5,.8,s),cy=H/2-10,ax_=w*.3+pull*w*.09,bx=w*.7-pull*w*.09;
  ci(g,ax_,cy,30-6*hop,C.warm);ci(g,bx,cy,30+5*hop,C.accent);text(g,'Na'+(hop>.9?'\u207A':''),ax_,cy+5,'#fff','center',FB);text(g,'Cl'+(hop>.9?'\u207B':''),bx,cy+5,'#fff','center',FB);
  var ex=ax_+34+(bx-ax_-68)*hop,ey=cy-34-18*sin(PI*hop);if(hop<1)ci(g,ex,ey,5,C.ink);else ci(g,bx+24,cy-28,5,C.ink);
  text(g,hop<.05?'Sodium holds its outer electron loosely':hop<1?'Chlorine takes it':'Opposite charges pull together: an ionic bond',w/2,H-8,C.ink,'center');
},'Sodium gives an electron to chlorine and the two ions attract');
R('water',190,function(g,w,H,t,C){
  var M=[[.22,.3,.3],[.52,.24,2.2],[.8,.36,4],[.34,.68,5.2],[.66,.7,1]],pts=M.map(function(m,i){return [m[0]*w+sin(t*1.3+i*2)*4,m[1]*(H-24)+cos(t*1.1+i)*4,m[2]+sin(t*.8+i)*.25]});
  [[0,1],[1,2],[0,3],[3,4],[1,4],[2,4]].forEach(function(e){ln(g,[[pts[e[0]][0],pts[e[0]][1]],[pts[e[1]][0],pts[e[1]][1]]],C.muted,1.5,[2,5])});
  pts.forEach(function(p){[-.9,.9].forEach(function(d){ci(g,p[0]+19*cos(p[2]+d),p[1]+19*sin(p[2]+d),6.5,C.muted)});ci(g,p[0],p[1],12,C.bad);text(g,'\u03B4\u2212',p[0],p[1]+4,'#fff','center')});
  text(g,'Oxygen hogs the shared electrons, so each molecule has a negative and a positive end',w/2,H-18,C.muted,'center');text(g,'Dotted: hydrogen bonds',w/2,H-4,C.ink,'center');
},'Water molecules linked by hydrogen bonds between their slightly charged ends');
R('wet',170,function(g,w,H,t,C){
  var p=pp(t,7),b=H-46,cx=w/2,th=(25+115*p)*PI/180,Rr=46/Math.pow(max(.2,(th-sin(th)*cos(th))/1.2),.5),hw=Rr*sin(th);
  rr(g,10,b,w-20,12,3,C.ink);g.fillStyle=C.accent;g.beginPath();g.arc(cx,b+Rr*cos(th),Rr,-PI/2-th,-PI/2+th);g.closePath();A(g,.75,function(){g.fill()});
  ln(g,[[cx+hw,b],[cx+hw+34*cos(PI-th),b-34*sin(PI-th)]],C.bad,2);text(g,'Contact angle '+Math.round(th*180/PI)+'\u00B0',cx,18,C.ink,'center',FB);
  text(g,th<PI/2?'Surface attracts water more than water attracts itself: it spreads':'Water prefers itself: it beads up',cx,H-8,C.muted,'center');
},'A water droplet going from spreading flat to beading up as the surface becomes water-repellent');
R('disloc',196,function(g,w,H,t,C){
  var cols=11,dx=(w-40)/cols,dy=22,y0=30,p=sw(t,9)*1.25*(cols+1)-1,r,c;
  for(r=0;r<6;r++)for(c=0;c<cols;c++){var top=r<3,sh=top?dx*(1-ss(p-1,p+1,c)):0,x=20+c*dx+dx/2+sh*1-(top?dx/2:0)+(top?0:0),near=top&&abs(c-p)<1.2;ci(g,x,y0+r*dy,7,near?C.bad:top?C.accent:C.muted)}
  arrow(g,20,y0-14,70,y0-14,C.ink,2);text(g,'Shear',76,y0-10,C.ink);arrow(g,w-20,y0+5*dy+16,w-70,y0+5*dy+16,C.ink,2);
  text(g,'Only one row of bonds breaks at a time, like moving a ruck across a carpet',w/2,H-6,C.muted,'center');
},'A dislocation gliding through a crystal: the top half slips over the bottom one row at a time');
R('sa',190,function(g,w,H,t,C){
  var k=floor(sw(t,10)*4),n=Math.pow(2,k),S=min(118,H-64),x0=w*.08,y0=14,gap=k?5:0,cs=(S-gap*(n-1))/n,i,j;
  for(i=0;i<n;i++)for(j=0;j<n;j++)rr(g,x0+i*(cs+gap),y0+j*(cs+gap),cs,cs,cs>10?3:1,C.accent);
  var tx=w*.55;text(g,'Same material',tx,34,C.muted);text(g,(n*n*(k?n:1)).toLocaleString()+' piece'+(k?'s':''),tx,58,C.ink,'left',FB);text(g,'Surface area',tx,92,C.muted);text(g,n+'\u00D7',tx,120,C.accent,'left',BIG);
  text(g,'Cut each edge in half and the exposed surface doubles',w/2,H-6,C.muted,'center');
},'Cutting a block into smaller and smaller cubes multiplies the surface area without adding material');
R('qdot',190,function(g,w,H,t,C){
  [['2 nm','#3B7DD8','blue'],['4 nm','#3FA66B','green'],['6 nm','#D8553B','red']].forEach(function(d,i){var cx=w*(i+.5)/3,cy=H*.42,r=16+i*10;
    A(g,.22+.12*sin(t*3+i),function(){ci(g,cx,cy,r+12,d[1])});ci(g,cx,cy,r,d[1]);fx(g,function(x){return cy+r*.5*sin(PI*(x-(cx-r))/(2*r))*cos(t*(9-i*2.5))},cx-r,cx+r,'#fff',2);
    text(g,d[0],cx,cy+r+28,C.ink,'center',FB);text(g,'glows '+d[2],cx,cy+r+44,C.muted,'center')});
  text(g,'Same material. A tighter box forces a shorter wave and a bigger energy step.',w/2,H-5,C.muted,'center');
},'Quantum dots of three sizes glowing blue, green and red');
R('hex',180,function(g,w,H,t,C){
  var s=17,dx=s*sqrt(3),r,c,k;g.save();g.beginPath();g.rect(0,0,w,H-24);g.clip();
  for(r=-1;r<7;r++)for(c=-1;c<w/dx+1;c++){var x=c*dx+(r%2?dx/2:0),y=r*s*1.5+10+3*sin(x*.03+t);for(k=0;k<3;k++){var a=-PI/2+k*TAU/3;ln(g,[[x,y],[x+s*cos(a+PI/3*0+PI/3),y+s*sin(a+PI/3)]],C.line,2)}ci(g,x,y,3.6,C.ink);ci(g,x,y+s,3.6,C.ink)}
  for(k=0;k<6;k++){ci(g,(rn(k)*w+t*120)%w,20+rn(k+4)*(H-70)+6*sin(t*5+k),3.2,C.accent)}g.restore();
  text(g,'Graphene: one atom thick. Electrons cross it almost unimpeded.',w/2,H-6,C.muted,'center');
},'A graphene sheet: carbon atoms in a honeycomb one atom thick');
R('stm',200,function(g,w,H,t,C){
  var n=9,dx=(w-30)/n,sy=H*.52,surf=function(x){var u=(x-15)/dx;return sy-9*Math.pow(abs(cos(PI*u)),1.4)-(floor(u)===5?9:0)},s=sw(t,8),tx=15+s*(w-30),i;
  for(i=0;i<n;i++)ci(g,15+i*dx+dx/2*0+dx*0,sy+3-(i===5?9:0),dx*.46,i===5?C.warm:C.muted);
  var ty=surf(tx)-9;g.fillStyle=C.ink;g.beginPath();g.moveTo(tx,ty);g.lineTo(tx-13,ty-46);g.lineTo(tx+13,ty-46);g.closePath();g.fill();ln(g,[[tx,ty],[tx,ty+8]],C.accent,2,[2,3]);
  var by=H-30;ln(g,[[15,by+10],[w-15,by+10]],C.line,1);fx(g,function(x){return by+(surf(x)-sy)*1.1+8},15,tx,C.accent,2.4);
  text(g,'The tip rides a fixed gap above the surface, kept by the tunneling current',w/2,14,C.ink,'center');text(g,'Its height trace is the image',w/2,H-3,C.muted,'center');
},'A scanning tunneling microscope tip tracing the bumps of individual atoms');
R('sem',196,function(g,w,H,t,C){
  var n=8,s=sw(t,10),k=floor(s*n*n),r=floor(k/n),c=k%n,sx=w*.08,sy=H-80,cs=min(15,(w*.4)/n),gx=w*.6,gs=min(15,(w*.34)/n),pat=function(i,j){return (abs(i-3.5)+abs(j-3.5)<3.2)?1:.25+.5*rn(i*8+j)*.4},i,j;
  for(i=0;i<n;i++)for(j=0;j<n;j++)A(g,.25+.6*pat(i,j),function(){rr(g,sx+j*cs,sy+i*cs*.5,cs-1,cs*.5-1,1,C.muted)});
  var bx=sx+c*cs+cs/2,by=sy+r*cs*.5;g.fillStyle=C.ink;rr(g,sx+n*cs/2-14,4,28,18,3,C.ink);ln(g,[[sx+n*cs/2,22],[bx,by]],C.accent,2);ci(g,bx,by,3.5,C.accent);wavy(g,bx,by,bx+34,by-30,C.warm,t*10);
  for(i=0;i<n;i++)for(j=0;j<n;j++){if(i*n+j<=k)A(g,pat(i,j),function(){rr(g,gx+j*gs,26+i*gs,gs-1,gs-1,1,C.accent)});else rr(g,gx+j*gs,26+i*gs,gs-1,gs-1,1,C.line)}
  text(g,'Electron beam scans the sample',sx,H-6,C.muted);text(g,'Image, point by point',gx,18,C.ink);
},'A scanning electron microscope building an image one point at a time');
R('vibmodes',186,function(g,w,H,t,C){
  var k=floor(sw(t,9)*3),cx=w/2,cy=H*.42,d=56,s=sin(t*9)*8,L=cx-d,Rx=cx+d,ly=cy,cyy=cy,ry=cy,ccx=cx;
  if(k===0){L-=s;Rx+=s}if(k===1){L+=s;Rx+=s;ccx-=s*.7}if(k===2){ly+=s;ry+=s;cyy-=s*.8}
  ln(g,[[L,ly],[ccx,cyy]],C.muted,5);ln(g,[[ccx,cyy],[Rx,ry]],C.muted,5);ci(g,L,ly,15,C.bad);ci(g,Rx,ry,15,C.bad);ci(g,ccx,cyy,13,C.ink);text(g,'O',L,ly+4,'#fff','center');text(g,'C',ccx,cyy+4,'#fff','center');text(g,'O',Rx,ry+4,'#fff','center');
  text(g,['Symmetric stretch','Asymmetric stretch','Bend'][k],cx,H-30,C.ink,'center',FB);text(g,k?'The charge balance shifts: it absorbs infrared':'Stays balanced: invisible to infrared, seen by Raman',cx,H-10,C.muted,'center');
},'The three ways a carbon dioxide molecule vibrates');
R('activation',204,function(g,w,H,t,C){
  var L=26,b=H-30,T=16,X=function(u){return L+u*(w-L-10)},f=function(u,h){return .62-.34*ss(.6,1,u)+h*exp(-Math.pow((u-.46)/.14,2))-.0},Y=function(v){return b-v*(b-T)};
  ax(g,L,T,w-8,b,'Progress of the reaction','Energy',C);fx(g,function(x){return Y(f((x-L)/(w-L-10),.32)-.3)},L,w-10,C.muted,2.2,[5,4]);fx(g,function(x){return Y(f((x-L)/(w-L-10),.12)-.3)},L,w-10,C.accent,2.8);
  var u=sw(t,5);ci(g,X(u),Y(f(u,.12)-.3)-6,6,C.ink);
  text(g,'Without catalyst',X(.46),Y(.66)-6,C.muted,'center');text(g,'With catalyst',X(.46),Y(.36)+22,C.accent,'center');text(g,'Reactants',X(.1),Y(.32)+18,C.ink,'center');text(g,'Products',X(.9),Y(.02)-12,C.ink,'center');
},'A catalyst lowers the energy hill between reactants and products without changing where they start or end');
R('litho',196,function(g,w,H,t,C){
  var k=floor(sw(t,12)*5),x0=w*.1,W=w*.8,b=H-52,i,open=[[.2,.36],[.58,.8]],inOpen=function(u){return open.some(function(o){return u>o[0]&&u<o[1]})};
  rr(g,x0,b,W,20,2,C.ink);text(g,'Silicon wafer',x0+W/2,b+14,'#fff','center');
  for(i=0;i<50;i++){var u=(i+.5)/50,cut=inOpen(u);if(!(k>=3&&cut))rr(g,x0+W*i/50,b-14,W/50+.5,14,0,C.warm);if(k<4&&!(k>=2&&cut))rr(g,x0+W*i/50,b-26,W/50+.5,12,0,(k===1&&cut)?C.bad:C.accent)}
  if(k===1){rr(g,x0,b-70,W*.2,8,0,C.ink);rr(g,x0+W*.36,b-70,W*.22,8,0,C.ink);rr(g,x0+W*.8,b-70,W*.2,8,0,C.ink);open.forEach(function(o){for(i=0;i<3;i++){var x=x0+W*(o[0]+(o[1]-o[0])*(i+.5)/3);arrow(g,x,b-98,x,b-30,C.bad,1.6)}});text(g,'Mask',x0+W+4,b-62,C.ink)}
  text(g,(k+1)+'. '+['Coat with light-sensitive resist','Expose through a mask','Develop: exposed resist washes away','Etch the uncovered layer','Strip the resist: the pattern remains'][k],w/2,18,C.ink,'center',FB);
  text(g,'Repeated dozens of times, layer on layer',w/2,H-6,C.muted,'center');
},'The five steps of photolithography, shown in cross-section');
R('mixing',196,function(g,w,H,t,C){
  var s=sw(t,12),open=s>.2,m=ss(.2,.75,s),L=14,T=14,b=H-52,i;rr(g,L,T,w-2*L,b-T,6,C.paper,C.ink,2);if(!open)ln(g,[[w/2,T],[w/2,b]],C.ink,3);
  for(i=0;i<40;i++){var left=i<20,hx=L+8+rn(i)*((w-2*L)/2-16)+(left?0:(w-2*L)/2),fx2=L+8+rn(i+77)*(w-2*L-16),x=hx+(fx2-hx)*m+sin(t*3+i)*5,y=T+8+rn(i+30)*(b-T-16)+cos(t*2.6+i*2)*5;ci(g,x,y,3.6,left?C.accent:C.warm)}
  text(g,'Entropy',L,H-30,C.muted);rr(g,L+56,H-39,w-2*L-56,10,5,C.line);rr(g,L+56,H-39,(w-2*L-56)*(.3+.7*m),10,5,C.accent);
  text(g,'There are vastly more mixed arrangements than sorted ones, so it never un-mixes',w/2,H-6,C.muted,'center');
},'Two gases mixing once a partition is removed. Entropy rises and does not come back down.');
R('levels',196,function(g,w,H,t,C,o){
  var fl=o.s==='fluor',s=sw(t,6),x0=w*.34,x1=w*.7,ys=[H-44,fl?H*.36:H*.3,H*.2],cx=(x0+x1)/2,ey,up=ss(.2,.3,s);
  ln(g,[[x0,ys[0]],[x1,ys[0]]],C.ink,3);ln(g,[[x0,ys[1]],[x1,ys[1]]],C.ink,3);if(fl)ln(g,[[x0,ys[2]],[x1,ys[2]]],C.ink,3);
  var topY=fl?ys[2]:ys[1];if(s<.2)ey=ys[0];else if(s<.5)ey=ys[0]+(topY-ys[0])*up;else if(fl&&s<.65)ey=topY+(ys[1]-topY)*ss(.5,.6,s);else ey=(fl?ys[1]:topY)+(ys[0]-(fl?ys[1]:topY))*ss(.68,.76,s);
  ci(g,cx,ey-7,6,C.accent);if(s<.22)wavy(g,10+s/.22*(x0-20),ys[0]-40+s/.22*26,cx-12,ys[0]-10,fl?'#7B5BD6':C.warm,t*14);
  if(s>.74){var q=(s-.74)/.26;wavy(g,cx+12,(ys[0]+(fl?ys[1]:topY))/2,cx+20+q*(w-cx-30),(ys[0]+ys[1])/2-10-q*18,fl?'#3FA66B':C.warm,t*14)}
  text(g,'Ground state',x1+6,ys[0]+4,C.muted);text(g,'Excited',x1+6,topY+4,C.muted);
  text(g,fl?'Absorbs violet, loses a little as heat, emits green: fluorescence':'Only a photon whose energy matches the gap is absorbed',w/2,H-6,C.muted,'center');
},'An electron absorbing a photon, jumping to a higher level and emitting light on the way back down');
R('chains',180,function(g,w,H,t,C){
  [C.accent,C.warm,C.ink].forEach(function(col,k){var p=[],x=10,y=30+k*42,a=0;for(var i=0;i<34;i++){a=1.1*sin(i*.9+k*2+t*(.7+k*.2))+.5*sin(i*.37+t*.5+k);x+=(w-20)/34;p.push([x,y+16*sin(a)+10*sin(i*.5+k*3)])}ln(g,p,col,3.5);p.forEach(function(q,i){if(i%3===0)ci(g,q[0],q[1],3.4,col)})});
  text(g,'Thousands of repeating units per chain. Tangled chains must uncoil before they part.',w/2,H-6,C.muted,'center');
},'Long polymer chains, tangled and wriggling');
R('galv',200,function(g,w,H,t,C){
  var T=40,b=H-34,L=w*.2,Rx=w*.7,ew=w*.1,i;A(g,.16,function(){rr(g,10,T+16,w-20,b-T-16,6,C.accent)});rr(g,10,T+16,w-20,b-T-16,6,null,C.line,1.5);
  rr(g,L,T,ew-4*pp(t,20),b-T-10,3,C.muted);rr(g,Rx,T,ew,b-T-10,3,C.ink);text(g,'Zinc',L+ew/2,b+16,C.ink,'center');text(g,'Steel',Rx+ew/2,b+16,C.ink,'center');
  var wire=[[L+ew/2,T],[L+ew/2,16],[Rx+ew/2,16],[Rx+ew/2,T]];ln(g,wire,C.line,3);for(i=0;i<5;i++){var q=along(wire,t*.2+i/5);ci(g,q[0],q[1],3,C.accent)}
  for(i=0;i<6;i++){var s=sw(t*.18+i/6,1);A(g,1-s,function(){ci(g,L+ew+6+s*70,T+30+i*((b-T-50)/5),4.5,C.warm)})}
  text(g,'Electrons',w/2-10,12,C.accent,'center');text(g,'Zinc ions dissolve',L+ew+10,T+12,C.warm);text(g,'The more eager metal corrodes and the steel is spared',w/2,H-3,C.muted,'center');
},'A galvanic cell: zinc corrodes in place of the steel it is connected to');

/* ================= computing ================= */
R('relay',190,function(g,w,H,t,C){
  var on=sw(t,4)>.5,cx=w*.24,cy=H*.56,i;rr(g,cx-12,cy-34,24,68,3,C.muted);for(i=0;i<7;i++)ln(g,[[cx-18,cy-28+i*9],[cx+18,cy-24+i*9]],on?C.warm:C.ink,3);
  text(g,on?'Coil on':'Coil off',cx,H-22,on?C.warm:C.muted,'center',FB);
  var px=w*.44,py=cy-44,ang=on?0:-.32;ln(g,[[px,py],[px+90*cos(ang),py+90*sin(ang)]],C.ink,5);ci(g,px,py,5,C.ink);rr(g,px+84,py+2,14,8,2,C.accent);
  ln(g,[[px+91,py+10],[px+91,py+50],[w-40,py+50]],C.line,3);ln(g,[[px,py],[px,py+70],[w-40,py+70]],C.line,3);A(g,on?1:.2,function(){ci(g,w-28,py+60,15,C.warm)});
  text(g,'A small current in the coil pulls a contact shut, switching a separate circuit',w/2,H-5,C.muted,'center');
},'A relay: an electromagnet pulls a contact closed and a lamp lights');
R('triode',200,function(g,w,H,t,C){
  var neg=sw(t,7)>.5,x0=w*.2,x1=w*.8,gx=w*.46,T=28,b=H-44,i;rr(g,x0-22,T-12,x1-x0+44,b-T+24,26,C.paper,C.line,2);
  rr(g,x0-5,T,10,b-T,3,C.bad);rr(g,x1-5,T,10,b-T,3,C.ink);for(i=0;i<7;i++)ci(g,gx,T+6+i*(b-T-12)/6,3.5,neg?C.bad:C.muted);
  for(i=0;i<16;i++){var s=sw(t*.5+rn(i),1),y=T+8+rn(i+3)*(b-T-16),x;if(neg){x=x0+8+(gx-x0-22)*sin(PI*s)}else x=x0+8+s*(x1-x0-16);ci(g,x,y,2.8,C.accent)}
  text(g,'Hot cathode',x0,b+28,C.bad,'center');text(g,'Grid',gx,b+28,neg?C.bad:C.muted,'center');text(g,'Plate',x1,b+28,C.ink,'center');
  text(g,neg?'Grid negative: electrons turned back. Off.':'Grid neutral: electrons cross the vacuum. On.',w/2,12,C.ink,'center',FB);
},'A triode vacuum tube: a small voltage on the grid switches the electron flow on and off');
R('inverter',204,function(g,w,H,t,C){
  var inp=sw(t,5)>.5,cx=w*.46,T=28,b=H-42,m=(T+b)/2;
  ln(g,[[cx,T],[cx,b]],C.line,3);text(g,'Supply (1)',cx,T-10,C.ink,'center');text(g,'Ground (0)',cx,b+16,C.ink,'center');
  [[m-34,'P type',!inp],[m+34,'N type',inp]].forEach(function(d,i){rr(g,cx-14,d[0]-16,28,32,5,d[2]?C.accent:C.paper,C.ink,2);text(g,d[1],cx+22,d[0]-6,C.ink);text(g,d[2]?'on':'off',cx+22,d[0]+10,d[2]?C.accent:C.muted);ln(g,[[cx-52,d[0]],[cx-16,d[0]]],inp?C.warm:C.line,3)});
  ln(g,[[cx-52,m-34],[cx-52,m+34]],inp?C.warm:C.line,3);ln(g,[[20,m],[cx-52,m]],inp?C.warm:C.line,3);ln(g,[[cx,m],[w-20,m]],!inp?C.warm:C.line,3);
  var path=inp?[[w-20,m],[cx,m],[cx,b]]:[[cx,T],[cx,m],[w-20,m]],q=along(path,t*.6);ci(g,q[0],q[1],4,C.warm);
  text(g,'In: '+(inp?1:0),20,m-10,C.ink,'left',FB);text(g,'Out: '+(inp?0:1),w-20,m-10,C.ink,'right',FB);text(g,'One of the pair is always off, so almost no current flows at rest',w/2,H-4,C.muted,'center');
},'A CMOS inverter: the two transistors take turns connecting the output to supply or to ground');
R('mux',190,function(g,w,H,t,C){
  var sel=floor(t/1.4)%4,x0=w*.28,x1=w*.62,T=18,b=H-52,i;g.fillStyle=C.paper;g.strokeStyle=C.ink;g.lineWidth=2;g.beginPath();g.moveTo(x0,T);g.lineTo(x1,T+22);g.lineTo(x1,b-22);g.lineTo(x0,b);g.closePath();g.fill();g.stroke();
  for(i=0;i<4;i++){var y=T+14+i*(b-T-28)/3,on=i===sel;ln(g,[[20,y],[x0,y]],on?C.accent:C.line,on?4:2.5);text(g,'Input '+i,20,y-6,on?C.accent:C.muted);if(on){ln(g,[[x0,y],[x1,(T+b)/2]],C.accent,3);var q=along([[20,y],[x0,y],[x1,(T+b)/2],[w-16,(T+b)/2]],t*.9);ci(g,q[0],q[1],4.5,C.accent)}}
  ln(g,[[x1,(T+b)/2],[w-16,(T+b)/2]],C.accent,4);text(g,'Output',w-16,(T+b)/2-8,C.ink,'right');ln(g,[[(x0+x1)/2,b-10],[(x0+x1)/2,b+14]],C.warm,3);
  text(g,'Select = '+(sel>>1)+(sel&1),(x0+x1)/2,b+30,C.warm,'center',FB);text(g,'A multiplexer is a switch whose position is a number',w/2,H-4,C.muted,'center');
},'A four-input multiplexer: the select bits choose which input reaches the output');
R('dff',196,function(g,w,H,t,C){
  var L=54,N=8,cw=(w-L-10)/N,D=[0,1,1,0,1,0,0,1,1,0,1,1,0,0,1,0],rows=[30,84,138],hi=18,s=sw(t,8)*N,i,p;
  var lvl=function(name,u){var h=floor(u*2);if(name===0)return h%2;if(name===1)return D[min(15,floor(u*2+.6))];var k=floor(u+.5);return k<1?0:D[min(15,floor((k-.5)*2+.6))]};
  ['Clock','Data in','Stored'].forEach(function(nm,r){p=[];for(i=0;i<=200;i++){var u=N*i/200;if(u>s&&r===2)break;p.push([L+u*cw,rows[r]+(lvl(r,u)?0:hi)])}ln(g,p,r===2?C.accent:r?C.ink:C.muted,2.4);text(g,nm,6,rows[r]+13,r===2?C.accent:C.ink)});
  for(i=0;i<N;i++){var x=L+(i+.5)*cw;ln(g,[[x,rows[0]-6],[x,rows[2]+hi+6]],C.line,1,[2,4]);if(s>i+.5)ci(g,x,rows[2]+(lvl(2,i+.51)?0:hi),3.5,C.accent)}
  ln(g,[[L+s*cw,20],[L+s*cw,rows[2]+hi+8]],C.bad,1.5);text(g,'The stored bit changes only on a rising clock edge, and holds in between',w/2,H-5,C.muted,'center');
},'A D flip-flop timing diagram: the output copies the input only at each rising clock edge');
R('fsm',196,function(g,w,H,t,C){
  var k=floor(t/1.6)%3,cx=w*.36,cy=H/2-6,Rr=min(58,H*.32),cols=[C.good||'#3FA66B',C.warm,C.bad],nm=['Green','Yellow','Red'],i;
  for(i=0;i<3;i++){var a=-PI/2+i*TAU/3,b=-PI/2+(i+1)*TAU/3,x=cx+Rr*cos(a),y=cy+Rr*sin(a);g.strokeStyle=i===k?C.ink:C.line;g.lineWidth=2;g.beginPath();g.arc(cx,cy,Rr,a+.45,b-.45);g.stroke();arrow(g,cx+Rr*cos(b-.55),cy+Rr*sin(b-.55),cx+Rr*cos(b-.45),cy+Rr*sin(b-.45),i===k?C.ink:C.line,2);
    ci(g,x,y,22,i===k?cols[i]:C.paper,C.ink,2);text(g,nm[i],x,y+4,i===k?'#fff':C.muted,'center')}
  var lx=w*.78;rr(g,lx-17,cy-50,34,100,8,C.ink);for(i=0;i<3;i++)A(g,(2-i)===k?1:.18,function(){ci(g,lx,cy-32+i*32,11,cols[2-i])});
  text(g,'State + input \u2192 next state. That rule is the whole machine.',w/2,H-5,C.muted,'center');
},'A finite state machine: a traffic light stepping through its three states');
R('memgrid',196,function(g,w,H,t,C){
  var k=floor(t/1.2)%16,r=k>>2,c=k&3,x0=w*.3,y0=30,cs=min(30,(H-80)/4),i,j;
  for(i=0;i<4;i++){ln(g,[[x0-26,y0+i*cs+cs/2],[x0+4*cs,y0+i*cs+cs/2]],i===r?C.accent:C.line,i===r?3:1.5);ln(g,[[x0+i*cs+cs/2,y0-16],[x0+i*cs+cs/2,y0+4*cs]],i===c?C.warm:C.line,i===c?3:1.5)}
  for(i=0;i<4;i++)for(j=0;j<4;j++)rr(g,x0+j*cs+5,y0+i*cs+5,cs-10,cs-10,4,i===r&&j===c?C.ink:C.paper,C.line,1.5);
  text(g,'Row line',x0-30,y0+r*cs+cs/2+4,C.accent,'right');text(g,'Column line',x0+2*cs,y0-22,C.warm,'center');
  var tx=x0+4*cs+18;text(g,'Address',tx,y0+20,C.muted);text(g,(r>>1)+''+(r&1)+' '+(c>>1)+(c&1),tx,y0+46,C.ink,'left',BIG);text(g,'= cell '+k,tx,y0+66,C.muted);
  text(g,'Half the address picks the row, half the column. One cell answers.',w/2,H-5,C.muted,'center');
},'A memory array: row and column lines select one cell for each address');
R('pipe5',204,function(g,w,H,t,C){
  var st=['Fetch','Decode','Execute','Memory','Write'],cw=(w-12)/5,tick=floor(t/1.1),ph=ss(.6,1,(t/1.1)%1),cols=[C.accent,C.warm,C.ink,C.muted,C.bad],i;
  st.forEach(function(s,i){rr(g,6+i*cw+2,34,cw-4,H-92,6,C.paper,C.line,1.5);text(g,s,6+i*cw+cw/2,26,C.ink,'center')});
  for(i=0;i<6;i++){var pos=i+ph-1,id=tick-i;if(pos<-.5||pos>4.6)continue;var x=6+pos*cw+cw/2;A(g,min(1,pos+1,5-pos),function(){rr(g,x-cw/2+8,56+0,cw-16,34,6,cols[((id%5)+5)%5]);text(g,'I'+(((id%9)+9)%9+1),x,78,'#fff','center',FB)})}
  text(g,'Five instructions in flight at once, each at a different stage',w/2,H-26,C.ink,'center');text(g,'One finishes every clock tick instead of every five',w/2,H-8,C.muted,'center');
},'A five-stage pipeline with instructions moving through one stage per clock tick');
R('raster',196,function(g,w,H,t,C){
  var n=12,cs=min((H-46)/n,(w*.62)/n),x0=14,y0=8,tr=[[1.2,10.6],[6.2,1],[11,8.2]],s=sw(t,8),lim=floor(min(1,s*1.25)*n*n),i,j;
  var inside=function(px,py){var d=function(a,b){return (px-b[0])*(a[1]-b[1])-(a[0]-b[0])*(py-b[1])},d1=d(tr[0],tr[1]),d2=d(tr[1],tr[2]),d3=d(tr[2],tr[0]);return !((d1<0||d2<0||d3<0)&&(d1>0||d2>0||d3>0))};
  for(i=0;i<n;i++)for(j=0;j<n;j++){var done=i*n+j<lim,hit=inside(j+.5,i+.5);rr(g,x0+j*cs,y0+i*cs,cs-1,cs-1,1,done&&hit?C.accent:C.paper,C.line,.8)}
  ln(g,tr.concat([tr[0]]).map(function(q){return [x0+q[0]*cs,y0+q[1]*cs]}),C.ink,2);
  var tx=x0+n*cs+14;text(g,'For every pixel:',tx,40,C.ink);text(g,'is its center inside',tx,58,C.ink);text(g,'the triangle?',tx,76,C.ink);text(g,'Millions of identical',tx,110,C.muted);text(g,'small questions,',tx,126,C.muted);text(g,'asked in parallel.',tx,142,C.muted);
  text(g,'Rasterizing: turning geometry into pixels',w/2,H-6,C.muted,'center');
},'Rasterization: testing each pixel to see whether it falls inside a triangle');

/* ================= seamanship ================= */
function boat(g,x,y,h,col,s){g.save();g.translate(x,y);g.rotate(h);s=s||1;g.fillStyle=col;g.beginPath();g.moveTo(0,-17*s);g.quadraticCurveTo(9*s,-5*s,7*s,14*s);g.lineTo(-7*s,14*s);g.quadraticCurveTo(-9*s,-5*s,0,-17*s);g.fill();g.restore()}
R('colreg',204,function(g,w,H,t,C,o){
  var s=sw(t,7),m=o.s||'head',cx=w/2,a,b,lab;
  if(m==='head'){var off=44*sin(PI*ss(.1,.9,s));a=[cx+off*.5,H-30-s*(H-60),.5*cos(PI*ss(.1,.9,s))*(s<.5?1:1)*sin(PI*s)];b=[cx-off*.5,30+s*(H-60),PI+.5*sin(PI*s)*cos(PI*ss(.1,.9,s))];lab='Head-on: both turn to starboard and pass port to port';boat(g,a[0],a[1],a[2],C.accent);boat(g,b[0],b[1],b[2],C.warm)}
  else if(m==='cross'){var bx=w-30-s*(w-60),by=H*.38;boat(g,bx,by,-PI/2,C.warm);var u=s,gx=cx-10+70*ss(.15,.6,u)-0*u,gy=H-26-(H*.62)*ss(0,1,u)*.9,hd=.9*sin(PI*ss(.1,.75,u));boat(g,gx,gy,hd,C.accent);
    text(g,'Stand-on: holds course and speed',w-10,by-24,C.warm,'right');text(g,'Give-way: has her to starboard',10,H-42,C.accent);lab='Crossing: turn to starboard and pass astern of her'}
  else{boat(g,cx-14,H-60-s*40,0,C.warm);var ox=cx-14+38*ss(0,.35,s),oy=H-22-s*(H-40);boat(g,ox,oy,.5*sin(PI*ss(0,.4,s))-.5*sin(PI*ss(.6,1,s))*0,C.accent);text(g,'Overtaken: stand-on',cx-40,H-60-s*40,C.warm,'right');text(g,'Overtaking: keeps clear',cx+50,oy,C.accent);lab='Overtaking: the faster vessel keeps clear until past and clear'}
  text(g,lab,cx,H-5,C.ink,'center');
},'Two vessels meeting, and how each one must act');
function shp(g,k,x,y,C){g.fillStyle=C.ink;g.beginPath();if(k==='b')g.arc(x,y,8,0,TAU);if(k==='d'){g.moveTo(x,y-10);g.lineTo(x+8,y);g.lineTo(x,y+10);g.lineTo(x-8,y)}if(k==='u'){g.moveTo(x,y-9);g.lineTo(x+9,y+8);g.lineTo(x-9,y+8)}if(k==='n'){g.moveTo(x,y+9);g.lineTo(x+9,y-8);g.lineTo(x-9,y-8)}if(k==='c')g.rect(x-6,y-10,12,20);g.fill()}
R('dayshapes',250,function(g,w,H,t,C){
  var S=[['b','At anchor'],['bb','Not under command'],['bbb','Aground'],['bdb','Restricted in ability to maneuver'],['c','Constrained by draft'],['n','Sailing, with engine running'],['nu','Fishing'],['d','Tow over 200 m']],k=floor(t/1.8)%8,cw=w/4;
  S.forEach(function(d,i){var cx=cw*(i%4)+cw/2,y0=i<4?14:132,n=d[0].length,on=i===k;if(on)rr(g,cx-cw/2+3,y0-8,cw-6,112,8,C.paper,C.accent,2);
    for(var j=0;j<n;j++)shp(g,d[0][j],cx,y0+12+j*22+(3-n)*11,C);wt(g,d[1],cx,y0+88,cw-10,on?C.ink:C.muted)});
},'The main day shapes and what each tells you about a vessel');
R('norths',200,function(g,w,H,t,C){
  var cx=w*.3,cy=H/2+4,Rr=min(66,H*.36),va=-12*PI/180,de=(5+2*sin(t*.7))*PI/180,i;ci(g,cx,cy,Rr,C.paper,C.line,2);for(i=0;i<36;i++){var a=i*TAU/36;ln(g,[[cx+(Rr-(i%9?5:11))*sin(a),cy-(Rr-(i%9?5:11))*cos(a)],[cx+Rr*sin(a),cy-Rr*cos(a)]],C.muted,1)}
  [[0,C.ink,'True'],[va,C.accent,'Magnetic'],[va+de,C.warm,'Compass']].forEach(function(d,i){arrow(g,cx,cy,cx+(Rr+10)*sin(d[0]),cy-(Rr+10)*cos(d[0]),d[1],2.6)});
  var tx=w*.62;text(g,'True north',tx,cy-44,C.ink,'left',FB);text(g,'the chart',tx,cy-30,C.muted);text(g,'Magnetic north',tx,cy-6,C.accent,'left',FB);text(g,'variation (place)',tx,cy+8,C.muted);text(g,'Compass north',tx,cy+32,C.warm,'left',FB);text(g,'deviation (boat)',tx,cy+46,C.muted);
},'True, magnetic and compass north, separated by variation and deviation');
R('setdrift',200,function(g,w,H,t,C){
  var A0=[30,H-44],hd=[w*.62,48],cur=[w*.22,34],E=[hd[0]+cur[0]*.7,hd[1]+cur[1]],s=sw(t,7),bx=A0[0]+(E[0]-A0[0])*s,by=A0[1]+(E[1]-A0[1])*s,ha=Math.atan2(hd[0]-A0[0],-(hd[1]-A0[1]));
  arrow(g,A0[0],A0[1],hd[0],hd[1],C.accent,2.2);arrow(g,hd[0],hd[1],E[0],E[1],C.warm,2.2);ln(g,[A0,E],C.ink,2,[6,5]);ci(g,A0[0],A0[1],4,C.ink);boat(g,bx,by,ha,C.ink,.8);
  text(g,'Course steered',(A0[0]+hd[0])/2-16,(A0[1]+hd[1])/2-10,C.accent,'right');text(g,'Current: set and drift',hd[0]+6,hd[1]-8,C.warm);text(g,'Track made good',(A0[0]+E[0])/2+14,(A0[1]+E[1])/2+18,C.ink);
  text(g,'She points one way and travels another',w/2,H-6,C.muted,'center');
},'A boat steering one course while a current carries it along a different track');
R('twelfths',200,function(g,w,H,t,C){
  var tw=[1,2,3,3,2,1],L=28,b=H-40,bw=(w*.6-L)/6,hr=sw(t,9)*6,cum=0,i,done=0;
  for(i=0;i<6;i++){var f=max(0,min(1,hr-i));rr(g,L+i*bw+3,b-tw[i]*26,bw-6,tw[i]*26,4,C.line);rr(g,L+i*bw+3,b-tw[i]*26*f,bw-6,tw[i]*26*f,4,C.accent);text(g,tw[i]+'/12',L+i*bw+bw/2,b-tw[i]*26-6,C.ink,'center');text(g,'h'+(i+1),L+i*bw+bw/2,b+15,C.muted,'center');done+=tw[i]*f}
  var gx=w*.74,gh=b-20;rr(g,gx,20,40,gh,4,C.paper,C.ink,2);rr(g,gx+2,20+gh*(1-done/12),36,gh*done/12-1,2,C.accent);text(g,Math.round(done/12*100)+'%',gx+48,24+gh*(1-done/12),C.ink);text(g,'of range',gx+48,40+gh*(1-done/12),C.muted);
  text(g,'Slow at the ends, fastest in the middle two hours',w/2,H-5,C.muted,'center');
},'The rule of twelfths: how much of the tidal range comes in during each of the six hours');
R('tidemoon',200,function(g,w,H,t,C){
  var cx=w*.42,cy=H/2-8,a=t*.5,al=abs(cos(a)),big=14+10*al,Rm=min(74,H*.38);
  text(g,'Sun \u2192',8,cy+4,C.warm);arrow(g,58,cy,84,cy,C.warm,2);
  g.save();g.translate(cx,cy);g.rotate(a);A(g,.5,function(){g.fillStyle=C.accent;g.beginPath();g.ellipse(0,0,24+big*.6,24,0,0,TAU);g.fill()});g.restore();
  A(g,.3,function(){g.fillStyle=C.accent;g.beginPath();g.ellipse(cx,cy,24+7,24,0,0,TAU);g.fill()});ci(g,cx,cy,20,C.ink);ci(g,cx+Rm*cos(a),cy+Rm*sin(a),7,C.muted);
  var tx=w*.72;text(g,al>.8?'Spring tide':al<.35?'Neap tide':'',tx,cy-12,C.ink,'left',FB);text(g,al>.8?'Sun and Moon in line:':al<.35?'At right angles:':'',tx,cy+6,C.muted);text(g,al>.8?'their bulges add':al<.35?'they partly cancel':'',tx,cy+22,C.muted);
  text(g,'Two bulges, so two high waters a day',w/2,H-5,C.muted,'center');
},'The Moon circling the Earth: tides are largest when it lines up with the Sun');
R('heel',200,function(g,w,H,t,C){
  var th=.42*pp(t,6),cx=w*.5,wl=H*.56,hw=64,dp=44;A(g,.18,function(){rr(g,0,wl,w,H-wl-22,0,C.accent)});ln(g,[[0,wl],[w,wl]],C.accent,1.5);
  g.save();g.translate(cx,wl);g.rotate(th);g.fillStyle=C.paper;g.strokeStyle=C.ink;g.lineWidth=2.5;g.beginPath();g.moveTo(-hw,-30);g.lineTo(-hw,dp*.4);g.quadraticCurveTo(-hw*.6,dp,0,dp);g.quadraticCurveTo(hw*.6,dp,hw,dp*.4);g.lineTo(hw,-30);g.closePath();g.fill();g.stroke();ln(g,[[0,-44],[0,dp]],C.line,1,[3,4]);ci(g,0,-4,4.5,C.bad);text(g,'G',-14,0,C.bad);g.restore();
  var gx=cx+4*sin(th),gy=wl-4*cos(th),bx=cx+th*92,byy=wl+22;ci(g,bx,byy,4.5,C.accent);text(g,'B',bx+8,byy+12,C.accent);arrow(g,gx,gy,gx,gy+46,C.bad,2.5);arrow(g,bx,byy,bx,byy-56,C.accent,2.5);
  if(th>.06){ln(g,[[gx,gy],[bx,gy]],C.ink,3)}
  text(g,'Weight, down through G',8,18,C.bad);text(g,'Buoyancy, up through B',w-8,18,C.accent,'right');text(g,th>.06?'Black bar: the righting arm':'Upright: the two forces line up',w/2,36,C.ink,'center');
  text(g,'The offset between the two forces twists her upright',w/2,H-5,C.muted,'center');
},'A hull heeling: the center of buoyancy shifts toward the low side and creates a righting arm');
R('pivot',196,function(g,w,H,t,C){
  var a=-1.2+sw(t,8)*2.2,Rr=H*.9,ox=w*.5,oy=H*1.12,px=ox+Rr*sin(a),py=oy-Rr*cos(a),L=70,i;
  for(i=0;i<24;i++){var b=-1.2+2.2*i/24;if(b<a){ci(g,ox+(Rr+13)*sin(b-.18),oy-(Rr+13)*cos(b-.18),1.8,C.warm);ci(g,ox+(Rr-1)*sin(b+.1),oy-(Rr-1)*cos(b+.1),1.8,C.accent)}}
  g.save();g.translate(px,py);g.rotate(a+PI/2+.22);g.fillStyle=C.ink;g.beginPath();g.moveTo(0,-L*.33);g.quadraticCurveTo(12,-L*.1,10,L*.67);g.lineTo(-10,L*.67);g.quadraticCurveTo(-12,-L*.1,0,-L*.33);g.fill();ci(g,0,0,5,C.bad);g.restore();
  text(g,'Red: the pivot point, a third back from the bow',w/2,H*.56,C.bad,'center');text(g,'Blue: bow path',w/2,H*.56+18,C.accent,'center');text(g,'Gold: stern path, swinging wide',w/2,H*.56+36,C.warm,'center');text(g,'A ship steers from the stern. Watch what the stern will hit.',w/2,H-5,C.muted,'center');
},'A ship turning about a pivot point near the bow while its stern swings wide');
R('catenary',180,function(g,w,H,t,C){
  var p=pp(t,5),wl=H*.4,x0=w*.2,x1=w*.78,sag=50*(1-p*.85);A(g,.16,function(){rr(g,0,wl,w,H-wl-22,0,C.accent)});ln(g,[[0,wl],[w,wl]],C.accent,1.5);
  rr(g,x0-44,wl-16,44,20,4,C.ink);rr(g,x0-34,wl-30,18,14,2,C.ink);rr(g,x1,wl-18,w-x1-10,24,4,C.muted);
  fx(g,function(x){var u=(x-x0)/(x1-x0);return wl-4+sag*4*u*(1-u)},x0,x1,C.warm,2.8);
  text(g,p>.75?'Surge: the line lifts and absorbs the shock':'Slack: the weight of the line sags it deep',w/2,18,C.ink,'center');text(g,'The sag is the shock absorber. A bar-tight towline has none left.',w/2,H-5,C.muted,'center');
},'A towline sagging in a catenary and lifting as the load surges');
R('float',196,function(g,w,H,t,C){
  var d=.15+.8*pp(t,9),wl=H*.4,cx=w*.3,S=72,top=wl-S*(1-d);A(g,.18,function(){rr(g,0,wl,w,H-wl-22,0,C.accent)});ln(g,[[0,wl],[w,wl]],C.accent,1.5);
  rr(g,cx-S/2,top,S,S,4,C.warm);A(g,.35,function(){rr(g,cx-S/2,wl,S,S*d,0,C.accent)});arrow(g,cx-14,top+S/2,cx-14,top+S/2+30+30*d,C.bad,2.5);arrow(g,cx+14,top+S,cx+14,top+S-30-30*d,C.accent,2.5);
  var tx=w*.6;text(g,'Block density',tx,36,C.muted);text(g,d.toFixed(2)+' \u00D7 water',tx,58,C.ink,'left',FB);text(g,'Fraction under water',tx,92,C.muted);text(g,Math.round(d*100)+'%',tx,118,C.accent,'left',BIG);
  text(g,'It sinks until the water pushed aside weighs as much as it does',w/2,H-5,C.muted,'center');
},'A floating block: the fraction submerged equals its density relative to water');
R('orbwave',190,function(g,w,H,t,C){
  var wl=44,k=TAU/(w*.6),om=2.4,amp=13,surf=function(x){return wl-amp*cos(k*x-om*t)},i,j;
  A(g,.16,function(){g.fillStyle=C.accent;g.beginPath();g.moveTo(0,H-24);for(i=0;i<=40;i++)g.lineTo(w*i/40,surf(w*i/40));g.lineTo(w,H-24);g.fill()});fx(g,surf,0,w,C.accent,2.5);
  for(i=0;i<5;i++)for(j=0;j<4;j++){var x0=w*(i+.5)/5,y0=wl+j*28,r=amp*exp(-j*.55),ph=k*x0-om*t;ci(g,x0,y0,r,null,C.line,1);ci(g,x0+r*sin(ph),y0-r*cos(ph),3.2,j?C.muted:C.ink)}
  arrow(g,w*.3,16,w*.7,16,C.ink,2);text(g,'The wave travels',w*.72,20,C.ink);text(g,'The water only circles in place, less and less with depth',w/2,H-5,C.muted,'center');
},'Water particles under a passing wave move in circles that shrink with depth');

/* ================= statistics and quality ================= */
R('cpk',204,function(g,w,H,t,C){
  var S=[[0,.9,'Capable and centered'],[0,1.75,'Too much spread: parts fall outside'],[1.5,.9,'Narrow, but off-center']],k=floor(sw(t,12)*3),f=ss(0,.3,sw(t,4)),pv=S[(k+2)%3],d=S[k],mu=pv[0]+(d[0]-pv[0])*f,sg=pv[1]+(d[1]-pv[1])*f,b=H-52,X=function(z){return w/2+z*w/13},Y=function(v){return b-v*(b-34)/1.15},i;
  A(g,.12,function(){rr(g,X(-3.6),20,X(3.6)-X(-3.6),b-20,0,C.accent)});[-3.6,3.6].forEach(function(z,i){ln(g,[[X(z),14],[X(z),b]],C.ink,2,[5,4]);text(g,i?'Upper limit':'Lower limit',X(z),12,C.ink,i?'right':'left')});
  g.fillStyle=C.bad;[[-6.4,-3.6],[3.6,6.4]].forEach(function(r){g.beginPath();g.moveTo(X(r[0]),b);for(i=0;i<=20;i++){var z=r[0]+(r[1]-r[0])*i/20;g.lineTo(X(z),Y(bellf((z-mu)/sg)/sg))}g.lineTo(X(r[1]),b);g.fill()});
  fx(g,function(x){var z=(x-w/2)/(w/13);return Y(bellf((z-mu)/sg)/sg)},6,w-6,C.accent,2.6);ln(g,[[6,b],[w-6,b]],C.ink,1.2);
  var cp=7.2/(6*sg),cpk=min(3.6-mu,mu+3.6)/(3*sg);text(g,d[2],w/2,H-28,C.ink,'center',FB);text(g,'Cp = '+cp.toFixed(2)+'     Cpk = '+cpk.toFixed(2),w/2,H-8,cpk<1?C.bad:C.muted,'center');
},'A process distribution against its specification limits, with Cp and Cpk for three cases');
R('cchart',200,function(g,w,H,t,C){
  var L=10,cy=H/2-8,s3=52,n=26,dx=(w-20)/(n-1),k=floor(sw(t,13)*(n+4)),p=[],i,val=function(i){var v=(rn(i*3+1)+rn(i*7+2)+rn(i*5+9)-1.5)*.9;if(i===15)v=1.25;if(i>=19)v+=.5+(i-19)*.06;return v};
  [[-1,'Lower control limit',C.bad],[0,'Mean',C.muted],[1,'Upper control limit',C.bad]].forEach(function(d){ln(g,[[L,cy-d[0]*s3],[w-L,cy-d[0]*s3]],d[2],1.5,d[0]?[6,4]:[]);text(g,d[1],w-L,cy-d[0]*s3-5,d[2],'right')});
  for(i=0;i<min(n,k);i++)p.push([L+i*dx,cy-val(i)*s3]);ln(g,p,C.accent,2);p.forEach(function(q,i){var out=abs(val(i))>1,run=i>=19;ci(g,q[0],q[1],out?6:4,out?C.bad:run?C.warm:C.accent)});
  text(g,k>15&&k<=20?'One point outside the limits: a special cause. Find it.':k>20?'A run all on one side: the process has shifted':'Scatter inside the limits is common-cause noise. Leave it alone.',w/2,H-6,C.ink,'center');
},'A control chart filling in: ordinary scatter, one point out of limits, then a sustained shift');
R('hyp',200,function(g,w,H,t,C){
  var b=H-46,sh=2.2+1.2*pp(t,8),X=function(z){return w*.24+z*w/9},Y=function(v){return b-v*(b-24)},cr=1.645,i;
  g.fillStyle=C.bad;g.beginPath();g.moveTo(X(cr),b);for(i=0;i<=20;i++){var z=cr+3*i/20;g.lineTo(X(z),Y(bellf(z)))}g.lineTo(X(cr+3),b);A(g,.75,function(){g.fill()});
  g.fillStyle=C.warm;g.beginPath();g.moveTo(X(sh-3.5),b);for(i=0;i<=30;i++){z=sh-3.5+(cr-sh+3.5)*i/30;g.lineTo(X(z),Y(bellf(z-sh)))}g.lineTo(X(cr),b);A(g,.55,function(){g.fill()});
  fx(g,function(x){return Y(bellf((x-w*.24)/(w/9)))},4,w-4,C.ink,2.2);fx(g,function(x){return Y(bellf((x-w*.24)/(w/9)-sh))},4,w-4,C.accent,2.2);ln(g,[[X(cr),16],[X(cr),b]],C.ink,1.5,[5,4]);ln(g,[[4,b],[w-4,b]],C.ink,1.2);
  text(g,'Nothing changed',X(0)+8,18,C.ink,'right');text(g,'A real change',X(sh)-8,18,C.accent);text(g,'False alarm (\u03B1)',X(cr)+6,b+16,C.bad);text(g,'Missed it (\u03B2)',X(cr)-6,b+16,C.warm,'right');
  text(g,'A bigger effect (or more data) shrinks the miss rate',w/2,H-5,C.muted,'center');
},'Two overlapping distributions showing the false-alarm and missed-detection regions of a hypothesis test');
R('fishbone',200,function(g,w,H,t,C){
  var cy=H/2-6,x0=14,x1=w-86,B=['People','Methods','Machines','Materials','Measurement','Environment'],k=floor(sw(t,9)*8);
  arrow(g,x0,cy,x1,cy,C.ink,3);rr(g,x1+4,cy-18,78,36,8,C.bad);wt(g,'The problem',x1+43,cy,70,'#fff');
  B.forEach(function(s,i){if(i>k)return;var up=i%2===0,bx=x0+30+floor(i/2)*(x1-x0-30)/3,ex=bx+(x1-x0)/3-26;ln(g,[[bx,cy+(up?-58:58)],[ex,cy]],C.accent,2.2);text(g,s,bx-4,cy+(up?-64:72),C.ink);ln(g,[[bx+(ex-bx)*.45,cy+(up?-32:32)],[bx+(ex-bx)*.45-24,cy+(up?-32:32)]],C.muted,1.5)});
  text(g,'Six places to look, so the loudest theory does not win by default',w/2,H-5,C.muted,'center');
},'A fishbone diagram: six families of possible causes feeding into one problem');
R('bottleneck',200,function(g,w,H,t,C){
  var rate=[6,5,2,6],cw=(w-20)/4,y=64,i,q=min(9,3+floor(sw(t,14)*8));
  rate.forEach(function(r,i){var x=10+i*cw+cw/2;rr(g,x-cw*.34,y-22,cw*.68,44,8,i===2?C.bad:C.paper,C.ink,1.5);text(g,r+'/min',x,y+5,i===2?'#fff':C.ink,'center',FB);if(i<3)arrow(g,x+cw*.36,y,x+cw*.62,y,C.muted,2)});
  for(i=0;i<q;i++)ci(g,10+2*cw+cw*.1-(i%3)*9,y+34+floor(i/3)*9,3.6,C.warm);
  for(i=0;i<3;i++){var s=sw(t*.35+i/3,1);ci(g,10+s*2*cw,y-34,3.6,C.accent);ci(g,10+2.5*cw+sw(t*.14+i/3,1)*1.5*cw,y-34,3.6,C.accent)}
  text(g,'Work piles up here',10+2*cw,y+78,C.warm,'center');text(g,'Line output: 2 per minute, whatever the other stations can do',w/2,H-24,C.ink,'center',FB);text(g,'An hour saved anywhere else is an hour of nothing',w/2,H-6,C.muted,'center');
},'A four-station line where the slowest station sets the output and work queues in front of it');
R('galton',214,function(g,w,H,t,C){
  var rows=7,N=90,cx=w/2,dx=min(24,(w-20)/(rows+2)),dy=15,y0=14,T=sw(t,16)*16,bins=[],i,r;for(i=0;i<=rows;i++)bins.push(0);
  for(r=0;r<rows;r++)for(i=0;i<=r;i++)ci(g,cx+(i-r/2)*dx,y0+r*dy,2.4,C.muted);
  for(i=0;i<N;i++){var born=i*.14,age=(T-born)/.9,pos=0,k;if(age<0)continue;var step=min(rows,floor(age*rows));for(k=0;k<step;k++)pos+=rn(i*13+k)>.5?1:0;
    if(age>=1){bins[pos]++}else{var fr=age*rows-step,nx=pos+(rn(i*13+step)>.5?1:0);ci(g,cx+((pos+(nx-pos)*fr)-(step+fr)/2)*dx,y0+(step+fr)*dy-6,3.2,C.accent)}}
  var b=H-26,top=y0+rows*dy+6;bins.forEach(function(n,i){var h=min(b-top,n*3.2);rr(g,cx+(i-rows/2)*dx-dx/2+2,b-h,dx-4,h,2,C.accent)});ln(g,[[cx-(rows/2+.6)*dx,b],[cx+(rows/2+.6)*dx,b]],C.ink,1.5);
  text(g,'Each ball makes seven coin-flip bounces. The pile is a bell curve.',w/2,H-6,C.muted,'center');
},'A Galton board: balls bouncing randomly left or right pile up into a bell curve');
R('scatter',204,function(g,w,H,t,C){
  var rs=[.95,.6,0,-.8],k=floor(sw(t,12)*4),f=ss(0,.35,sw(t,3)),r=rs[(k+3)%4]+(rs[k]-rs[(k+3)%4])*f,L=28,b=H-62,T=10,X=function(u){return L+(u+2.2)/4.4*(w-L-10)},Y=function(v){return b-(v+2.2)/4.4*(b-T)},i;
  ax(g,L,T,w-8,b,'','',C);for(i=0;i<44;i++){var x=(rn(i)+rn(i+50)+rn(i+90)-1.5)*2.2,e=(rn(i+7)+rn(i+33)+rn(i+71)-1.5)*2.2,y=r*x+sqrt(1-r*r)*e;ci(g,X(x),Y(y),3.4,C.accent)}
  ln(g,[[X(-2),Y(-2*r)],[X(2),Y(2*r)]],C.ink,2);text(g,'r = '+r.toFixed(2),w/2,H-28,C.ink,'center',BIG);
  text(g,abs(r)>.9?'Tight: x predicts y well':abs(r)>.5?'Loose: related, with plenty of scatter':'No straight-line relationship',w/2,H-8,C.muted,'center');
},'Scatter plots at four strengths of correlation, each with its best-fit line');

/* ================= finance ================= */
R('divers',200,function(g,w,H,t,C){
  var n=6,N=60,L=10,b=H-30,p=min(1,sw(t,9)*1.25),avg=[],i,k,series=[];
  for(k=0;k<n;k++){var v=0,s=[];for(i=0;i<N;i++){v+=(rn(k*100+i)-.47)*.22;s.push(v)}series.push(s)}
  for(i=0;i<N;i++){var m=0;for(k=0;k<n;k++)m+=series[k][i];avg.push(m/n)}
  var Y=function(v){return b-70-v*70},X=function(i){return L+i*(w-2*L)/(N-1)},lim=floor(p*(N-1));
  series.forEach(function(s){A(g,.45,function(){ln(g,s.slice(0,lim+1).map(function(v,i){return [X(i),Y(v)]}),C.muted,1.4)})});ln(g,avg.slice(0,lim+1).map(function(v,i){return [X(i),Y(v)]}),C.accent,3.2);
  text(g,'Six single stocks',L,16,C.muted);text(g,'All six held together',L+120,16,C.accent,'left',FB);text(g,'Their separate lurches partly cancel. The average ride is calmer.',w/2,H-6,C.muted,'center');
},'Six jagged individual stock paths and the much smoother path of holding all six');
R('book',204,function(g,w,H,t,C){
  var s=sw(t,6),eat=ss(.45,.7,s),cx=w/2,y0=30,rh=22,bid=[[100.0,.9],[99.9,.6],[99.8,.75],[99.7,.5],[99.6,.85]],ask=[[100.1,.5],[100.2,.7],[100.3,.55],[100.4,.9],[100.5,.65]],i;
  text(g,'Buyers (bids)',cx-10,16,C.accent,'right',FB);text(g,'Sellers (asks)',cx+10,16,C.warm,'left',FB);
  for(i=0;i<5;i++){var y=y0+i*rh,bw=bid[i][1]*(cx-70),aw=ask[i][1]*(cx-70)*(i===0?1-eat:1);rr(g,cx-52-bw,y,bw,rh-5,4,C.accent);text(g,bid[i][0].toFixed(2),cx-7,y+13,C.ink,'right');rr(g,cx+52,y,max(0,aw),rh-5,4,C.warm);text(g,ask[i][0].toFixed(2),cx+7,y+13,C.ink)}
  if(s>.2&&s<.7){arrow(g,w-14,y0+rh*5+16,cx+50,y0+10,C.bad,2);text(g,'Market buy order',w-14,y0+rh*5+32,C.bad,'right')}
  text(g,'Spread: 0.10',cx,y0+rh*5+16,C.ink,'center');text(g,'A market order takes the best price on offer and uses up that shelf',w/2,H-6,C.muted,'center');
},'An order book: buy offers below, sell offers above, and a market order consuming the best ask');
R('brackets',204,function(g,w,H,t,C){
  var inc=20+110*pp(t,10),B=[[0,40,.10],[40,90,.22],[90,140,.35]],L=12,W=w-24,y=58,tax=0,marg=.1;
  B.forEach(function(bk,i){var x=L+bk[0]/140*W,bw=(bk[1]-bk[0])/140*W,f=max(0,min(1,(inc-bk[0])/(bk[1]-bk[0])));rr(g,x+1,y,bw-2,44,5,C.paper,C.line,1.5);A(g,.35+.3*i,function(){rr(g,x+1,y,(bw-2)*f,44,5,C.accent)});
    text(g,Math.round(bk[2]*100)+'%',x+bw/2,y-8,C.ink,'center',FB);text(g,'on this slice',x+bw/2,y+62,C.muted,'center');tax+=f*(bk[1]-bk[0])*bk[2];if(f>0)marg=bk[2]});
  var ix=L+inc/140*W;ln(g,[[ix,y-4],[ix,y+48]],C.bad,2.5);text(g,'Income '+Math.round(inc)+'k',min(w-50,max(50,ix)),28,C.bad,'center');
  text(g,'Tax '+tax.toFixed(1)+'k    Marginal '+Math.round(marg*100)+'%    Effective '+Math.round(tax/inc*100)+'%',w/2,H-28,C.ink,'center',FB);text(g,'Illustrative rates. Only the dollars inside a bracket pay that bracket’s rate.',w/2,H-8,C.muted,'center');
},'Income filling tax brackets one slice at a time, with marginal and effective rates');

/* ================= ideas ================= */
R('cave',200,function(g,w,H,t,C){
  var b=H-30,fl=.8+.2*sin(t*13)+.1*sin(t*29),fx_=w*.86,i;rr(g,0,8,w*.12,b-8,0,C.muted);
  A(g,.25*fl,function(){ci(g,fx_,b-34,40,C.warm)});g.fillStyle=C.warm;g.beginPath();g.moveTo(fx_-12,b-18);g.quadraticCurveTo(fx_,b-58-10*fl,fx_+12,b-18);g.fill();
  rr(g,w*.58,b-44,w*.14,44,2,C.ink);
  for(i=0;i<2;i++){var px=w*.58+w*.14*sw(t*.12+i*.5,1),py=b-58;g.fillStyle=C.ink;g.beginPath();g.arc(px,py,7,0,TAU);g.fill();rr(g,px-1.5,py,3,16,0,C.ink);var sx=w*.12,k=(fx_-sx)/(fx_-px),sy=b-34-(b-34-py)*k;A(g,.5,function(){g.fillStyle=C.ink;g.beginPath();g.arc(sx+4,max(26,sy),7*k*.5,0,TAU);g.fill()})}
  for(i=0;i<3;i++){ci(g,w*.3+i*26,b-22,8,C.accent);rr(g,w*.3+i*26-7,b-14,14,14,3,C.accent)}ln(g,[[0,b],[w,b]],C.ink,2);
  text(g,'Shadows on the wall',w*.13+6,22,C.ink);text(g,'Prisoners',w*.3+26,b+16,C.accent,'center');text(g,'Puppets, then the fire',w*.74,b+16,C.muted,'center');
},'Plato’s cave: prisoners watch shadows cast on the wall by objects carried in front of a fire behind them');
R('trolley',200,function(g,w,H,t,C){
  var pull=sw(t,12)>.5,s=sw(t,6),y=H*.36,fk=w*.46,side=[[fk,y],[w*.7,y+58],[w-10,y+58]],main=[[10,y],[fk,y],[w-10,y]],path=pull?[[10,y],[fk,y],[w*.7,y+58],[w*.84,y+58]]:[[10,y],[fk,y],[w*.74,y]],q=along(path,min(.985,s*1.2)),i;
  ln(g,main,C.muted,4);ln(g,side,C.muted,4);ln(g,pull?[[fk-8,y],[fk+22,y+16]]:[[fk-8,y],[fk+24,y]],C.bad,5);
  for(i=0;i<5;i++)ci(g,w*.78+i*11,y-12,5,C.accent);ci(g,w*.88,y+46,5,C.warm);rr(g,q[0]-16,q[1]-22,32,18,4,C.ink);ci(g,q[0]-9,q[1]-2,4,C.ink);ci(g,q[0]+9,q[1]-2,4,C.ink);
  ln(g,[[fk-30,y+44],[fk-30+(pull?12:-12),y+22]],C.bad,4);ci(g,fk-30,y+44,5,C.ink);
  text(g,pull?'Pull the lever: one dies, by your act':'Do nothing: five die',w/2,H-28,C.ink,'center',FB);text(g,'Does it matter whether you cause a death or allow one?',w/2,H-8,C.muted,'center');
},'The trolley problem: a lever chooses between a track with five people and a track with one');
R('ship',196,function(g,w,H,t,C){
  var cols=9,rows=3,n=cols*rows,k=floor(min(1,sw(t,14)*1.2)*n),x0=w*.12,W=w*.76,y0=70,ph=20,i;
  ln(g,[[w/2,y0],[w/2,12]],C.ink,3);g.fillStyle=C.paper;g.strokeStyle=C.ink;g.lineWidth=1.5;g.beginPath();g.moveTo(w/2+4,16);g.lineTo(w/2+64,y0-12);g.lineTo(w/2+4,y0-12);g.closePath();g.fill();g.stroke();
  for(i=0;i<n;i++){var r=floor(i/cols),c=i%cols,ins=r*14,pw=(W-2*ins)/cols,order=floor(rn(i+3)*n*.999),isNew=((i*7+3)%n)<k;rr(g,x0+ins+c*pw+1,y0+r*ph,pw-2,ph-2,3,isNew?C.accent:C.warm)}
  text(g,'Planks replaced: '+k+' of '+n,w/2,H-28,C.ink,'center',FB);text(g,k>=n?'Not one original plank is left. Is it the same ship?':'One at a time, over years. At which plank did it stop being the ship?',w/2,H-8,C.muted,'center');
},'The ship of Theseus having its planks replaced one by one');
R('gantt',204,function(g,w,H,t,C){
  var T=[['Design',0,3,1],['Order parts',3,5,1],['Write code',3,3,0],['Assemble',8,2,1],['Test',10,2,1]],L=84,sc=(w-L-12)/12,s=sw(t,9)*12.6,rh=27;
  T.forEach(function(d,i){var y=14+i*rh,x=L+d[1]*sc,done=max(0,min(1,(s-d[1])/d[2]));text(g,d[0],L-8,y+13,C.ink,'right');rr(g,x,y,d[2]*sc,18,5,C.line);rr(g,x,y,d[2]*sc*done,18,5,d[3]?C.bad:C.accent);
    if(!d[3]){ln(g,[[x+d[2]*sc,y+9],[L+8*sc,y+9]],C.accent,1.5,[3,4]);text(g,'float',x+d[2]*sc+8,y+5,C.accent)}});
  var cx=L+min(12,s)*sc;ln(g,[[cx,8],[cx,14+5*rh]],C.ink,1.5);text(g,'Red: the critical path, 12 days. A slip there slips the finish.',w/2,H-22,C.bad,'center');text(g,'Blue has two days of float before it matters',w/2,H-5,C.muted,'center');
},'A project schedule with its critical path in red and a task with float in blue');
R('zopa',170,function(g,w,H,t,C){
  var y=72,L=20,Rx=w-20,sm=L+(Rx-L)*.34,bm=L+(Rx-L)*.74,p=sm+(bm-sm)*pp(t,6);ln(g,[[L,y],[Rx,y]],C.line,4);rr(g,sm,y-9,bm-sm,18,5,C.accent);
  ln(g,[[sm,y-26],[sm,y+26]],C.ink,2);ln(g,[[bm,y-26],[bm,y+26]],C.ink,2);text(g,'Seller walks away below',sm,y-34,C.ink,'center');text(g,'Buyer walks away above',bm,y+44,C.ink,'center');
  g.fillStyle=C.bad;g.beginPath();g.moveTo(p,y-10);g.lineTo(p-7,y-22);g.lineTo(p+7,y-22);g.fill();text(g,'Lower price',L,y+26,C.muted);text(g,'Higher',Rx,y-16,C.muted,'right');
  text(g,'Any deal inside the band beats no deal for both. The rest is how it is split.',w/2,H-6,C.muted,'center');
},'The zone of possible agreement between a seller’s minimum and a buyer’s maximum');
R('adopt',200,function(g,w,H,t,C){
  var b=H-56,X=function(z){return w/2+z*w/6.6},Y=function(v){return b-v*(b-16)},seg=[[-3.2,-2,'Innovators','2.5%'],[-2,-1,'Early adopters','13.5%'],[-1,0,'Early majority','34%'],[0,1,'Late majority','34%'],[1,3.2,'Laggards','16%']],k=floor(sw(t,10)*5),i;
  seg.forEach(function(s,j){A(g,j===k?.85:.22,function(){g.fillStyle=C.accent;g.beginPath();g.moveTo(X(s[0]),b);for(i=0;i<=16;i++){var z=s[0]+(s[1]-s[0])*i/16;g.lineTo(X(z),Y(bellf(z)))}g.lineTo(X(s[1]),b);g.fill()})});
  fx(g,function(x){return Y(bellf((x-w/2)/(w/6.6)))},4,w-4,C.ink,2);ln(g,[[4,b],[w-4,b]],C.ink,1.2);ln(g,[[X(-1),b+4],[X(-1),Y(.75)]],C.bad,2,[4,4]);text(g,'The chasm',X(-1),Y(.75)-6,C.bad,'center');
  text(g,seg[k][2]+': '+seg[k][3],w/2,H-28,C.ink,'center',FB);text(g,'Most efforts die between the enthusiasts and the pragmatic majority',w/2,H-8,C.muted,'center');
},'The adoption curve: five groups take up a change in turn, with a gap after the early adopters');
R('people',214,function(g,w,H,t,C){
  var cols=40,rows=25,k=floor(sw(t,12)*4),cs=min((w-8)/cols,(H-56)/rows),x0=(w-cols*cs)/2,i;
  for(i=0;i<1000;i++){var sick=i<10,fp=!sick&&((i*37+11)%1000)<50,pos=sick||fp,col=C.line,a=1;if(k>=1&&sick)col=C.bad;if(k>=2&&fp)col=C.warm;if(k===3&&!pos)a=.25;A(g,a,function(){ci(g,x0+(i%cols+.5)*cs,6+(floor(i/cols)+.5)*cs,cs*.36,col)})}
  text(g,['Each dot is 10 people: 10,000 in all','100 are sick (red). The test catches 99.','495 healthy people also test positive (gold)','594 positives, 99 real: about 1 in 6'][k],w/2,H-26,C.ink,'center',FB);
  text(g,'A rare disease means the false alarms outnumber the true ones',w/2,H-7,C.muted,'center');
},'Ten thousand people shown as dots: the few true positives are swamped by false positives from the healthy majority');
R('chess',204,function(g,w,H,t,C){
  var n=floor(min(1,sw(t,14)*1.15)*64),cs=min((H-24)/8,w*.5/8),x0=10,i;
  for(i=0;i<64;i++){var r=floor(i/8),c=i%8,f=i<n;rr(g,x0+c*cs,8+r*cs,cs-1,cs-1,2,f?C.accent:((r+c)%2?C.line:C.paper),C.line,.6);if(f)A(g,min(1,.15+i/64),function(){rr(g,x0+c*cs,8+r*cs,cs-1,cs-1,2,C.ink)})}
  var tx=x0+8*cs+14,v=n?Math.pow(2,n-1):0,nm=v<1e3?String(v):v<1e6?(v/1e3).toFixed(0)+' thousand':v<1e9?(v/1e6).toFixed(0)+' million':v<1e12?(v/1e9).toFixed(0)+' billion':v<1e15?(v/1e12).toFixed(0)+' trillion':v<1e18?(v/1e15).toFixed(0)+' quadrillion':(v/1e18).toFixed(1)+' quintillion';
  text(g,'Square '+max(1,n),tx,40,C.muted);text(g,'Grains on it',tx,74,C.muted);wt(g,nm,tx+(w-tx-8)/2,104,w-tx-10,C.ink,FB);text(g,'Half the board',tx,146,C.muted);text(g,'is only the start.',tx,162,C.muted);
},'Grains doubling across a chessboard: the count is modest for half the board and then explodes');
R('plane',200,function(g,w,H,t,C){
  var cx=w*.3,cy=H/2-10,k=sw(t,10),i,w0=w;w=w*.8;g.fillStyle=C.paper;g.strokeStyle=C.ink;g.lineWidth=2;
  g.beginPath();g.ellipse(cx,cy,w*.3,13,0,0,TAU);g.fill();g.stroke();g.beginPath();g.moveTo(cx-18,cy);g.lineTo(cx-4,cy-74);g.lineTo(cx+22,cy-74);g.lineTo(cx+20,cy);g.lineTo(cx+22,cy+74);g.lineTo(cx-4,cy+74);g.closePath();g.fill();g.stroke();
  g.beginPath();g.moveTo(cx+w*.24,cy);g.lineTo(cx+w*.29,cy-28);g.lineTo(cx+w*.31,cy-28);g.lineTo(cx+w*.3,cy+28);g.lineTo(cx+w*.29,cy+28);g.closePath();g.fill();g.stroke();
  for(i=0;i<46;i++){var z=i%3,x,y;if(z===0){x=cx-2+rn(i)*20;y=cy+(rn(i+9)>.5?1:-1)*(26+rn(i+4)*44)}else if(z===1){x=cx+30+rn(i)*w*.18;y=cy+(rn(i+2)-.5)*18}else{x=cx+w*.27+rn(i)*10;y=cy+(rn(i+6)-.5)*50}if(i/46<k*1.4)ci(g,x,y,3,C.bad)}
  if(k>.6){A(g,.25+.2*pp(t,1.4),function(){ci(g,cx-w*.24,cy,17,C.accent);ci(g,cx+4,cy-30,10,C.accent);ci(g,cx+4,cy+30,10,C.accent)})}
  w=w0;var tx=w*.66;text(g,'Red: damage on planes',tx-10,34,C.bad);text(g,'that came back',tx-10,50,C.bad);if(k>.6){text(g,'Blue: no holes here.',tx-10,88,C.accent);text(g,'Planes hit there',tx-10,104,C.ink);text(g,'never returned.',tx-10,120,C.ink)}
  text(g,'Armor the places with no holes',w/2,H-6,C.muted,'center');
},'Bullet-hole damage plotted on a returning bomber: the unmarked areas are where hits were fatal');
})();
