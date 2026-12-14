/* AEROSPACE TRACK
   Format: GS.track({id, name, blurb, units:[{name, lessons:[{id, title, level 1-3, cards:[...], qs:[...]}]}]})
   Card fields (all optional): h heading, t text, fig {n:..}, cap caption, eq display TeX, defs [[symbol TeX, meaning]],
                               given [..], find '..', steps [..], so '..'
   Question types: mcq {q, opts, a (index), why} | num {q, a, tol, unit, why} | pairs {q, pairs:[[left,right]], why}
   Use r`...` for any string that contains TeX so backslashes survive. */
(function(){
var r=String.raw;
GS.track({id:'aero',name:'Aerospace',blurb:'From why a wing lifts to why a satellite stays up. Starts with forces and builds to shock waves and orbits.',units:[
{name:'How things fly',lessons:[
 {id:'forces',title:'The four forces',level:1,cards:[
  {h:'A four-way tug of war',fig:{n:'svg',s:'forces'},t:'Every aircraft in flight is pulled by four forces: **lift**, **weight**, **thrust** and **drag**.'},
  {h:'Balanced means steady',t:'In steady, level flight they cancel in pairs. Lift equals weight. Thrust equals drag. The net force is zero, so the airplane holds its speed and altitude.'},
  {h:'Unbalanced means accelerating',t:'More thrust than drag and the airplane speeds up. More lift than weight and its path curves upward. Forces change motion. They are not needed to keep it going.'},
  {h:'The climb trap',t:r`A steady climb does not need lift greater than weight. Airplanes climb on **excess thrust**. In a steady climb at angle $\gamma$, lift is slightly *less* than weight:`,eq:r`L = W\cos\gamma`,defs:[[r`L`,'lift'],[r`W`,'weight'],[r`\gamma`,'climb angle, measured from the horizon']]}
 ],qs:[
  {type:'mcq',q:'In steady, level flight at constant speed, thrust is…',opts:['equal to drag','greater than drag','equal to weight','zero'],a:0,why:'Constant speed means zero net force along the flight path, so thrust exactly cancels drag.'},
  {type:'pairs',q:'Match each force to how it acts.',pairs:[['Lift','perpendicular to the oncoming air'],['Drag','parallel to the oncoming air, opposing motion'],['Weight','toward the center of the Earth'],['Thrust','produced by the engine or propeller']],why:'Lift and drag are defined relative to the airflow, not the ground. Weight always points down.'},
  {type:'mcq',q:'What lets an airplane hold a steady climb?',opts:['Lift greater than weight','Excess thrust','Less drag than weight','A lighter airplane'],a:1,why:'Thrust beyond what is needed to cancel drag is what carries the airplane uphill. Lift is actually a little less than weight in a steady climb.'}
 ]},
 {id:'lift',title:'How a wing makes lift',level:1,cards:[
  {h:'A wing turns air downward',fig:{n:'airfoil',alpha:6},cap:'Drag the slider. Watch the air leave the wing angled down.',t:'The wing pushes air down. By Newton’s third law, the air pushes the wing up.'},
  {h:'The pressure view',t:'Air speeds up over the top surface, and faster-moving air has lower pressure (Bernoulli). Lower pressure above, higher below. This is the same physics as the downward-turning view, seen from a different angle.'},
  {h:'The myth to delete',t:'“Air over the top must catch up with the air underneath.” Nothing requires that. In real flow the air over the top reaches the trailing edge *first*.'},
  {h:'Mostly suction',t:'Most of a wing’s lift comes from low pressure on the upper surface, not from air pushing on the bottom. At typical angles it is roughly two-thirds of the total.'}
 ],qs:[
  {type:'mcq',q:'“Air over the top must meet the air from the bottom at the trailing edge.” This is…',opts:['true, and it explains lift','false: the top air arrives first','true only for symmetric wings','true only at low speed'],a:1,why:'Equal transit time is a classroom myth. Measured flow shows the upper-surface air wins the race.'},
  {type:'mcq',q:'In the Newton’s-third-law picture, a wing makes lift by…',opts:['heating the air','deflecting air downward','trapping air underneath','pushing air forward'],a:1,why:'Air is turned downward (downwash). The equal and opposite reaction on the wing is lift.'},
  {type:'mcq',q:'Where does most of the lift come from?',opts:['High pressure under the wing','Low pressure over the wing','The wingtips','Engine exhaust'],a:1,why:'Upper-surface suction dominates. That is why ice or damage on the top of a wing is so dangerous.'}
 ]},
 {id:'lifteq',title:'The lift equation',level:2,cards:[
  {h:'One line that sizes every wing',eq:r`L = \tfrac{1}{2}\,\rho V^{2} S\, C_L`,defs:[[r`L`,'lift, in newtons'],[r`\rho`,'air density, kg/m³'],[r`V`,'airspeed, m/s'],[r`S`,'wing area, m²'],[r`C_L`,'lift coefficient, no units. It captures wing shape and angle of attack.']]},
  {h:'Speed is squared',t:'Double the airspeed and lift quadruples, everything else equal. That is why a takeoff needs a runway: the wing has to reach the speed where lift equals weight.'},
  {h:'Dynamic pressure',t:r`The group $\tfrac12\rho V^2$ is called **dynamic pressure**, written $q$. It appears in nearly every aerodynamic force, so engineers often write lift as $L = q\,S\,C_L$.`},
  {h:'Worked example',given:[r`$\rho = 1.225$ kg/m³ (sea level)`,r`$V = 60$ m/s`,r`$S = 16$ m²`,r`$C_L = 0.5$`],find:'Lift',steps:[r`Dynamic pressure: $q = \tfrac12(1.225)(60)^2 = 2205$ Pa`,r`Lift: $L = q\,S\,C_L = 2205 \times 16 \times 0.5 = 17{,}640$ N`],so:'About 17.6 kN, enough to hold up roughly 1,800 kg. That is a loaded four-seat airplane.'}
 ],qs:[
  {type:'num',q:'A wing makes 10 kN of lift at 50 m/s. Same air, same angle: what does it make at 100 m/s?',a:40,unit:'kN',why:r`Lift goes with $V^2$. Twice the speed gives four times the lift: 40 kN.`},
  {type:'mcq',q:r`What are the units of the lift coefficient $C_L$?`,opts:['Newtons','Pascals','It has none','m²'],a:2,why:'It is a pure ratio: lift divided by dynamic pressure times wing area.'},
  {type:'mcq',q:'You climb to where the air is half as dense. To keep the same lift at the same lift coefficient, you must…',opts:['fly about 41% faster','fly twice as fast','fly at the same speed','fly slower'],a:0,why:r`$\rho V^2$ must stay constant, so $V$ rises by $\sqrt2 \approx 1.41$.`}
 ]},
 {id:'stall',title:'Angle of attack and stall',level:2,cards:[
  {h:'Angle of attack',fig:{n:'airfoil',alpha:4},cap:'Push the angle past 15° and watch the upper flow let go.',t:r`**Angle of attack**, $\alpha$, is the angle between the wing’s chord line and the oncoming air. It is not the same thing as where the nose is pointing.`},
  {h:'More angle, more lift',t:r`Raise $\alpha$ and $C_L$ rises almost in a straight line: about 0.1 per degree for a typical wing section.`},
  {h:'Until the flow lets go',t:'Past the **critical angle**, usually around 15° to 18°, air can no longer follow the upper surface. It separates. Lift drops and drag jumps. That is a **stall**.'},
  {h:'Angle, not speed',t:'A wing stalls when it exceeds the critical angle, whatever the airspeed. “Stall speed” is only the speed at which level flight demands that angle.'}
 ],qs:[
  {type:'mcq',q:'A wing stalls when…',opts:['the engine quits','airspeed drops below a fixed number','it exceeds its critical angle of attack','it flies too high'],a:2,why:'Stall is flow separation caused by too much angle. It can happen at any speed.'},
  {type:'num',q:r`A wing section gains 0.1 of $C_L$ per degree and makes zero lift at 0°. What is $C_L$ at 8°?`,a:0.8,tol:0.02,unit:'',why:r`$0.1 \times 8 = 0.8$, well inside the linear range.`},
  {type:'mcq',q:'Just past the stall, drag…',opts:['falls to zero','stays the same','rises sharply','becomes thrust'],a:2,why:'Separated flow leaves a wide, turbulent wake. Lift is lost and drag climbs at the same moment.'}
 ]},
 {id:'drag',title:'Drag and glide ratio',level:2,cards:[
  {h:'Two kinds of drag',t:r`**Parasite drag** is the cost of pushing a shape through air. It grows with $V^2$. **Induced drag** is the cost of making lift. It falls with $1/V^2$.`},
  {h:'The U-shaped curve',fig:{n:'plot',p:'drag'},t:r`Add the two and you get a U. The bottom of the U is minimum drag, which is also the best lift-to-drag ratio, $L/D$.`},
  {h:'Glide ratio',t:r`$L/D$ is how far you glide for each unit of height lost. An airliner manages about 17 to 20. A racing sailplane beats 50. The Space Shuttle came home at about 4.5.`},
  {h:'Why gliders have long wings',eq:r`C_{D_i} = \frac{C_L^{2}}{\pi\, e\, AR}`,defs:[[r`C_{D_i}`,'induced drag coefficient'],[r`AR`,'aspect ratio: span squared divided by wing area'],[r`e`,'Oswald efficiency, usually 0.7 to 0.9']],t:'Long, slender wings have a high aspect ratio, and that directly cuts induced drag.'}
 ],qs:[
  {type:'mcq',q:'Induced drag is largest when the airplane is…',opts:['slow','fast','at cruise','on the ground'],a:0,why:'Slow flight needs a high lift coefficient, and induced drag goes with its square.'},
  {type:'num',q:'A glider with a glide ratio of 12 starts 1 km up in still air. How far can it travel?',a:12,unit:'km',why:'Glide ratio is distance covered per unit of height lost: 12 × 1 km.'},
  {type:'mcq',q:'Why do sailplanes have long, thin wings?',opts:['To carry more fuel','High aspect ratio lowers induced drag','They are easier to build','To raise the stall speed'],a:1,why:r`Induced drag is inversely proportional to aspect ratio.`}
 ]}
]},
{name:'Air and speed',lessons:[
 {id:'atmos',title:'The standard atmosphere',level:2,cards:[
  {h:'Air thins fast',fig:{n:'plot',p:'atmos'},t:'By 5.5 km, pressure is already half its sea-level value. By 11 km, air density is about 30% of what it is on the ground.'},
  {h:'The standard day',t:'Sea-level standard is 15 °C, 101,325 Pa and 1.225 kg/m³. Engineers agreed on this “standard atmosphere” so performance numbers can be compared.'},
  {h:'Temperature falls, then holds',t:'In the troposphere, temperature drops about 6.5 °C per kilometer up to 11 km. Above that, the lower stratosphere sits near −56.5 °C.'},
  {h:'Why jets cruise high',t:'Thin air means far less drag for the same true airspeed, and jet engines run efficiently in the cold. So airliners cruise at 10 to 12 km.'}
 ],qs:[
  {type:'num',q:'Sea level is 15 °C and temperature falls 6.5 °C per km. What is the standard temperature at 4 km?',a:-11,tol:0.5,unit:'°C',why:r`$15 - 6.5 \times 4 = -11$ °C.`},
  {type:'mcq',q:'Standard sea-level air density is about…',opts:['0.12 kg/m³','1.225 kg/m³','12.25 kg/m³','1000 kg/m³'],a:1,why:'1.225 kg/m³. A cubic meter of air has roughly the mass of a liter and a quarter of water.'},
  {type:'mcq',q:'The main reason airliners cruise near 11 km is…',opts:['better views','stronger gravity','thinner air means less drag','more oxygen for the engines'],a:2,why:'Lower density cuts drag. The engines get less oxygen up there, but they need less thrust too.'}
 ]},
 {id:'mach',title:'Mach number',level:2,cards:[
  {h:'Speed, measured in sound',eq:r`M = \frac{V}{a}`,defs:[[r`M`,'Mach number, no units'],[r`V`,'your speed through the air'],[r`a`,'local speed of sound']]},
  {h:'Sound speed depends on temperature',eq:r`a = \sqrt{\gamma R T}`,defs:[[r`\gamma`,'ratio of specific heats, 1.4 for air'],[r`R`,'gas constant for air, 287 J/(kg·K)'],[r`T`,'temperature in kelvin']],t:'That gives 340 m/s at sea level and about 295 m/s at 11 km, where it is colder.'},
  {h:'Four regimes',t:'**Subsonic**: below about Mach 0.8. **Transonic**: 0.8 to 1.2. **Supersonic**: 1.2 to 5. **Hypersonic**: above 5.'},
  {h:'Outrunning your own sound',fig:{n:'mach',M:0.6},cap:'Slide past Mach 1 and the waves fold into a cone.',t:'Below Mach 1, pressure waves run ahead and the air “knows” you are coming. Above Mach 1, you arrive before your own sound does.'}
 ],qs:[
  {type:'num',q:'You fly at 590 m/s where the speed of sound is 295 m/s. What is your Mach number?',a:2,tol:0.02,unit:'',why:r`$M = 590/295 = 2$.`},
  {type:'mcq',q:'The speed of sound in air depends on…',opts:['pressure only','altitude only','temperature','how loud the sound is'],a:2,why:r`$a=\sqrt{\gamma R T}$. Altitude matters only because temperature changes with it.`},
  {type:'mcq',q:'An airliner cruising at Mach 0.85 is…',opts:['subsonic','transonic','supersonic','hypersonic'],a:1,why:'At 0.85 the air speeding over the wing already goes locally supersonic. That mixed flow defines the transonic regime.'}
 ]},
 {id:'shocks',title:'Shock waves',level:3,cards:[
  {h:'A wall a few molecules thick',t:'A **shock wave** is a very thin surface where pressure, temperature and density jump almost instantly. Through a normal shock, supersonic flow drops to subsonic.'},
  {h:'The Mach cone',fig:{n:'mach',M:2},eq:r`\sin\mu = \frac{1}{M}`,defs:[[r`\mu`,'half-angle of the cone'],[r`M`,'Mach number']],t:'At Mach 2 the half-angle is 30°. Faster means a narrower cone.'},
  {h:'Wave drag',t:'Energy lost across a shock becomes heat and never comes back. That loss is **wave drag**. It is why supersonic aircraft have sharp noses and thin, swept wings.'},
  {h:'The sonic boom',t:'On the ground the cone arrives as a sudden pressure step. It trails the aircraft the entire time it is supersonic, not only at the moment it passes Mach 1.'}
 ],qs:[
  {type:'num',q:'What is the Mach cone half-angle at Mach 2?',a:30,tol:0.5,unit:'°',why:r`$\sin\mu = 1/2$, so $\mu = 30^\circ$.`},
  {type:'mcq',q:'A sonic boom is produced…',opts:['once, when the aircraft passes Mach 1','continuously while the aircraft is supersonic','only during acceleration','only at low altitude'],a:1,why:'The cone is dragged along the ground like a wake behind a boat. Everyone it sweeps over hears it.'},
  {type:'mcq',q:'Across a normal shock, supersonic flow becomes…',opts:['faster','subsonic','hypersonic','cooler'],a:1,why:'It slows to subsonic while its pressure, density and temperature all jump.'}
 ]}
]},
{name:'Rockets and orbits',lessons:[
 {id:'stability',title:'Stability: CG and CP',level:2,cards:[
  {h:'Two points decide everything',t:'**Center of gravity (CG)** is the balance point. The vehicle rotates about it. **Center of pressure (CP)** is where the net aerodynamic force acts.'},
  {h:'CG ahead of CP',fig:{n:'svg',s:'cgcp'},t:'Then any tilt creates a force behind the CG that swings the nose back into the wind, like a weathervane. Put the CP ahead and the tilt grows instead.'},
  {h:'Static margin',t:'The CG-to-CP distance divided by body diameter is the **static margin**, counted in calibers. The model-rocket rule of thumb is 1 to 2.'},
  {h:'Too much of a good thing',t:'Too little margin and the rocket is unstable. Too much and it is over-stable: it turns hard into any crosswind and arcs away from vertical.'}
 ],qs:[
  {type:'mcq',q:'For a rocket to be stable, its center of gravity must be…',opts:['behind the center of pressure','ahead of the center of pressure','exactly on the center of pressure','at the fins'],a:1,why:'With the CG forward, aerodynamic force acts behind it and corrects any tilt.'},
  {type:'num',q:'CG is 100 cm from the nose tip, CP is 116 cm, and the body is 8 cm across. What is the static margin?',a:2,tol:0.02,unit:'cal',why:r`$(116 - 100)/8 = 2$ calibers.`},
  {type:'mcq',q:'Adding weight to the nose…',opts:['moves the CG forward and adds stability','moves the CP forward','reduces stability','has no effect'],a:0,why:'Mass forward pulls the CG forward and widens the margin. It costs altitude, though.'}
 ]},
 {id:'rocketeq',title:'The rocket equation',level:3,cards:[
  {h:'Throw mass backward',eq:r`F = \dot{m}\, v_e`,defs:[[r`F`,'thrust, in newtons'],[r`\dot{m}`,'propellant mass flow, kg/s'],[r`v_e`,'exhaust velocity, m/s']],t:'A rocket carries everything it pushes against. (This leaves out a small nozzle-pressure term.)'},
  {h:'Tsiolkovsky’s equation',eq:r`\Delta v = v_e \ln\frac{m_0}{m_f}`,defs:[[r`\Delta v`,'total change in velocity the rocket can make'],[r`m_0`,'mass at ignition, full'],[r`m_f`,'mass at burnout, empty']]},
  {h:'The logarithm is brutal',fig:{n:'plot',p:'rocket'},t:r`To gain one exhaust-velocity of $\Delta v$, 63% of your liftoff mass must be propellant. For two, 86%. For three, 95%.`},
  {h:'Why rockets stage',t:r`Dropping an empty tank resets the mass ratio. Efficiency is quoted as **specific impulse**, $I_{sp} = v_e/g_0$, in seconds: about 250 s for solids, 300 to 350 s for kerosene and oxygen, 450 s for hydrogen and oxygen in vacuum.`}
 ],qs:[
  {type:'num',q:r`Exhaust velocity is 3 km/s and the mass ratio is $e^2 \approx 7.39$. What is $\Delta v$?`,a:6,tol:0.05,unit:'km/s',why:r`$\Delta v = 3 \times \ln(e^2) = 3 \times 2 = 6$ km/s.`},
  {type:'mcq',q:'Staging helps because…',opts:['upper engines are always more powerful','it sheds dead mass, improving the mass ratio','it shortens the flight','it reduces gravity'],a:1,why:'Every kilogram of empty tank you stop carrying is a kilogram you no longer have to accelerate.'},
  {type:'mcq',q:r`An engine has $I_{sp} = 300$ s. Its exhaust velocity is about…`,opts:['300 m/s','980 m/s','2,940 m/s','30,000 m/s'],a:2,why:r`$v_e = I_{sp}\, g_0 = 300 \times 9.81 \approx 2{,}940$ m/s.`}
 ]},
 {id:'orbits',title:'Orbits',level:3,cards:[
  {h:'Falling and missing',fig:{n:'orbit'},t:'An orbit is free fall. Move sideways fast enough and the ground curves away as fast as you drop toward it.'},
  {h:'Circular orbit speed',eq:r`v = \sqrt{\frac{\mu}{r}}`,defs:[[r`\mu`,'Earth’s gravitational parameter, 3.986 × 10¹⁴ m³/s²'],[r`r`,'distance from Earth’s center, not altitude']],t:'At 400 km altitude that is about 7.67 km/s: one lap every 92 minutes.'},
  {h:'Higher is slower',t:'A geostationary satellite at 35,786 km altitude moves at only 3.07 km/s. Its lap takes one sidereal day, so it hangs over one spot on the equator.'},
  {h:'Weightless, not gravity-free',t:'At the space station, gravity is still nearly 90% of its surface value. Astronauts float because they and the station are falling together.'}
 ],qs:[
  {type:'mcq',q:'Why do astronauts float in orbit?',opts:['There is no gravity in space','They are in continuous free fall','The station spins','Air pressure holds them up'],a:1,why:'Gravity is almost as strong up there. Everything falls at the same rate, so nothing presses on anything.'},
  {type:'mcq',q:'Compared with a low orbit, a satellite in a higher circular orbit moves…',opts:['faster','slower','at the same speed','backward'],a:1,why:r`$v=\sqrt{\mu/r}$: larger radius, lower speed.`},
  {type:'num',q:r`Escape speed is $\sqrt2$ times circular speed. If circular speed is 7.8 km/s, what is escape speed?`,a:11,tol:0.15,unit:'km/s',why:r`$7.8 \times 1.414 \approx 11.0$ km/s.`}
 ]}
]}
]});
})();
