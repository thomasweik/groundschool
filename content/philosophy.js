/* PHILOSOPHY TRACK. */
(function(){
var r=String.raw, M=GS.M, N=GS.N, P=GS.P;
GS.track({id:'phil',name:'Philosophy',serif:true,blurb:'The big questions in order: how to live, what we can know, what we owe each other, and how science earns its authority.',units:[
{name:'The Greeks',lessons:[
 {id:'socrates',title:'Socrates and the examined life',level:1,cards:[
  {h:'The man who wrote nothing',t:'Socrates spent his days in the Athenian marketplace asking people what they meant by words like courage, justice and piety. Everything we know of him comes from others, chiefly his student Plato.'},
  {h:'The method',t:'He would ask for a definition, then draw out its consequences with further questions until it contradicted itself. Then ask for a better one. The point was not to win. It was to show that confident belief often rests on nothing examined.'},
  {h:'Knowing that you do not know',t:'The oracle at Delphi supposedly called him the wisest man in Athens. He concluded it could only mean this: others thought they knew things they did not, while he at least knew he did not.'},
  {h:'The trial',t:'In 399 BC Athens tried him for impiety and corrupting the young. Offered a chance to propose his own penalty, he suggested free meals for life. He was sentenced to death and drank hemlock, refusing a chance to escape because it would mean breaking the laws he had lived under.'},
  {h:'His claim',t:'At his trial, by Plato’s account, he said that a life without examination is not worth living. The claim is that thinking about how to live is not a luxury added to life. It is the main job.'}
 ],qs:[
  M('The Socratic method proceeds mainly by…',['lecturing','asking questions that test a definition','writing essays','citing authorities'],1,'Each answer is followed until it breaks.'),
  M('Socrates took the oracle’s praise to mean that he…',['knew everything','was aware of his own ignorance','should rule Athens','was a god'],1,'Awareness of not knowing was his only advantage.'),
  M('We know Socrates’ ideas mostly through…',['his own books','Plato’s dialogues','Roman historians','archaeology'],1,'He left no writing of his own.')
 ]},
 {id:'plato',title:'Plato’s cave',level:2,cards:[
  {h:'The picture',t:'Prisoners are chained in a cave facing a wall. Behind them a fire burns, and people carry objects past it. The prisoners see only shadows and take them for reality. It is all they have ever known.'},
  {h:'The escape',t:'One prisoner is freed and dragged up into daylight. The sun blinds him at first. Slowly he sees real things, and finally the sun itself. He returns to tell the others. His eyes no longer work in the dark, they think he has been ruined, and they would kill anyone who tried to free them.'},
  {h:'What it means',t:'Plato’s claim is that the world our senses show is the wall of shadows. Behind every imperfect circle drawn in sand is the perfect Circle, grasped only by reasoning. He called these perfect originals the **Forms**.'},
  {h:'Why engineers half-believe it',t:'No physical triangle has angles summing to exactly 180°. Yet we know with certainty that the ideal one does, and that knowledge lets us build bridges. Where mathematical truth lives is still an open question.'},
  {h:'The politics',t:'In the *Republic*, the cave is an argument that those who have seen clearly should govern, and that they will not want to. Plato’s student Aristotle would reject the Forms and insist that knowledge starts from the things in front of us.'}
 ],qs:[
  M('In the allegory, the shadows on the wall stand for…',['the Forms','the world as our senses present it','the sun','the philosophers'],1,'We mistake appearances for what is real.'),
  M('Plato’s Forms are…',['physical objects','perfect, unchanging originals known by reason','shadows','atoms'],1,'Particular things are imperfect copies of them.'),
  M('The freed prisoner who returns is met with…',['gratitude','hostility and disbelief','a crown','indifference'],1,'A reference, many think, to the fate of Socrates.')
 ]},
 {id:'aristotle',title:'Aristotle on living well',level:2,cards:[
  {h:'Start from what things are for',t:'Aristotle asked what a thing’s function is. A good knife cuts well. A good eye sees well. So a good human life is one that does well the thing humans distinctively do: act according to reason.'},
  {h:'Flourishing',t:'The goal of life he called *eudaimonia*. It is often translated as happiness, but it means something closer to flourishing: a whole life going well, not a feeling at a moment.'},
  {h:'Virtue is a trained habit',t:'You do not become brave by understanding courage. You become brave by doing brave things until it is your character. In his view virtues are skills, built by practice the way a musician’s are.'},
  {h:'The mean',t:'Each virtue sits between two failures. Courage lies between cowardice and recklessness. Generosity lies between stinginess and waste. The right point is not the arithmetic middle. It depends on the person and the situation.'},
  {h:'Practical wisdom',t:'Because the mean cannot be reduced to a rule, the master virtue is judgment: seeing what a particular situation calls for. It comes only with experience. This approach, **virtue ethics**, asks “what kind of person should I be?” before “what should I do?”'}
 ],qs:[
  M('Eudaimonia is best understood as…',['momentary pleasure','a flourishing life as a whole','wealth','obedience'],1,'It is judged over a lifetime.'),
  M('For Aristotle, a person becomes virtuous mainly by…',['reading about virtue','practicing virtuous actions until they are habit','being born that way','following laws'],1,'Character is built like a skill.'),
  M('Courage is the mean between…',['pride and shame','cowardice and recklessness','anger and calm','wealth and poverty'],1,'Too little fear is a failing as well.')
 ]}
]},
{name:'What can we know?',lessons:[
 {id:'descartes',title:'Descartes and doubt',level:2,cards:[
  {h:'Tear it down to rebuild',t:'In 1641 René Descartes, a mathematician, set out to find one thing he could not possibly doubt and to rebuild all knowledge on it, the way geometry builds on axioms.'},
  {h:'Doubt everything',t:'The senses sometimes deceive, so set them aside. You might be dreaming, so set aside the physical world. Imagine a powerful demon devoted to deceiving you about everything, even arithmetic. What survives?'},
  {h:'The one thing left',t:'Even if I am deceived, there must be a me being deceived. The act of doubting proves a doubter. *Cogito, ergo sum*: I think, therefore I am.'},
  {h:'Mind and body',t:'From this he argued that mind and matter are two different kinds of thing. This is **dualism**. It left a question still unanswered: how does a thought move an arm? Philosophers call it the mind–body problem.'},
  {h:'Why it still matters',t:'His demon is the ancestor of the brain-in-a-vat and the simulation hypothesis. And his method, accepting only what survives systematic doubt, helped set the temper of modern science. He also gave us the x-y coordinate plane.'}
 ],qs:[
  M('“I think, therefore I am” establishes…',['that the world exists','that a thinker exists','that God exists','that the senses are reliable'],1,'Doubt itself requires someone doing the doubting.'),
  M('Descartes’ evil demon is a device for…',['explaining evil','pushing doubt as far as it can go','proving magic','teaching geometry'],1,'It tests which beliefs can survive the worst case.'),
  M('Dualism holds that…',['only matter exists','mind and body are different kinds of thing','nothing exists','mind is an illusion'],1,'Which raises the question of how they interact.')
 ]},
 {id:'hume',title:'Hume: habit, not proof',level:3,cards:[
  {h:'Where do ideas come from?',t:'David Hume, an 18th-century Scot, held that everything in the mind traces back to experience. If you cannot say what experience an idea came from, be suspicious of it.'},
  {h:'The problem of induction',t:'The sun has risen every day so far. Does that prove it will tomorrow? Only if the future resembles the past. And our only evidence for that is that it has in the past. The argument is a circle.'},
  {h:'Cause is never seen',t:'Watch one billiard ball strike another. You see one event, then another. You never see the “causing.” After many repetitions the mind comes to expect the second. Causation, Hume argued, is a habit of expectation.'},
  {h:'Is and ought',t:'No list of facts about how the world *is* can by itself tell you how it *ought* to be. Somewhere a value has to be added. Arguments that slide from one to the other without saying so are making a hidden move.'},
  {h:'So what do we do?',t:'Hume did not conclude that we should stop reasoning from experience. We cannot. He concluded that its basis is custom, not logic, and that this should make us modest. “Proportion belief to the evidence” is his rule.'}
 ],qs:[
  M('The problem of induction is that…',['science is useless','past regularity cannot logically prove future regularity','experiments are expensive','math is uncertain'],1,'Any justification assumes what it is trying to prove.'),
  M('According to Hume, when we say A causes B we have actually observed…',['a necessary connection','B regularly following A','a force','nothing'],1,'The necessity is supplied by expectation.'),
  M('The is–ought gap says that…',['facts are unknowable','statements of fact alone cannot yield a statement of value','values are facts','ought implies can'],1,'A value premise must enter somewhere.')
 ]},
 {id:'science',title:'How science earns trust',level:2,cards:[
  {h:'The puzzle Hume left',t:'If no number of observations can prove a universal law, what makes science more than well-organized guessing?'},
  {h:'Popper: falsifiability',t:'Karl Popper answered that science does not prove. It tries to **disprove**. A theory is scientific only if it forbids something: if some possible observation would show it false. Theories earn trust by surviving serious attempts to break them.'},
  {h:'The test',t:'Einstein’s relativity predicted in advance exactly how much starlight would bend near the Sun. It could have failed in 1919 and did not. A theory that can explain any outcome whatever, Popper said, explains nothing.'},
  {h:'Kuhn: paradigms',t:'Thomas Kuhn looked at what scientists actually do. Most of the time they work inside an accepted framework, a **paradigm**, solving puzzles. Anomalies pile up and are set aside. Eventually a rival framework handles them better and the field switches: a **paradigm shift**.'},
  {h:'Using both',t:'Popper describes the standard: make claims that could fail. Kuhn describes the sociology: fields resist change, sometimes for good reason and sometimes not. An engineer’s version is simpler. A model is trusted exactly as far as it has been tested.'}
 ],qs:[
  M('For Popper, a theory is scientific if it…',['is proven true','could in principle be shown false','is popular','uses math'],1,'It must risk something.'),
  M('A theory that can accommodate every possible observation is, for Popper…',['the strongest kind','not scientific','certainly true','a paradigm'],1,'It forbids nothing, so it tells you nothing.'),
  M('A paradigm shift, in Kuhn’s sense, is…',['a small correction','a field replacing its basic framework','a new experiment','a funding change'],1,'Copernicus, Darwin, quantum mechanics.')
 ]}
]},
{name:'What should we do?',lessons:[
 {id:'kant',title:'Kant and duty',level:3,cards:[
  {h:'Only one thing is good without qualification',t:'Intelligence, courage and wealth can all serve terrible ends. For Immanuel Kant the only thing good in itself is a **good will**: the intention to do what is right because it is right.'},
  {h:'The test of universality',t:'Before acting, state the rule you are acting on. Then ask whether you could will that everyone follow it. If the rule would destroy itself when universal, the act is wrong. This is the **categorical imperative**.'},
  {h:'The lying promise',t:'Suppose my rule is “make false promises when convenient.” If everyone did, no one would believe promises, and promising would be impossible. My plan only works if I am the exception. That is the mark of a wrong act.'},
  {h:'Persons, not tools',t:'His second version: always treat people as ends in themselves, never merely as means. You may employ a builder. You may not deceive or coerce him, because that uses his reason against himself.'},
  {h:'The strength and the trouble',t:'This is **deontology**: some acts are forbidden whatever good might come of them. It grounds the idea of human rights. The hard cases are where duties collide. Kant held you may not lie even to a murderer asking where your friend is hiding. Most readers get off there.'}
 ],qs:[
  M('The categorical imperative asks whether…',['the act maximizes happiness','you could will your rule to be followed by everyone','the act is legal','you will be caught'],1,'A rule that cannot be universal is one you are exempting yourself from.'),
  M('Treating someone “merely as a means” means…',['hiring them','using them in a way they could not consent to','teaching them','paying them'],1,'Deception and coercion bypass their own reasoning.'),
  M('Deontology judges an action mainly by…',['its consequences','whether it accords with duty','how it feels','its popularity'],1,'The rightness is in the act and its motive.')
 ]},
 {id:'util',title:'The greatest good',level:2,cards:[
  {h:'Count the consequences',t:'Jeremy Bentham proposed in 1789 that the right act is the one that produces the greatest total happiness. Everyone’s happiness counts, and counts equally. This is **utilitarianism**.'},
  {h:'Why it was radical',t:'It ignores rank, tradition and scripture. A law is good if it makes people better off and bad if it does not. Bentham used it to argue for prison reform, wider voting rights and animal welfare, decades before any of these were respectable.'},
  {h:'Mill’s refinement',t:'John Stuart Mill argued that some pleasures are worth more than others, and that a society does best in the long run by protecting individual liberty: you may be stopped only from harming others.'},
  {h:'The trolley problem',t:'A runaway trolley will kill five. You can pull a lever to send it down a side track where it will kill one. Most people say pull it. Now instead you must push a large man off a bridge to stop it. Same arithmetic. Most refuse.'},
  {h:'What the trolley shows',t:'Our intuitions are not purely about totals. We distinguish between causing harm and allowing it, and between using a person and redirecting a threat. Utilitarians call that a bias to overcome. Kantians call it moral knowledge.'}
 ],qs:[
  M('Utilitarianism judges an act by…',['the intention behind it','its consequences for everyone’s well-being','whether it follows a rule','tradition'],1,'Results are all that count.'),
  M('Mill’s harm principle says a person’s liberty may be limited only to…',['improve them','prevent harm to others','enforce custom','raise taxes'],1,'Your own good is not sufficient reason.'),
  M('People who would pull the lever but not push the man are responding to…',['a different death toll','a difference in how the harm is brought about','the law','the weather'],1,'The numbers are identical in both cases.')
 ]},
 {id:'exist',title:'Meaning without a script',level:2,cards:[
  {h:'The starting point',t:'Suppose there is no built-in purpose to a human life: no role assigned by nature or heaven. That thought drives a line of 19th- and 20th-century thinkers loosely grouped as **existentialists**.'},
  {h:'Nietzsche',t:'Friedrich Nietzsche announced that belief in God had become unbelievable for his culture, and warned that the values resting on it would not survive by themselves. His challenge: can you create values of your own and affirm your life so fully you would live it again, identically, forever?'},
  {h:'Sartre',t:'A paper knife is designed first and made second. Its purpose comes before it exists. For humans, Jean-Paul Sartre said, it is the reverse: we exist first and define ourselves by what we choose. There are no excuses. Pretending you had no choice he called **bad faith**.'},
  {h:'Camus',t:'Albert Camus called the clash between our hunger for meaning and the universe’s silence **the absurd**. His image is Sisyphus, condemned to roll a boulder uphill forever. Camus’s answer is defiance: keep pushing, fully aware, and find that the struggle is enough.'},
  {h:'The common thread',t:'Responsibility. If meaning is not handed to you, then what you do with your time is entirely yours to answer for. That is a burden. It is also the most thorough kind of freedom on offer.'}
 ],qs:[
  M('Sartre’s phrase “existence precedes essence” means…',['humans have a fixed nature','we exist first and define ourselves through choices','essence is an illusion','God designs us'],1,'No purpose is given in advance.'),
  M('“Bad faith” is…',['religious doubt','denying your own freedom and responsibility','lying to others','pessimism'],1,'“I had no choice” is the typical form.'),
  M('For Camus, the right response to the absurd is…',['despair','defiant commitment to living anyway','denial','withdrawal'],1,'He asks us to picture Sisyphus content.')
 ]}
]}
]});
})();
