/* AEROSPACE, PART 2. Adds units to the aerospace track.
   GS.extend(trackId, units, insertAtIndex). Short helpers: GS.M (multiple choice), GS.N (number), GS.P (pairs). */
(function(){
var r=String.raw, M=GS.M, N=GS.N, P=GS.P;
GS.extend('aero',[
{name:'Wings in detail',lessons:[
 {id:'boundary',title:'Boundary layers',level:2,cards:[
  {h:'Air sticks to the skin',t:'Right at a surface, air is stopped dead relative to it. This is the **no-slip condition**. Speed climbs back to the free-stream value across a thin region called the **boundary layer**. Skin-friction drag is born there.'},
  {h:'Two kinds of layer',t:'**Laminar**: smooth sheets sliding over each other. Low friction, but fragile. **Turbulent**: chaotic mixing. More friction, but it carries fast outer air down to the wall, so it has more energy near the surface.'},
  {h:'Reynolds number decides',eq:r`Re_x = \frac{\rho V x}{\mu}`,defs:[[r`x`,'distance back from the leading edge'],[r`\mu`,'dynamic viscosity of air']],t:'On a smooth flat plate, the layer trips from laminar to turbulent near a Reynolds number of about 500,000.'},
  {h:'Separation',t:'Over the rear of a wing, pressure rises in the flow direction. That **adverse pressure gradient** slows the already-slow air near the wall until it stops and reverses. The flow leaves the surface. A turbulent layer resists this longer.'},
  {h:'Using turbulence on purpose',t:'Vortex generators, the small tabs on many wings, stir fast air into the boundary layer to keep it attached at high angles. Golf-ball dimples do the same job.'},
  {h:'How thin is it?',eq:r`\delta \approx \frac{5\,x}{\sqrt{Re_x}}`,defs:[[r`\delta`,'laminar boundary-layer thickness']],t:'One meter back at a Reynolds number of a million, a laminar layer is about 5 mm thick.'}
 ],qs:[
  M('Relative to the surface, the air speed exactly at the wall is…',['the free-stream speed','half the free-stream speed','zero','supersonic'],2,'No-slip: the fluid in contact with a surface moves with the surface.'),
  M('Which boundary layer has lower skin friction?',['Laminar','Turbulent','They are equal','Depends only on color'],0,'Laminar flow shears less at the wall. Its weakness is that it separates easily.'),
  M('Vortex generators work by…',['adding thrust','mixing fast air into the boundary layer to delay separation','making the wing lighter','cooling the skin'],1,'They trade a little friction drag for flow that stays attached at higher angles of attack.'),
  N(r`Estimate laminar thickness at $x = 1$ m when $Re_x = 10^6$.`,5,'mm',r`$\delta \approx 5(1)/\sqrt{10^6} = 0.005$ m.`,0.2)
 ]},
 {id:'planform',title:'Wing shape',level:2,cards:[
  {h:'Tip vortices',t:'High pressure under the wing leaks around the tip toward the low pressure on top. The result is a trailing vortex from each tip, a downward push on the air behind the wing, and **induced drag**.'},
  {h:'Aspect ratio',eq:r`AR = \frac{b^{2}}{S}`,defs:[[r`b`,'wingspan'],[r`S`,'wing area']],t:'Long, slender wings keep the tips far apart and waste less energy in vortices. The price is weight: a long wing is a long lever bending at its root.'},
  {h:'The ideal: an ellipse',t:'Induced drag is lowest when lift is spread along the span in an elliptical pattern. The Spitfire did it with an elliptical wing. Most designers get close with taper and twist, which are far easier to build.'},
  {h:'Sweep',eq:r`M_{\perp} = M\cos\Lambda`,defs:[[r`\Lambda`,'sweep angle of the wing'],[r`M_{\perp}`,'Mach number the wing section effectively sees']],t:'A swept wing responds mainly to the airflow component perpendicular to its leading edge. That delays shock waves, which is why every jet airliner has swept wings. The cost is less lift at low speed.'},
  {h:'Winglets',t:'A winglet works in the swirling flow at the tip and recovers some of its energy. The effect is similar to adding span, without the extra gate width or as much root bending.'}
 ],qs:[
  N('A wing has a 10 m span and 12.5 m² of area. What is its aspect ratio?',8,'',r`$AR = b^2/S = 100/12.5 = 8$.`,0.05),
  M('Why are jet airliner wings swept?',['To look fast','To delay shock-wave drag near Mach 1','To increase low-speed lift','To shorten the runway needed'],1,'Sweep lowers the Mach number the wing section effectively sees.'),
  N('An airliner cruises at Mach 0.85 with 30° of sweep. What Mach number does the wing effectively see?',0.74,'',r`$0.85\cos 30^\circ = 0.736$.`,0.01),
  M('Induced drag is lowest for which spanwise lift distribution?',['Rectangular','Triangular','Elliptical','All lift at the tips'],2,'An elliptical distribution gives uniform downwash, the most efficient case.')
 ]},
 {id:'highlift',title:'Flaps and slats',level:2,cards:[
  {h:'One wing, two jobs',t:'A wing sized for efficient cruise is too small to fly slowly enough for a reasonable runway. High-lift devices change the wing’s shape for takeoff and landing only.'},
  {h:'Stall speed',eq:r`V_s = \sqrt{\frac{2W}{\rho\, S\, C_{L,max}}}`,defs:[[r`W`,'weight'],[r`C_{L,max}`,'the highest lift coefficient the wing can reach']],t:r`To fly slower you raise $C_{L,max}$ or $S$. Flaps do both.`},
  {h:'Flaps',t:'Flaps hinge or slide down from the trailing edge. They add camber, and Fowler flaps also slide aft to add area. A plain wing tops out near a lift coefficient of 1.5. An airliner with everything deployed reaches 2.5 to 3.'},
  {h:'Slats',t:'Slats open a slot at the leading edge. High-energy air from below blows through the gap onto the upper surface and keeps the boundary layer attached, so the wing can reach a higher angle before stalling.'},
  {h:'The cost is drag',t:'On landing, drag is welcome: it allows a steep, slow approach. For takeoff, pilots use a partial setting that adds lift without too much drag.'}
 ],qs:[
  M('Flaps lower stall speed mainly by…',['reducing weight','raising the maximum lift coefficient','adding thrust','cooling the wing'],1,'More camber, and sometimes more area, lets the wing carry the same weight at a lower speed.'),
  N('Clean stall speed is 60 knots. Flaps double the maximum lift coefficient. What is the new stall speed?',42.4,'kt',r`Stall speed goes with $1/\sqrt{C_{L,max}}$: $60/\sqrt2 = 42.4$ kt.`,0.6),
  M('A leading-edge slat helps by…',['re-energizing the upper-surface boundary layer','blocking airflow','reducing wing area','moving the CG'],0,'The slot feeds fast air to the top surface so flow stays attached at higher angles.'),
  M('Why use only partial flaps for takeoff?',['Full flaps are illegal','Full flaps add too much drag for acceleration and climb','Partial flaps weigh less','Engines need the airflow'],1,'Takeoff wants lift without paying the full drag penalty.')
 ]},
 {id:'controls',title:'Controls and the three axes',level:1,cards:[
  {h:'Three axes, one point',t:'An airplane rotates about its center of gravity on three axes. **Roll** is about the nose-to-tail axis. **Pitch** is nose up or down. **Yaw** is nose left or right.'},
  {h:'Three surfaces',t:'**Ailerons** on the outer wings control roll. The **elevator** on the horizontal tail controls pitch. The **rudder** on the fin controls yaw.'},
  {h:'Airplanes turn by banking',t:'Roll the wings and the lift tilts with them. Its sideways part pulls the airplane around the turn. The rudder does not turn the airplane. It keeps the nose lined up with the flight path.'},
  {h:'Adverse yaw',t:'Roll to the left and the rising right wing makes more lift, so it also makes more induced drag. That drag swings the nose right, away from the turn. A touch of rudder cancels it.'},
  {h:'Trim and stability',t:'A trim tab holds the elevator where you want it so you can let go. The tail works like the feathers on an arrow: with the CG ahead of the **neutral point**, the airplane returns to its trimmed angle by itself.'}
 ],qs:[
  P('Match the control to what it does.',[['Ailerons','roll'],['Elevator','pitch'],['Rudder','yaw'],['Trim tab','holds a control force at zero']],'Three surfaces for three axes, and trim to relieve the pilot.'),
  M('What actually turns an airplane?',['The rudder pushing the tail','The horizontal component of lift in a bank','Engine torque','Aileron drag'],1,'Banking tilts the lift vector. Its horizontal part is the centripetal force.'),
  M('Adverse yaw is…',['yaw toward the turn from engine thrust','yaw away from the turn caused by extra drag on the rising wing','pitch up in a stall','roll caused by the rudder'],1,'The wing making more lift also makes more induced drag.'),
  M('For pitch stability, the center of gravity must be…',['behind the neutral point','ahead of the neutral point','on the wingtip','at the tail'],1,'The same weathervane logic as a rocket’s CG and CP.')
 ]}
]},
{name:'Engines',lessons:[
 {id:'props',title:'Propellers',level:2,cards:[
  {h:'A rotating wing',t:'Each propeller blade is a wing section. Spin it and its lift points forward. That forward lift is **thrust**.'},
  {h:'Why blades are twisted',t:'The tip travels much faster than the root. To keep every section at a good angle of attack, the blade angle is steep near the hub and shallow at the tip.'},
  {h:'Move a lot of air a little',eq:r`\eta_p = \frac{2}{1 + V_e / V_0}`,defs:[[r`\eta_p`,'propulsive efficiency'],[r`V_0`,'flight speed'],[r`V_e`,'speed of the air leaving the propeller']],t:'Thrust comes from speeding air up. It is more efficient to give a large mass of air a small push than a small mass a big one. That is the case for big, slow propellers.'},
  {h:'Changing gears',t:'A fixed-pitch propeller is a compromise, like a car stuck in one gear. A **constant-speed** propeller twists its blades in flight: fine pitch for takeoff, coarse pitch for cruise.'},
  {h:'The tip-speed wall',t:'When blade tips approach Mach 1, shock waves form. Noise soars and efficiency collapses. That limits diameter times rpm, and it is why propeller aircraft top out well below jet speeds.'},
  {h:'Reading a drone prop',t:'A “5045” propeller is 5.0 inches in diameter with 4.5 inches of **pitch**: the distance it would screw forward in one turn through something solid.'}
 ],qs:[
  M('Propeller blades are twisted because…',['it looks better','the tip moves faster than the root','it makes them lighter','it reduces rust'],1,'Twist keeps each section at a useful angle of attack despite the changing speed along the blade.'),
  N('A 2 m diameter propeller turns at 2,400 rpm. What is its tip speed from rotation alone?',251,'m/s',r`$\pi D n = \pi(2)(40\ \text{rev/s}) \approx 251$ m/s.`,3),
  M('For the same thrust, which is more efficient?',['A small mass of air, accelerated a lot','A large mass of air, accelerated a little','They are identical','Neither makes thrust'],1,'Wasted kinetic energy in the wake goes with the square of the added speed.'),
  N('A 4.5-inch-pitch prop turns at 20,000 rpm. What is its ideal pitch speed? (1 inch = 0.0254 m)',38.1,'m/s',r`$4.5 \times 0.0254 \times (20{,}000/60) = 38.1$ m/s.`,0.6)
 ]},
 {id:'jets',title:'Jet engines',level:2,cards:[
  {h:'Suck, squeeze, burn, blow',fig:{n:'jet'},t:'A jet engine runs the **Brayton cycle** as a continuous flow: draw air in, compress it, burn fuel in it at nearly constant pressure, and let it expand out the back.'},
  {h:'The turbine pays the compressor',t:'Hot gas leaving the combustor spins a turbine. The turbine’s only job in a pure turbojet is to drive the compressor through a shaft. Whatever energy is left becomes jet velocity.'},
  {h:'Thrust',eq:r`F = \dot{m}\,(v_e - v_0)`,defs:[[r`\dot{m}`,'air mass flow through the engine, kg/s'],[r`v_e`,'exhaust speed'],[r`v_0`,'flight speed']],t:'The engine is a machine for making air leave faster than it arrived.'},
  {h:'The turbofan',t:'Put a large fan on the front and let most of its air skip the core. **Bypass ratio** is bypass air divided by core air. Airliner engines run 9 to 12. They push a huge mass of air gently, which is efficient and quiet. Fighters use low bypass for small frontal area and high exhaust speed.'},
  {h:'Running hotter than the metal',t:'Efficiency rises with pressure ratio and turbine temperature. Modern turbine blades sit in gas several hundred degrees above their own melting point. They survive on internal cooling air, ceramic coatings and single-crystal alloys.'}
 ],qs:[
  N('An engine passes 100 kg/s of air, taking it from 200 m/s to 600 m/s. What is the thrust?',40,'kN',r`$F = 100 \times (600 - 200) = 40{,}000$ N.`,0.4),
  M('Bypass ratio is…',['fuel flow divided by air flow','air that goes around the core divided by air that goes through it','turbine speed divided by fan speed','thrust divided by weight'],1,'A ratio of 10 means ten kilograms bypass the core for each one that burns fuel.'),
  M('In a turbojet, the turbine’s job is to…',['make all the thrust','drive the compressor','cool the exhaust','ignite the fuel'],1,'It extracts just enough work to keep the compressor turning.'),
  M('Why is a high-bypass engine more fuel-efficient at airliner speeds?',['It burns hotter','It moves more air with a smaller speed increase','It has no compressor','It weighs nothing'],1,'Same logic as a big propeller: less energy thrown away in a fast wake.')
 ]},
 {id:'nozzles',title:'Nozzles and afterburners',level:3,cards:[
  {h:'Squeeze to speed up',t:'In subsonic flow, a narrowing duct speeds the gas up. Keep raising the pressure behind it and the speed at the narrowest point, the **throat**, climbs until it reaches Mach 1.'},
  {h:'Choked',t:r`At Mach 1 the throat is **choked**. Lowering the pressure downstream no longer pulls more mass through, because the news cannot travel upstream. For air, choking begins when throat pressure falls to 0.528 of the supply pressure.`},
  {h:'To go supersonic, widen',eq:r`\frac{dA}{A} = \left(M^{2} - 1\right)\frac{dV}{V}`,defs:[[r`A`,'duct area'],[r`V`,'flow speed']],t:'Above Mach 1 the rule flips: a *widening* duct speeds the flow up. So a supersonic nozzle converges to a throat and then diverges. This is the **de Laval nozzle**, the bell on every rocket.'},
  {h:'The afterburner',t:'Exhaust leaving the turbine still holds plenty of oxygen. Spray fuel into it and light it, and exhaust velocity jumps. Thrust rises by roughly half. Fuel flow rises three or four times.'},
  {h:'Why the nozzle opens',t:'Afterburning makes the gas hotter and less dense, so the same mass flow needs a bigger throat. That is why fighter nozzles are made of moving petals. The bright diamonds in the plume are shock waves: the exhaust pressure does not match the air outside.'}
 ],qs:[
  M('In a choked nozzle, the Mach number at the throat is…',['0.5','exactly 1','2','unlimited'],1,'Sonic at the throat is the definition of choked flow.'),
  M('Supersonic flow enters a widening duct. It…',['slows down','speeds up','stops','turns subsonic instantly'],1,'Above Mach 1, more area means more speed. The opposite of everyday intuition.'),
  M('An afterburner adds fuel…',['in the compressor','in the main combustor','downstream of the turbine','in the inlet'],2,'It reheats the exhaust after the turbine has taken its share.'),
  N('Supply pressure is 200 kPa. At what throat pressure does air choke?',105.6,'kPa',r`$0.528 \times 200 = 105.6$ kPa.`,1.5)
 ]}
]},
{name:'Performance',lessons:[
 {id:'loadfactor',title:'Turns and load factor',level:2,cards:[
  {h:'Lift has to do two jobs in a turn',fig:{n:'turn'},t:'Bank the wings and lift tilts. Its vertical part still has to hold up the weight. Its horizontal part pulls the airplane around the turn. So total lift must grow.'},
  {h:'Load factor',eq:r`n = \frac{L}{W} = \frac{1}{\cos\phi}`,defs:[[r`n`,'load factor, in g'],[r`\phi`,'bank angle']],t:'At 60° of bank in a level turn, lift is twice the weight. You and the wings both feel 2 g.'},
  {h:'Stall speed rises',eq:r`V_{s,turn} = V_s\sqrt{n}`,t:'At 2 g the wing must make twice the lift, so the stall speed is 41% higher. Steep turns close to the ground are where this bites.'},
  {h:'Turn radius',eq:r`R = \frac{V^{2}}{g\tan\phi}`,t:'Radius goes with speed squared. Fast airplanes need a lot of sky to turn around.'},
  {h:'The flight envelope',t:'Every airplane has a **V-n diagram**: the speeds and load factors it can survive. A normal-category light aircraft is certified to +3.8 g. Aerobatic category is +6 g.'}
 ],qs:[
  N('What is the load factor in a level 60° banked turn?',2,'g',r`$1/\cos 60^\circ = 2$.`,0.03),
  N('Stall speed is 50 knots in level flight. What is it in that 60° bank?',70.7,'kt',r`$50\sqrt2 = 70.7$ kt.`,0.8),
  N('At 50 m/s and 45° of bank, what is the turn radius?',255,'m',r`$R = 50^2/(9.81 \times \tan 45^\circ) = 255$ m.`,4),
  M('The positive limit load factor for a normal-category light airplane is…',['+2.0 g','+3.8 g','+6.0 g','+9.0 g'],1,'+3.8 g for normal category, +4.4 g utility, +6 g aerobatic.')
 ]},
 {id:'range',title:'Range: the Breguet equation',level:3,cards:[
  {h:'How far can it go?',eq:r`R = \frac{V}{c}\;\frac{L}{D}\;\ln\frac{W_0}{W_1}`,defs:[[r`V`,'cruise speed'],[r`c`,'specific fuel consumption: fuel weight burned per unit thrust per second'],[r`L/D`,'lift-to-drag ratio'],[r`W_0, W_1`,'weight at the start and end of cruise']]},
  {h:'Three teams, one equation',t:'Propulsion owns V/c. Aerodynamics owns L/D. Structures owns the weight ratio, by making an airframe light enough to carry more fuel. Range is their product.'},
  {h:'The same logarithm as a rocket',t:'Fuel burned early has to carry the fuel burned later. The log term is that penalty. Every added tonne of fuel buys less range than the tonne before it.'},
  {h:'Worked example',given:[r`$V = 250$ m/s`,r`$c = 1.5\times10^{-4}$ per second`,r`$L/D = 18$`,r`$W_0/W_1 = 1.4$`],find:'Cruise range',steps:[r`$V/c = 250 / 1.5\times10^{-4} = 1.67\times10^{6}$ m`,r`$\ln 1.4 = 0.336$`,r`$R = 1.67\times10^{6} \times 18 \times 0.336 \approx 1.01\times10^{7}$ m`],so:'About 10,100 km. Nearly New York to Tokyo.'},
  {h:'Cruise-climb',t:'As fuel burns off, the airplane gets lighter. To stay at its best L/D it drifts higher into thinner air. Long flights step up in altitude every few hours for this reason.'}
 ],qs:[
  M('Which is NOT one of the three levers in the Breguet equation?',['Lift-to-drag ratio','Engine efficiency','Weight ratio','Paint color'],3,'Aerodynamics, propulsion and structures multiply together.'),
  M('Everything else equal, doubling L/D…',['halves the range','leaves range unchanged','doubles the range','quadruples the range'],2,'Range is directly proportional to L/D.'),
  N(r`$V/c = 1.5\times10^{6}$ m, $L/D = 20$, and $\ln(W_0/W_1) = 0.3$. What is the range?`,9000,'km',r`$1.5\times10^{6} \times 20 \times 0.3 = 9\times10^{6}$ m.`,90),
  M('What does the Breguet equation share with the rocket equation?',['Both ignore gravity','The logarithm of a mass ratio','Both need oxygen','Nothing'],1,'In both, the vehicle must carry the fuel it has not burned yet.')
 ]}
]}
],2);

GS.extend('aero',[
{name:'Moving between orbits',lessons:[
 {id:'hohmann',title:'Changing orbits',level:3,cards:[
  {h:'You cannot just point and go',t:'In orbit, a burn changes the shape of your path, mostly on the far side of the planet. Burn forward (**prograde**) and the opposite side of your orbit rises. Burn backward (**retrograde**) and it drops.'},
  {h:'The Hohmann transfer',fig:{n:'hohmann'},t:'To move between two circular orbits, burn once to stretch your orbit into an ellipse that just touches the target orbit. Coast half a lap. Burn again to round it out. Two burns, and usually the cheapest way.'},
  {h:'Vis-viva: speed anywhere on an orbit',eq:r`v^{2} = \mu\left(\frac{2}{r} - \frac{1}{a}\right)`,defs:[[r`r`,'current distance from the planet’s center'],[r`a`,'semi-major axis: half the long dimension of the orbit'],[r`\mu`,'gravitational parameter']]},
  {h:'Low orbit to geostationary',t:'The first burn is about 2.4 km/s. The coast up takes about five and a quarter hours. The second burn is about 1.5 km/s. Total: roughly 3.9 km/s, half of what it took to reach orbit in the first place.'},
  {h:'To catch up, slow down',t:'A spacecraft ahead of you in the same orbit cannot be caught by thrusting toward it. That raises your orbit and you fall behind. Instead, brake: you drop to a lower, faster orbit and gain on it.'}
 ],qs:[
  M('How many burns does a Hohmann transfer use?',['One','Two','Three','A continuous burn'],1,'One to enter the transfer ellipse, one to circularize at the far end.'),
  M('To raise the high point of your orbit, you burn…',['prograde at the low point','retrograde at the low point','straight up','straight down'],0,'Speed added at the low point shows up as altitude on the opposite side.'),
  M('A target is ahead of you in the same circular orbit. To catch it you first…',['thrust toward it','thrust backward to drop into a lower orbit','thrust upward','wait'],1,'Lower orbits have shorter periods, so you gain on the target.'),
  N('Burns of 2.4 km/s and 1.5 km/s take you from low orbit to geostationary. What is the total?',3.9,'km/s','Velocity changes simply add.',0.05)
 ]}
]}
]);
})();
