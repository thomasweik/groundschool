/* ELECTRICAL, PART 2. Adds units to the electrical track. */
(function(){
var r=String.raw, M=GS.M, N=GS.N, P=GS.P;
GS.extend('ee',[
{name:'Signals',lessons:[
 {id:'inductors',title:'Inductors',level:2,cards:[
  {h:'The capacitor’s mirror image',eq:r`V = L\,\frac{dI}{dt}`,defs:[[r`L`,'inductance, in henries'],[r`dI/dt`,'how fast the current is changing']],t:'An inductor is a coil. It stores energy in a magnetic field and resists any change in its **current**.'},
  {h:'What that means',t:'Steady DC passes through as if the coil were plain wire. Fast changes are opposed. It is the opposite of a capacitor, which blocks DC and passes fast changes.'},
  {h:'RL time constant',eq:r`\tau = \frac{L}{R}`,t:'Switch a voltage onto a resistor and inductor in series and the current rises along the same exponential curve as a charging capacitor: 63% after one time constant.'},
  {h:'Kickback',t:'Open a switch on a coil carrying current and the current has nowhere to go. The inductor raises its voltage, to hundreds of volts if it must, to keep the current flowing. That arc kills transistors. A flyback diode gives the current a safe loop.'},
  {h:'Stored energy and uses',eq:r`E = \tfrac{1}{2} L I^{2}`,t:'Switching power supplies use this deliberately: charge the coil’s field, then release it at a different voltage. Motors and relays are inductors whether you want them to be or not.'}
 ],qs:[
  N('L = 10 mH and R = 5 Ω. What is the time constant?',2,'ms',r`$\tau = L/R = 0.010/5 = 0.002$ s.`,0.03),
  M('To steady DC, an ideal inductor looks like…',['an open circuit','a plain wire','a battery','a capacitor'],1,'No change in current, no voltage across it.'),
  M('You suddenly interrupt the current in a coil. The coil responds with…',['nothing','a large voltage spike','a drop to zero volts','a steady hum'],1,r`$V = L\,dI/dt$. A fast change in current means a large voltage.`),
  N('How much energy is stored in a 2 H inductor carrying 3 A?',9,'J',r`$\tfrac12(2)(3)^2 = 9$ J.`,0.1)
 ]},
 {id:'filters',title:'Filters',level:2,cards:[
  {h:'A divider that depends on frequency',t:'Build a voltage divider with a resistor on top and a capacitor on the bottom. At low frequency the capacitor’s reactance is huge, so nearly all the signal appears at the output. At high frequency it is tiny, and the output is shorted away. That is a **low-pass filter**.'},
  {h:'Cutoff frequency',fig:{n:'plot',p:'lowpass'},eq:r`f_c = \frac{1}{2\pi R C}`,t:'At the cutoff, the output is 70.7% of the input. That is half the power, also called the −3 dB point.'},
  {h:'The slope',t:'Well above cutoff, a single RC stage cuts the amplitude tenfold for every tenfold rise in frequency: 20 dB per decade. Stack stages for a steeper wall.'},
  {h:'Flip it',t:'Swap the two parts, capacitor on top and resistor on the bottom, and you get a **high-pass filter**. It blocks DC and slow drift and passes fast changes.'},
  {h:'Where they hide',t:'Smoothing a PWM output into a steady voltage. Cleaning a sensor signal before it is digitized. Debouncing a push button. Splitting bass and treble between speakers. All of them are this circuit.'}
 ],qs:[
  N('R = 1.6 kΩ and C = 0.1 µF. What is the cutoff frequency?',995,'Hz',r`$1/(2\pi \times 1600 \times 10^{-7}) \approx 995$ Hz.`,15),
  M('At the cutoff frequency, the output amplitude is about…',['100% of the input','70.7% of the input','50% of the input','zero'],1,r`$1/\sqrt2$, which is half the power.`),
  M('For a single RC low-pass, a signal ten times above cutoff comes out at about…',['the same size','half','one-tenth','one-hundredth'],2,'20 dB per decade means a factor of ten in amplitude.'),
  M('A high-pass filter blocks…',['DC and slow changes','high frequencies','everything','only noise'],0,'The series capacitor will not pass a steady voltage.')
 ]},
 {id:'opamps',title:'Op-amps',level:3,cards:[
  {h:'A difference amplifier with absurd gain',t:'An operational amplifier multiplies the difference between its two inputs by 100,000 or more. Used raw, the output just slams into one supply rail or the other.'},
  {h:'Feedback tames it',t:'Connect the output back to the inverting input and the op-amp becomes precise. Two rules then describe almost everything. One: no current flows into the inputs. Two: the output does whatever it takes to make the two inputs equal.'},
  {h:'Non-inverting amplifier',eq:r`G = 1 + \frac{R_f}{R_g}`,defs:[[r`R_f`,'feedback resistor, output to inverting input'],[r`R_g`,'resistor from inverting input to ground']],t:'The gain is set by two resistors, not by the chip.'},
  {h:'Inverting amplifier',eq:r`G = -\frac{R_f}{R_{in}}`,t:'The signal enters through a resistor to the inverting input. The output is flipped and scaled.'},
  {h:'The buffer',t:'Wire the output straight to the inverting input for a gain of exactly 1. It seems pointless, but it draws almost no current from its source and can drive a real load. It cures the voltage divider’s loading problem.'},
  {h:'Limits',t:'The output cannot go beyond the supply rails, and many parts stop a volt or two short of them. Speed is finite too. More gain means less bandwidth.'}
 ],qs:[
  N(r`A non-inverting amplifier has $R_f = 10$ kΩ and $R_g = 1$ kΩ. What is the gain?`,11,'',r`$1 + 10/1 = 11$.`,0.1),
  N(r`An inverting amplifier has $R_f = 47$ kΩ and $R_{in} = 4.7$ kΩ. What is the gain?`,-10,'',r`$-47/4.7 = -10$.`,0.1),
  M('What is a unity-gain buffer for?',['Making signals louder','Isolating a weak source from a load','Inverting a signal','Filtering noise'],1,'High input impedance, low output impedance, no change in voltage.'),
  M('With negative feedback, an op-amp drives its output so that…',['its inputs are at equal voltage','its output is zero','it draws maximum current','its supply voltage drops'],0,'That one rule solves most op-amp circuits.')
 ]}
]},
{name:'Digital and control',lessons:[
 {id:'logic',title:'Bits and logic gates',level:1,cards:[
  {h:'Two states are enough',t:'Digital circuits treat a wire as either high or low: 1 or 0. One wire is one **bit**. Noise that would ruin an analog signal is ignored as long as high still reads as high.'},
  {h:'Counting in binary',t:r`Each bit is worth twice the one to its right: 1, 2, 4, 8. So 1011 is $8 + 0 + 2 + 1 = 11$. With $n$ bits you can represent $2^n$ different values.`},
  {h:'Gates',t:'**AND**: output is 1 only if both inputs are 1. **OR**: 1 if either is. **NOT**: flips its input. **XOR**: 1 if the inputs differ.'},
  {h:'One gate to build them all',t:'**NAND** is AND followed by NOT. Any logic function at all can be built from NAND gates alone. A processor is, at bottom, billions of them.'},
  {h:'Logic levels',t:'What counts as “high” depends on the family. A 3.3 V output usually reads as high to a 5 V input, but 5 V into a 3.3 V pin can destroy it. Check before you connect two boards.'}
 ],qs:[
  N('How many different values can 8 bits represent?',256,'',r`$2^8 = 256$.`,0),
  N('What is binary 1011 in decimal?',11,'',r`$8 + 2 + 1 = 11$.`,0),
  M('An XOR gate outputs 1 when…',['both inputs are 1','both inputs are 0','the inputs are different','always'],2,'Exclusive OR: one or the other, not both.'),
  M('Which single gate type can build any logic circuit?',['OR','XOR','NAND','NOT'],2,'NAND is functionally complete. So is NOR.')
 ]},
 {id:'adc',title:'Sampling and ADCs',level:2,cards:[
  {h:'Turning voltage into numbers',t:'An **analog-to-digital converter** measures a voltage at regular instants and reports each as an integer. Two choices define it: how finely it measures, and how often.'},
  {h:'Resolution',eq:r`\text{step} = \frac{V_{ref}}{2^{n}}`,defs:[[r`n`,'number of bits'],[r`V_{ref}`,'the voltage that reads as full scale']],t:'A 10-bit converter on 5 V, like an Arduino Uno’s, has 1,024 steps of about 4.9 mV each.'},
  {h:'The sampling theorem',t:'To capture a signal you must sample at more than twice its highest frequency. That minimum is the **Nyquist rate**. Audio CDs sample at 44.1 kHz to cover hearing up to 20 kHz.'},
  {h:'Aliasing',t:'Sample too slowly and a fast signal masquerades as a slow one. It is the reason wagon wheels appear to spin backward on film. Once aliased, the error cannot be removed.'},
  {h:'The fix',t:'Put a low-pass filter ahead of the converter to remove anything above half the sample rate. And if the signal is slow, sample extra and average: noise falls as you do.'}
 ],qs:[
  N('What is the step size of a 12-bit converter with a 3.3 V reference?',0.806,'mV',r`$3.3/4096 = 0.000806$ V.`,0.01),
  N('A signal contains frequencies up to 1 kHz. The sample rate must exceed what?',2,'kHz','Twice the highest frequency present.',0),
  M('Aliasing is…',['amplifier distortion','a high frequency appearing as a false low frequency','a kind of filter','battery sag'],1,'It comes from sampling below the Nyquist rate.'),
  N('A 10-bit, 5 V converter returns 512. Roughly what voltage is that?',2.5,'V',r`$512/1024 \times 5 = 2.5$ V.`,0.05)
 ]},
 {id:'buses',title:'UART, I2C and SPI',level:2,cards:[
  {h:'Three ways chips talk',t:'Almost every sensor, radio and display on a hobby board speaks one of three serial protocols. They differ in wire count, speed and how many devices can share.'},
  {h:'UART',t:'Two devices, two data wires: transmit and receive, crossed over. There is no clock wire. Both ends must agree on the speed, the **baud rate**, in advance. Each byte is framed by a start bit and a stop bit. GPS modules and radio receivers often use it.'},
  {h:'I2C',t:'Two wires shared by many devices: data (SDA) and clock (SCL). Each device has an address. The lines are only ever pulled low, so they need **pull-up resistors** to return high. Most small sensors use it.'},
  {h:'SPI',t:'Four wires: clock, data out, data in, and a **chip select** per device. No addresses, no pull-ups, and much faster. Displays, SD cards and flash memory use it.'},
  {h:'Floating pins',t:'An input connected to nothing does not read zero. It drifts and reads garbage. A pull-up or pull-down resistor gives it a definite state when nothing is driving it.'}
 ],qs:[
  P('Match the bus to its signature.',[['UART','two devices, no clock wire'],['I2C','two shared wires and addresses'],['SPI','a chip-select line per device'],['PWM','pulse width carries the value']],'Wire count and addressing are the fastest way to tell them apart.'),
  M('Why do I2C lines need pull-up resistors?',['To limit speed','Devices only pull the lines low','To power the sensors','They do not'],1,'Open-drain outputs can sink but not source. The resistor supplies the high level.'),
  N('At 115,200 baud with 10 bits per byte, how many bytes per second?',11520,'',r`$115{,}200/10 = 11{,}520$.`,0),
  M('One device’s UART transmit pin connects to the other’s…',['transmit pin','receive pin','ground','clock'],1,'TX to RX, both ways, plus a shared ground.')
 ]},
 {id:'pid',title:'PID control',level:3,cards:[
  {h:'Feedback in one sentence',t:'Measure where you are, subtract it from where you want to be, and push in proportion to that **error**. Repeat, fast.'},
  {h:'P: proportional',t:'Push harder the further off you are. Simple, but with too little gain it is sluggish and with too much it overshoots and oscillates. Used alone it often settles slightly off target.'},
  {h:'I: integral',t:'Add up the error over time. A small, stubborn offset keeps growing the sum until the controller pushes it away. The danger is **windup**: the sum grows huge while the output is maxed out, and then overshoots.'},
  {h:'D: derivative',t:'React to how fast the error is changing. It acts as a brake as you approach the target and damps oscillation. It also amplifies sensor noise, so it is usually filtered.'},
  {h:'All three together',eq:r`u = K_p e + K_i\!\int e\,dt + K_d \frac{de}{dt}`,defs:[[r`u`,'controller output'],[r`e`,'error: setpoint minus measurement']],t:'A quadcopter runs one of these per axis, thousands of times a second, on its gyro readings.'}
 ],qs:[
  M('Which term removes a steady offset from the target?',['P','I','D','None'],1,'The integral keeps growing until the error is gone.'),
  M('Too much proportional gain causes…',['slow response','oscillation','steady offset','nothing'],1,'The controller overcorrects on every pass.'),
  M('The derivative term is most sensitive to…',['sensor noise','battery voltage','steady error','temperature'],0,'Noise changes quickly, and D responds to rate of change.'),
  N(r`With $K_p = 2$ and an error of 3, what is the output of a P-only controller?`,6,'',r`$u = K_p e = 6$.`,0)
 ]}
]},
{name:'Power and radio',lessons:[
 {id:'batteries',title:'Lithium batteries',level:1,cards:[
  {h:'Cell voltage',t:'A lithium-polymer cell is 4.2 V fully charged, 3.7 V nominal, and should not be pulled below about 3.3 V under load. Below 3.0 V it is being damaged.'},
  {h:'Series and parallel',t:'Cells in **series** add voltage. A “6S” pack is six in series: 22.2 V nominal, 25.2 V full. Cells in **parallel** add capacity at the same voltage.'},
  {h:'Capacity and energy',eq:r`E\,(\text{Wh}) = V \times \text{Ah}`,t:'Milliamp-hours tell you charge, not energy. A 1,500 mAh pack at 22.2 V holds about 33 Wh.'},
  {h:'C rating',t:'**C** is current measured in multiples of capacity. For a 1,500 mAh pack, 1C is 1.5 A. A 100C rating claims 150 A. Charge at 1C unless the maker says otherwise.'},
  {h:'Sag and care',t:'Every cell has internal resistance, so voltage dips under heavy current and bounces back afterward. Store packs near 3.8 V per cell. A punctured, puffed or overcharged pack can burn fiercely.'}
 ],qs:[
  N('What is the full-charge voltage of a 4S pack?',16.8,'V',r`$4 \times 4.2 = 16.8$ V.`,0.1),
  N('How much energy is in a 1,500 mAh pack at 22.2 V?',33.3,'Wh',r`$22.2 \times 1.5 = 33.3$ Wh.`,0.4),
  N('A 2,000 mAh pack is rated 50C. What continuous current does that claim?',100,'A',r`$2 \text{ A} \times 50 = 100$ A.`,1),
  N('You draw an average of 15 A from a 1.5 Ah pack. How long does it last?',6,'min',r`$1.5/15 = 0.1$ h, or 6 minutes.`,0.1)
 ]},
 {id:'motors',title:'Brushless motors',level:2,cards:[
  {h:'Brushed first',t:'A brushed DC motor has coils on the rotor. Carbon brushes rubbing on a split ring flip the current every half turn so the push keeps going the same way. The brushes wear and spark.'},
  {h:'Turn it inside out',t:'A **brushless** motor puts permanent magnets on the rotor and three sets of coils on the stator. Nothing rubs. Something outside the motor must switch the coils in the right order.'},
  {h:'The speed controller',t:'That is the ESC: six MOSFETs arranged as three pairs. It energizes the three phases in sequence so the magnetic field rotates and drags the magnets along. It senses rotor position from the voltage on the unpowered phase.'},
  {h:'Kv',eq:r`\text{rpm} \approx K_v \times V`,t:'Kv is unloaded rpm per volt. A 1,950 Kv motor on 22.2 V spins near 43,000 rpm with no prop. Low Kv means more torque per amp, suited to big props. High Kv suits small, fast ones.'},
  {h:'Torque and back-EMF',t:'Torque is proportional to current. As the motor speeds up it also acts as a generator, producing a **back-EMF** that opposes the supply. Top speed is where back-EMF nearly equals the battery voltage.'}
 ],qs:[
  N('A 2,000 Kv motor runs on 16 V. What is its approximate unloaded speed?',32000,'rpm',r`$2000 \times 16 = 32{,}000$ rpm.`,300),
  M('Motor torque is proportional to…',['voltage','current','Kv squared','wire color'],1,'Current through the windings sets the force on the magnets.'),
  M('What does an ESC do?',['Stores energy','Switches the three motor phases in sequence','Measures altitude','Regulates 5 V only'],1,'It commutates electronically what brushes used to do mechanically.'),
  M('Back-EMF is…',['a wiring fault','voltage the spinning motor generates, opposing the supply','battery sag','radio noise'],1,'Every motor is also a generator.')
 ]},
 {id:'radio',title:'Radio links',level:3,cards:[
  {h:'Wavelength',eq:r`\lambda = \frac{c}{f}`,defs:[[r`c`,'speed of light, 3 × 10⁸ m/s'],[r`f`,'frequency']],t:'At 2.4 GHz the wavelength is 12.5 cm. At 5.8 GHz it is 5.2 cm. At 433 MHz it is 69 cm. Antennas are sized to it, often a quarter or half wavelength.'},
  {h:'Low versus high frequency',t:'Lower frequencies bend around obstacles and pass through foliage better. Higher frequencies offer more bandwidth for data like video, with smaller antennas, but want a clear line of sight.'},
  {h:'Power in dBm',t:'Radio power is quoted in decibels relative to one milliwatt. 0 dBm is 1 mW. 20 dBm is 100 mW. 30 dBm is 1 W. Every +3 dB doubles the power.'},
  {h:'The link budget',eq:r`P_{rx} = P_{tx} + G_{tx} + G_{rx} - L_{path}`,defs:[[r`P`,'power, in dBm'],[r`G`,'antenna gains, in dBi'],[r`L_{path}`,'path loss, in dB']],t:'In decibels, a radio link is just addition. In free space, every doubling of distance costs 6 dB.'},
  {h:'Gain is focus, not free power',t:'A high-gain antenna concentrates the same power into a narrower beam, like a flashlight reflector. More range where it points, less everywhere else.'},
  {h:'Polarization',t:'Antennas must be oriented alike. Two linear antennas at right angles can lose 20 dB or more. Circular polarization avoids this, which is why spinning, banking aircraft use it for video.'}
 ],qs:[
  N('What is the wavelength at 2.4 GHz?',12.5,'cm',r`$3\times10^{8}/2.4\times10^{9} = 0.125$ m.`,0.2),
  N('Express 25 mW in dBm.',14,'dBm',r`$10\log_{10}(25) \approx 14$ dBm.`,0.2),
  N('Transmit 20 dBm, antenna gains of 3 and 10 dBi, path loss 100 dB. What is the received power?',-67,'dBm',r`$20 + 3 + 10 - 100 = -67$ dBm.`,0.5),
  M('In free space, doubling the distance costs…',['1 dB','3 dB','6 dB','20 dB'],2,'Power spreads over four times the area: a factor of four, or 6 dB.')
 ]}
]}
]);
})();
