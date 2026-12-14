/* INTERVIEW PREP TRACK: the questions engineering interviewers actually ask, and what a strong answer contains. */
(function(){
var r=String.raw, M=GS.M, N=GS.N, P=GS.P;
GS.track({id:'int',name:'Interview Prep',practice:'Technical interview drill',blurb:'Common engineering interview questions, behavioral and technical, with what the interviewer is listening for. Drill the technical ones in Practice.',units:[
{name:'How interviews work',lessons:[
 {id:'star',title:'Behavioral questions and STAR',level:1,cards:[
  {h:'Why they ask “tell me about a time…”',t:'Past behavior is the best available predictor of future behavior. A behavioral question is a request for evidence: a specific thing you did, not what you would do or what you believe.'},
  {h:'STAR',t:'**Situation**: where and when, in a sentence or two. **Task**: what you were responsible for. **Action**: what *you* did, step by step. **Result**: what happened, with a number if you have one. Spend most of your time on Action.'},
  {h:'Say “I”',t:'Interviewers are trying to find out what you contributed. “We redesigned the bracket” tells them nothing. “I ran the stress analysis, found the fillet was the problem, and proposed a larger radius” does.'},
  {h:'Prepare six stories',t:'A conflict with a teammate. A failure and what you learned. A time you led. A tight deadline. A hard technical problem. Something you did without being asked. Each can be bent to answer a dozen different questions.'},
  {h:'The failure question',t:'Pick a real one. Own it plainly, without blaming others. Then spend most of the answer on what you changed afterward. They are not testing whether you fail. They are testing whether you learn and whether you are honest.'},
  {h:'Length',t:'About ninety seconds to two minutes. Stop at the result. If they want more they will ask, and their follow-up tells you what they care about.'}
 ],qs:[
  M('In a STAR answer, most of your time should go to…',['Situation','Task','Action','Result'],2,'What you personally did is the evidence they want.'),
  M('The best response to “tell me about a failure” is to…',['say you have none','describe a real one, own it, and explain what you changed','blame the team','pick a disguised strength'],1,'They are checking honesty and learning.'),
  M('Using “we” throughout a behavioral answer is a problem because…',['it sounds arrogant','it hides what you personally contributed','it is ungrammatical','it is too long'],1,'Be specific about your own part.')
 ]},
 {id:'pitch',title:'“Tell me about yourself” and your projects',level:1,cards:[
  {h:'It is not your life story',t:'The opening question is an invitation to give a ninety-second summary that makes the rest of the interview easy. Present, past, future: what you are doing now, the two or three experiences that led here, and why this role is the next step.'},
  {h:'Walk me through a project',t:'The most common technical question of all. Give the problem in one sentence, then your specific role, the key decision you faced, how you made it, and the outcome. Then stop and let them dig.'},
  {h:'Know every number on your résumé',t:'If it says you reduced weight by 15%, be ready to say from what to what, how you measured it, and what you traded for it. Anything on the page is fair game, and a vague answer about your own work is the fastest way to lose credibility.'},
  {h:'Expect “why?” three times',t:'Why that material? Why not the alternative? Why did that matter? Interviewers probe until they reach the edge of what you understand. Reaching it is normal. Bluffing past it is what fails people.'},
  {h:'“I don’t know” done right',t:'Say so, then reason out loud from what you do know. “I have not worked with that alloy. I would expect it to behave like other precipitation-hardened aluminum, so I would check its fatigue data first.” That is an engineer talking.'},
  {h:'Your questions for them',t:'Always have some. What does success look like in the first six months? What is the hardest problem the team is facing? How are design decisions reviewed? Good questions are remembered, and the answers tell you whether you want the job.'}
 ],qs:[
  M('A strong “tell me about yourself” is roughly…',['a full biography','a 90-second present–past–future summary','your GPA','a list of hobbies'],1,'It frames the conversation.'),
  M('When you reach the limit of your knowledge, you should…',['bluff','say so and reason from what you do know','change the subject','apologize repeatedly'],1,'Interviewers probe for exactly that edge.'),
  M('Every figure on your résumé should be something you can…',['round up','explain: from what, to what, measured how','omit','attribute to the team'],1,'Vague answers about your own work destroy credibility.')
 ]},
 {id:'approach',title:'Thinking out loud',level:1,cards:[
  {h:'They are grading the path',t:'In a technical question, the final number matters less than how you got there. An interviewer who watches you reason can tell what you would be like to work with. Silence followed by an answer tells them almost nothing.'},
  {h:'Start by restating',t:'Repeat the problem in your own words and ask what is unclear. What is given? What are the constraints? What are we optimizing for? This catches misunderstandings early and is exactly what a good engineer does with a real requirement.'},
  {h:'State your assumptions',t:'“I will treat this as a simply supported beam with a point load, and ignore its own weight for now.” Naming simplifications shows you know they are simplifications. Offer to revisit them.'},
  {h:'Free-body diagram first',t:'For anything mechanical, draw it. Forces, moments, boundaries. A large share of interview mistakes are bookkeeping errors that a diagram would have prevented.'},
  {h:'Check the answer',t:'Units. Order of magnitude. Limiting cases: what happens if the length goes to zero, or the load doubles? Does the sign make sense? Doing this unprompted is one of the strongest signals you can send.'},
  {h:'Estimation questions',t:'“How many gas stations are in the US?” has no expected answer. Break it into factors you can estimate, state each one, multiply, and sanity-check. They want to see structured thinking under uncertainty.'}
 ],qs:[
  M('In a technical interview question, interviewers mainly evaluate…',['the final number','your reasoning process','your speed','your handwriting'],1,'They want to see how you think.'),
  M('The first thing to do with a technical problem is…',['start calculating','restate it and clarify what is given and required','guess','ask for the answer'],1,'It prevents solving the wrong problem.'),
  M('Checking units and limiting cases without being asked shows…',['insecurity','engineering judgment','slowness','nothing'],1,'It is what careful engineers do with every result.')
 ]}
]},
{name:'Mechanical fundamentals they ask',lessons:[
 {id:'materials',title:'Stress, strain and materials',level:2,cards:[
  {h:'“Draw a stress–strain curve”',t:'Asked constantly. Straight line up from the origin: the **elastic** region, whose slope is Young’s modulus. It bends over at the **yield strength**, where permanent deformation starts. It rises to the **ultimate tensile strength**, then necks and falls to **fracture**. Label each.'},
  {h:'Stress and strain',eq:r`\sigma = \frac{F}{A} \qquad \varepsilon = \frac{\Delta L}{L} \qquad \sigma = E\,\varepsilon`,defs:[[r`\sigma`,'stress: force per area'],[r`\varepsilon`,'strain: change in length over length'],[r`E`,'Young’s modulus: stiffness of the material']],t:'Know these cold, and know that steel’s modulus is about 200 GPa and aluminum’s about 70.'},
  {h:'Strength is not stiffness',t:'A favorite trap. **Stiffness** is resistance to elastic deflection and depends on modulus and geometry. **Strength** is the stress at which the part yields or breaks. Heat-treating steel raises its strength a great deal and leaves its stiffness unchanged.'},
  {h:'Ductile, brittle, tough',t:'**Ductile** materials deform a lot before breaking and give warning. **Brittle** ones snap. **Toughness** is the energy absorbed before fracture: the area under the stress–strain curve. Glass is strong and not tough.'},
  {h:'Fatigue',t:'A part can fail under repeated loads far below its yield strength. Cracks start at stress concentrations and grow a little each cycle. Steels have an **endurance limit**, a stress below which they last indefinitely. Aluminum does not. Most real mechanical failures are fatigue.'},
  {h:'Factor of safety',eq:r`FS = \frac{\text{strength}}{\text{applied stress}}`,t:'Be ready to say what value you would choose and why: how well the loads are known, how variable the material is, and what failure would cost. Aerospace structures often use 1.5 on ultimate, because weight is so expensive that loads are analyzed very carefully instead.'}
 ],qs:[
  M('Young’s modulus is the…',['yield stress','slope of the elastic part of the stress–strain curve','area under the curve','strain at fracture'],1,'It measures stiffness.'),
  M('Heat-treating a steel part mainly changes its…',['stiffness','strength','density','modulus'],1,'Modulus is essentially fixed for a given alloy family.'),
  N('A 10 kN load acts on a rod with a 50 mm² cross-section. What is the stress?',200,'MPa',r`$10{,}000\ \text{N} / 50\ \text{mm}^2 = 200$ MPa.`,2),
  M('Fatigue failure occurs under…',['a single overload','repeated loading below the yield strength','high temperature only','corrosion only'],1,'Cracks grow cycle by cycle from stress concentrations.'),
  M('Toughness is best described as…',['hardness','energy absorbed before fracture','stiffness','yield strength'],1,'The area under the stress–strain curve.')
 ]},
 {id:'beams',title:'Beams, bending and buckling',level:2,cards:[
  {h:'Bending stress',eq:r`\sigma = \frac{M\,y}{I}`,defs:[[r`M`,'bending moment at the section'],[r`y`,'distance from the neutral axis'],[r`I`,'second moment of area']],t:'Stress is zero at the neutral axis and largest at the outer fibers. Expect to be asked where a beam is most stressed and why.'},
  {h:'Why an I-beam',t:'Material near the neutral axis carries little bending stress, so it is mostly wasted weight. An I-beam moves the material out to the flanges where it works hardest. For a rectangle, I goes with the cube of the depth: stand a plank on edge and it is far stiffer.'},
  {h:'Shear and moment diagrams',t:'You may be asked to sketch them for a simple case. Remember: the slope of the moment diagram is the shear, and the moment peaks where the shear crosses zero. For a simply supported beam with a central load, the peak moment is PL/4.'},
  {h:'Deflection',eq:r`\delta_{max} = \frac{P L^{3}}{3 E I}`,t:'For a cantilever with a load at the tip. Notice the cube of length: double the span and deflection goes up eight times. That scaling, more than the constant, is what they want you to know.'},
  {h:'Buckling',eq:r`P_{cr} = \frac{\pi^{2} E I}{(K L)^{2}}`,defs:[[r`P_{cr}`,'critical load at which a column buckles'],[r`K`,'end-condition factor: 1 for pinned ends']],t:'A slender column fails by bowing sideways long before the material yields. Buckling depends on stiffness, not strength. A stronger alloy of the same modulus buckles at the same load.'},
  {h:'Stress concentrations',t:'Holes, notches and sharp corners multiply local stress. A small round hole in a wide plate under tension triples it. That is why fillets have generous radii, and why cracks start at corners.'}
 ],qs:[
  M('In a beam under bending, stress is highest…',['at the neutral axis','at the outer fibers','at mid-depth','uniformly'],1,r`$\sigma = My/I$, and $y$ is largest at the surface.`),
  M('Doubling the length of a cantilever with a tip load multiplies its deflection by…',['2','4','8','16'],2,'Deflection goes with length cubed.'),
  M('To raise a slender column’s buckling load, you should…',['use a higher-strength alloy of the same modulus','increase its second moment of area or shorten it','polish it','heat it'],1,'Euler buckling depends on EI and length, not yield strength.'),
  N('A simply supported beam of span 4 m carries 10 kN at its center. What is the maximum bending moment?',10,'kN·m',r`$PL/4 = 10 \times 4/4 = 10$.`,0.1),
  M('A small circular hole in a plate under tension raises local stress by about…',['1.5 times','3 times','10 times','it lowers it'],1,'A stress concentration factor of roughly 3.')
 ]},
 {id:'thermal',title:'Thermo, fluids and heat transfer',level:2,cards:[
  {h:'The laws, in a sentence each',t:'**First law**: energy is conserved; heat and work are two ways of transferring it. **Second law**: heat flows spontaneously only from hot to cold, and no engine can turn heat entirely into work. Be able to say both without notes.'},
  {h:'Carnot',eq:r`\eta_{max} = 1 - \frac{T_C}{T_H}`,t:'The best possible efficiency of any heat engine, with temperatures in kelvin. It sets the ceiling. Real engines reach perhaps half to two-thirds of it.'},
  {h:'Three modes of heat transfer',t:'**Conduction**: through a material, by molecular contact. **Convection**: carried by a moving fluid. **Radiation**: by electromagnetic waves, needing no medium. A classic question: how does a spacecraft reject heat? Only by radiation.'},
  {h:'Bernoulli, and when it fails',eq:r`p + \tfrac{1}{2}\rho V^{2} + \rho g h = \text{constant}`,t:'Along a streamline, for steady, incompressible flow with no friction. Interviewers like to ask for the assumptions. It does not hold across a pump, through a long rough pipe, or in high-speed compressible flow.'},
  {h:'Laminar or turbulent',eq:r`Re = \frac{\rho V D}{\mu}`,t:'In a pipe, flow is laminar below a Reynolds number of about 2,300 and fully turbulent above about 4,000. Know what the number means: the ratio of inertial to viscous forces.'},
  {h:'Continuity',eq:r`\rho_1 A_1 V_1 = \rho_2 A_2 V_2`,t:'Mass in equals mass out. For a liquid, halve the area and the speed doubles. A thumb over a hose is the standard example.'}
 ],qs:[
  M('A satellite in orbit rejects heat by…',['conduction','convection','radiation','evaporation'],2,'There is no medium for the other two.'),
  N('What is the Carnot efficiency between 300 K and 900 K?',66.7,'%',r`$1 - 300/900 = 0.667$.`,0.7),
  M('Bernoulli’s equation assumes the flow is…',['turbulent and compressible','steady, incompressible and frictionless','supersonic','unsteady'],1,'Along a streamline.'),
  M('Pipe flow at a Reynolds number of 1,000 is…',['laminar','turbulent','transitional','sonic'],0,'Below about 2,300.'),
  N('Water flows at 2 m/s in a pipe that narrows to half its area. What is the new speed?',4,'m/s','Continuity: area halves, speed doubles.',0.05)
 ]},
 {id:'design',title:'Design, tolerances and manufacturing',level:2,cards:[
  {h:'“How would you make this part?”',t:'Often asked with a physical object handed to you. Name a process and justify it by quantity, material, geometry and tolerance. A handful: **machining** for precision and low volume, **injection molding** for plastic in high volume, **casting** for complex metal shapes, **sheet metal** for enclosures and brackets, **3D printing** for prototypes and impossible geometry.'},
  {h:'Design for manufacturing',t:'Show you think about how it gets made. Uniform wall thickness and draft angles for molded parts. Internal corners with a radius a cutter can produce. Features reachable from as few directions as possible. Standard hole sizes. Fewer parts.'},
  {h:'Tolerances cost money',t:'Every tolerance tighter than necessary adds cost, roughly doubling with each step. A good answer to “what tolerance would you put on this?” starts with “what does it need to do?” Typical machining holds about ±0.1 mm without special effort.'},
  {h:'Fits',t:'**Clearance fit**: the shaft is always smaller than the hole and the parts slide. **Interference fit**: the shaft is always larger and must be pressed or shrunk in. **Transition fit**: could be either. Know one use for each.'},
  {h:'GD&T in two sentences',t:'Geometric dimensioning and tolerancing controls a feature’s form, orientation and location relative to **datums**, which are the reference surfaces the part is actually located from. It describes how the part functions, where plus-and-minus dimensions describe only its size.'},
  {h:'Bolted joints',t:'A bolt is a spring you stretch on purpose. The **preload** clamps the parts so that the joint, not the bolt, carries the fluctuating load. Under-tightened bolts fail by fatigue. This is a favorite follow-up for anyone who lists hands-on build experience.'}
 ],qs:[
  M('For 500,000 identical plastic housings, the natural process is…',['CNC machining','injection molding','3D printing','sand casting'],1,'High tooling cost, very low cost per part.'),
  M('The best first response to “what tolerance would you specify?” is…',['as tight as possible','it depends on what the feature must do','±0.001 mm','whatever the machinist likes'],1,'Function sets tolerance, and tolerance sets cost.'),
  M('A bearing pressed into a housing uses…',['a clearance fit','an interference fit','no fit','a threaded fit'],1,'The outer race is slightly larger than the bore.'),
  M('In GD&T, a datum is…',['a tolerance value','a reference feature from which other features are located','a material','a surface finish'],1,'Usually the surfaces the part mounts on.'),
  M('Bolt preload matters because it…',['makes the bolt longer','keeps the joint clamped so the bolt sees less fluctuating load','prevents rust','adds weight'],1,'Which is what protects the bolt from fatigue.')
 ]},
 {id:'dynamics',title:'Dynamics, vibration and control',level:3,cards:[
  {h:'Natural frequency',eq:r`f_n = \frac{1}{2\pi}\sqrt{\frac{k}{m}}`,defs:[[r`k`,'stiffness'],[r`m`,'mass']],t:'Almost guaranteed to come up. Stiffer raises it. Heavier lowers it. If asked how to move a resonance away from an operating speed, those are your two knobs.'},
  {h:'Resonance and damping',t:'Excite a structure at its natural frequency and the response grows until damping limits it. **Damping** removes energy each cycle. With none, amplitude grows without limit. The damping ratio tells you whether a system rings, settles smoothly or crawls.'},
  {h:'“How would you reduce this vibration?”',t:'A structured answer: reduce the source, such as balancing the rotor. Shift the natural frequency by changing stiffness or mass. Add damping. Or isolate the item on soft mounts, which works only above the mount’s own natural frequency.'},
  {h:'Open loop and closed loop',t:'An **open-loop** system acts without checking the result: a toaster on a timer. A **closed-loop** system measures the output and corrects: a thermostat. Feedback buys accuracy and disturbance rejection, at the risk of instability.'},
  {h:'PID in thirty seconds',t:'Proportional reacts to the present error. Integral removes steady offset by accumulating past error. Derivative damps by reacting to the rate of change. Too much P oscillates, too much I overshoots and winds up, too much D amplifies noise.'},
  {h:'Moment of inertia',eq:r`\tau = I\,\alpha`,t:'The rotational version of F = ma. A figure skater pulling in her arms lowers I and spins faster, because angular momentum is conserved. Know the difference between this *mass* moment of inertia and the *area* moment used in bending.'}
 ],qs:[
  M('To raise a structure’s natural frequency you can…',['add mass','increase stiffness or reduce mass','add damping only','lower the temperature'],1,r`$f_n \propto \sqrt{k/m}$.`),
  M('At resonance with very little damping, the response is…',['zero','very large','unchanged','reversed'],1,'Only damping limits the amplitude.'),
  M('A thermostat-controlled heater is an example of…',['open-loop control','closed-loop control','no control','feedforward only'],1,'It measures the output and corrects.'),
  N('k = 4,000 N/m and m = 1 kg. What is the natural frequency in hertz?',10.1,'Hz',r`$\sqrt{4000}/(2\pi) = 10.07$ Hz.`,0.2),
  M('In a PID controller, the integral term mainly…',['adds damping','eliminates steady-state error','predicts the future','filters noise'],1,'It keeps pushing until the error is gone.')
 ]}
]},
{name:'Aerospace and electrical rounds',lessons:[
 {id:'aeroq',title:'Aerospace questions',level:2,cards:[
  {h:'“How does a wing generate lift?”',t:'The single most common aerospace question, and many candidates give the equal-transit-time myth. A sound answer: the wing turns air downward, and the reaction is lift. Equivalently, the flow curves over the top, which requires lower pressure there. Mention angle of attack and that lift rises with it until the flow separates.'},
  {h:'“What is stall?”',t:'Flow separation from the upper surface when the critical angle of attack is exceeded. Lift drops and drag rises. It is a matter of angle, not speed. Bonus points for mentioning that it can happen at any airspeed.'},
  {h:'“What are the types of drag?”',t:'**Parasite** drag, which includes skin friction and pressure drag and rises with speed squared. **Induced** drag, the cost of lift, which falls with speed squared. **Wave** drag near and above Mach 1. Then explain why their sum has a minimum.'},
  {h:'“How do you size a wing?”',t:'Start from the requirement: stall speed or landing distance usually sets the area through the lift equation. Then aspect ratio trades induced drag against structural weight. Then sweep, if the design is fast. Showing that you start from requirements is the point.'},
  {h:'“Why is the center of gravity ahead of the neutral point?”',t:'For static stability. A nose-up disturbance then produces a nose-down moment that restores the aircraft. The distance between them, as a fraction of chord, is the static margin. Too little is twitchy. Too much makes the aircraft sluggish and costs trim drag.'},
  {h:'“Walk me through a load path”',t:'Trace how force gets from where it is applied to where it is reacted. Lift on the skin goes to ribs, to spars, to the wing root fittings, into the fuselage frames. Any structure you have built, be ready to do this for it.'}
 ],qs:[
  M('The best short explanation of lift is that the wing…',['makes air on top catch up','turns air downward, and the reaction is lift','is pulled up by a vacuum','floats on air'],1,'Equal transit time is false.'),
  M('Induced drag is greatest at…',['high speed','low speed','Mach 1','zero lift'],1,'It goes with lift coefficient squared.'),
  M('For static pitch stability the center of gravity must be…',['behind the neutral point','ahead of the neutral point','at the wingtip','at the tail'],1,'So disturbances are self-correcting.'),
  M('Wing area is most often set by…',['cruise speed','stall speed or landing distance','paint weight','cabin size'],1,'The low-speed requirement drives area.')
 ]},
 {id:'eeq',title:'Electrical questions for mechanical engineers',level:2,cards:[
  {h:'Why they ask',t:'Almost every mechanical product now contains electronics. Interviewers want to know you can talk to the electrical team, read a schematic, and not destroy a board.'},
  {h:'The basics you must have',t:'Ohm’s law and power. Series and parallel. A voltage divider. What a capacitor and an inductor do. The difference between AC and DC. If you have built anything with a microcontroller, expect all of these.'},
  {h:'“How would you drive a motor from a microcontroller?”',t:'Not directly: a pin supplies milliamps and a motor wants amps. Use a transistor or driver as a switch, with a flyback diode across the motor to absorb the voltage spike when it turns off. Control speed with PWM.'},
  {h:'“What is PWM?”',t:'Switching a signal fully on and off quickly, and varying the fraction of time it is on. The load responds to the average. It is efficient because the switch is never partly on, which is where heat would be generated.'},
  {h:'“Your sensor reading is noisy. What do you do?”',t:'Work from the source outward. Check grounding and shielding and keep signal wires away from motor wires. Add a decoupling capacitor at the sensor’s supply. Add a low-pass filter. Then average in software. Saying “I would filter it in code” first is the weaker answer.'},
  {h:'“How do you debug a board that does nothing?”',t:'Power first: is the right voltage on the right pins? Then ground continuity. Then the clock and reset. Then signals, with a multimeter and an oscilloscope, working from input to output. A methodical order is what they are listening for.'}
 ],qs:[
  M('A motor should not be driven directly from a microcontroller pin because…',['the voltage is too high','the pin cannot supply enough current','motors are AC','it is too slow'],1,'Use a transistor or motor driver.'),
  M('A flyback diode across a motor protects against…',['overheating','the inductive voltage spike at turn-off','reverse rotation','noise only'],1,'It gives the coil current a path.'),
  M('The first thing to check on a dead circuit board is…',['the firmware','power and ground','the enclosure','the sensor calibration'],1,'Most faults are found there.'),
  M('PWM is efficient because the switch is…',['always half on','either fully on or fully off','a resistor','slow'],1,'Very little power is dissipated in either state.')
 ]}
]}
]});

GS.addBank('int',[
 M('Which property determines how much a part deflects elastically under load?',['Yield strength','Young’s modulus','Hardness','Toughness'],1,'Along with geometry.'),
 M('Steel’s Young’s modulus is roughly…',['70 GPa','110 GPa','200 GPa','400 GPa'],2,'Aluminum is about 70 and titanium about 110.'),
 M('Which has no clear endurance limit?',['Mild steel','Aluminum alloys','Titanium','Cast iron'],1,'Aluminum will eventually fail in fatigue at any stress amplitude.'),
 M('The area under a stress–strain curve up to fracture represents…',['stiffness','toughness','hardness','ductility only'],1,'Energy absorbed per unit volume.'),
 M('For a rectangular beam, doubling its depth multiplies its bending stiffness by…',['2','4','8','16'],2,r`$I = bh^3/12$.`),
 M('Mohr’s circle is used to find…',['natural frequencies','principal stresses and maximum shear','heat flux','Reynolds number'],1,'It transforms stress between orientations.'),
 M('Von Mises stress is used to predict…',['buckling','yielding of ductile materials under combined loading','fatigue life directly','thermal expansion'],1,'It combines the stress components into one equivalent value.'),
 M('Thermal stress arises when a part…',['is heated freely','is prevented from expanding or contracting','is painted','vibrates'],1,'Free expansion causes no stress.'),
 M('Which heat transfer mode needs no medium?',['Conduction','Convection','Radiation','Advection'],2,'Electromagnetic waves cross a vacuum.'),
 M('The second law of thermodynamics implies that…',['energy is conserved','no heat engine can be 100% efficient','heat is a fluid','work cannot become heat'],1,'Some heat must be rejected.'),
 M('A heat sink has fins in order to…',['look technical','increase surface area for convection','add mass','reduce conduction'],1,'More area, more heat removed.'),
 M('Cavitation in a pump is caused by…',['high outlet pressure','local pressure falling below vapor pressure','dirty fluid','low temperature'],1,'Vapor bubbles form and collapse.'),
 M('Head loss in a pipe is caused by…',['gravity','friction and fittings','buoyancy','surface tension'],1,'It grows roughly with velocity squared.'),
 M('An interference fit is typically assembled by…',['sliding by hand','pressing, or heating one part and cooling the other','welding','gluing'],1,'Thermal expansion gives temporary clearance.'),
 M('Draft angles on a molded part are there to…',['save material','let the part release from the mold','add strength','improve color'],1,'Vertical walls would drag on ejection.'),
 M('Anodizing is applied to…',['steel','aluminum','copper','plastics'],1,'It thickens the protective oxide layer.'),
 M('Which weld joint type joins two plates edge to edge in the same plane?',['Lap','Butt','Tee','Corner'],1,'A butt joint.'),
 M('A gear train with a 4:1 reduction…',['quadruples speed','quarters speed and roughly quadruples torque','leaves torque unchanged','halves power'],1,'Power is conserved, less losses.'),
 M('A ball bearing mainly carries…',['only axial load','radial load, with some axial','no load','bending'],1,'Thrust bearings are used for predominantly axial load.'),
 M('The damping ratio of a critically damped system is…',['0','0.5','1','2'],2,'It returns to rest fastest without overshooting.'),
 M('A system’s transfer function relates…',['mass to stiffness','output to input in the frequency domain','force to area','heat to work'],1,'Usually as a ratio of Laplace transforms.'),
 M('A strain gauge works by…',['generating voltage','changing resistance as it is stretched','measuring temperature','emitting light'],1,'Read with a Wheatstone bridge.'),
 M('A thermocouple produces…',['a resistance change','a small voltage that depends on temperature difference','a current pulse','a frequency'],1,'The Seebeck effect at a junction of two metals.'),
 M('In FEA, refining the mesh until the result stops changing is called…',['validation','a convergence study','calibration','post-processing'],1,'It shows the answer does not depend on element size.'),
 M('A singularity in an FEA model often appears at…',['smooth fillets','sharp re-entrant corners and point loads','free surfaces','the centroid'],1,'Stress there keeps rising as the mesh is refined and is not physical.'),
 M('The purpose of a design review is to…',['assign blame','find problems while they are still cheap to fix','approve the budget','choose colors'],1,'Changes cost more at every later stage.'),
 M('“Requirements traceability” means…',['tracking shipments','linking each requirement to the design feature and test that satisfy it','version control','cost tracking'],1,'It shows nothing was missed and nothing is unjustified.'),
 M('Verification asks whether…',['we built the right thing','we built the thing right','the customer is happy','it is on schedule'],1,'Validation asks whether it is the right thing.'),
 N('A 2 m steel rod (E = 200 GPa) is stressed to 100 MPa. How much does it stretch?',1,'mm',r`$\delta = \sigma L/E = 100\times10^6 \times 2 / 200\times10^9 = 0.001$ m.`,0.02),
 N('A shaft transmits 10 kW at 1,000 rpm. What torque does it carry?',95.5,'N·m',r`$T = P/\omega = 10{,}000/(1000 \times 2\pi/60) = 95.5$.`,1.5),
 N('A factor of safety of 2 is required and the yield strength is 300 MPa. What is the allowable stress?',150,'MPa',r`$300/2$.`,0),
 N('Aluminum expands 23 µm per meter per °C. How much does a 2 m bar grow over a 50 °C rise?',2.3,'mm',r`$23\times10^{-6} \times 2 \times 50 = 0.0023$ m.`,0.05)
]);
})();
