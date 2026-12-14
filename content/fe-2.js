/* FE MECHANICAL TRACK, PART 2: mechanics of materials, materials, fluid mechanics, thermodynamics. */
(function(){
var r=String.raw, M=GS.M, N=GS.N, P=GS.P;
GS.extend('fe',[
{name:'Mechanics of materials',lessons:[
 {id:'axial',title:'Axial loading',level:1,cards:[
  {h:'Stress and strain',eq:r`\sigma = \frac{P}{A} \qquad \varepsilon = \frac{\delta}{L} \qquad \sigma = E\varepsilon`,t:'Force per area, elongation per length, and Hooke’s law connecting them through Young’s modulus.'},
  {h:'Deformation',eq:r`\delta = \frac{PL}{AE}`,t:'The most used formula in the section. For a bar made of several segments, compute each and add. Check which segments are in tension and which in compression.'},
  {h:'Poisson’s ratio',eq:r`\nu = -\frac{\varepsilon_{lateral}}{\varepsilon_{axial}}`,t:'Stretch a bar and it gets thinner. For most metals ν is about 0.3. It also links the three elastic constants: G = E / 2(1 + ν).'},
  {h:'Thermal strain',eq:r`\delta_T = \alpha\,L\,\Delta T \qquad \sigma = E\alpha\Delta T \ \text{(if fully restrained)}`,t:'A free bar expands with no stress. Stress appears only when expansion is prevented. That distinction is the whole question.'},
  {h:'Statically indeterminate bars',t:'When equilibrium alone does not give the forces, add a **compatibility** equation: the deformations must fit together. For a bar fixed at both ends, the total change in length is zero.'}
 ],qs:[
  N('A 2 m steel bar (E = 200 GPa, A = 100 mm²) carries 20 kN. How much does it stretch?',2,'mm',r`$\delta = PL/AE = 20{,}000 \times 2/(100\times10^{-6} \times 200\times10^9)$.`,0.03),
  N('A steel bar (α = 12×10⁻⁶ /°C, E = 200 GPa) is fully restrained and heated 50 °C. What stress develops?',120,'MPa',r`$E\alpha\Delta T$.`,1.5),
  N('Axial strain is 0.001 and ν = 0.3. What is the magnitude of the lateral strain?',0.0003,'',r`$\nu \times \varepsilon$.`,0.00001),
  M('A bar heated while free to expand has…',['tensile stress','compressive stress','no stress','shear stress'],2,'Stress needs restraint.')
 ]},
 {id:'torsion',title:'Torsion and shear',level:2,cards:[
  {h:'Shear stress and strain',eq:r`\tau = \frac{V}{A} \qquad \tau = G\gamma`,t:'Average shear stress in a pin or bolt is force over the sheared area. In **double shear** the pin is cut on two planes, so the area doubles.'},
  {h:'Torsion of a round shaft',eq:r`\tau_{max} = \frac{Tc}{J} \qquad J = \frac{\pi d^4}{32}`,defs:[[r`T`,'torque'],[r`c`,'outer radius'],[r`J`,'polar moment of inertia']],t:'Stress is zero at the center and greatest at the surface. For a hollow shaft, subtract the inner J.'},
  {h:'Angle of twist',eq:r`\phi = \frac{TL}{JG}`,t:'In radians. The exact analog of PL/AE.'},
  {h:'Power transmission',eq:r`P = T\omega`,t:'With ω in rad/s. A classic two-step problem: get torque from power and speed, then stress from torque.'},
  {h:'Why hollow shafts',t:'Material near the center carries little stress. Removing it saves a lot of weight for a small loss in strength, which is why drive shafts are tubes.'}
 ],qs:[
  N('A 40 mm solid shaft carries 500 N·m. What is the maximum shear stress?',39.8,'MPa',r`$16T/\pi d^3 = 16 \times 500/(\pi \times 0.04^3)$.`,0.6),
  N('A shaft transmits 20 kW at 1,200 rpm. What is the torque?',159,'N·m',r`$P/\omega = 20{,}000/125.7$.`,2),
  N('A pin in double shear carries 10 kN and has a cross-section of 50 mm². What is the average shear stress?',100,'MPa',r`$10{,}000/(2 \times 50)$.`,1),
  M('In a solid shaft under torsion, shear stress is greatest…',['at the center','at the outer surface','at mid-radius','uniform'],1,r`$\tau = T\rho/J$.`)
 ]},
 {id:'bending',title:'Beams',level:2,cards:[
  {h:'Shear and moment diagrams',eq:r`\frac{dV}{dx} = -w \qquad \frac{dM}{dx} = V`,t:'Load is the slope of shear. Shear is the slope of moment. A point load makes a jump in shear. Moment is greatest where shear crosses zero.'},
  {h:'Flexure formula',eq:r`\sigma = \frac{My}{I} \qquad \sigma_{max} = \frac{M}{S}, \ S = \frac{I}{c}`,t:'Tension on one side of the neutral axis and compression on the other. S is the section modulus, tabulated for standard shapes.'},
  {h:'Transverse shear',eq:r`\tau = \frac{VQ}{Ib} \qquad \tau_{max,rect} = \frac{3V}{2A}`,t:'Greatest at the neutral axis and zero at the top and bottom: the reverse of bending stress.'},
  {h:'Deflection',eq:r`\delta_{cantilever,tip} = \frac{PL^3}{3EI} \qquad \delta_{simple,center} = \frac{PL^3}{48EI} \qquad \delta_{simple,uniform} = \frac{5wL^4}{384EI}`,t:'The handbook has a table of cases. Combine them by superposition when several loads act.'},
  {h:'Key peak moments',t:'Simply supported, central point load: PL/4. Simply supported, uniform load: wL²/8. Cantilever, end load: PL at the wall. Cantilever, uniform load: wL²/2 at the wall.'}
 ],qs:[
  N('A simply supported beam of span 8 m carries 2 kN/m uniformly. What is the maximum moment?',16,'kN·m',r`$wL^2/8 = 2 \times 64/8$.`,0.2),
  N('M = 6 kN·m on a rectangular section 50 mm wide by 120 mm deep. What is the maximum bending stress?',50,'MPa',r`$S = bh^2/6 = 120{,}000$ mm³, so $\sigma = 6\times10^6/120{,}000$.`,0.8),
  N('A rectangular beam of area 6,000 mm² carries a shear of 20 kN. What is the maximum shear stress?',5,'MPa',r`$1.5 \times 20{,}000/6000$.`,0.1),
  M('Bending moment is a maximum where…',['load is zero','shear is zero','deflection is zero','slope is zero'],1,r`$dM/dx = V$.`)
 ]},
 {id:'combined',title:'Combined stress, columns and vessels',level:3,cards:[
  {h:'Principal stresses',eq:r`\sigma_{1,2} = \frac{\sigma_x + \sigma_y}{2} \pm \sqrt{\left(\frac{\sigma_x - \sigma_y}{2}\right)^2 + \tau_{xy}^2}`,t:'The largest and smallest normal stresses at a point, found on planes with no shear. The square-root term alone is the maximum in-plane shear.'},
  {h:'Mohr’s circle',t:'Plot normal stress across and shear stress up. The center is at the average normal stress and the radius is that square root. A rotation of θ in the material is 2θ around the circle.'},
  {h:'Euler buckling',eq:r`P_{cr} = \frac{\pi^2 EI}{(KL)^2}`,defs:[[r`K`,'effective length factor: 1 pinned-pinned, 0.5 fixed-fixed, 0.7 fixed-pinned, 2 fixed-free']],t:'Valid for long, slender columns. Use the smaller I, because the column buckles about its weak axis.'},
  {h:'Thin-walled pressure vessels',eq:r`\sigma_{hoop} = \frac{pr}{t} \qquad \sigma_{axial} = \frac{pr}{2t}`,t:'Hoop stress in a cylinder is twice the axial stress, which is why a hot dog splits lengthwise. A sphere has pr/2t in every direction.'},
  {h:'Superposition',t:'When a member carries axial load, bending and torsion together, compute each stress separately at the point of interest and add like with like. Then find the principal stresses.'}
 ],qs:[
  N('σx = 80 MPa, σy = 0, τxy = 30 MPa. What is the maximum principal stress?',90,'MPa',r`$40 + \sqrt{40^2 + 30^2} = 40 + 50$.`,1),
  N('A cylinder of radius 500 mm and wall 10 mm holds 2 MPa. What is the hoop stress?',100,'MPa',r`$pr/t$.`,1),
  M('For a pinned-pinned column, the effective length factor K is…',['0.5','0.7','1.0','2.0'],2,'A flagpole, fixed-free, is 2.'),
  M('Doubling a column’s length changes its Euler load by a factor of…',['1/2','1/4','2','4'],1,'Length is squared in the denominator.')
 ]}
]},
{name:'Materials',lessons:[
 {id:'matprop',title:'Material properties and testing',level:2,cards:[
  {h:'The tensile test',t:'It gives the modulus, yield strength, ultimate strength, and ductility as percent elongation and reduction of area. The 0.2% offset method defines yield for metals without a sharp yield point.'},
  {h:'Hardness and impact',t:'**Hardness**, by Brinell, Rockwell or Vickers, is resistance to indentation and tracks tensile strength in steels. The **Charpy** test measures the energy absorbed in breaking a notched bar, and reveals the temperature below which steel turns brittle.'},
  {h:'Fatigue and creep',t:'**Fatigue**: failure under repeated load, read from an S–N curve. **Creep**: slow, permanent stretching under steady load at high temperature, important above roughly 40% of the melting point in kelvin.'},
  {h:'Classes of material',t:'**Metals**: strong, ductile, conduct. **Ceramics**: hard, brittle, heat resistant, strong in compression. **Polymers**: light, low stiffness, temperature sensitive. **Composites**: fibers in a matrix, with properties that depend on direction.'},
  {h:'Corrosion',t:'An electrochemical reaction needing an anode, a cathode, a metallic path and an electrolyte. In a galvanic pair the more active metal corrodes. Protect by coating, by a sacrificial anode such as zinc, or by choosing a metal that forms a protective oxide.'}
 ],qs:[
  M('The Charpy test measures…',['hardness','impact energy absorbed in fracture','creep rate','fatigue life'],1,'It is used to find the ductile-to-brittle transition.'),
  M('Creep is deformation that occurs…',['instantly under load','slowly under sustained load at elevated temperature','only in polymers','under cyclic load'],1,'Time-dependent strain.'),
  M('In a galvanic couple, the metal that corrodes is the…',['cathode','more active metal, the anode','thicker one','coated one'],1,'It gives up electrons.'),
  M('Ceramics are typically…',['ductile and conductive','hard, brittle and strong in compression','soft','magnetic'],1,'Their weakness is tension and impact.')
 ]},
 {id:'phase',title:'Phase diagrams and processing',level:3,cards:[
  {h:'Reading a phase diagram',t:'Axes are composition and temperature. Each region shows which phases exist at equilibrium. In a two-phase region, a horizontal tie line gives the composition of each phase at its ends.'},
  {h:'The lever rule',eq:r`W_\alpha = \frac{C_\beta - C_0}{C_\beta - C_\alpha}`,t:'It gives the fraction of each phase. The fraction of one phase is the length of the tie line on the *opposite* side of the overall composition, divided by the whole line.'},
  {h:'Iron and carbon',t:'**Ferrite**: soft, nearly pure iron. **Cementite**: hard iron carbide. **Pearlite**: fine layers of the two, formed at the eutectoid, 0.76% carbon and 727 °C. **Austenite**: the high-temperature phase that can dissolve much more carbon.'},
  {h:'Heat treatment',t:'**Annealing**: heat and cool slowly, giving soft, ductile metal. **Quenching**: cool fast from austenite to trap carbon as hard, brittle **martensite**. **Tempering**: reheat martensite moderately to trade some hardness for toughness.'},
  {h:'Strengthening and working',t:'**Cold working** deforms metal below its recrystallization temperature: stronger, harder, less ductile. **Hot working** deforms it above, without hardening. Other routes: alloying, finer grains and precipitation hardening.'},
  {h:'Manufacturing processes',t:'Casting, forging, rolling, extrusion and drawing shape the bulk. Machining removes material. Welding, brazing and soldering join. Powder metallurgy and additive manufacturing build up. Know one advantage and one limit of each.'}
 ],qs:[
  N('An alloy of 40% B lies in a two-phase region where α holds 10% B and β holds 70% B. What fraction of the alloy is α, in percent?',50,'%',r`$(70-40)/(70-10)$.`,0.5),
  M('Quenching steel from the austenite region produces…',['pearlite','martensite','ferrite','graphite'],1,'Hard and brittle until tempered.'),
  M('Cold working a metal makes it…',['softer and more ductile','stronger and less ductile','lighter','magnetic'],1,'Strain hardening.'),
  M('The eutectoid composition of plain carbon steel is about…',['0.02% C','0.76% C','2.1% C','4.3% C'],1,'It transforms entirely to pearlite.')
 ]}
]},
{name:'Fluid mechanics',lessons:[
 {id:'fstatics',title:'Fluid properties and statics',level:1,cards:[
  {h:'Properties',eq:r`\gamma = \rho g \qquad SG = \frac{\rho}{\rho_{water}} \qquad \nu = \frac{\mu}{\rho}`,t:'Water: 1,000 kg/m³ and 9.81 kN/m³, or 62.4 lbf/ft³. Kinematic viscosity is dynamic viscosity divided by density.'},
  {h:'Pressure with depth',eq:r`p = p_0 + \gamma h`,t:'Pressure depends only on depth, not on the shape of the container. **Gauge** pressure is measured from atmospheric. **Absolute** pressure is gauge plus atmospheric.'},
  {h:'Manometers',t:'Start at one end and move through the tube. Add γh going down, subtract going up. Points at the same level in the same connected fluid are at the same pressure.'},
  {h:'Force on a submerged surface',eq:r`F = \gamma\,h_c\,A \qquad y_{cp} = y_c + \frac{I_c}{y_c A}`,t:'The force is the pressure at the **centroid** times the area. But it acts at the **center of pressure**, which is always below the centroid.'},
  {h:'Buoyancy',eq:r`F_b = \gamma_{fluid}\,V_{displaced}`,t:'A floating body displaces its own weight. The fraction submerged equals its specific gravity relative to the fluid.'}
 ],qs:[
  N('What is the gauge pressure 10 m below the surface of water?',98.1,'kPa',r`$9.81 \times 10$.`,0.5),
  N('A block of specific gravity 0.6 floats in water. What percentage of its volume is submerged?',60,'%','Equal to its specific gravity.',0.5),
  N('A vertical 2 m × 2 m gate has its centroid 3 m below the water surface. What is the hydrostatic force on it?',117.7,'kN',r`$9.81 \times 3 \times 4$.`,1),
  M('The center of pressure on a submerged vertical plate is…',['at the centroid','below the centroid','above the centroid','at the surface'],1,'Pressure grows with depth.')
 ]},
 {id:'fenergy',title:'Continuity, Bernoulli and momentum',level:2,cards:[
  {h:'Continuity',eq:r`Q = A_1V_1 = A_2V_2`,t:'For incompressible flow. Halve the diameter and the area falls to a quarter, so the speed quadruples.'},
  {h:'Bernoulli',eq:r`\frac{p}{\gamma} + \frac{V^2}{2g} + z = \text{constant}`,t:'Each term is a **head**, in meters or feet: pressure head, velocity head and elevation head. Valid along a streamline for steady, incompressible, frictionless flow.'},
  {h:'The energy equation',eq:r`\frac{p_1}{\gamma} + \frac{V_1^2}{2g} + z_1 + h_p = \frac{p_2}{\gamma} + \frac{V_2^2}{2g} + z_2 + h_t + h_L`,t:'Bernoulli with a pump adding head, a turbine removing it, and friction losses. This is the workhorse for pipe systems.'},
  {h:'Flow measurement',eq:r`V = \sqrt{2gh}`,t:'Torricelli: the speed of a jet leaving a tank under head h. A **pitot tube** measures velocity from the difference between stagnation and static pressure. A **venturi** or **orifice** measures flow from the pressure drop.'},
  {h:'Momentum',eq:r`\sum F = \rho Q\,(V_{out} - V_{in})`,t:'For forces on bends, nozzles and vanes. It is a vector equation: write it separately for each direction and mind the signs.'}
 ],qs:[
  N('Water flows at 2 m/s in a 100 mm pipe that narrows to 50 mm. What is the speed in the narrow section?',8,'m/s','Area falls to a quarter.',0.1),
  N('What is the exit speed of a jet from a tank under 5 m of head? (g = 9.81)',9.9,'m/s',r`$\sqrt{2 \times 9.81 \times 5}$.`,0.1),
  N('A jet of 0.01 m³/s of water at 10 m/s strikes a flat plate head-on and stops. What force acts on the plate?',100,'N',r`$\rho Q V = 1000 \times 0.01 \times 10$.`,1),
  M('In the energy equation, each term has units of…',['pressure','length (head)','power','velocity'],1,'Energy per unit weight.')
 ]},
 {id:'pipes',title:'Pipe flow and pumps',level:3,cards:[
  {h:'Laminar or turbulent',eq:r`Re = \frac{\rho V D}{\mu} = \frac{VD}{\nu}`,t:'Below about 2,100 the flow is laminar. Above about 4,000 it is turbulent.'},
  {h:'Friction loss',eq:r`h_f = f\,\frac{L}{D}\,\frac{V^2}{2g}`,t:'The **Darcy–Weisbach** equation. For laminar flow, f = 64/Re. For turbulent flow, read f from the **Moody diagram** using Reynolds number and relative roughness.'},
  {h:'Minor losses',eq:r`h_m = K\,\frac{V^2}{2g}`,t:'For fittings, valves, entrances and exits, each with a loss coefficient K. In short systems with many fittings these are not minor at all.'},
  {h:'Pump power',eq:r`P = \frac{\gamma\,Q\,h}{\eta}`,t:'Water power is weight flow times head. Divide by efficiency for the shaft power required.'},
  {h:'Cavitation and affinity laws',eq:r`Q \propto N \qquad h \propto N^2 \qquad P \propto N^3`,t:'A pump cavitates if the available **NPSH** at its inlet falls below what it requires. The affinity laws say how a pump responds to speed: a 10% faster pump draws 33% more power.'}
 ],qs:[
  N('What is the friction factor for laminar flow at Re = 1,600?',0.04,'',r`$64/Re$.`,0.001),
  N('A pump delivers 0.02 m³/s of water against 30 m of head at 75% efficiency. What shaft power is required?',7.85,'kW',r`$9810 \times 0.02 \times 30/0.75$.`,0.1),
  N('A pump’s speed is doubled. By what factor does its head change?',4,'','Head goes with speed squared.',0),
  M('Cavitation occurs when…',['NPSH available is less than NPSH required','the pump runs too slowly','the fluid is too viscous','discharge pressure is high'],0,'Local pressure falls to the vapor pressure.')
 ]},
 {id:'external',title:'External flow, similitude and compressible flow',level:3,cards:[
  {h:'Drag and lift',eq:r`F_D = C_D\,\tfrac{1}{2}\rho V^2 A \qquad F_L = C_L\,\tfrac{1}{2}\rho V^2 A`,t:'The coefficients come from tables or charts for the shape. For drag, A is usually the frontal area.'},
  {h:'Dimensionless numbers',t:'**Reynolds**: inertia over viscosity. **Mach**: speed over sound speed. **Froude**: inertia over gravity, for free-surface flows. **Weber**: inertia over surface tension. Each tells you which effects matter.'},
  {h:'Similitude',t:'A model test predicts the full-size result only if the governing dimensionless numbers match. For a submerged body or pipe, match Reynolds. For a ship hull or spillway, match Froude.'},
  {h:'Speed of sound and Mach number',eq:r`c = \sqrt{kRT} \qquad Ma = \frac{V}{c}`,t:'For air, k is 1.4 and R is 287 J/kg·K. Flows below about Mach 0.3 may be treated as incompressible.'},
  {h:'Isentropic flow and nozzles',eq:r`\frac{T_0}{T} = 1 + \frac{k-1}{2}Ma^2`,t:'A converging nozzle can reach at most Mach 1, at its exit. To go supersonic the nozzle must then diverge. The handbook tabulates the isentropic ratios against Mach number.'}
 ],qs:[
  N('What is the drag on a body with C_D = 0.5 and frontal area 2 m² in air (1.2 kg/m³) at 20 m/s?',240,'N',r`$0.5 \times 0.5 \times 1.2 \times 400 \times 2$.`,3),
  M('A ship-hull model test should match the prototype’s…',['Reynolds number','Froude number','Mach number','Weber number'],1,'Wave-making is governed by gravity.'),
  N('What is the speed of sound in air at 300 K?',347,'m/s',r`$\sqrt{1.4 \times 287 \times 300}$.`,3),
  M('The highest Mach number reachable in a purely converging nozzle is…',['0.3','1','2','unlimited'],1,'The flow chokes at the exit.')
 ]}
]},
{name:'Thermodynamics',lessons:[
 {id:'props',title:'Properties and the ideal gas',level:1,cards:[
  {h:'State and properties',t:'Two independent intensive properties fix the state of a simple substance. Know the difference between **intensive** properties, such as temperature and pressure, and **extensive** ones, such as volume and energy.'},
  {h:'Ideal gas',eq:r`pv = RT \qquad pV = mRT`,defs:[[r`R`,'specific gas constant: universal constant divided by molar mass. 0.287 kJ/kg·K for air']],t:'Temperature must be absolute. That is the single most common error on the exam.'},
  {h:'Specific heats',eq:r`\Delta u = c_v\Delta T \qquad \Delta h = c_p\Delta T \qquad c_p - c_v = R \qquad k = \frac{c_p}{c_v}`,t:'For air, c_p is about 1.005 and c_v about 0.718 kJ/kg·K, so k is 1.4.'},
  {h:'Steam tables and quality',eq:r`v = v_f + x\,v_{fg} \qquad h = h_f + x\,h_{fg}`,defs:[[r`x`,'quality: the mass fraction that is vapor']],t:'Inside the dome, pressure and temperature are not independent, so you need quality. Left of the dome is compressed liquid. Right of it is superheated vapor.'},
  {h:'Processes',t:'**Isobaric**: constant pressure. **Isochoric**: constant volume. **Isothermal**: constant temperature. **Adiabatic**: no heat transfer. **Isentropic**: adiabatic and reversible, constant entropy.'}
 ],qs:[
  N('What is the specific volume of air at 100 kPa and 300 K?',0.861,'m³/kg',r`$RT/p = 0.287 \times 300/100$.`,0.01),
  N('Water at a given pressure has h_f = 400 and h_fg = 2,000 kJ/kg. What is h at a quality of 0.8?',2000,'kJ/kg',r`$400 + 0.8 \times 2000$.`,5),
  M('An isentropic process is…',['constant temperature','adiabatic and reversible','constant pressure','constant volume'],1,'Entropy stays constant.'),
  N('For air, c_p = 1.005 and R = 0.287 kJ/kg·K. What is c_v?',0.718,'kJ/kg·K',r`$c_p - R$.`,0.003)
 ]},
 {id:'firstlaw',title:'The first law',level:2,cards:[
  {h:'Closed systems',eq:r`Q - W = \Delta U`,t:'Heat in minus work out equals the change in internal energy. Check the sign convention in the handbook and stick to it.'},
  {h:'Boundary work',eq:r`W = \int p\,dV`,t:'The area under the process on a p–V diagram. Constant pressure: pΔV. Constant volume: zero. Isothermal ideal gas: mRT ln(V₂/V₁).'},
  {h:'Open systems, steady flow',eq:r`\dot{Q} - \dot{W} = \dot{m}\left[(h_2 - h_1) + \frac{V_2^2 - V_1^2}{2} + g(z_2 - z_1)\right]`,t:'Enthalpy replaces internal energy because it includes the work of pushing fluid in and out.'},
  {h:'The standard devices',t:'**Turbine**: work out, w = h₁ − h₂. **Compressor or pump**: work in. **Nozzle**: enthalpy becomes kinetic energy. **Throttle**: h₁ = h₂, and nothing else. **Heat exchanger**: no work, heat passes between streams.'},
  {h:'Mixing and heat exchangers',t:'Write an energy balance: energy in equals energy out. For two streams mixing adiabatically, the outlet enthalpy is the mass-weighted average of the inlets.'}
 ],qs:[
  N('A closed system receives 50 kJ of heat and does 20 kJ of work. What is the change in internal energy?',30,'kJ',r`$Q - W$.`,0),
  N('Steam enters a turbine at 3,200 kJ/kg and leaves at 2,400 kJ/kg at 5 kg/s. What power is produced?',4000,'kW',r`$5 \times 800$.`,10),
  M('Across a throttling valve…',['entropy is constant','enthalpy is constant','pressure is constant','temperature always rises'],1,'No work, no heat, negligible kinetic energy change.'),
  N('A gas expands at a constant 200 kPa from 0.1 to 0.3 m³. How much work does it do?',40,'kJ',r`$p\Delta V$.`,0.3)
 ]},
 {id:'secondlaw',title:'The second law and entropy',level:2,cards:[
  {h:'Two statements',t:'**Kelvin–Planck**: no engine can convert heat entirely to work while exchanging heat with a single reservoir. **Clausius**: heat does not flow from cold to hot without work being supplied.'},
  {h:'Carnot limits',eq:r`\eta_{Carnot} = 1 - \frac{T_L}{T_H} \qquad COP_{R} = \frac{T_L}{T_H - T_L} \qquad COP_{HP} = \frac{T_H}{T_H - T_L}`,t:'In absolute temperature. No real device can beat these. A claimed efficiency above Carnot is the wrong answer.'},
  {h:'Entropy',eq:r`dS = \frac{\delta Q_{rev}}{T} \qquad \Delta S_{universe} \ge 0`,t:'Total entropy of system plus surroundings never decreases. It stays constant only for an ideal reversible process.'},
  {h:'Isentropic relations for an ideal gas',eq:r`\frac{T_2}{T_1} = \left(\frac{p_2}{p_1}\right)^{(k-1)/k} = \left(\frac{v_1}{v_2}\right)^{k-1}`,t:'Used for ideal compressors, turbines and nozzles.'},
  {h:'Isentropic efficiency',eq:r`\eta_{turbine} = \frac{h_1 - h_2}{h_1 - h_{2s}} \qquad \eta_{compressor} = \frac{h_{2s} - h_1}{h_2 - h_1}`,t:'Actual compared with ideal. A real turbine produces less than the ideal. A real compressor needs more. Getting the ratio the right way up is most of the problem.'}
 ],qs:[
  N('What is the Carnot efficiency between 600 K and 300 K, in percent?',50,'%',r`$1 - 300/600$.`,0.5),
  N('What is the Carnot COP of a refrigerator operating between 250 K and 300 K?',5,'',r`$250/(300-250)$.`,0.05),
  N('An ideal turbine would give 500 kJ/kg. The real one gives 425 kJ/kg. What is its isentropic efficiency, in percent?',85,'%',r`$425/500$.`,0.5),
  M('For any real process, the entropy of the universe…',['decreases','stays the same','increases','is zero'],2,'It is constant only for reversible processes.')
 ]},
 {id:'cycles',title:'Power and refrigeration cycles',level:3,cards:[
  {h:'Rankine',eq:r`\eta = \frac{w_{turbine} - w_{pump}}{q_{in}}`,t:'The steam power cycle: pump, boiler, turbine, condenser. Efficiency rises with higher boiler pressure, superheat, lower condenser pressure, reheat and regeneration.'},
  {h:'Otto',eq:r`\eta = 1 - \frac{1}{r^{k-1}}`,defs:[[r`r`,'compression ratio']],t:'The ideal spark-ignition engine. Efficiency depends only on compression ratio, which is limited by knock.'},
  {h:'Diesel',t:'Compression ignition, with heat added at constant pressure. For the same compression ratio it is slightly less efficient than Otto, but diesels run at much higher ratios, so in practice they win.'},
  {h:'Brayton',eq:r`\eta = 1 - \frac{1}{r_p^{(k-1)/k}}`,defs:[[r`r_p`,'pressure ratio']],t:'The gas turbine: compressor, combustor, turbine. A large share of turbine output goes back into driving the compressor.'},
  {h:'Vapor-compression refrigeration',eq:r`COP = \frac{q_L}{w_{in}} = \frac{h_1 - h_4}{h_2 - h_1}`,t:'Evaporator, compressor, condenser, expansion valve. Read the four enthalpies from a pressure–enthalpy chart or table. One ton of refrigeration is 12,000 Btu/h, or 3.517 kW.'}
 ],qs:[
  N('What is the ideal Otto efficiency at a compression ratio of 8 (k = 1.4), in percent?',56.5,'%',r`$1 - 8^{-0.4}$.`,0.6),
  N('A refrigerator removes 12 kW with 3 kW of compressor power. What is its COP?',4,'',r`$12/3$.`,0.03),
  M('Which change raises Rankine cycle efficiency?',['Raising condenser pressure','Lowering condenser pressure','Lowering boiler pressure','Removing superheat'],1,'It lowers the temperature of heat rejection.'),
  M('In a Brayton cycle, a large part of the turbine’s work…',['is lost as heat','drives the compressor','runs the pump','is stored'],1,'The back-work ratio is high.')
 ]},
 {id:'hvac',title:'Mixtures, psychrometrics and combustion',level:3,cards:[
  {h:'Gas mixtures',eq:r`p = \sum p_i \qquad p_i = y_i\,p`,t:'Dalton’s law: each gas contributes a partial pressure equal to its mole fraction times the total.'},
  {h:'Humidity',eq:r`\phi = \frac{p_v}{p_g} \qquad \omega = 0.622\,\frac{p_v}{p - p_v}`,defs:[[r`\phi`,'relative humidity'],[r`\omega`,'humidity ratio: mass of water vapor per mass of dry air']],t:'The **dew point** is the temperature at which the air would become saturated if cooled at constant pressure.'},
  {h:'The psychrometric chart',t:'Dry-bulb temperature along the bottom, humidity ratio up the side, curved lines of relative humidity, and diagonal lines of wet-bulb temperature and enthalpy. Any two properties locate the state.'},
  {h:'Air-conditioning processes',t:'**Sensible heating or cooling**: horizontal on the chart. **Cooling with dehumidification**: down and to the left, past the dew point. **Evaporative cooling**: along a constant wet-bulb line. **Mixing**: on the straight line between the two streams.'},
  {h:'Combustion',eq:r`\text{CH}_4 + 2\,\text{O}_2 \rightarrow \text{CO}_2 + 2\,\text{H}_2\text{O}`,t:'Balance carbon, then hydrogen, then oxygen. Air is 3.76 moles of nitrogen per mole of oxygen. **Stoichiometric** air is just enough for complete combustion. **Excess air** is quoted as a percentage above it. The **heating value** is the heat released per unit of fuel.'}
 ],qs:[
  N('How many moles of O₂ are needed to burn one mole of methane completely?',2,'','From the balanced equation.',0),
  M('The dew point is the temperature at which…',['water boils','air becomes saturated when cooled at constant pressure','ice forms','humidity is zero'],1,'Cool further and water condenses.'),
  M('Sensible heating of air appears on the psychrometric chart as…',['a vertical line','a horizontal line to the right','a curve','a point'],1,'Humidity ratio does not change.'),
  N('Air at 100 kPa is 21% oxygen by mole. What is the partial pressure of oxygen?',21,'kPa',r`$0.21 \times 100$.`,0.2)
 ]}
]}
]);
})();
