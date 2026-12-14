/* PHILOSOPHY, DEEPER: tools of thought, mind and self, society, plus "Underneath" cards. */
(function(){
var r=String.raw, M=GS.M, N=GS.N, P=GS.P;
function D(key,h,t,x){var c={h:h,t:t}; if(x) for(var k in x) c[k]=x[k]; GS.deepen(key,[c])}

GS.extend('phil',[
{name:'Tools of thought',lessons:[
 {id:'logic',title:'What an argument is',level:1,cards:[
  {h:'Premises and a conclusion',t:'An argument is a set of statements, the **premises**, offered as reasons to accept another, the **conclusion**. It is not a quarrel. Evaluating one means asking two separate questions.'},
  {h:'Question one: does it follow?',t:'An argument is **valid** if the conclusion must be true whenever the premises are. All men are mortal. Socrates is a man. So Socrates is mortal. Validity is about the form alone. “All fish fly. A trout is a fish. So trout fly” is valid too.'},
  {h:'Question two: are the premises true?',t:'An argument is **sound** if it is valid *and* its premises are true. Only sound arguments establish their conclusions. Most disputes are really about a premise, and it helps to find out which.'},
  {h:'Three kinds of inference',t:'**Deduction**: the conclusion is contained in the premises and is certain. **Induction**: from many cases to a general rule, which is probable. **Abduction**: from evidence to the best explanation, which is how doctors and detectives reason.'},
  {h:'Necessary and sufficient',t:'Oxygen is **necessary** for fire: no oxygen, no fire. It is not **sufficient**: oxygen alone does not make one. Confusing the two is behind a great many bad arguments.'}
 ],qs:[
  M('An argument is valid when…',['its conclusion is true','its conclusion must be true if its premises are','its premises are true','people agree with it'],1,'Validity concerns the link, not the truth of the parts.'),
  M('A sound argument is one that is…',['valid with true premises','persuasive','long','popular'],0,'Both conditions are needed.'),
  M('“The lawn is wet, so it probably rained” is an example of…',['deduction','abduction: inference to the best explanation','a tautology','a definition'],1,'Other explanations remain possible.'),
  M('Fuel is ___ for a fire.',['sufficient but not necessary','necessary but not sufficient','both','neither'],1,'You need it, and you need more than it.')
 ]},
 {id:'fallacies',title:'Common fallacies',level:1,cards:[
  {h:'A fallacy is a broken link',t:'A pattern of reasoning that looks convincing and is not. Knowing their names lets you spot them quickly, in others’ arguments and your own.'},
  {h:'Attacking the wrong target',t:'**Ad hominem**: rejecting a claim because of who made it. **Straw man**: refuting a weaker version of what was said. **Appeal to authority**: treating a claim as true because an impressive person said it, outside their field or without evidence.'},
  {h:'Rigging the choices',t:'**False dilemma**: presenting two options as the only ones. **Slippery slope**: asserting, without showing, that one step leads inevitably to disaster. **Begging the question**: slipping the conclusion in among the premises.'},
  {h:'Misreading causes',t:'**Post hoc**: it happened after, so it happened because. **Correlation as causation**: two things move together, so one drives the other. Often a third thing drives both. Ice-cream sales and drownings rise together every summer.'},
  {h:'The fallacy fallacy',t:'Showing that an argument is bad does not show that its conclusion is false. A true thing can be defended badly. All you have learned is that this argument gives you no reason to believe it.'}
 ],qs:[
  M('“You can’t trust his numbers, he’s a known jerk” is…',['a straw man','ad hominem','post hoc','a false dilemma'],1,'The speaker’s character does not bear on the arithmetic.'),
  M('Refuting a distorted version of someone’s position is…',['a straw man','begging the question','a slippery slope','abduction'],0,'The real position is left standing.'),
  M('“Either we ship now or the company dies” is most likely…',['sound','a false dilemma','ad hominem','induction'],1,'There are usually more than two options.'),
  M('Finding a fallacy in an argument shows that…',['its conclusion is false','this argument does not support its conclusion','its author is lying','the opposite is true'],1,'The conclusion may still be true for other reasons.')
 ]},
 {id:'knowledge',title:'What it means to know',level:2,cards:[
  {h:'The classic definition',t:'From Plato onward, to **know** something was said to require three things: you believe it, it is true, and you have good reason. Knowledge is **justified true belief**.'},
  {h:'Gettier’s three pages',t:'In 1963 Edmund Gettier published a paper of under three pages with counterexamples. You glance at a clock reading 2:00 and form the belief that it is 2:00. It is. But the clock stopped exactly twelve hours ago. Justified, true, believed, and surely not knowledge.'},
  {h:'Why it matters',t:'The cases show that being right by luck is not knowing. Sixty years of attempts to patch the definition have each met new counterexamples. What exactly must connect a belief to the truth remains open.'},
  {h:'Two sources',t:'**A priori** knowledge is had independently of experience: that 7 plus 5 is 12, that no bachelor is married. **A posteriori** knowledge depends on observation: that water boils at 100 °C at sea level. Rationalists and empiricists disagreed about which is the more basic.'},
  {h:'Skepticism, used properly',t:'You cannot prove you are not dreaming. A working response: certainty is the wrong standard. Hold beliefs with confidence proportional to the evidence, and be ready to revise. That is the stance of every experimental science.'}
 ],qs:[
  M('The traditional analysis says knowledge is…',['true belief','justified true belief','certainty','consensus'],1,'All three conditions were thought jointly sufficient.'),
  M('Gettier cases show that a justified true belief can be…',['false','true by luck, and so not knowledge','unjustified','impossible'],1,'The justification and the truth come apart.'),
  M('“All triangles have three sides” is known…',['a posteriori','a priori','by induction','by testimony'],1,'No observation is needed.')
 ]}
]}
],0);

GS.extend('phil',[
{name:'Mind and self',lessons:[
 {id:'mind',title:'What is a mind?',level:3,cards:[
  {h:'The problem',t:'A brain is 86 billion neurons exchanging chemical signals. You, meanwhile, taste coffee and feel dread. How the first gives rise to the second, or whether it does, is the mind–body problem.'},
  {h:'Three positions',t:'**Dualism**: mind is a different kind of thing from matter. **Physicalism**: mind is what the brain does, and nothing more. **Functionalism**: a mind is defined by what it does, not what it is made of, so in principle silicon could have one.'},
  {h:'The hard problem',t:'David Chalmers separated two questions. Explaining how the brain discriminates colors, stores memories and controls speech is hard but tractable. Explaining why any of that is accompanied by *experience*, why there is something it is like to see red, is the **hard problem**.'},
  {h:'Mary’s room',t:'Mary is a scientist who knows every physical fact about color vision but has lived her whole life in a black-and-white room. She steps outside and sees a red rose. Does she learn something new? If so, the argument goes, the physical facts were not all the facts.'},
  {h:'The Chinese room',t:'John Searle imagines himself in a room, following a rulebook to answer questions written in Chinese, a language he does not know. To outsiders the room understands Chinese. He understands nothing. His claim: running a program is not the same as understanding.'}
 ],qs:[
  M('Functionalism holds that a mental state is defined by…',['what it is made of','the role it plays','its location','its age'],1,'So different materials could realize the same mind.'),
  M('The “hard problem” is explaining…',['memory','why brain processes are accompanied by experience','reflexes','language'],1,'Function seems explicable. Felt experience is the puzzle.'),
  M('Searle’s Chinese room is meant to show that…',['translation is easy','following rules for symbols is not understanding','rooms can think','Chinese is hard'],1,'Syntax alone, he argues, does not give meaning.')
 ]},
 {id:'freewill',title:'Free will',level:3,cards:[
  {h:'The squeeze',t:'If every event is fixed by earlier events and the laws of nature, your choice this morning was settled before you were born. If some events are random, a random choice is no more yours. Either way, where is the freedom?'},
  {h:'Hard determinism',t:'Accept it: free will is an illusion. You do what your brain’s prior state makes you do. This view tends to favor treating wrongdoing as something to fix, not something to avenge.'},
  {h:'Libertarian free will',t:'Reject the first premise: persons can start new causal chains that are not fixed by the past. Nothing to do with the political term. The difficulty is saying how, without magic.'},
  {h:'Compatibilism',t:'Change the question. You act freely when you do what you want, for your own reasons, without coercion. That is fully compatible with those wants having causes. This is the majority position among philosophers, going back to Hume.'},
  {h:'Why it is not just talk',t:'What we mean by blame, praise, desert and punishment all hang on the answer. A legal system that distinguishes a murderer from a sleepwalker is already using a compatibilist test: was the act the product of the person’s own reasoning?'}
 ],qs:[
  M('Compatibilism claims that free will…',['does not exist','is compatible with determinism','requires randomness','is supernatural'],1,'Freedom is acting on your own reasons without compulsion.'),
  M('Hard determinism concludes that…',['we are fully free','free will is an illusion','the future is random','only minds exist'],1,'Every choice follows from prior causes.'),
  M('Randomness does not rescue free will because…',['nothing is random','a random event is not under your control either','physics forbids it','it is too rare'],1,'Chance is not agency.')
 ]},
 {id:'identity',title:'What makes you you?',level:2,cards:[
  {h:'The ship',t:'Theseus’s ship is preserved in harbor. Each year a rotted plank is replaced, until none of the original wood remains. Is it the same ship? Now suppose someone kept the old planks and rebuilt them. Which is the ship of Theseus?'},
  {h:'You are that ship',t:'Most of the atoms in your body are replaced over a span of years. Whatever makes you the same person as the child in your photographs, it is not the material.'},
  {h:'Memory',t:'John Locke proposed that personal identity is continuity of consciousness: you are the same person as whoever’s experiences you remember from the inside. But you remember almost nothing of being three, and you were someone then.'},
  {h:'The teleporter',t:'A machine scans you, destroys the original, and builds an exact copy on Mars who remembers stepping in. Did you travel, or die and get replaced? Now suppose the original is not destroyed. Derek Parfit used cases like these to argue that identity is not what matters. Continuity is.'},
  {h:'Why it is practical',t:'How much do you owe your future self? Is a person with advanced dementia bound by what they chose while well? Should a 60-year-old be punished for what a 19-year-old did? Each depends on what a person is over time.'}
 ],qs:[
  M('The Ship of Theseus asks whether identity survives…',['a change of owner','gradual replacement of every part','sinking','renaming'],1,'And what to say if the old parts are reassembled.'),
  M('Locke grounded personal identity in…',['the body','continuity of memory and consciousness','the soul','DNA'],1,'Which raises problems with forgetting.'),
  M('Parfit concluded from teleporter cases that…',['teleporters are impossible','what matters is psychological continuity, not strict identity','the body is everything','memory is false'],1,'Identity may lack a deep fact of the matter.')
 ]}
]},
{name:'Living together',lessons:[
 {id:'justice',title:'Justice and the social contract',level:2,cards:[
  {h:'Why obey?',t:'Governments tax, conscript and imprison. What could make that legitimate? One family of answers: because we would agree to it. Political authority rests on a **social contract**.'},
  {h:'Three versions',t:'Thomas Hobbes: without government, life is a war of all against all, so any order is worth nearly any price. John Locke: people have natural rights to life, liberty and property, and government exists to protect them and may be overthrown if it does not. Jean-Jacques Rousseau: legitimate law expresses the common will of the citizens.'},
  {h:'Rawls’s veil',t:'John Rawls asked what rules you would choose for a society if you did not know who you would be in it: rich or poor, talented or not, any race or sex. Behind this **veil of ignorance**, self-interest forces fairness.'},
  {h:'What he thought we would choose',t:'Equal basic liberties for everyone. Then, inequalities allowed only where they improve the position of the worst off. A surgeon may earn more if that is what it takes to have surgeons.'},
  {h:'The reply',t:'Robert Nozick answered that justice is about history, not pattern. If each holding was acquired and transferred fairly, the resulting distribution is just, however unequal, and taking from some to give to others violates their rights. Most political argument since runs between these two.'}
 ],qs:[
  M('The veil of ignorance hides from you…',['the laws of physics','your own place in the society you are designing','other people','the past'],1,'So you cannot tilt the rules your way.'),
  M('Hobbes argued that without government life would be…',['peaceful','a war of all against all','equal and free','unchanged'],1,'Which is why he accepted a powerful sovereign.'),
  M('Nozick held that a distribution is just if…',['it is equal','it arose from fair acquisition and voluntary exchange','it helps the poorest','the majority approves'],1,'Process, not pattern.')
 ]},
 {id:'east',title:'Three Eastern traditions',level:1,cards:[
  {h:'Confucius',t:'Living in China around 500 BC, Confucius taught that a good society is built from good relationships: ruler and subject, parent and child, friend and friend. Each carries duties both ways. Character is cultivated through study, ritual and the daily practice of respect.'},
  {h:'His golden rule',t:'Asked for a single principle to live by, he offered reciprocity: do not do to others what you would not want done to you. Leaders, he held, govern best by example, not by punishment.'},
  {h:'Daoism',t:'The *Dao De Jing*, attributed to Laozi, points to the Dao, the Way: the natural course of things, which cannot be captured in words. Its ideal is *wu wei*, effortless action. Water is the model. It is soft, takes the low place, and wears away stone.'},
  {h:'The Buddha',t:'Siddhartha Gautama, a prince in what is now Nepal around the 5th century BC, taught Four Noble Truths. Life involves suffering. Suffering comes from craving and clinging. It can end. And there is a path of conduct, attention and understanding that ends it.'},
  {h:'No fixed self',t:'A central Buddhist claim is that there is no permanent, unchanging self: only a flow of sensations, thoughts and intentions. David Hume reached nearly the same conclusion two thousand years later by looking inward and finding only perceptions.'}
 ],qs:[
  M('Confucian ethics centers on…',['individual liberty','duties within relationships and cultivated character','withdrawal from society','divine command'],1,'Society is made of well-ordered relationships.'),
  M('Wu wei means…',['strict discipline','effortless action in line with the natural course','doing nothing ever','ritual'],1,'Like water finding its way.'),
  M('In the Four Noble Truths, suffering arises from…',['fate','craving and clinging','punishment','ignorance of mathematics'],1,'And it can be brought to an end.')
 ]},
 {id:'engethics',title:'Ethics for engineers',level:2,cards:[
  {h:'A profession, not just a job',t:'Engineers make things that can kill people who never agreed to the risk and cannot evaluate it. That is why the first rule in engineering codes of ethics is to hold paramount the safety, health and welfare of the public.'},
  {h:'Challenger',t:'On the night before the January 1986 launch, engineers at the booster contractor argued that the rubber O-ring seals had never been tested in such cold and recommended waiting. Managers, under schedule pressure, overruled them. One was told to take off his engineering hat and put on his management hat.'},
  {h:'Normalization of deviance',t:'Sociologist Diane Vaughan found something worse than one bad decision. O-ring damage had been seen on earlier flights. Each time nothing failed, the damage was reclassified as acceptable. A known defect became normal one success at a time.'},
  {h:'What the theories say',t:'A utilitarian weighs expected harm against benefit, honestly, including the small chance of catastrophe. A Kantian asks whether the people at risk are being treated as ends: do they know? An Aristotelian asks what a person of integrity would do. All three point the same way here.'},
  {h:'The working rules',t:'Do not sign what you have not checked. State uncertainty plainly. Put safety concerns in writing. If overruled on something that endangers people, escalate. The duty to the public outranks the duty to an employer.'}
 ],qs:[
  M('The first canon of most engineering ethics codes is to…',['maximize profit','hold paramount the safety and welfare of the public','obey the client','protect the firm'],1,'It outranks duties to employers and clients.'),
  M('“Normalization of deviance” describes…',['random error','gradually accepting a known problem because it has not yet caused failure','fraud','poor mathematics'],1,'Each uneventful flight made the anomaly seem safe.'),
  M('If overruled on a concern that endangers the public, an engineer should…',['stay silent','document it and escalate','resign quietly','wait and see'],1,'Silence is how known defects become disasters.')
 ]}
]}
]);

D('phil/socrates','Underneath: why questions work better than answers','Tell someone they are wrong and they defend themselves. Ask them to explain exactly how their view works and they often discover the gap themselves. Psychologists call it the illusion of explanatory depth: we feel we understand things far better than we can actually spell out.');
D('phil/plato','Underneath: the problem Plato was solving','Everything we see changes. Yet knowledge seems to need something stable to be knowledge *of*. Plato’s answer was that the stable things exist, just not here. Aristotle’s counter was that the form is in the particular thing, not apart from it. That disagreement runs through all of Western thought.');
D('phil/aristotle','Underneath: why habit, not rules','No list of rules can anticipate every situation, and a person who must look up the right thing to do will be too slow. A trained character responds correctly without calculating, the way a good driver brakes. Modern psychology agrees that most behavior is habitual.');
D('phil/descartes','Underneath: what the cogito does not give you','It proves that thinking is occurring, and at most a thinker at this instant. It does not prove a body, a past, or other minds. Descartes needed an argument for a non-deceiving God to get the world back, and few have found that step as convincing as the first.');
D('phil/hume','Underneath: what woke Kant','Kant said that reading Hume woke him from his “dogmatic slumber.” His answer was that causation is not learned from experience. It is part of the framework the mind uses to have experience at all. We cannot perceive a world without cause and effect any more than without space and time.');
D('phil/science','Underneath: probability instead of proof','A third account treats belief as a matter of degree. Each piece of evidence raises or lowers your confidence by Bayes’ rule. Nothing is ever proven or refuted outright, only made more or less likely. This fits how working scientists actually talk.');
D('phil/kant','Underneath: where the moral law comes from','For Kant, morality is not imposed from outside by God, society or consequences. A rational being that acts on reasons at all is already committed to reasons that would hold for anyone. To be moral is to be consistent. He called this **autonomy**: giving the law to yourself.');
D('phil/util','Underneath: the measurement problem','To add up happiness you need a common unit, and a way to compare one person’s gain with another’s loss. Nobody has one. Economists substitute what people will pay, which counts the wishes of the rich more heavily. Any use of the theory hides a choice about what to measure.');
D('phil/exist','Underneath: why it appeared when it did','For most of history your role was assigned by birth, trade and church. By the late 1800s science, cities and mobility had loosened all three. People faced a new problem: nothing told them who to be. Existentialism is the philosophy of that situation.');
})();
