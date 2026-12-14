/* FEED, PART 2: narrated videos, maritime cards, motivation ("fuel") and more.
   video {title, fig, scenes:[{say, p:{param: value | [from,to]}}], body}
     Each scene is one narrated line. p drives the figure while that line plays.
     Narration audio is built from the say text by tools/make-audio.py into audio/<id>.mp3.
   fuel  {text, by?, note?}   A line to sit with. Use by only for real, sourced attributions. */
(function(){
var r=String.raw;
GS.addPosts([
/* ---------- videos ---------- */
{id:'stall-reel',topic:'aero',type:'video',title:'Why wings stall',fig:{n:'airfoil'},lesson:'aero/stall',body:'A stall is about angle, not speed or engine power.',scenes:[
 {say:'A wing makes lift by turning air downward. Tilt it up a little, and it turns more air.',p:{a:[2,8]}},
 {say:'Keep raising the angle of attack, and lift keeps climbing.',p:{a:[8,14]}},
 {say:'But past about fifteen degrees, the air can no longer follow the top of the wing. It breaks away. Lift collapses, and drag shoots up. That is a stall.',p:{a:[14,19]}},
 {say:'Notice what did not matter: the engine, and the speed. A wing stalls at an angle. To recover, you lower the nose.',p:{a:[19,5]}}]},
{id:'mach-reel',topic:'aero',type:'video',title:'Where the sonic boom comes from',fig:{n:'mach'},lesson:'aero/mach',body:'Each ring is a pressure wave. The cone they form is the shock.',scenes:[
 {say:'An airplane is always sending out pressure waves. They travel at the speed of sound. At Mach point six, they run out ahead of it.',p:{M:0.6}},
 {say:'Speed up to Mach one, and the airplane keeps pace with its own waves. They pile up at the nose.',p:{M:[0.6,1]}},
 {say:'Go faster, and the waves get left behind. They overlap along a cone. That cone is a shock wave.',p:{M:[1,1.8]}},
 {say:'When the cone sweeps over you on the ground, you hear a boom. And it follows the airplane for as long as it stays supersonic.',p:{M:[1.8,2.2]}}]},
{id:'orbit-reel',topic:'aero',type:'video',title:'Why satellites do not fall',fig:{n:'orbit'},lesson:'aero/orbits',body:'Newton’s cannon, the thought experiment that explains every orbit.',scenes:[
 {say:'This is Newton’s cannon. Fire a ball sideways from a very tall mountain. Too slow, and it curves down and hits the ground.',p:{c:0,f:[0,1]}},
 {say:'Fire it faster. At about seven point eight kilometers per second, the ground curves away exactly as fast as the ball falls. It never lands. That is an orbit.',p:{c:1,f:[0,1]}},
 {say:'Faster still, and the circle stretches into an ellipse. A satellite is not beyond gravity. It is falling the whole time, and missing.',p:{c:2,f:[0,1]}}]},
{id:'jet-video',topic:'aero',type:'video',title:'How a jet engine works',fig:{n:'jet'},lesson:'aero/jets',body:'Intake, compressor, combustor, turbine, nozzle. Then the afterburner.',scenes:[
 {say:'A jet engine does four things at once. First, the intake swallows air.',p:{stage:0,ab:0}},
 {say:'The compressor squeezes it, to as much as forty times the pressure outside.',p:{stage:1,ab:0}},
 {say:'In the combustor, fuel burns in that air and heats it to well over a thousand degrees.',p:{stage:2,ab:0}},
 {say:'The hot gas spins a turbine, which exists for one reason: to drive the compressor up front.',p:{stage:3,ab:0}},
 {say:'Whatever energy is left shoots out the nozzle as thrust. For more, an afterburner sprays fuel straight into the exhaust. Half again the thrust, for three times the fuel.',p:{stage:4,ab:[0,1]}}]},
{id:'rc-reel',topic:'ee',type:'video',title:'One time constant',fig:{n:'plot',p:'rc'},lesson:'ee/rc',body:'Resistance times capacitance is a time. Everything settles on this curve.',scenes:[
 {say:'Connect a capacitor to a battery through a resistor, and it does not fill instantly. It charges along this curve. Fast at first, then slower and slower.',p:{prog:[0,0.18]}},
 {say:'Multiply the resistance by the capacitance, and you get a time, called tau. After one tau, the capacitor is at sixty-three percent.',p:{prog:[0.18,0.2]}},
 {say:'After five, it is effectively full. Timers, filters, and the delay on a power button all run on this one curve.',p:{prog:[0.2,1]}}]},
{id:'ac-reel',topic:'ee',type:'video',title:'Your outlet peaks at 170 volts',fig:{n:'ac'},lesson:'ee/ac',body:'The number on the outlet is the RMS value, not the peak.',scenes:[
 {say:'The outlet on your wall says one hundred twenty volts. But the voltage is never steady. It swings back and forth, sixty times a second.',p:{rms:0}},
 {say:'At the top of each swing, it actually reaches about one hundred seventy volts.',p:{rms:0}},
 {say:'One twenty is the R M S value: the steady voltage that would heat a toaster by the same amount. It is the peak, divided by the square root of two.',p:{rms:[0,1]}}]},
{id:'fourier-reel',topic:'math',type:'video',title:'A square wave is made of sines',fig:{n:'fourier'},body:'Fourier’s idea: any repeating signal is a sum of pure tones.',scenes:[
 {say:'Start with one pure sine wave.',p:{k:1}},
 {say:'Add a second one, at three times the frequency and a third of the size. The sides get steeper.',p:{k:2}},
 {say:'Add the fifth harmonic, the seventh, the ninth. Each one sharpens the corners.',p:{k:[3,6]}},
 {say:'Keep going, and you get a square wave. Any repeating signal can be built this way. It is why sharp digital edges need a lot of bandwidth.',p:{k:[6,14]}}]},
{id:'pwm-video',topic:'ee',type:'video',title:'Dimming with an on-off switch',fig:{n:'pwm'},lesson:'ee/mosfet',body:'Pulse-width modulation: average power set by timing alone.',scenes:[
 {say:'A microcontroller pin can only be fully on, or fully off. So how does it dim a light, or throttle a motor?',p:{d:50}},
 {say:'It switches very fast, and changes how long each pulse stays on. That fraction is the duty cycle.',p:{d:[50,25]}},
 {say:'At twenty-five percent duty on a twelve volt supply, the load sees an average of three volts.',p:{d:25}},
 {say:'At ninety percent, almost eleven. And because the switch is never half on, it wastes almost nothing as heat.',p:{d:[25,90]}}]},
{id:'lights-video',topic:'sea',type:'video',title:'Reading a vessel at night',fig:{n:'lights'},lesson:'sea/lights',body:'Which lights you can see tells you which way she is heading.',scenes:[
 {say:'At night, a vessel’s lights tell you which way she is pointing. From dead astern, all you see is one white sternlight.',p:{asp:180}},
 {say:'Move around to her starboard side, and you see green, with the white masthead light above it.',p:{asp:[180,70]}},
 {say:'From dead ahead, you see both sidelights, red and green, under the masthead light. She is coming straight at you.',p:{asp:[70,0]}},
 {say:'On her port side, you see red. And in a crossing, red means what it means on the road. You give way.',p:{asp:[0,-70]}}]},
{id:'stab-video',topic:'sea',type:'video',title:'What keeps a boat upright',fig:{n:'stab'},lesson:'sea/stability',body:'G, B and M, and why a high load or a slack tank is dangerous.',scenes:[
 {say:'Two forces act on a floating hull. Weight pulls down through the center of gravity, G. Buoyancy pushes up through the center of the underwater volume, B.',p:{heel:0,gup:0}},
 {say:'When she heels, the underwater shape changes, and B slides toward the low side. Now the two forces are offset, and they twist her back upright.',p:{heel:[0,22],gup:0}},
 {say:'The gap between them is the righting arm. It depends on how far G sits below a point called the metacenter, M.',p:{heel:22,gup:0}},
 {say:'Stack weight up high, or let water slosh in a half full tank, and G climbs toward M. The righting arm shrinks. If G rises above M, she goes over.',p:{heel:22,gup:[0,1]}}]},
{id:'pep-six',topic:'fuel',type:'video',title:'Minute six',fig:{n:'horizon'},body:'For the days you would rather not.',scenes:[
 {say:'You do not feel like it. Okay. Noted.',p:{p:[0,0.15]}},
 {say:'Feeling like it was never part of the deal. The deal was, you said you would do it.',p:{p:[0.15,0.4]}},
 {say:'So start anyway. Start badly. The first five minutes are always a negotiation.',p:{p:[0.4,0.65]}},
 {say:'Somewhere around minute six, it gets quiet. And it is just you and the work. That is the part you came for.',p:{p:[0.65,1]}}]},
{id:'pep-roll',topic:'fuel',type:'video',title:'Roll first',fig:{n:'horizon'},body:'For when you are waiting to be sure.',scenes:[
 {say:'You cannot steer a parked truck.',p:{p:[0,0.12]}},
 {say:'People sit in the driveway for years, waiting to be sure. Sure of the route. Sure of themselves.',p:{p:[0.12,0.4]}},
 {say:'Just roll. Slow is fine. You will learn more in the first mile than in all that sitting.',p:{p:[0.4,0.7]}},
 {say:'And the wrong turns? Some of the best country is down the wrong turns. Keep rolling.',p:{p:[0.7,1]}}]},

/* ---------- fuel: original lines, two moods ---------- */
{id:'f-reps',topic:'fuel',type:'fuel',text:'Nobody is coming to do your reps. Good. That means they are yours.'},
{id:'f-tired',topic:'fuel',type:'fuel',text:'Tired is a feeling. Finished is a fact. Do not confuse them.'},
{id:'f-hard',topic:'fuel',type:'fuel',text:'Hard things are hard for everyone. That is the entire value of doing them.'},
{id:'f-vote',topic:'fuel',type:'fuel',text:'The version of you that wants to quit at 9 p.m. does not get a vote at 6 a.m.'},
{id:'f-watching',topic:'fuel',type:'fuel',text:'Do the work you would be embarrassed to skip if someone were watching. Someone is. You.'},
{id:'f-lease',topic:'fuel',type:'fuel',text:'Comfort is a fine place to visit. Do not sign a lease.'},
{id:'f-ugly',topic:'fuel',type:'fuel',text:'An ugly hour of real work beats a beautiful plan every single time.'},
{id:'f-truck',topic:'fuel',type:'fuel',text:'You cannot steer a parked truck. Roll first. Aim on the way.'},
{id:'f-row',topic:'fuel',type:'fuel',text:'Some days the wind is with you. Some days you row. Either way, you are still headed somewhere.'},
{id:'f-wish',topic:'fuel',type:'fuel',text:'Slow down long enough to notice you are already doing the thing you used to wish for.'},
{id:'f-yesterday',topic:'fuel',type:'fuel',text:'Quit keeping score with yesterday’s you. Shake his hand and keep walking.'},
{id:'f-detour',topic:'fuel',type:'fuel',text:'The detour had the good scenery. It usually does.'},
{id:'f-good',topic:'fuel',type:'fuel',text:'Do not rush the part where it is getting good.'},
{id:'f-arena',topic:'fuel',type:'fuel',text:'It is not the critic who counts… The credit belongs to the man who is actually in the arena.',by:'Theodore Roosevelt, 1910',note:'From a speech in Paris, a year after he left the White House.'},
{id:'f-forty',topic:'fuel',type:'fact',title:'The 40% rule',body:'Former Navy SEAL David Goggins argues that when your mind first says you are finished, you have used roughly 40% of what you have. It is not a measured number. The point is that the first “I’m done” is a suggestion from a brain that likes comfort, not a reading from a fuel gauge.'},
{id:'f-green',topic:'fuel',type:'fact',title:'Greenlights',body:'Matthew McConaughey built a memoir on one image: life hands you green, yellow and red lights, and with time many of the reds turn out to have been greens. The setback that rerouted you. The no that left room for a better yes. You often cannot tell which is which until later.'},
{id:'f-control',topic:'fuel',type:'fact',title:'Two lists',body:'Epictetus, born a slave, taught that everything sorts into two lists: what is up to you and what is not. Effort, attention and attitude go on the first. Results, weather and other people go on the second. Most misery comes from working the wrong list.',lesson:'lit/stoics'},

/* ---------- maritime ---------- */
{id:'port',topic:'sea',type:'word',term:'Starboard',origin:'Old English steorbord, “steering side”',body:'Early ships were steered with an oar over the right side. So they tied up with the other side to the dock: the “port” side. It was once called larboard, which sounded too much like starboard in a gale, so navies switched to “port” in the 1840s.'},
{id:'knot',topic:'sea',type:'fact',big:'47',unit:'feet 3 inches',title:'Why speed at sea is in knots',body:'Sailors threw a wooden chip on a line off the stern and counted the knots that ran out while a 28-second sandglass emptied. The knots were tied 47 feet 3 inches apart, so the count came out in nautical miles per hour.',lesson:'sea/dr'},
{id:'mayday',topic:'sea',type:'word',term:'Mayday',origin:'From French m’aider, “help me”',body:'Chosen in 1923 by Frederick Mockford, a radio officer at Croydon Airport in London, because much of his traffic was with Paris. It replaced SOS for voice, where the letter S is easily lost in static.',lesson:'sea/radio'},
{id:'sos',topic:'sea',type:'fact',title:'SOS does not stand for anything',body:'Not “save our ship,” not “save our souls.” It was chosen in 1906 because three dots, three dashes, three dots, sent as one unbroken string, is unmistakable in Morse code. The phrases came later.'},
{id:'plimsoll',topic:'sea',type:'story',title:'The line on the hull',body:'In the 1870s, British shipowners could overload old ships, insure them heavily, and profit when they sank. Samuel Plimsoll, a member of Parliament, fought for a mandatory mark showing how deep a ship may legally sit. Every cargo ship still carries the Plimsoll line.',lesson:'sea/stability'},
{id:'q-redred',topic:'sea',type:'quiz',q:'At night you see two all-round red lights, one above the other. The vessel is…',opts:['fishing','not under command','a pilot vessel'],a:1,why:'“Red over red, the captain is dead.” She cannot maneuver, so everyone keeps clear.',lesson:'sea/lights'},
{id:'q-five',topic:'sea',type:'quiz',q:'Five short blasts on the horn mean…',opts:['I am backing down','I doubt your intentions','I am turning to port'],a:1,why:'The danger signal. Three short is backing. Two short is port.',lesson:'sea/sound'},
{id:'q-rrr',topic:'sea',type:'quiz',q:'Coming in from sea in US waters, a red buoy belongs on your…',opts:['port side','starboard side','either side'],a:1,why:'Red, right, returning.',lesson:'sea/aids'},
{id:'fathom',topic:'sea',type:'word',term:'Fathom',origin:'Old English fæthm, “outstretched arms”',body:'Six feet: about the span of a sailor’s arms, which is how sounding lines were measured as they were hauled in. To “fathom” something is to get to the bottom of it.',lesson:'sea/dr'},
{id:'archimedes',topic:'sea',type:'fact',title:'Why steel floats',body:'A hull floats when it pushes aside a weight of water equal to its own weight. Steel is eight times denser than water, but a ship is mostly air. Shape it to displace enough water and a 100,000-tonne ship sits as easily as a cork.',lesson:'sea/stability'},
{id:'bitter',topic:'sea',type:'word',term:'The bitter end',origin:'From the bitts, the posts an anchor cable is made fast to',body:'The last part of the cable, the part still at the bitts when everything else has run out. If you have reached the bitter end, there is no more line to give.'},
{id:'sea-speeds',topic:'sea',type:'carousel',title:'Fog signals in four slides',slides:[
  {big:'1',unit:'long',h:'Power-driven, making way',t:'One prolonged blast, at least every two minutes.'},
  {big:'2',unit:'long',h:'Underway but stopped',t:'Two prolonged blasts with about two seconds between.'},
  {big:'1 + 2',unit:'',h:'Hampered vessels',t:'One prolonged and two short: sailing, fishing, towing, not under command, restricted in ability to maneuver.'},
  {big:'1 + 3',unit:'',h:'The tow',t:'One prolonged and three short, from the last manned vessel being towed, right after the tug’s signal.'}]},

/* ---------- more aerospace, electrical, ideas ---------- */
{id:'afterburner',topic:'aero',type:'fact',big:'+50',unit:'percent thrust',title:'The afterburner bargain',body:'Spraying fuel into a jet’s exhaust adds about half again as much thrust. It also multiplies fuel flow by three or four. Fighters use it in bursts: takeoff, a climb, a dash.',lesson:'aero/nozzles'},
{id:'concorde',topic:'hist',type:'story',title:'The airliner that cruised on dry thrust',body:'Concorde lit its afterburners for takeoff and to push through Mach 1, then shut them off and cruised at Mach 2 without them for three hours. It grew 15 to 25 cm in flight from heating. A gap opened beside the flight engineer’s panel that you could fit a hand into.'},
{id:'bypass',topic:'aero',type:'fact',big:'10 : 1',title:'Most of an airliner engine is fan',body:'On a modern turbofan, about ten kilograms of air go around the core for every one that goes through it. The big fan at the front makes most of the thrust. The jet core is mainly there to turn the fan.',lesson:'aero/jets'},
{id:'q-bank',topic:'aero',type:'quiz',q:'In a level turn at 60° of bank, the wings carry…',opts:['the airplane’s weight','twice the airplane’s weight','half the airplane’s weight'],a:1,why:'Load factor is 1/cos 60°, which is 2. Stall speed rises by 41%.',lesson:'aero/loadfactor'},
{id:'q-catch',topic:'aero',type:'quiz',q:'In orbit, to catch a spacecraft ahead of you, you first…',opts:['thrust toward it','fire your engine backward','point at it and wait'],a:1,why:'Slowing drops you to a lower orbit with a shorter period, so you gain on it. Orbital mechanics runs backward from intuition.',lesson:'aero/hohmann'},
{id:'nyquist',topic:'ee',type:'fact',big:'44.1',unit:'kHz',title:'Why CDs sample at 44,100 times a second',body:'Human hearing stops near 20 kHz. To capture a frequency you must sample more than twice as fast, so anything above 40 kHz works. The odd exact figure came from fitting digital audio onto video tape recorders in the 1970s.',lesson:'ee/adc'},
{id:'kv',topic:'ee',type:'word',term:'Kv',origin:'Not kilovolts',body:'A brushless motor’s speed constant: rpm per volt with no load. A 2,300 Kv motor on a 4-cell battery spins near 38,000 rpm. Lower Kv gives more torque per amp for swinging a bigger prop.',lesson:'ee/motors'},
{id:'q-pullup',topic:'ee',type:'quiz',q:'A microcontroller input connected to nothing reads…',opts:['zero','one','unpredictable garbage'],a:2,why:'A floating pin picks up stray charge and noise. A pull-up or pull-down resistor gives it a definite level.',lesson:'ee/buses'},
{id:'q-db',topic:'ee',type:'quiz',q:'Doubling a transmitter’s power adds…',opts:['3 dB','6 dB','10 dB'],a:0,why:'Ten times the log of 2 is about 3. Doubling the distance, though, costs 6 dB.',lesson:'ee/radio'},
{id:'wald',topic:'lit',type:'story',title:'Armor where the holes are not',body:'In World War II the Navy mapped bullet damage on returning bombers and planned to reinforce the most-hit areas. Statistician Abraham Wald pointed out that they were looking only at planes that survived. The spots with no holes were where a hit was fatal.',lesson:'lit/biases'},
{id:'rule72',topic:'math',type:'eq',title:'The rule of 72',eq:r`t_{double} \approx \frac{72}{r\,\%}`,defs:[[r`r`,'growth rate, in percent per period']],body:'At 6% a year, money doubles in about 12 years. It works because the natural log of 2 is 0.693, and 72 has more convenient divisors than 69.',lesson:'lit/compound'},
{id:'q-bayes',topic:'math',type:'quiz',q:'A rare disease, a 99%-accurate test, and you test positive. Your odds of having it are…',opts:['99%','about 50%','often well under 20%'],a:2,why:'When a condition is rare, false alarms from the large healthy group outnumber true positives.',lesson:'lit/bayes'}
]);
})();
