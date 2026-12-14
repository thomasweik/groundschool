/* BOOKS & IDEAS, PART 2. */
(function(){
var r=String.raw, M=GS.M, N=GS.N, P=GS.P;
GS.extend('lit',[
{name:'Three more to know',lessons:[
 {id:'hamlet',title:'Hamlet',level:2,cards:[
  {h:'A ghost with an accusation',t:'The king of Denmark is dead. His brother Claudius has taken the throne and married the widow. Then the dead king’s ghost tells his son, Prince Hamlet, that Claudius poisoned him.'},
  {h:'The man who thinks',t:'A revenge play should take about ten minutes. Shakespeare’s takes four hours because Hamlet doubts: the ghost, his own motives, whether action means anything. He is often called the first modern character, because the drama happens inside his head.'},
  {h:'The play within the play',t:'To test the ghost’s story, Hamlet has traveling actors stage a murder just like the one described and watches his uncle’s face. Claudius bolts from the room.'},
  {h:'How it ends',t:'Badly, for nearly everyone. A rigged fencing match with a poisoned blade and a poisoned cup kills the queen, Claudius, Laertes and Hamlet himself.'},
  {h:'Lines people quote without knowing',t:'“To thine own self be true” is spoken by Polonius, a pompous windbag, which changes how it reads. “Brevity is the soul of wit” is his too, in the middle of a very long speech. “The lady doth protest too much” is the queen’s.'}
 ],qs:[
  M('Who killed Hamlet’s father?',['Hamlet','Claudius, his uncle','Polonius','Laertes'],1,'Claudius poured poison in his brother’s ear and took the crown.'),
  M('Why does Hamlet stage a play for the court?',['To entertain the queen','To watch Claudius react to a reenactment of the murder','To delay a war','To win Ophelia'],1,'He wants proof beyond a ghost’s word.'),
  M('“To thine own self be true” is said by…',['Hamlet','the ghost','Polonius','Horatio'],2,'A character Shakespeare repeatedly shows to be a fool.')
 ]},
 {id:'gatsby',title:'The Great Gatsby',level:1,cards:[
  {h:'Long Island, 1922',t:'Nick Carraway, a young Midwesterner, rents a small house next to the mansion of Jay Gatsby, who throws enormous parties and attends none of them.'},
  {h:'All of it is for one person',t:'Gatsby grew up poor, fell for Daisy before the war, and lost her to a rich man. He has built a fortune, apparently from bootlegging, and bought a house across the bay from hers, hoping she will wander in one night.'},
  {h:'The green light',t:'At the end of Daisy’s dock is a green light. Gatsby stares at it across the water. It stands for the thing always just out of reach, the future he believes he can buy back from the past.'},
  {h:'The crash',t:'Daisy, driving Gatsby’s car, kills a woman and does not stop. Gatsby takes the blame. The woman’s husband shoots him in his pool. Daisy and her husband simply leave town. Almost nobody comes to the funeral.'},
  {h:'A flop that the army rescued',t:'F. Scott Fitzgerald published it in 1925. It sold poorly and he died in 1940 believing himself a failure. During World War II, about 150,000 copies were printed for American servicemen, and the book never left the shelves again.'}
 ],qs:[
  M('Who narrates the novel?',['Gatsby','Daisy','Nick Carraway','Tom Buchanan'],2,'We only ever see Gatsby through Nick’s eyes.'),
  M('The green light represents…',['money in general','a longed-for future that stays out of reach','jealousy','traffic'],1,'It sits at the end of Daisy’s dock.'),
  M('What made the book famous?',['It won the Pulitzer in 1925','A wartime edition handed to soldiers','A 1926 film','Fitzgerald’s book tour'],1,'The Armed Services Edition put it in a generation’s hands.')
 ]},
 {id:'crime',title:'Crime and Punishment',level:2,cards:[
  {h:'A theory',t:'St. Petersburg, 1860s. Raskolnikov, a broke former student, has an idea: extraordinary men, the Napoleons, are entitled to step over ordinary moral law if it serves a greater end.'},
  {h:'The test',t:'He decides to prove he is one of them by killing a grasping old pawnbroker and using her money for good. It goes wrong at once. Her gentle sister walks in, and he kills her too.'},
  {h:'The punishment is not prison',t:'The murder takes a few pages. The next five hundred are fever, paranoia and a compulsion to confess. Fyodor Dostoevsky’s point is that the mind punishes what the theory excused.'},
  {h:'Two people who see him',t:'Porfiry, the detective, has no evidence. He simply talks to Raskolnikov and waits. Sonya, forced into prostitution to feed her family, offers him the opposite of his theory: no one is ordinary enough to be stepped over.'},
  {h:'Why it lasts',t:'It is the definitive portrait of **rationalization**: a clever person reasoning his way into something terrible, one plausible step at a time.'}
 ],qs:[
  M('Raskolnikov’s theory holds that…',['all property is theft','extraordinary people may break moral law','confession is weakness','poverty causes crime'],1,'He wants to find out whether he is one of them.'),
  M('Most of the novel is about…',['planning the crime','the trial','the psychological aftermath','life in Siberia'],2,'The punishment begins the moment the crime is done.'),
  M('How does Porfiry pursue him?',['With forensic evidence','By conversation and patience','By torture','He never suspects him'],1,'He lets Raskolnikov’s own mind do the work.')
 ]}
]},
{name:'Thinking tools',lessons:[
 {id:'fermi',title:'Fermi estimation',level:1,cards:[
  {h:'A good guess, fast',t:'Physicist Enrico Fermi was famous for answering questions he had no data for. The trick: break an impossible number into pieces you can estimate, then multiply.'},
  {h:'The classic',t:'How many piano tuners work in Chicago? Guess the population, people per household, the share of households with a piano, tunings per year, and tunings one person can do in a year. Each guess is rough. The answer lands surprisingly close.'},
  {h:'Why it works',t:'Your errors run both ways. Some guesses are high and some low, and they partly cancel. The goal is the right power of ten, not the right digit.'},
  {h:'Fermi at the first atomic test',t:'At Trinity in 1945, Fermi dropped scraps of paper as the blast wave passed and paced off how far they blew. He estimated 10 kilotons. Instruments later said about 21. Within a factor of two, from paper.'},
  {h:'Use it before you calculate',t:'Estimate first, then compute. If the two disagree by a factor of a thousand, you have found a units error before it found you.'}
 ],qs:[
  M('The aim of a Fermi estimate is to get…',['three significant figures','the right order of magnitude','an exact count','a lower bound only'],1,'Within a factor of ten is a success. Within three is excellent.'),
  M('Why do rough guesses multiply into a decent answer?',['They never do','Overestimates and underestimates tend to cancel','Calculators fix them','Luck'],1,'As long as the errors are independent.'),
  N('A city has 2,000,000 people, 2 per household, 1 home in 20 has a piano, and each is tuned once a year. How many tunings per year?',50000,'',r`$2{,}000{,}000 / 2 / 20 = 50{,}000$.`,0)
 ]},
 {id:'bayes',title:'Base rates and Bayes',level:2,cards:[
  {h:'A test that is 99% accurate',t:'A disease affects 1 person in 100. A test catches 99% of real cases and gives a false alarm 5% of the time. You test positive. How worried should you be?'},
  {h:'Count people, not percentages',t:'Picture 10,000 people. 100 are sick, and 99 of them test positive. 9,900 are healthy, and 5% of them, 495, also test positive. So 594 positives, of which 99 are real.'},
  {h:'One in six',t:'Your chance of being sick is 99 out of 594: about 17%. The test is good. The disease is just rare, so false alarms from the huge healthy group swamp the true hits.'},
  {h:'Bayes’ rule',eq:r`P(A\mid B) = \frac{P(B\mid A)\,P(A)}{P(B)}`,defs:[[r`P(A)`,'the base rate: how likely A was before the evidence'],[r`P(B\mid A)`,'how likely the evidence is if A is true']],t:'The formula does what the head-count did.'},
  {h:'The habit',t:'Before judging evidence, ask how common the thing was to begin with. Ignoring that is **base-rate neglect**, and it fools doctors, juries and engineers reading alarm panels.'}
 ],qs:[
  M('In the example, why is a positive result only 17% likely to be real?',['The test is poor','The disease is rare, so false positives outnumber true ones','The math is wrong','People lie'],1,'5% of a very large healthy group is more people than 99% of a small sick one.'),
  N('1 in 1,000 has a condition. A test never misses it but has a 1% false-positive rate. Out of 1,000 people tested, about how many healthy people test positive?',10,'','1% of the 999 healthy people is about 10.',0.2),
  M('So in that case a positive result means roughly a…',['99% chance','50% chance','9% chance','1% chance'],2,'One true positive among about eleven positives.')
 ]},
 {id:'compound',title:'Compounding',level:1,cards:[
  {h:'Growth on growth',t:'Linear growth adds the same amount each step. Exponential growth multiplies by the same factor. Human intuition is built for the first and is terrible at the second.'},
  {h:'Rule of 72',eq:r`\text{doubling time} \approx \frac{72}{\text{percent growth per period}}`,t:'At 8% a year, something doubles in about 9 years. At 2%, 36 years.'},
  {h:'The chessboard',t:'One grain of rice on the first square, two on the next, doubling each time. The last square alone holds about nine billion billion grains. The total would outweigh centuries of world harvests.'},
  {h:'Ten doublings is a thousand',t:r`$2^{10} = 1{,}024$. Twenty doublings is a million. Thirty is a billion. This is the most useful conversion in computing and in epidemics.`},
  {h:'It works on skill too',t:'Get 1% better each day and after a year you are about 38 times better. Nobody actually manages that. But the direction of the math is why small daily work beats rare heroic effort.'}
 ],qs:[
  N('At 8% growth per year, about how many years to double?',9,'years',r`$72/8 = 9$.`,0.3),
  N('What is 2 to the 10th power?',1024,'',r`Close enough to a thousand that engineers treat it as one.`,0),
  M('Twenty doublings multiplies something by about…',['forty','a thousand','a million','a billion'],2,r`$(2^{10})^2 \approx 10^6$.`)
 ]},
 {id:'biases',title:'Four traps',level:1,cards:[
  {h:'Survivorship bias',t:'In World War II, analysts mapped bullet holes on bombers that returned and proposed armoring the spots hit most. Statistician Abraham Wald said to armor where there were **no** holes. Planes hit there had not come back.'},
  {h:'Confirmation bias',t:'We seek, notice and remember evidence that agrees with what we already think. The fix is deliberate: ask what you would expect to see if you were wrong, then go look for it.'},
  {h:'Sunk cost',t:'Money and time already spent are gone whichever way you choose. The only question is what the *next* hour or dollar buys. Continuing because you have already invested is paying twice.'},
  {h:'The planning fallacy',t:'People underestimate how long their own tasks will take, even when they know similar tasks ran late. Better: ignore your plan and ask how long things like this have actually taken before.'}
 ],qs:[
  M('Wald said to armor the places where returning bombers had…',['the most holes','no holes','the largest holes','been repaired'],1,'The missing data was the data.'),
  M('“I’ve already spent two years on this, so I can’t stop now” is…',['survivorship bias','the sunk-cost fallacy','base-rate neglect','sound reasoning'],1,'The two years are spent either way.'),
  M('The best defense against the planning fallacy is to…',['plan in more detail','use how long similar tasks really took','add 5%','work faster'],1,'The outside view beats the inside view.')
 ]},
 {id:'stoics',title:'The Stoics',level:1,cards:[
  {h:'A slave, a playwright and an emperor',t:'Stoicism’s three great voices could not be more different. Epictetus was born a slave. Seneca was a rich playwright and adviser to Nero. Marcus Aurelius ruled the Roman Empire.'},
  {h:'What is up to you',t:'Epictetus’s starting point: some things are in your control and some are not. Your judgments, choices and effort are yours. Your reputation, your body and the outcome are not. Put your full weight on the first list and hold the second loosely.'},
  {h:'A notebook never meant to be read',t:'Marcus Aurelius wrote the *Meditations* to himself, in Greek, partly in a tent on campaign. It is a tired, powerful man reminding himself to be decent, to get out of bed, and that he will soon be dead.'},
  {h:'The obstacle',t:'A recurring idea in Marcus: the thing blocking the task becomes the task. A difficult person is practice in patience. A setback is material to work with.'},
  {h:'Rehearse the worst',t:'Seneca advised imagining losses ahead of time: the delay, the failure, the insult. It was not pessimism. Things you have already faced in your head land softer and get handled faster.'}
 ],qs:[
  M('According to Epictetus, which is within your control?',['Your reputation','The outcome','Your own judgments and effort','The weather'],2,'Everything else is, at most, influenced.'),
  M('The Meditations were written as…',['a public speech','a private notebook','a letter to the Senate','a textbook'],1,'Its original title is roughly “To Himself.”'),
  M('Seneca’s practice of imagining misfortune in advance is meant to…',['cause worry','reduce its shock and speed your response','predict the future','avoid all risk'],1,'Rehearsed trouble is smaller trouble.')
 ]}
]}
]);
})();
