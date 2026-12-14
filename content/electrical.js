/* ELECTRICAL TRACK. Same format as aerospace.js. */
(function(){
var r=String.raw;
GS.track({id:'ee',name:'Electrical',blurb:'Circuits from the first principle up: charge and voltage, then resistors, capacitors, AC, diodes and transistors.',units:[
{name:'Circuit basics',lessons:[
 {id:'basics',title:'Charge, current, voltage',level:1,cards:[
  {h:'Current is charge in motion',eq:r`I = \frac{dQ}{dt}`,defs:[[r`I`,'current, in amperes'],[r`Q`,'charge, in coulombs'],[r`t`,'time, in seconds']],t:'One ampere is one coulomb passing a point each second.'},
  {h:'Voltage is energy per charge',t:'One volt is one joule per coulomb. Voltage is always measured *between two points*. A single point has no voltage by itself.'},
  {h:'The water picture',fig:{n:'loop',R:300},t:'Voltage is like pressure difference. Current is like flow rate. A resistor is a narrow pipe. The picture is not perfect, but it carries you a long way.'},
  {h:'Slow electrons, fast signal',t:'Electrons in a wire drift at well under a millimeter per second. The *signal* moves at a large fraction of light speed, because the field pushes every electron in the wire almost at once.'}
 ],qs:[
  {type:'pairs',q:'Match each unit to what it means.',pairs:[['Volt','joule per coulomb'],['Ampere','coulomb per second'],['Ohm','volt per ampere'],['Watt','joule per second']],why:'Every electrical unit is built from energy, charge and time.'},
  {type:'num',q:'6 coulombs pass through a wire in 2 seconds. What is the current?',a:3,tol:0.02,unit:'A',why:r`$I = Q/t = 6/2 = 3$ A.`},
  {type:'mcq',q:'Voltage is always measured…',opts:['at a single point','between two points','only at the battery','only in AC circuits'],a:1,why:'It is a difference in energy per charge. “Ground” is just the point we agree to call zero.'}
 ]},
 {id:'ohm',title:'Ohm’s law and power',level:1,cards:[
  {h:'Ohm’s law',fig:{n:'loop',R:450},eq:r`V = I R`,defs:[[r`V`,'voltage across the resistor, volts'],[r`I`,'current through it, amperes'],[r`R`,'resistance, ohms']]},
  {h:'Power',eq:r`P = V I = I^{2}R = \frac{V^{2}}{R}`,defs:[[r`P`,'power, in watts: the rate energy turns into heat']],t:'Three forms of one fact. Pick the one that uses what you already know.'},
  {h:'Worked example',given:['9 V battery','450 Ω resistor'],find:'Current, and power in the resistor',steps:[r`Current: $I = V/R = 9/450 = 0.020$ A, or 20 mA`,r`Power: $P = VI = 9 \times 0.020 = 0.18$ W`],so:'A common quarter-watt resistor handles it.'},
  {h:'Why power lines run at high voltage',t:r`The same power at higher voltage needs less current, and wire loss is $I^2R$. Ten times the voltage means one-hundredth the loss.`}
 ],qs:[
  {type:'num',q:'12 V is applied across a 4 Ω resistor. What current flows?',a:3,tol:0.02,unit:'A',why:r`$I = V/R = 12/4 = 3$ A.`},
  {type:'num',q:'How much power does that resistor dissipate?',a:36,tol:0.3,unit:'W',why:r`$P = VI = 12 \times 3 = 36$ W.`},
  {type:'mcq',q:r`Raising transmission voltage tenfold, for the same delivered power, cuts $I^2R$ loss by a factor of…`,opts:['10','20','100','1000'],a:2,why:'Current falls tenfold and loss goes with current squared.'}
 ]},
 {id:'divider',title:'Series, parallel, dividers',level:2,cards:[
  {h:'Series: resistances add',eq:r`R = R_1 + R_2`,t:'The same current flows through every part of a series chain.'},
  {h:'Parallel: conductances add',eq:r`\frac{1}{R} = \frac{1}{R_1} + \frac{1}{R_2}`,t:'Every branch sees the same voltage. The total is always smaller than the smallest branch.'},
  {h:'The voltage divider',fig:{n:'svg',s:'divider'},eq:r`V_{out} = V_{in}\,\frac{R_2}{R_1 + R_2}`,defs:[[r`R_1`,'the resistor on top'],[r`R_2`,'the resistor the output is taken across']]},
  {h:'Dividers are everywhere',t:'A potentiometer is one. Reading a thermistor or a battery voltage with a microcontroller uses one. The catch: connect a load to the output and the ratio shifts.'}
 ],qs:[
  {type:'num',q:'Two 10 kΩ resistors are in parallel. What is the total?',a:5,tol:0.05,unit:'kΩ',why:'Two equal resistors in parallel make half of one.'},
  {type:'num',q:r`$V_{in} = 12$ V, $R_1 = 3$ kΩ, $R_2 = 1$ kΩ. What is $V_{out}$?`,a:3,tol:0.03,unit:'V',why:r`$12 \times \frac{1}{3+1} = 3$ V.`},
  {type:'mcq',q:'The total resistance of resistors in parallel is…',opts:['the sum of them','larger than the largest','smaller than the smallest','their average'],a:2,why:'Each added branch gives current another path, so the total can only fall.'}
 ]},
 {id:'kirchhoff',title:'Kirchhoff’s laws',level:2,cards:[
  {h:'Current law (KCL)',t:'The current flowing into any node equals the current flowing out. Charge does not pile up.'},
  {h:'Voltage law (KVL)',t:'Go around any closed loop and the voltage rises and drops sum to zero. Energy is conserved.'},
  {h:'Worked example',given:['2 A and 3 A flow into a node','1 A flows out through one branch'],find:'Current in the remaining branch',steps:['Current in: $2 + 3 = 5$ A','Current out must also be 5 A','Remaining branch: $5 - 1 = 4$ A, flowing out'],so:'Every node in every circuit obeys this.'},
  {h:'That is the whole toolkit',t:'Nodal analysis, mesh analysis and circuit simulators all apply these two laws, plus each part’s own voltage-current rule, in an organized way.'}
 ],qs:[
  {type:'num',q:'A loop has a 9 V source and three resistors. Two of them drop 4 V and 3 V. What does the third drop?',a:2,tol:0.02,unit:'V',why:r`KVL: $9 - 4 - 3 = 2$ V.`},
  {type:'mcq',q:'Kirchhoff’s current law is a statement of conservation of…',opts:['energy','charge','momentum','voltage'],a:1,why:'Charge entering a node has to leave it.'},
  {type:'mcq',q:'Kirchhoff’s voltage law is a statement of conservation of…',opts:['energy','charge','mass','current'],a:0,why:'A charge that goes around a loop returns to the same energy it started with.'}
 ]}
]},
{name:'Time and frequency',lessons:[
 {id:'rc',title:'Capacitors and RC',level:2,cards:[
  {h:'A capacitor stores charge',eq:r`Q = C V \qquad I = C\,\frac{dV}{dt}`,defs:[[r`C`,'capacitance, in farads'],[r`Q`,'stored charge'],[r`dV/dt`,'how fast the voltage is changing']],t:'Current flows only while the voltage is changing.'},
  {h:'What that means in a circuit',t:'A capacitor blocks steady DC, passes AC, and resists sudden changes in voltage.'},
  {h:'Charging through a resistor',fig:{n:'plot',p:'rc'},eq:r`V(t) = V_s\left(1 - e^{-t/\tau}\right), \quad \tau = RC`,defs:[[r`\tau`,'the time constant, in seconds'],[r`V_s`,'supply voltage']],t:'After one time constant: 63%. After five: over 99%.'},
  {h:'Stored energy',eq:r`E = \tfrac{1}{2} C V^{2}`,t:'The small capacitors beside every chip on a board are local reservoirs. They hand over current faster than the supply can.'}
 ],qs:[
  {type:'num',q:'R = 10 kΩ and C = 100 µF. What is the time constant?',a:1,tol:0.02,unit:'s',why:r`$\tau = RC = 10^{4} \times 10^{-4} = 1$ s.`},
  {type:'mcq',q:'After one time constant, a charging capacitor has reached about…',opts:['37%','50%','63%','99%'],a:2,why:r`$1 - e^{-1} \approx 0.632$.`},
  {type:'mcq',q:'After a long time in a DC circuit, a capacitor behaves like…',opts:['a wire','an open circuit','a battery','a resistor'],a:1,why:'Once its voltage stops changing, no current flows through it.'}
 ]},
 {id:'ac',title:'AC and RMS',level:2,cards:[
  {h:'Alternating current',fig:{n:'ac'},eq:r`v(t) = V_p \sin(2\pi f t)`,defs:[[r`V_p`,'peak voltage'],[r`f`,'frequency, in hertz']]},
  {h:'RMS: the honest average',eq:r`V_{rms} = \frac{V_p}{\sqrt{2}}`,t:'RMS is the DC voltage that would heat a resistor by the same amount. It is the number printed on outlets and appliances.'},
  {h:'Your wall outlet',t:'In the US: 120 V RMS at 60 Hz. The voltage actually swings to about ±170 V, sixty times a second.'},
  {h:'Opposition that depends on frequency',eq:r`X_C = \frac{1}{2\pi f C} \qquad X_L = 2\pi f L`,defs:[[r`X_C`,'capacitive reactance, ohms'],[r`X_L`,'inductive reactance, ohms'],[r`L`,'inductance, in henries']],t:'Capacitors pass high frequencies. Inductors pass low ones. Every filter is built on this.'}
 ],qs:[
  {type:'num',q:'An outlet supplies 120 V RMS. What is the peak voltage, to the nearest volt?',a:170,tol:1,unit:'V',why:r`$120 \times \sqrt2 \approx 170$ V.`},
  {type:'mcq',q:'One cycle of 60 Hz power lasts about…',opts:['1.67 ms','16.7 ms','60 ms','1 s'],a:1,why:r`$T = 1/f = 1/60 \approx 16.7$ ms.`},
  {type:'mcq',q:'As frequency rises, a capacitor’s reactance…',opts:['rises','falls','stays constant','becomes infinite'],a:1,why:r`$X_C = 1/(2\pi f C)$. Higher frequency, less opposition.`}
 ]}
]},
{name:'Semiconductors',lessons:[
 {id:'diodes',title:'Diodes',level:2,cards:[
  {h:'A one-way valve',t:'A diode lets current through in one direction and blocks it in the other.'},
  {h:'It needs a push',fig:{n:'plot',p:'diode'},t:'A silicon diode conducts very little until it has about 0.6 to 0.7 V across it. Past that, current rises exponentially.'},
  {h:'Inside: the p–n junction',t:'Where p-type and n-type silicon meet, carriers recombine and leave a **depletion region** with a built-in field. Forward voltage shrinks it. Reverse voltage widens it.'},
  {h:'Where you meet them',t:'Rectifiers turn AC into DC. A flyback diode across a motor or relay coil absorbs the voltage spike when it switches off. An LED is a diode that emits light as carriers recombine: about 2 V for red, 3 V for blue.'}
 ],qs:[
  {type:'num',q:'You run a red LED (2 V drop) from 5 V and want 10 mA. What series resistor do you need?',a:300,tol:3,unit:'Ω',why:r`$R = (5 - 2)/0.010 = 300$ Ω.`},
  {type:'mcq',q:'A flyback diode across a relay coil protects against…',opts:['reverse battery connection','the inductive voltage spike at turn-off','overheating','radio noise'],a:1,why:'An inductor fights any change in its current. Cut it off and its voltage spikes until the current finds a path. The diode is that path.'},
  {type:'mcq',q:'Under reverse voltage, the depletion region…',opts:['vanishes','shrinks','widens','glows'],a:2,why:'The applied field adds to the built-in one and pulls carriers farther from the junction.'}
 ]},
 {id:'mosfet',title:'MOSFETs as switches',level:3,cards:[
  {h:'A small signal controls a big current',t:'That is what a transistor does. The MOSFET is the most-manufactured device in history. A single phone processor holds billions of them.'},
  {h:'Gate, drain, source',t:'Voltage on the **gate** opens a conducting channel between **drain** and **source**. The gate is insulated, so it draws almost no steady current.'},
  {h:'The low-side switch',t:r`Use an N-channel MOSFET. Put the load between the supply and the drain, and tie the source to ground. Gate above the **threshold voltage** $V_{th}$: on. Gate at 0 V: off.`},
  {h:'On is not perfect',eq:r`P = I^{2} R_{DS(on)}`,defs:[[r`R_{DS(on)}`,'drain-to-source resistance when fully on, often a few milliohms']],t:'Driving it from a 3.3 V or 5 V microcontroller pin? Pick a **logic-level** part, or it will only turn on halfway and run hot.'},
  {h:'PWM',t:'Switch fast and the average power follows the **duty cycle**, the fraction of time spent on. That is how speed controllers throttle motors and how LEDs dim.'}
 ],qs:[
  {type:'num',q:r`10 A flows through a MOSFET with $R_{DS(on)} = 10$ mΩ. How much heat does it make?`,a:1,tol:0.02,unit:'W',why:r`$P = I^2R = 100 \times 0.010 = 1$ W.`},
  {type:'mcq',q:'At DC, the gate of a MOSFET draws…',opts:['the full load current','half the load current','almost no current','exactly 1 mA'],a:2,why:'The gate is a tiny capacitor behind an oxide layer. Current flows only while it charges or discharges.'},
  {type:'mcq',q:'A 12 V supply is switched at 25% duty cycle. The average voltage on the load is…',opts:['3 V','4 V','6 V','12 V'],a:0,why:r`$12 \times 0.25 = 3$ V.`}
 ]}
]}
]});
})();
