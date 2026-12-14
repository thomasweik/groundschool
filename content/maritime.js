/* MARITIME TRACK. Rules of the Road, navigation and seamanship, in the style of USCG license exam topics.
   Study material only. The Navigation Rules and current USCG publications are the authority.
   GS.addBank(trackId, [questions]) adds extra questions that only appear in Practice. */
(function(){
var r=String.raw, M=GS.M, N=GS.N, P=GS.P;
GS.track({id:'sea',name:'Maritime',practice:'Exam-style practice',blurb:'Rules of the Road, navigation and seamanship, organized the way the Coast Guard license exams ask about them.',units:[
{name:'Rules of the Road',lessons:[
 {id:'hierarchy',title:'Who gives way',level:1,cards:[
  {h:'There is no right of way',t:'The Rules name a **give-way** vessel and a **stand-on** vessel. Give-way acts early and obviously. Stand-on holds course and speed, but must act herself once collision cannot be avoided by the other vessel alone.'},
  {h:'Risk of collision',t:'If the compass bearing to an approaching vessel does not appreciably change while the range closes, risk of collision exists. Constant bearing, decreasing range. If in doubt, assume the risk is there.'},
  {h:'The pecking order',t:'Each vessel keeps clear of those above her on this list: **not under command**, **restricted in ability to maneuver**, **constrained by draft** (International only), **engaged in fishing**, **sailing**, **power-driven**, **seaplane**. The least maneuverable gets the most protection.'},
  {h:'Three traps',t:'A sailboat with her engine driving her is a power-driven vessel. “Fishing” means nets, trawls or lines that restrict maneuvering, not trolling. And a vessel is “underway” whenever she is not anchored, made fast or aground, even if stopped.'},
  {h:'Overtaking beats the list',t:'Any vessel overtaking another keeps clear, whatever she is. A sailboat overtaking a powerboat is the give-way vessel.'}
 ],qs:[
  M('A sloop is motoring with her sails up and engine in gear. Under the Rules she is…',['a sailing vessel','a power-driven vessel','restricted in ability to maneuver','not under command'],1,'If machinery is propelling her, she is power-driven, sails or not.'),
  M('A sailing vessel is overtaking a power-driven vessel. Who keeps clear?',['The power-driven vessel','The sailing vessel','Neither','Whichever is larger'],1,'The overtaking vessel always keeps clear.'),
  M('The bearing to a closing vessel stays steady. This means…',['she will pass astern','risk of collision exists','she is at anchor','nothing'],1,'Constant bearing with decreasing range is the classic collision geometry.'),
  P('Match the status to its meaning.',[['Not under command','cannot maneuver through some exceptional circumstance'],['Restricted in ability to maneuver','the nature of her work limits her'],['Constrained by draft','deep draft confines her to the channel'],['Engaged in fishing','gear in the water restricts her']],'Not under command is something that happened to her. Restricted is something she is doing.'),
  M('Which of these must keep out of the way of a vessel engaged in fishing?',['A vessel not under command','A vessel restricted in her ability to maneuver','A sailing vessel','None of them'],2,'Sailing vessels rank below fishing vessels. The other two rank above.')
 ]},
 {id:'situations',title:'Meeting, crossing, overtaking',level:1,cards:[
  {h:'Head-on',t:'Two power-driven vessels meeting on reciprocal or nearly reciprocal courses: **both** alter course to starboard and pass port to port. At night you would see both of her sidelights and her masthead lights in line.'},
  {h:'Crossing',t:'When two power-driven vessels cross, the one that has the other on her **own starboard side** gives way, and avoids crossing ahead. At night: if you see her red light, you give way.'},
  {h:'Overtaking',t:'You are overtaking if you approach from more than 22.5° abaft her beam, where at night you would see only her sternlight. You keep clear until you are finally past and clear. If in doubt, assume you are overtaking.'},
  {h:'Two sailboats',t:'On different tacks, the one with the wind on her **port** side keeps clear. On the same tack, the **windward** boat keeps clear.'},
  {h:'Narrow channels',t:'Keep as near to the outer limit on your starboard side as is safe. Vessels under 20 m, sailing vessels and fishing vessels must not impede a vessel that can only navigate within the channel.'}
 ],qs:[
  M('You are power-driven. Another power-driven vessel is crossing from your starboard side. You…',['stand on','give way','sound five short blasts and hold course','speed up to cross ahead'],1,'She is on your starboard side, so you are the give-way vessel.'),
  M('Two power-driven vessels meet head-on. The Rules require…',['the smaller to turn','both to alter course to starboard','both to alter course to port','both to stop'],1,'Each turns right and they pass port to port.'),
  M('A vessel is overtaking when she comes up from a direction more than…',['10° abaft the beam','22.5° abaft the beam','45° abaft the beam','dead astern only'],1,'That is the arc of the sternlight.'),
  M('Two sailboats approach on opposite tacks. Which keeps clear?',['The one with wind on her port side','The one with wind on her starboard side','The larger','The faster'],0,'Port tack gives way to starboard tack.')
 ]},
 {id:'lights',title:'Navigation lights',level:2,cards:[
  {h:'Four arcs make a circle',fig:{n:'lights'},cap:'Turn the vessel. The panel shows what you would see from where you are.',t:'**Masthead light**: white, 225°, centered on the bow. **Sidelights**: red to port and green to starboard, 112.5° each. **Sternlight**: white, 135°, facing aft.'},
  {h:'Power-driven and underway',t:'Masthead light, sidelights and sternlight. A vessel 50 m or longer adds a second masthead light, aft of and higher than the first. That pair tells you which way she is pointing.'},
  {h:'Sailing',t:'Sidelights and sternlight, but **no** masthead light. She may also show red over green at the masthead. “Red over green, sailing machine.”'},
  {h:'Identity lights',t:'All-round lights in a vertical line say what a vessel is doing. **Red over red**: not under command. **Red, white, red**: restricted in ability to maneuver. **Red over white**: fishing. **Green over white**: trawling. **White over red**: pilot vessel. **Three reds**: constrained by draft.'},
  {h:'Towing and anchored',t:'A towing vessel shows two masthead lights in a vertical line, or three if the tow is longer than 200 m, plus a yellow towing light above her sternlight. A vessel at anchor shows an all-round white light, and a second one if she is 50 m or longer.'}
 ],qs:[
  N('Through how many degrees does a masthead light show?',225,'°','From dead ahead to 22.5° abaft the beam on each side.',0),
  M('You see red over white all-round lights. The vessel is…',['a pilot vessel','engaged in fishing, not trawling','not under command','at anchor'],1,'“Red over white, fishing tonight.”'),
  M('At night you are gaining on a single white light ahead. Most likely you are seeing…',['a masthead light','a sternlight, and you are overtaking','a sidelight','a buoy'],1,'From within 67.5° either side of dead astern, the sternlight is all that shows.'),
  M('Three masthead lights in a vertical line mean…',['a vessel over 100 m','a towing vessel with a tow longer than 200 m','a vessel aground','a dredge'],1,'Two for a shorter tow, three when it exceeds 200 m.'),
  P('Match the lights to the vessel.',[['Red over red','not under command'],['Red, white, red','restricted in ability to maneuver'],['Green over white','trawling'],['White over red','pilot vessel']],'Each has a rhyme. “Red over red, the captain is dead.” “White over red, pilot ahead.”')
 ]},
 {id:'shapes',title:'Day shapes',level:2,cards:[
  {h:'Lights for daytime',t:'By day, black shapes hoisted where they can best be seen do the job of the identity lights.'},
  {h:'Balls',t:'**One ball**: at anchor. **Two balls** in a vertical line: not under command. **Three balls**: aground.'},
  {h:'Ball, diamond, ball',t:'Restricted in ability to maneuver. Dredges add two balls on the obstructed side and two diamonds on the side that is safe to pass.'},
  {h:'Cones and cylinder',t:'**Two cones with points together**: engaged in fishing. **One cone, point down**: a sailing vessel that is also being driven by her engine. **Cylinder**: constrained by draft.'},
  {h:'Diamond',t:'Shown by both a towing vessel and her tow when the length of the tow exceeds 200 m.'}
 ],qs:[
  M('A single black ball forward means the vessel is…',['aground','at anchor','fishing','towing'],1,'One ball: anchored. Three: aground.'),
  M('Two black balls in a vertical line mean…',['at anchor','not under command','restricted in ability to maneuver','pilot aboard'],1,'The day version of red over red.'),
  M('A sailboat motoring with sails up should show…',['a ball','a cone, point down','a diamond','a cylinder'],1,'It tells others she is to be treated as power-driven.'),
  M('A diamond shape is shown when…',['fishing with nets','the tow is longer than 200 m','constrained by draft','the vessel is aground'],1,'On the tug and on the tow.')
 ]},
 {id:'sound',title:'Sound signals and fog',level:2,cards:[
  {h:'Two lengths',fig:{n:'horn',set:'man'},t:'A **short blast** lasts about one second. A **prolonged blast** lasts four to six.'},
  {h:'Maneuvering signals, in sight',t:'**One short**: starboard. **Two short**: port. **Three short**: engines astern. On International waters these announce what you are doing. On Inland waters, one and two are proposals, “I intend to leave you on my port side,” and the other vessel answers with the same signal to agree.'},
  {h:'Danger and bends',t:'**Five or more short, rapid blasts**: I doubt your intentions, or danger. **One prolonged**: approaching a bend or leaving a berth where others cannot see you.'},
  {h:'Fog signals',fig:{n:'horn',set:'fog'},t:'At intervals of not more than two minutes. Power-driven and making way: **one prolonged**. Underway but stopped: **two prolonged**. Sailing, fishing, towing, not under command, restricted: **one prolonged and two short**. The last manned vessel of a tow: **one prolonged and three short**.'},
  {h:'Anchored and aground',t:'At anchor in fog: ring the bell rapidly for five seconds every minute. Aground: the same, with three distinct strokes before and after.'},
  {h:'Conduct in fog',t:'In restricted visibility there is **no stand-on vessel**. Everyone proceeds at a safe speed. If you hear a fog signal forward of your beam, slow to bare steerageway and be ready to stop.'}
 ],qs:[
  M('Five short, rapid blasts mean…',['I am backing','I doubt your intentions, or danger','I am turning to port','I am at anchor'],1,'The signal nobody should ignore.'),
  M('In fog you hear one prolonged blast followed by two short. It could be…',['a power-driven vessel making way','a sailing vessel underway','a vessel at anchor','a vessel aground'],1,'One prolonged plus two short covers the hampered vessels: sailing, fishing, towing, not under command, restricted.'),
  N('What is the longest allowed interval between fog signals for a vessel underway?',2,'min','Not more than two minutes.',0),
  M('In restricted visibility, with vessels not in sight of one another, the stand-on vessel is…',['the one to starboard','the larger one','the one being overtaken','there is none'],3,'The steering and sailing rules for vessels in sight do not apply. Rule 19 governs.'),
  M('On Inland waters, meeting another power-driven vessel, one short blast means…',['I am altering course to starboard','I intend to leave you on my port side','I am backing','Danger'],1,'Inland signals state intent and require an answer.')
 ]}
]},
{name:'Navigation',lessons:[
 {id:'aids',title:'Buoys and markers',level:1,cards:[
  {h:'Red, right, returning',fig:{n:'svg',s:'buoys'},t:'In US waters, keep red aids on your starboard side when coming in from sea. Green aids go on your port side.'},
  {h:'Red and green, in full',t:'**Red**: even numbers, cone-topped “nun” buoys, triangular daymarks, red lights. **Green**: odd numbers, flat-topped “can” buoys, square daymarks, green lights. Numbers climb as you head in from sea.'},
  {h:'Junction buoys',t:'Red and green horizontal bands mark a channel split. The **top band** shows the preferred channel: treat the buoy as if it were all that color. Its light is a composite group flash, two then one.'},
  {h:'Safe water and danger',t:'**Red and white vertical stripes**: safe water all around, a fairway or mid-channel mark. Its white light flashes Morse A. **Black with a red band and two black balls**: isolated danger, with a white light flashing in twos.'},
  {h:'The Intracoastal Waterway',t:'ICW aids carry small yellow marks. A **yellow triangle** is left to starboard and a **yellow square** to port when following the waterway south along the Atlantic and west along the Gulf, whatever color the buoy itself is.'}
 ],qs:[
  M('Returning from sea you meet red nun “6”. You leave it…',['to port','to starboard','either side','astern only'],1,'Red, right, returning.'),
  M('A buoy with red and white vertical stripes marks…',['a wreck','safe water','the right side of the channel','an anchorage'],1,'It may be passed on either side.'),
  M('A junction buoy’s top band is green. The preferred channel is found by…',['leaving the buoy to starboard','leaving the buoy to port, as you would a green buoy','stopping','turning around'],1,'Treat it as the color of its top band.'),
  M('Green lateral aids carry…',['even numbers','odd numbers','letters only','no markings'],1,'Green odd, red even.'),
  M('Black with a red band and two black balls on top marks…',['safe water','an isolated danger','a special area','the channel center'],1,'There is navigable water all around a small hazard.')
 ]},
 {id:'compass',title:'Compass correction',level:2,cards:[
  {h:'Three norths',t:'**True** north is the geographic pole, and charts are drawn to it. **Magnetic** north is where a compass would point with no ship around it. **Compass** north is where yours actually points.'},
  {h:'Two errors',t:'**Variation** is the angle between true and magnetic. It depends on where you are and is printed in the chart’s compass rose. **Deviation** is caused by the vessel’s own iron and electronics. It changes with heading and is listed on the deviation card.'},
  {h:'T V M D C',t:'True, Variation, Magnetic, Deviation, Compass. Going down the list, from true to compass, **add westerly** errors and subtract easterly. Going up, from compass to true, **add easterly**. “Correcting add east.”'},
  {h:'Worked example',given:['True course 090°','Variation 12° W','Deviation 3° E'],find:'Compass course to steer',steps:['Going from true toward compass: add west, subtract east','Magnetic: $090 + 12 = 102°$','Compass: $102 - 3 = 099°$'],so:'Steer 099° by the compass.'},
  {h:'Relative bearings',t:'A relative bearing is measured clockwise from your own bow. Add your true heading to get the true bearing, and subtract 360 if the sum is larger than that.'}
 ],qs:[
  N('Compass 200°, deviation 4° E, variation 10° W. What is the true course?',194,'°','Correcting, add east: magnetic is 204°. Then subtract west: true is 194°.',0),
  N('True 045°, variation 5° E, deviation 2° W. What compass course do you steer?',42,'°','Uncorrecting, subtract east: magnetic 040°. Add west: compass 042°.',0),
  M('Deviation changes with…',['the vessel’s heading','the date only','latitude only','water depth'],0,'The ship’s magnetism swings relative to the Earth’s field as she turns.'),
  M('Where do you find variation?',['On the deviation card','In the chart’s compass rose','On the engine nameplate','In the tide tables'],1,'With its annual rate of change.'),
  N('You are heading 300° true. A light bears 090° relative. What is its true bearing?',30,'°',r`$300 + 90 = 390$, minus 360, is 030°.`,0)
 ]},
 {id:'dr',title:'Charts and dead reckoning',level:2,cards:[
  {h:'The mile is on the side of the chart',t:'One minute of **latitude** is one nautical mile: 6,076 feet, or 1,852 meters. Measure distance on the latitude scale at the side of the chart, level with your position. Never use the longitude scale.'},
  {h:'Speed, time, distance',eq:r`60\,D = S \times T`,defs:[[r`D`,'distance, nautical miles'],[r`S`,'speed, knots'],[r`T`,'time, minutes']],t:'A knot is one nautical mile per hour.'},
  {h:'Worked example',given:['Speed 12 knots','Elapsed time 25 minutes'],find:'Distance run',steps:[r`$D = S \times T / 60$`,r`$D = 12 \times 25 / 60 = 5$`],so:'5 nautical miles.'},
  {h:'Dead reckoning',t:'From your last known position, advance along your course at your speed through the water. That gives a **DR position**. It deliberately ignores current and leeway.'},
  {h:'Set and drift',t:'The gap between your DR position and an actual fix is the work of the current. **Set** is the direction the current flows *toward*. **Drift** is its speed.'},
  {h:'Depths and heights',t:'On US charts, soundings are measured from **mean lower low water**. Bridge clearances are measured from **mean high water**. Check whether depths are in feet or fathoms. One fathom is six feet.'}
 ],qs:[
  N('At 10 knots, how far do you travel in 45 minutes?',7.5,'nm',r`$10 \times 45/60 = 7.5$.`,0.05),
  N('You cover 6 nautical miles in 40 minutes. What is your speed?',9,'kt',r`$60 \times 6/40 = 9$.`,0.05),
  N('A sounding reads 3 fathoms. How many feet is that?',18,'ft','Six feet to the fathom.',0),
  M('The “set” of a current is…',['its speed','the direction it flows toward','the direction it comes from','its depth'],1,'Opposite to how wind is named. Wind is named for where it comes from.'),
  M('On a Mercator chart you measure distance using…',['the longitude scale','the latitude scale abeam your position','the compass rose','any edge'],1,'A minute of latitude is a nautical mile.')
 ]},
 {id:'tides',title:'Tides and currents',level:2,cards:[
  {h:'Tide is vertical, current is horizontal',t:'The **tide** is the rise and fall of the water. The **tidal current** is the flow that results. **Flood** runs in, **ebb** runs out, and **slack** is the pause between.'},
  {h:'Springs and neaps',t:'At new and full moon, Sun and Moon pull in line and the range is largest: **spring tides**. At the quarter moons they pull at right angles and the range is smallest: **neap tides**.'},
  {h:'Rule of twelfths',t:'Over a six-hour rise, the water comes up by 1, 2, 3, 3, 2 and 1 twelfths of the range in successive hours. Half the change happens in the middle two hours.'},
  {h:'Worked example',given:['Tidal range 6 ft','Time: 2 hours after low water'],find:'Height above low water',steps:['Twelfths in the first two hours: $1 + 2 = 3$',r`$3/12 \times 6 = 1.5$`],so:'The tide has risen 1.5 ft.'},
  {h:'Slack is not high water',t:'In inlets and rivers the current can keep running for an hour or more after the tide has turned. Use the current tables for current and the tide tables for height.'}
 ],qs:[
  N('The range is 12 ft. By the rule of twelfths, how far has the tide risen 3 hours after low water?',6,'ft',r`$1 + 2 + 3 = 6$ twelfths, or half the range.`,0.1),
  M('Spring tides occur at…',['the quarter moons','new and full moon','the solstices only','low water'],1,'Sun and Moon aligned, largest range.'),
  M('An ebb current flows…',['toward the land','toward the sea','in a circle','upward'],1,'Flood in, ebb out.'),
  N('Charted depth is 8 ft, height of tide is +3 ft, and you draw 5 ft. What is your clearance under the keel?',6,'ft',r`$8 + 3 - 5 = 6$ ft.`,0),
  M('Slack water is…',['the time of highest tide','when there is little or no horizontal movement','a kind of buoy','low water only'],1,'It describes current, not height.')
 ]}
]},
{name:'Seamanship and safety',lessons:[
 {id:'stability',title:'Stability',level:3,cards:[
  {h:'Four letters',fig:{n:'stab'},cap:'Heel the hull. B slides to the low side and the two forces form a righting couple.',t:'**K** is the keel. **G** is the center of gravity, where weight acts down. **B** is the center of buoyancy, the center of the underwater volume, where buoyancy acts up. **M** is the metacenter.'},
  {h:'What rights the vessel',t:'When she heels, B moves toward the low side. Buoyancy now pushes up beside G instead of beneath it, and the pair twists her upright. The vertical line through B crosses the centerline at M.'},
  {h:'Metacentric height',eq:r`GZ = GM \sin\theta`,defs:[[r`GM`,'metacentric height: distance from G up to M'],[r`GZ`,'righting arm'],[r`\theta`,'angle of heel, for small angles']],t:'G below M: stable. G above M: she capsizes.'},
  {h:'Stiff and tender',t:'A large GM makes a **stiff** vessel: she snaps back quickly, which is hard on people and cargo. A small GM makes a **tender** vessel: a long, slow, lazy roll. That slow roll is a warning.'},
  {h:'Free surface',t:'Liquid in a partly filled tank runs to the low side as she heels. The effect is the same as raising G. Keep tanks pressed full or empty, and get water off the deck.'},
  {h:'Weights',t:'Weight added high, or moved up, raises G. A load hanging from a crane acts at the **head of the boom** from the instant it leaves the deck.'}
 ],qs:[
  M('If G rises above M, the vessel…',['becomes stiff','is unstable and will capsize','floats higher','rolls faster but safely'],1,'Negative metacentric height: heel produces an upsetting moment.'),
  M('A long, slow roll suggests the vessel is…',['stiff','tender, with small GM','overpowered','aground'],1,'Slow roll, low stability.'),
  M('Free surface in a slack tank…',['improves stability','reduces stability, like a rise in G','has no effect','only matters at anchor'],1,'The liquid’s weight shifts toward the low side.'),
  M('A weight lifted by the vessel’s own crane acts as if it were…',['on deck','at the head of the boom','at the keel','not aboard'],1,'So G jumps up the moment the load is hoisted.'),
  N('GM is 2 ft. What is the righting arm at 30° of heel?',1,'ft',r`$GZ = 2\sin 30^\circ = 1$ ft.`,0.02)
 ]},
 {id:'fire',title:'Fire',level:1,cards:[
  {h:'Four things keep a fire alive',t:'Fuel, heat, oxygen and the chemical chain reaction. Remove any one and it goes out.'},
  {h:'Classes',t:'**A**: ordinary solids that leave ash: wood, paper, cloth. **B**: flammable liquids and gases. **C**: energized electrical equipment. **D**: burning metals. **K**: cooking oils.'},
  {h:'Match the agent',t:'**A**: cool it with water. **B**: smother it with foam, CO₂ or dry chemical. Water spreads burning liquid. **C**: use a non-conducting agent, CO₂ or dry chemical, and cut the power. Once de-energized it is an A or B fire.'},
  {h:'Engine-room fire',t:'Sound the alarm. Shut off fuel and ventilation. Account for everyone, seal the space, then release the fixed system. Do not reopen early: hot surfaces and fresh air will relight it.'},
  {h:'Using an extinguisher',t:'Pull the pin, aim at the **base** of the fire, squeeze, sweep side to side. Then check the other side of every bulkhead. Steel conducts heat and fires spread through it.'}
 ],qs:[
  M('A fire in live electrical equipment is class…',['A','B','C','D'],2,'C is for current.'),
  M('Before releasing fixed CO₂ into the engine room you must…',['open all hatches','evacuate the space and shut down ventilation','start the engines','add water'],1,'CO₂ displaces oxygen, for people as well as fire.'),
  M('A solid stream of water on burning fuel oil will likely…',['put it out','spread the fire','freeze it','do nothing'],1,'The burning liquid floats and splashes.'),
  M('Aim a portable extinguisher at…',['the top of the flames','the base of the fire','the smoke','the nearest bulkhead'],1,'Attack the fuel, not the flame.')
 ]},
 {id:'radio',title:'Radio and distress',level:1,cards:[
  {h:'Channels to know',t:'**16**: distress, safety and calling. **13**: bridge-to-bridge navigation. **22A**: talking with the Coast Guard after they move you there. **70**: digital selective calling only. No voice.'},
  {h:'Three priority words',t:'**MAYDAY**: grave and imminent danger to a vessel or a life. **PAN-PAN**: urgent, but not immediate danger. **SÉCURITÉ**: a safety message, such as a navigation hazard or weather.'},
  {h:'A Mayday call',t:'“Mayday, Mayday, Mayday. This is,” your vessel’s name three times. Then: Mayday and name once more, position, nature of distress, help needed, number of people aboard, description of the vessel. “Over.”'},
  {h:'The red button',t:'A DSC radio’s distress button sends your identity and GPS position digitally. It only works if the radio has an MMSI number programmed and a GPS feed. An **EPIRB** signals satellites on 406 MHz.'},
  {h:'Man overboard',t:'Shout it. Throw flotation. Assign one person to do nothing but point at the victim. Flag **Oscar** means man overboard. A Williamson turn brings a vessel back down her own wake.'}
 ],qs:[
  M('A crew member has a broken arm and you need medical advice. The correct call is…',['Mayday','Pan-Pan','Sécurité','None'],1,'Urgent, but no grave and imminent danger.'),
  M('Bridge-to-bridge navigation traffic uses VHF channel…',['9','13','16','70'],1,'Channel 13, at low power.'),
  M('Channel 70 is reserved for…',['weather','digital selective calling','marina traffic','voice distress'],1,'Never transmit voice on 70.'),
  M('A satellite EPIRB transmits on…',['156.8 MHz','406 MHz','2182 kHz','27 MHz'],1,'406 MHz, with a registered identity.'),
  M('Signal flag Oscar means…',['diver down','man overboard','I require a pilot','dangerous cargo'],1,'Red and yellow, split diagonally.')
 ]},
 {id:'handling',title:'Ship handling',level:3,cards:[
  {h:'She pivots forward',t:'A vessel moving ahead turns about a **pivot point** roughly a quarter to a third of her length back from the bow. So the stern swings wide. When she backs, the pivot point shifts aft.'},
  {h:'Prop walk',t:'A single right-handed propeller pushes the stern sideways as well as driving the boat. The effect is strongest when backing: the stern walks to **port**. Handlers plan dockings around it.'},
  {h:'Wind and current',t:'Wind catches the high bow and pushes it downwind. Current moves the whole hull. Approach a dock heading into whichever is stronger. You keep steerage while moving slowly over the ground.'},
  {h:'Squat',t:'In shallow water the hull squeezes the flow beneath it. Water speeds up, pressure drops, and the vessel sinks lower and changes trim. Squat grows roughly with the square of speed. The cure is to slow down.'},
  {h:'Bank effects',t:'Close to a bank, water piles up at the bow and pushes it away: **bank cushion**. At the stern, the flow accelerates and pulls it in: **bank suction**. Together they sheer the vessel toward the middle of the channel.'},
  {h:'Spring lines',t:'Go ahead against an after bow spring with the rudder turned toward the dock, and the stern swings out. One line and a little power can move a vessel sideways.'}
 ],qs:[
  M('A single-screw vessel with a right-handed propeller backs down. Her stern tends to go…',['to port','to starboard','straight','up'],0,'Prop walk astern takes the stern to port.'),
  M('The most effective way to reduce squat is to…',['add ballast','slow down','speed up','turn sharply'],1,'Squat varies roughly with speed squared.'),
  M('Bank suction acts on the…',['bow, pushing it away','stern, drawing it toward the bank','masthead','anchor'],1,'Cushion at the bow, suction at the stern.'),
  M('Moving ahead, the pivot point is…',['at the stern','about a third of the length from the bow','amidships exactly','at the rudder'],1,'Which is why the stern swings out in a turn.'),
  M('If speed doubles in shallow water, squat increases about…',['two times','four times','eight times','not at all'],1,'Speed squared.')
 ]},
 {id:'towing',title:'Towing',level:3,cards:[
  {h:'Three ways to tow',t:'**Astern** on a hawser, for open water. **Alongside**, “on the hip,” for control in tight quarters. **Pushing ahead**, common on rivers.'},
  {h:'Catenary',t:'A towline sags under its own weight. That curve, the **catenary**, is the shock absorber: surges straighten it before they jerk the vessels. More length and more weight give more spring. In shallow water, shorten up so it does not drag the bottom.'},
  {h:'In step',t:'In a seaway, adjust the hawser so tug and tow ride crests and troughs together. Out of step, the line goes slack and then snaps tight.'},
  {h:'Girding',t:'If the towline leads off the tug’s beam, the tow can pull her over sideways. This is **girding**, or tripping, and it capsizes tugs fast. Keep the towing point forward of the rudder and a means of quick release at hand.'},
  {h:'Lights and signals',t:'Towing astern: two masthead lights, or three when the tow exceeds 200 m, with a yellow towing light above the sternlight. Tow length runs from the tug’s stern to the after end of the tow. In fog the tug sounds one prolonged and two short. The last manned vessel towed answers with one prolonged and three short.'}
 ],qs:[
  M('The catenary in a towline serves mainly to…',['add speed','absorb shock loads','mark the tow','hold the tug’s heading'],1,'The sag takes up surges before the line comes taut.'),
  M('From astern you see a yellow light above a white light. It is…',['a pilot vessel','a vessel towing astern','a fishing vessel','a vessel at anchor'],1,'The towing light sits above the sternlight and shows over the same arc.'),
  M('Length of tow is measured from…',['bow of the tug to bow of the tow','stern of the tug to the after end of the tow','midships to midships','the hawser length only'],1,'It decides whether two or three masthead lights are shown.'),
  M('Girding happens when…',['the hawser parts','the towline leads abeam and heels the tug over','the tow overruns the tug','the tug runs aground'],1,'Also called tripping.'),
  N('How many masthead lights does a tug show with a 250 m tow astern?',3,'','More than 200 m of tow: three in a vertical line.',0)
 ]}
]}
]});

GS.addBank('sea',[
 M('A vessel is “underway” when she is…',['making way through the water only','not at anchor, made fast to the shore, or aground','under power','in a channel'],1,'Drifting with engines stopped is still underway.'),
 M('A proper lookout must be kept…',['only at night','only in fog','at all times, by sight and hearing','only in traffic'],2,'Rule 5 has no exceptions.'),
 M('Each sidelight shows through an arc of…',['90°','112.5°','135°','225°'],1,'From dead ahead to 22.5° abaft the beam.'),
 M('A sternlight shows through an arc of…',['112.5°','135°','180°','225°'],1,'67.5° either side of dead astern.'),
 M('At night a vessel aground shows anchor lights and…',['two all-round red lights','three all-round green lights','a yellow flashing light','no other lights'],0,'Red over red, plus her anchor lights.'),
 M('A vessel under 50 m at anchor shows…',['sidelights only','one all-round white light','two masthead lights','red over green'],1,'Where it can best be seen.'),
 M('In fog you hear a bell rung rapidly for about five seconds, once a minute. It is a vessel…',['aground','at anchor','towing','fishing'],1,'Aground adds three strokes before and after.'),
 M('One nautical mile is about…',['5,280 ft','6,076 ft','1,000 m','2,000 yd exactly'],1,'About 2,025 yards, or 1.15 statute miles.'),
 M('Anchor “scope” is the ratio of…',['anchor weight to boat weight','rode paid out to depth of water','chain to rope','wind to current'],1,'5 to 7 for normal conditions, more in a blow. Measure depth from the bow chock.'),
 M('Which knot makes a fixed loop that will not slip?',['Clove hitch','Bowline','Sheet bend','Square knot'],1,'And it unties easily after loading.'),
 M('“Abaft the beam” means…',['ahead of amidships','behind a line drawn at right angles to the keel amidships','below the waterline','on the bow'],1,'Abaft: toward the stern from.'),
 M('The windward side is…',['the side the wind blows onto','the sheltered side','always port','always starboard'],0,'Leeward is the sheltered side.'),
 M('A rapidly falling barometer usually means…',['fair weather','an approaching low and worsening weather','fog only','no change'],1,'The faster the fall, the stronger the wind to come.'),
 M('In the Northern Hemisphere, with your back to the wind, low pressure lies…',['to your left','to your right','dead ahead','behind you'],0,'Buys Ballot’s law.'),
 M('Freeboard is the distance from…',['keel to waterline','waterline to the main deck','bow to stern','mast to deck'],1,'Draft is waterline down to the keel.'),
 M('On radar, a target whose bearing stays constant while its range decreases is…',['passing astern','on a collision course','stationary','a false echo'],1,'The radar version of constant bearing, decreasing range.'),
 M('Lines of latitude run…',['north and south, measuring east-west','east and west, measuring north-south','diagonally','only at the equator'],1,'Parallels of latitude. Meridians of longitude run pole to pole.'),
 M('Signal flag Alpha means…',['I have a diver down; keep well clear at slow speed','man overboard','I require assistance','dangerous cargo'],0,'White and blue, swallow-tailed.'),
 M('Gasoline vapor is dangerous aboard because it…',['rises and escapes quickly','is heavier than air and collects in the bilge','cannot ignite','is visible'],1,'Run the blower for at least four minutes and sniff before starting.'),
 M('On Inland waters you intend to overtake another vessel on her starboard side. You sound…',['one short blast','two short blasts','three short blasts','one prolonged blast'],0,'One short: I intend to overtake on your starboard side. She answers the same to agree.'),
 M('A special flashing yellow light at the forward end of a tow, on Inland waters, marks…',['a vessel being pushed ahead','a dredge','a pilot boat','a wreck'],0,'It flashes 50 to 70 times a minute at the head of the tow.'),
 M('Safe speed depends on all of these EXCEPT…',['visibility','traffic density','maneuverability of the vessel','the color of the hull'],3,'Rule 6 lists visibility, traffic, maneuverability, background lights, sea state and draft.'),
 N('At 8 knots, how many minutes does it take to run 2 nautical miles?',15,'min',r`$T = 60D/S = 120/8 = 15$.`,0),
 N('True course 180°, variation 8° W, no deviation. What is the magnetic course?',188,'°','True to magnetic: add west.',0)
]);
})();
