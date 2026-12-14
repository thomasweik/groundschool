/* FE MECHANICAL TRACK, PART 3: heat transfer, measurements and controls, mechanical design, plus a practice bank. */
(function(){
var r=String.raw, M=GS.M, N=GS.N, P=GS.P;
GS.extend('fe',[
{name:'Heat transfer',lessons:[
 {id:'conduction',title:'Conduction',level:2,cards:[
  {h:'Fourier’s law',eq:r`\dot{Q} = \frac{kA\,\Delta T}{L}`,defs:[[r`k`,'thermal conductivity, W/m·K'],[r`L`,'thickness in the direction of heat flow']],t:'Heat flows down the temperature gradient. Copper conducts at about 400 W/m·K, steel 50, glass 1, insulation 0.04.'},
  {h:'Thermal resistance',eq:r`R_{cond} = \frac{L}{kA} \qquad R_{conv} = \frac{1}{hA} \qquad \dot{Q} = \frac{\Delta T}{\sum R}`,t:'Treat heat flow like current and temperature difference like voltage. Layers in series add. This turns a composite wall into a one-line problem.'},
  {h:'Cylinders',eq:r`R_{cyl} = \frac{\ln(r_2/r_1)}{2\pi k L}`,t:'For pipe walls and pipe insulation, where the area grows with radius.'},
  {h:'Critical radius',eq:r`r_{cr} = \frac{k}{h}`,t:'Adding insulation to a thin wire or small tube can *increase* heat loss, because the larger surface helps convection more than the insulation hinders conduction. Above the critical radius, insulation always helps.'},
  {h:'Fins',t:'A fin adds surface area. It is worthwhile when convection is poor, which is why fins go on the air side of a radiator. Fin efficiency compares actual heat transfer with what the fin would give if it were all at the base temperature.'}
 ],qs:[
  N('A 0.2 m thick wall (k = 0.8 W/m·K, 10 m²) has 20 °C across it. What is the heat flow?',800,'W',r`$0.8 \times 10 \times 20/0.2$.`,8),
  N('Two layers in series have resistances of 0.5 and 1.5 K/W with 40 K across them. What is the heat flow?',20,'W',r`$40/2$.`,0.2),
  N('Insulation has k = 0.05 W/m·K and h = 10 W/m²·K. What is the critical radius?',5,'mm',r`$k/h = 0.005$ m.`,0.1),
  M('Fins are most effective on a surface where…',['convection is strong','the convection coefficient is low','no heat flows','radiation dominates'],1,'They add area where area is the bottleneck.')
 ]},
 {id:'convection',title:'Convection and heat exchangers',level:3,cards:[
  {h:'Newton’s law of cooling',eq:r`\dot{Q} = hA\,(T_s - T_\infty)`,t:'All the difficulty is hidden in h, the convection coefficient, which depends on the fluid, the speed and the geometry.'},
  {h:'Dimensionless groups',eq:r`Nu = \frac{hL}{k} \qquad Pr = \frac{\nu}{\alpha} \qquad Re = \frac{VL}{\nu}`,t:'Correlations in the handbook give the Nusselt number from Reynolds and Prandtl for forced flow, or from the Rayleigh number for natural convection. Then h comes from Nu.'},
  {h:'Typical values',t:'Natural convection in air: 5 to 25 W/m²·K. Forced air: 25 to 250. Forced water: hundreds to several thousand. Boiling and condensation: thousands to tens of thousands.'},
  {h:'Log mean temperature difference',eq:r`\dot{Q} = UA\,\Delta T_{lm} \qquad \Delta T_{lm} = \frac{\Delta T_1 - \Delta T_2}{\ln(\Delta T_1/\Delta T_2)}`,t:'The right average temperature difference for a heat exchanger. Counterflow gives a larger one than parallel flow for the same inlet and outlet temperatures, so it needs less area.'},
  {h:'Effectiveness–NTU',eq:r`\varepsilon = \frac{\dot{Q}}{\dot{Q}_{max}} \qquad \dot{Q}_{max} = C_{min}(T_{h,in} - T_{c,in})`,t:'Use this method when the outlet temperatures are unknown. NTU is UA divided by the smaller heat capacity rate.'},
  {h:'Lumped capacitance',eq:r`Bi = \frac{hL_c}{k} < 0.1 \qquad \frac{T - T_\infty}{T_i - T_\infty} = e^{-t/\tau}, \ \tau = \frac{\rho V c}{hA}`,t:'If the Biot number is small, the object is nearly uniform in temperature and simply cools exponentially.'}
 ],qs:[
  N('A 2 m² plate at 80 °C sits in 20 °C air with h = 15 W/m²·K. What is the heat loss?',1800,'W',r`$15 \times 2 \times 60$.`,15),
  N('A heat exchanger has end temperature differences of 60 K and 20 K. What is the log mean temperature difference?',36.4,'K',r`$40/\ln 3$.`,0.5),
  M('For the same terminal temperatures, which arrangement needs less area?',['Parallel flow','Counterflow','They are equal','Crossflow always'],1,'Its mean temperature difference is larger.'),
  M('The lumped capacitance method is valid when the Biot number is…',['greater than 10','less than about 0.1','exactly 1','negative'],1,'Internal resistance is negligible next to surface resistance.')
 ]},
 {id:'radiation',title:'Radiation',level:2,cards:[
  {h:'Stefan–Boltzmann',eq:r`\dot{Q} = \varepsilon\,\sigma\,A\,T^4 \qquad \sigma = 5.67\times10^{-8}\ \text{W/m}^2\text{K}^4`,t:'Emitted power goes with the fourth power of absolute temperature. Doubling the kelvin temperature multiplies radiation by sixteen.'},
  {h:'Emissivity',t:'A **blackbody** has emissivity 1: it emits the maximum possible and absorbs everything. Real surfaces are lower. Polished metal is around 0.05. Paint, of any color, is around 0.9.'},
  {h:'Net exchange with surroundings',eq:r`\dot{Q} = \varepsilon\,\sigma\,A\,(T_s^4 - T_{sur}^4)`,t:'For a small object in a large enclosure. Always in kelvin.'},
  {h:'What happens to incoming radiation',eq:r`\alpha + \rho + \tau = 1`,t:'It is absorbed, reflected or transmitted. For an opaque surface the transmitted part is zero. Kirchhoff’s law says a good absorber is an equally good emitter at the same wavelength.'},
  {h:'View factors',t:'The fraction of radiation leaving one surface that lands on another. All the view factors from a surface sum to 1, and area times view factor is the same in both directions. Radiation shields work by adding surfaces in between.'}
 ],qs:[
  N('A blackbody of 1 m² is at 500 K. How much power does it emit?',3544,'W',r`$5.67\times10^{-8} \times 500^4$.`,30),
  M('If a surface’s absolute temperature doubles, its emitted radiation increases by a factor of…',['2','4','8','16'],3,'Fourth power.'),
  M('A good absorber of radiation at a given wavelength is also…',['a poor emitter','a good emitter','transparent','a perfect reflector'],1,'Kirchhoff’s law.'),
  M('For an opaque surface, absorptivity plus reflectivity equals…',['0','0.5','1','2'],2,'Nothing is transmitted.')
 ]}
]},
{name:'Measurements, instrumentation and controls',lessons:[
 {id:'measure',title:'Sensors and uncertainty',level:2,cards:[
  {h:'Accuracy and precision',t:'**Accuracy** is closeness to the true value. **Precision** is repeatability. A scale that always reads two kilograms heavy is precise and inaccurate. Systematic error shifts every reading. Random error scatters them.'},
  {h:'Common sensors',t:'**Thermocouple**: two metals produce a voltage that depends on temperature. **RTD**: a metal’s resistance rises with temperature. **Thermistor**: a semiconductor whose resistance changes steeply. **Strain gauge**: resistance changes with stretch. **LVDT**: displacement. **Pitot tube**: velocity. **Bourdon tube**: pressure.'},
  {h:'The strain gauge',eq:r`GF = \frac{\Delta R / R}{\varepsilon}`,t:'The gauge factor is about 2 for metal foil. The resistance change is tiny, so it is read with a **Wheatstone bridge**, which converts it to a measurable voltage and can cancel temperature effects.'},
  {h:'Combining uncertainties',eq:r`w_R = \sqrt{\left(\frac{\partial R}{\partial x_1}w_1\right)^2 + \left(\frac{\partial R}{\partial x_2}w_2\right)^2 + \dots}`,t:'The Kline–McClintock method. For a product or quotient, the *relative* uncertainties add in quadrature.'},
  {h:'Sampling',t:'Sample at more than twice the highest frequency in the signal, or it will alias into a false lower frequency. An n-bit converter divides its range into 2ⁿ steps.'}
 ],qs:[
  M('A sensor that gives tightly grouped readings far from the true value is…',['accurate, not precise','precise, not accurate','both','neither'],1,'It has a systematic error.'),
  N('A strain gauge with a gauge factor of 2 sees a strain of 0.001. What is its fractional change in resistance?',0.002,'',r`$GF \times \varepsilon$.`,0.00005),
  N('Power is computed as V × I. V is uncertain by 3% and I by 4%. What is the uncertainty in power, in percent?',5,'%',r`$\sqrt{3^2 + 4^2}$.`,0.1),
  N('A signal contains frequencies up to 500 Hz. What is the minimum sampling rate?',1000,'Hz','Twice the highest frequency.',0)
 ]},
 {id:'controls',title:'Control systems',level:3,cards:[
  {h:'Block diagrams',eq:r`\frac{Y}{R} = \frac{G}{1 + GH}`,defs:[[r`G`,'forward path'],[r`H`,'feedback path']],t:'The closed-loop transfer function for negative feedback. Blocks in series multiply. Blocks in parallel add.'},
  {h:'Poles and stability',t:'The poles are the roots of the characteristic equation, 1 + GH = 0. A system is stable only if every pole has a negative real part. The Routh–Hurwitz test checks that without solving for the roots.'},
  {h:'First-order response',eq:r`G(s) = \frac{K}{\tau s + 1}`,t:'A step input gives an exponential rise: 63.2% of the final value after one time constant, and settled within 2% after four.'},
  {h:'Second-order response',eq:r`G(s) = \frac{\omega_n^2}{s^2 + 2\zeta\omega_n s + \omega_n^2}`,t:'The damping ratio sets the character. Lower ζ means faster rise and more overshoot. Settling time to within 2% is about 4/(ζωₙ).'},
  {h:'Steady-state error',eq:r`e_{ss} = \lim_{s\to0} s\,E(s)`,t:'By the final value theorem. A system with no integrator in the loop has a constant error to a step input. Adding integral action removes it, which is what the I in PID is for.'}
 ],qs:[
  N('A unity-feedback loop has forward gain G = 9. What is the closed-loop gain?',0.9,'',r`$9/(1+9)$.`,0.005),
  M('A system is stable if all its poles lie…',['on the imaginary axis','in the left half of the s-plane','in the right half','at the origin'],1,'Negative real parts mean decaying responses.'),
  N('A first-order system has a time constant of 2 s. After a step, what percentage of the final value is reached at t = 2 s?',63.2,'%',r`$1 - e^{-1}$.`,0.5),
  M('Adding integral action to a controller…',['increases steady-state error','eliminates steady-state error to a step','adds damping','removes all poles'],1,'It keeps acting until the error is zero.')
 ]}
]},
{name:'Mechanical design and analysis',lessons:[
 {id:'failure',title:'Failure theories and fatigue',level:3,cards:[
  {h:'Ductile materials',eq:r`\sigma' = \sqrt{\sigma_1^2 - \sigma_1\sigma_2 + \sigma_2^2} \le S_y`,t:'The **distortion energy** theory, giving the von Mises stress, matches experiments best. The **maximum shear stress** theory, Tresca, is slightly more conservative: yield when the maximum shear reaches half the yield strength.'},
  {h:'Brittle materials',t:'They fail by fracture, not yield, and are much stronger in compression than tension. Use the maximum normal stress or the Coulomb–Mohr theory, with ultimate strengths.'},
  {h:'Stress concentration',eq:r`\sigma_{max} = K_t\,\sigma_{nom}`,t:'Read K_t from charts by geometry. It matters greatly for brittle materials and for fatigue. For a ductile part under a single static load, local yielding relieves it.'},
  {h:'The S–N curve',t:'Stress amplitude against cycles to failure. Steels level off at an **endurance limit**, roughly half the ultimate strength for a polished specimen, then reduced by factors for surface finish, size, loading and reliability.'},
  {h:'Mean stress',eq:r`\frac{\sigma_a}{S_e} + \frac{\sigma_m}{S_{ut}} = \frac{1}{n}`,defs:[[r`\sigma_a`,'alternating stress'],[r`\sigma_m`,'mean stress'],[r`n`,'factor of safety']],t:'The **Goodman** line. A tensile mean stress lowers the alternating stress a part can survive.'}
 ],qs:[
  N('Principal stresses are 100 MPa and 0. What is the von Mises stress?',100,'MPa','Uniaxial stress: it equals the applied stress.',0.5),
  N('Sy = 300 MPa. By the maximum shear stress theory, at what shear stress does yielding begin?',150,'MPa',r`$S_y/2$.`,1),
  N('σa = 100 MPa, σm = 100 MPa, Se = 200 MPa, Sut = 400 MPa. What is the Goodman factor of safety?',1.33,'',r`$1/(0.5 + 0.25)$.`,0.02),
  M('The endurance limit of steel is roughly what fraction of its ultimate strength, before correction factors?',['10%','50%','90%','100%'],1,'For a polished rotating-beam specimen.')
 ]},
 {id:'elements',title:'Springs, fasteners and bearings',level:2,cards:[
  {h:'Helical springs',eq:r`k = \frac{G d^4}{8 D^3 N}`,defs:[[r`d`,'wire diameter'],[r`D`,'mean coil diameter'],[r`N`,'active coils']],t:'Wire diameter to the fourth power: a slightly thicker wire is a much stiffer spring. The wire is loaded in torsion.'},
  {h:'Bolted joints',t:'A bolt is tightened to a **preload** that clamps the members. When an external load is applied, the stiffer members take most of it, and the bolt sees only a fraction. That protects it from fatigue. Proof strength is the highest stress a bolt takes without permanent set.'},
  {h:'Threads',t:'A thread is specified by diameter and pitch. Lead is the axial travel per turn. For a power screw, torque rises with load, mean diameter, friction and lead angle, and the screw is **self-locking** if friction exceeds the tangent of the lead angle.'},
  {h:'Rolling bearings',eq:r`L_{10} = \left(\frac{C}{P}\right)^a`,defs:[[r`L_{10}`,'life in millions of revolutions that 90% of bearings exceed'],[r`C`,'basic dynamic load rating'],[r`a`,'3 for ball bearings, 10/3 for roller bearings']],t:'Halve the load on a ball bearing and it lasts eight times as long.'},
  {h:'Welds',t:'A fillet weld is sized by its leg and fails through its **throat**, which is 0.707 times the leg. The shear stress is the load divided by throat area.'}
 ],qs:[
  N('A ball bearing has C = 20 kN and carries P = 5 kN. What is its L10 life in millions of revolutions?',64,'',r`$(20/5)^3$.`,0.5),
  N('A spring’s wire diameter is doubled, all else equal. By what factor does its stiffness change?',16,'',r`$d^4$.`,0),
  N('A fillet weld has a 10 mm leg. What is its throat?',7.07,'mm',r`$0.707 \times 10$.`,0.05),
  M('Bolt preload improves fatigue resistance because…',['it removes all load','the clamped members carry most of the fluctuating load','it hardens the bolt','it lubricates the threads'],1,'The bolt sees a smaller stress range.')
 ]},
 {id:'power',title:'Gears, shafts and power transmission',level:2,cards:[
  {h:'Gear ratio',eq:r`\frac{\omega_1}{\omega_2} = \frac{N_2}{N_1} = \frac{d_2}{d_1}`,t:'Speed goes inversely with tooth count. Torque goes the other way, less losses. In a train, multiply the ratios of each mesh. An idler gear changes direction, not ratio.'},
  {h:'Gear geometry',eq:r`m = \frac{d}{N} \qquad P_d = \frac{N}{d}`,t:'Module, in millimeters per tooth, or diametral pitch, in teeth per inch. Two gears mesh only if these match. The pressure angle, usually 20°, sets the direction of the tooth force.'},
  {h:'Gear forces',eq:r`W_t = \frac{2T}{d} \qquad W_r = W_t\tan\phi`,t:'The tangential force transmits the torque. The radial force pushes the gears apart and loads the bearings.'},
  {h:'Shafts',t:'A shaft usually carries bending and torsion together. Bending is fully reversed as the shaft turns, so it is a fatigue load even when the applied force is steady. Design combines the two with a failure theory.'},
  {h:'Belts, clutches and brakes',eq:r`\frac{T_1}{T_2} = e^{\mu\theta} \qquad P = (T_1 - T_2)\,v`,t:'The belt equation gives the ratio of tight-side to slack-side tension before slipping. More wrap angle or more friction allows more torque.'}
 ],qs:[
  N('A 20-tooth pinion drives an 80-tooth gear. The pinion turns at 1,200 rpm. What is the gear’s speed?',300,'rpm',r`$1200 \times 20/80$.`,0),
  N('A gear of 100 mm pitch diameter transmits 50 N·m. What is the tangential force?',1000,'N',r`$2T/d = 100/0.1$.`,5),
  N('A gear has 40 teeth and a module of 2.5 mm. What is its pitch diameter?',100,'mm',r`$mN$.`,0),
  M('Bending stress in a rotating shaft under a steady transverse load is…',['static','fully reversed each revolution','zero','always compressive'],1,'Each fiber goes from tension to compression and back.')
 ]}
]}
]);

GS.addBank('fe',[
 N('Convert 72 km/h to m/s.',20,'m/s',r`$72/3.6$.`,0),
 N('How many newtons is a force of 1 lbf, to one decimal?',4.4,'N','4.448 N.',0.1),
 N(r`What is $\frac{d}{dx}(e^{3x})$ at $x = 0$?`,3,'',r`$3e^{3x}$.`,0),
 N('How many permutations are there of 4 distinct items taken 2 at a time?',12,'',r`$4!/2!$.`,0),
 N('A fair die is rolled. What is the probability of a 5 or a 6, as a decimal?',0.333,'',r`$2/6$.`,0.005),
 N('5,000 is borrowed at 6% simple annual interest for 3 years. How much interest is owed?',900,'',r`$5000 \times 0.06 \times 3$.`,0),
 M('Which is the most heavily weighted group of topics on the FE Mechanical exam?',['Ethics and economics','Thermal-fluid and mechanics topics','Electricity','Mathematics alone'],1,'Dynamics, mechanics of materials, fluids, thermodynamics, heat transfer and design make up well over half.'),
 N('Three 9 Ω resistors are in parallel. What is the total?',3,'Ω',r`$9/3$.`,0),
 N('A 4 μF and a 6 μF capacitor are in parallel. What is the total capacitance?',10,'μF','Capacitors in parallel add.',0),
 N('A cantilever beam 3 m long carries 2 kN at its tip. What is the moment at the wall?',6,'kN·m',r`$PL$.`,0),
 N('A cable supports 500 N at 30° from vertical. What is the vertical component of its tension, if tension is 500 N?',433,'N',r`$500\cos30^\circ$.`,2),
 N('A stone is dropped from 45 m. How long does it take to land? (g = 9.81)',3.03,'s',r`$\sqrt{2h/g}$.`,0.03),
 N('A 5 kg mass moves at 4 m/s. What is its kinetic energy?',40,'J',r`$\tfrac12 mv^2$.`,0),
 N('A 2 kg mass hangs on a spring and deflects it 20 mm. What is the spring stiffness? (g = 9.81)',981,'N/m',r`$mg/\delta$.`,5),
 N('What is the polar moment of inertia of a solid 20 mm shaft, in mm⁴?',15708,'mm⁴',r`$\pi d^4/32$.`,100),
 N('A 3 m rod of steel (α = 12×10⁻⁶/°C) warms by 40 °C. How much does it lengthen?',1.44,'mm',r`$12\times10^{-6} \times 3000 \times 40$.`,0.02),
 M('Which test determines a material’s yield strength?',['Charpy','Tensile test','Brinell','Fatigue test'],1,'From the stress–strain curve.'),
 M('Tempering quenched steel…',['makes it harder','reduces brittleness at some cost in hardness','melts it','removes carbon'],1,'Tempered martensite is tough.'),
 N('What is the pressure at 20 m depth in oil of specific gravity 0.8, in kPa gauge?',157,'kPa',r`$0.8 \times 9.81 \times 20$.`,1.5),
 N('Oil with ν = 1×10⁻⁴ m²/s flows at 2 m/s in a 50 mm pipe. What is the Reynolds number?',1000,'',r`$VD/\nu$.`,5),
 N('A pump’s speed rises by 10%. By about what percentage does its power rise?',33,'%',r`$1.1^3 = 1.331$.`,1),
 N('2 kg of air (c_v = 0.718 kJ/kg·K) is heated 50 K at constant volume. How much heat is added?',71.8,'kJ',r`$m c_v \Delta T$.`,0.5),
 N('A heat engine takes in 1,000 kJ and rejects 600 kJ. What is its efficiency, in percent?',40,'%',r`$(1000-600)/1000$.`,0.3),
 N('What is the Carnot COP of a heat pump between 280 K and 300 K?',15,'',r`$300/20$.`,0.1),
 M('In the vapor dome, pressure and temperature are…',['independent','dependent on each other','both zero','unrelated to phase'],1,'So quality is needed to fix the state.'),
 N('What is the thermal resistance of a 0.1 m slab of area 2 m² and k = 0.5 W/m·K?',0.1,'K/W',r`$L/kA$.`,0.002),
 N('A surface with ε = 0.8 and area 1 m² at 400 K radiates how much power?',1161,'W',r`$0.8 \times 5.67\times10^{-8} \times 400^4$.`,12),
 M('The Nusselt number is the ratio of…',['inertia to viscosity','convective to conductive heat transfer','momentum to thermal diffusivity','buoyancy to viscosity'],1,r`$Nu = hL/k$.`),
 M('The Prandtl number compares…',['momentum diffusivity to thermal diffusivity','inertia to gravity','speed to sound speed','conduction to radiation'],0,r`$Pr = \nu/\alpha$.`),
 M('A thermocouple measures temperature by…',['resistance change','a voltage produced at a junction of two metals','pressure','expansion of a liquid'],1,'The Seebeck effect.'),
 N('How many discrete levels does a 10-bit analog-to-digital converter have?',1024,'',r`$2^{10}$.`,0),
 M('A system with a pole in the right half of the s-plane is…',['stable','unstable','critically damped','marginally stable'],1,'Its response grows without bound.'),
 N('A second-order system has ζ = 0.5 and ωn = 4 rad/s. What is its 2% settling time?',2,'s',r`$4/(\zeta\omega_n)$.`,0.05),
 N('A roller bearing has C = 40 kN and P = 10 kN. What is its L10 life in millions of revolutions?',102,'',r`$4^{10/3} = 101.6$.`,2),
 N('A compound train has ratios of 3:1 and 4:1. What is the overall reduction?',12,'','Ratios multiply.',0),
 N('Factor of safety is 2.5 and yield strength is 250 MPa. What is the allowable stress?',100,'MPa',r`$250/2.5$.`,0),
 M('A patent in the US generally lasts…',['5 years','20 years from filing','50 years','forever'],1,'For utility patents.'),
 M('An engineer should perform services only…',['when paid enough','in areas of their competence','with a contract','in their home state'],1,'A core rule of professional conduct.')
]);
})();
