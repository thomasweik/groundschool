/* LEADERSHIP, DEEPER: how people actually work, leading at scale, plus "Underneath" cards. */
(function(){
var r=String.raw, M=GS.M, N=GS.N, P=GS.P;
function D(key,h,t,x){var c={h:h,t:t}; if(x) for(var k in x) c[k]=x[k]; GS.deepen(key,[c])}

GS.extend('lead',[
{name:'How people actually work',lessons:[
 {id:'habits',title:'Habits',level:1,cards:[
  {h:'Most of what you do, you do not decide',t:'Studies that sample people’s days find that roughly 40% of actions are repeated in the same place at the same time, without deliberation. The brain automates whatever recurs, to save effort for what is new.'},
  {h:'The loop',t:'A habit has three parts. A **cue**: a time, place, feeling or preceding action. A **routine**: the behavior. A **reward**: whatever makes the brain want to repeat it. Repeat the loop and the cue begins to trigger a craving for the reward.'},
  {h:'Change the routine, keep the cue',t:'Habits are hard to erase and easy to overwrite. Identify the cue and the real reward. If the 3 p.m. snack is really about a break and some company, a walk to someone’s desk can replace it.'},
  {h:'If-then plans',t:'“I will exercise more” fails. “When I get home on Monday, Wednesday and Friday, I will put on my running shoes” works far better. Tying the action to a specific cue hands the decision over to the situation.'},
  {h:'Design the room',t:'Willpower is unreliable. Friction is reliable. Put the phone in another room. Leave the book on the pillow. Making the good action the easy one works on tired days, which is when it matters.'}
 ],qs:[
  M('The three parts of the habit loop are…',['goal, plan, action','cue, routine, reward','start, middle, end','think, feel, do'],1,'The cue triggers the routine, and the reward reinforces it.'),
  M('The most reliable way to change a habit is to…',['rely on willpower','keep the cue and reward but swap the routine','punish yourself','wait'],1,'Old loops are overwritten, not erased.'),
  M('“When X happens, I will do Y” is called…',['a wish','an implementation intention','a lag measure','a mission statement'],1,'It links the behavior to a concrete trigger.')
 ]},
 {id:'attention',title:'Attention and energy',level:1,cards:[
  {h:'A small workbench',t:'Working memory, where you hold what you are thinking about, fits about four items. Anything you are trying to remember takes one of the slots. This is the real reason for writing things down.'},
  {h:'There is no multitasking',t:'For tasks that need thought, the brain switches between them. Each switch has a cost: some of your attention stays behind on the previous task for minutes afterward. Researchers call it attention residue.'},
  {h:'Flow',t:'Psychologist Mihaly Csikszentmihalyi studied the state of full absorption in which time vanishes. It appears when the challenge slightly exceeds your skill, the goal is clear, and feedback is immediate. Too easy gives boredom. Too hard gives anxiety.'},
  {h:'Energy runs in waves',t:'Alertness rises and falls in cycles of roughly 90 minutes through the day. Working in focused blocks with real breaks between them goes with the rhythm. Pushing through the dips mostly produces errors.'},
  {h:'Sleep is not optional',t:'After 17 to 19 hours awake, performance on attention tasks is comparable to having a blood alcohol level of 0.05%. And the sleep-deprived consistently misjudge how impaired they are.'}
 ],qs:[
  M('Working memory holds roughly…',['one item','four items','twenty items','unlimited items'],1,'Which is why externalizing tasks frees up thinking.'),
  M('“Attention residue” is…',['eye strain','part of your attention lingering on the task you just left','a memory disorder','caffeine withdrawal'],1,'It is the cost of switching.'),
  M('Flow occurs when the challenge is…',['far below your skill','slightly above your skill','impossible','irrelevant'],1,'With clear goals and immediate feedback.')
 ]},
 {id:'decisions',title:'Making decisions',level:2,cards:[
  {h:'Two kinds of door',t:'Some decisions are hard to reverse: one-way doors. Most are two-way: you can walk back through. Treat them differently. Go slowly and gather evidence on the first kind. Decide quickly on the second and correct as you learn.'},
  {h:'Expected value',eq:r`EV = \sum p_i \times v_i`,t:'Multiply each outcome’s value by its probability and add them up. A 30% chance of gaining 100 with a 70% chance of losing 20 is worth +16 on average. Good decisions sometimes turn out badly. Judge the decision by what you knew, not by the result.'},
  {h:'The pre-mortem',t:'Before committing, imagine it is a year later and the project has failed. Have everyone write down why. People who would not criticize a plan will happily explain a hypothetical failure, and the reasons they give are your risk list.'},
  {h:'Good enough',t:'Searching for the best option has a cost, and beyond a point it exceeds the gain. Herbert Simon called the alternative **satisficing**: set your criteria, take the first option that meets them, and move on.'},
  {h:'The OODA loop',t:'Fighter pilot and strategist John Boyd described decisions as a cycle: **observe, orient, decide, act**. His claim was that the side that goes around the loop faster wins, because the opponent is always responding to a situation that has already changed.'}
 ],qs:[
  M('A reversible, low-cost decision should be made…',['slowly, with full analysis','quickly, then adjusted','by committee','never'],1,'Speed matters more than precision when you can change course.'),
  N('A bet pays 200 with probability 0.25 and loses 40 otherwise. What is its expected value?',20,'',r`$0.25 \times 200 - 0.75 \times 40 = 20$.`,0.5),
  M('A pre-mortem asks the team to…',['review a finished project','imagine the plan has failed and explain why','assign blame','estimate cost'],1,'It makes dissent safe.')
 ]},
 {id:'influence',title:'Influence',level:2,cards:[
  {h:'Six triggers',t:'Psychologist Robert Cialdini spent years studying salespeople, fundraisers and recruiters. He found the same few levers used everywhere, because they are shortcuts people use to decide.'},
  {h:'Reciprocity and commitment',t:'**Reciprocity**: people feel obliged to return a favor, even an unasked one. **Commitment**: once people take a small public position, they tend to act consistently with it. Ask for a small yes before a large one.'},
  {h:'Social proof and authority',t:'**Social proof**: when unsure, people do what others like them are doing. “Most guests reuse their towels” works better than an environmental appeal. **Authority**: people defer to credible expertise, so establish yours before you make the request.'},
  {h:'Liking and scarcity',t:'**Liking**: people agree with those they like, and they like those who are similar to them and who cooperate with them. **Scarcity**: things seem more valuable when they are rare or about to be lost.'},
  {h:'Use it straight',t:'Each lever works because it usually points to something true. Used to point at something false, it is manipulation, and it works once. Knowing the list is also the best defense against having it used on you.'}
 ],qs:[
  M('Getting a small agreement before a large request uses…',['scarcity','commitment and consistency','authority','liking'],1,'People act in line with what they have already said.'),
  M('“Nine out of ten neighbors have already signed up” appeals to…',['reciprocity','social proof','authority','scarcity'],1,'When unsure, people follow similar others.'),
  M('The reciprocity principle says people tend to…',['copy experts','return favors','avoid losses','like their friends'],1,'Even favors they did not ask for.')
 ]},
 {id:'communicate',title:'Being understood',level:1,cards:[
  {h:'Bottom line up front',t:'State the conclusion or the request in the first sentence. Then give the support. The military calls it BLUF. A reader who stops after one line should still know what you need from them.'},
  {h:'The pyramid',t:'One main point at the top. Under it, the three or so reasons that support it. Under each, its evidence. Write to that structure and a reader can go exactly as deep as they have time for.'},
  {h:'The curse of knowledge',t:'Once you know something, you cannot easily imagine not knowing it. You skip steps, use jargon and assume context. Test anything important on someone outside the project.'},
  {h:'Listening',t:'Most people listen for the gap in which to speak. Try instead to restate what the other person said well enough that they answer “exactly.” Only then give your view. It is slower and it prevents most arguments.'},
  {h:'In a presentation',t:'One idea per slide, and make the title the idea: “Vibration peaks at 120 Hz,” not “Test results.” If someone reads only your slide titles in order, they should get the whole argument.'}
 ],qs:[
  M('BLUF means…',['building long, useful footnotes','bottom line up front','brief list under five','bring layout up first'],1,'Lead with the conclusion or request.'),
  M('The “curse of knowledge” is…',['knowing too little','difficulty imagining what it is like not to know something','forgetting','overconfidence in others'],1,'It makes experts poor explainers unless they test their explanations.'),
  M('A good slide title is…',['a topic label','the conclusion the slide supports','the date','a question'],1,'The titles alone should tell the story.')
 ]}
]}
],1);

GS.extend('lead',[
{name:'Leading at scale',lessons:[
 {id:'culture',title:'Culture and incentives',level:2,cards:[
  {h:'What culture is',t:'Not the poster on the wall. It is what people do when no one is telling them what to do. Edgar Schein described three layers: visible **artifacts**, stated **values**, and the unspoken **assumptions** underneath that actually drive behavior.'},
  {h:'How it is really set',t:'By what leaders pay attention to, what they reward, and above all what they tolerate. Promote a brilliant person who mistreats colleagues, and everyone learns what the organization values, whatever the handbook says.'},
  {h:'People do what is rewarded',t:'Not what is requested. If you ask for teamwork and pay for individual results, you will get individual results. When behavior puzzles you, look for the incentive.'},
  {h:'Goodhart’s law',t:'When a measure becomes a target, it stops being a good measure. Pay programmers per bug fixed and they will write bugs. The colonial government of Delhi offered a bounty for dead cobras, so people bred cobras.'},
  {h:'So measure with care',t:'Use a few measures that pull against each other, such as speed with quality. Keep looking at the real thing the number stands for. And ask of every metric how a clever person could hit it while making matters worse.'}
 ],qs:[
  M('An organization’s real culture is best revealed by…',['its mission statement','what gets rewarded and what gets tolerated','its logo','its org chart'],1,'People watch actions, not posters.'),
  M('Goodhart’s law warns that…',['measures are useless','a measure used as a target tends to get gamed','targets should be higher','numbers never lie'],1,'People optimize the number, not the goal behind it.'),
  M('If you ask for collaboration but reward only individual output, expect…',['collaboration','individual output','both equally','neither'],1,'Incentives beat exhortation.')
 ]},
 {id:'strategy',title:'Strategy',level:3,cards:[
  {h:'Strategy is choosing',t:'A goal is not a strategy. “Be the market leader” says nothing about how. A strategy is a set of choices about where you will compete and how you will win there, and therefore what you will not do.'},
  {h:'The kernel',t:'Richard Rumelt’s test for a real strategy is three parts. A **diagnosis**: what is actually going on. A **guiding policy**: the approach chosen to deal with it. **Coherent actions**: concrete steps that reinforce one another. Most “strategies” are missing the first.'},
  {h:'Two ways to win',t:'Michael Porter argued that lasting advantage comes from being the lowest-cost producer or from being different in a way customers will pay for. Trying to be both usually yields neither.'},
  {h:'Trade-offs are the point',t:'A strategy that pleases everyone is one any competitor can copy. Southwest Airlines chose one aircraft type, no assigned seats and no meals. Each choice gave up some customers and made the whole system cheap to run.'},
  {h:'Comparative advantage',t:'Do what you are relatively best at, even if someone else is better at everything. A surgeon who types faster than her assistant should still hire the assistant, because an hour of surgery is worth more than an hour of typing. The same logic tells a team what to build and what to buy.'}
 ],qs:[
  M('According to Rumelt, a strategy begins with…',['a vision statement','a diagnosis of the situation','a budget','a slogan'],1,'Without it, actions have nothing to be coherent about.'),
  M('Porter’s two generic sources of advantage are…',['size and speed','lowest cost and differentiation','price and promotion','luck and timing'],1,'Straddling both is the usual failure.'),
  M('A real strategy necessarily involves…',['pleasing every customer','deciding what not to do','copying the leader','more meetings'],1,'Trade-offs are what make it hard to copy.')
 ]},
 {id:'change',title:'Leading change',level:2,cards:[
  {h:'Why change efforts fail',t:'Studies of large change programs keep finding that most fall short. The technical plan is rarely the reason. People were not convinced it was necessary, or drifted back once attention moved on.'},
  {h:'Urgency first',t:'People do not change because a change is good. They change when staying put looks worse. Show the problem in terms they feel: the customer’s complaint, the competitor’s product, the cost.'},
  {h:'A coalition, then a picture',t:'One leader cannot do it. Recruit a group with enough credibility and authority across the organization. Then give them a short, concrete description of the destination that they can each repeat in a minute.'},
  {h:'Early wins',t:'Pick something that can show visible improvement within weeks and make sure everyone sees it. Proof converts skeptics far better than argument. These steps come from John Kotter’s research at Harvard.'},
  {h:'The adoption curve',t:'In any group, a few people try new things at once, a larger group follows when they see it work, and some hold out to the end. Do not spend your energy on the last group at the start. Win the willing, make their success visible, and the middle follows.'}
 ],qs:[
  M('The first step in leading a change is to…',['announce the plan','establish why change is urgent','reorganize','celebrate'],1,'Without felt urgency nothing else holds.'),
  M('Early, visible wins matter because they…',['end the project','provide proof that converts skeptics','reduce cost','replace planning'],1,'Evidence persuades where argument does not.'),
  M('When introducing a change, focus first on…',['the firmest opponents','those willing to try it','no one','outside consultants'],1,'Their success pulls the majority along.')
 ]},
 {id:'command',title:'Intent, checklists and ownership',level:2,cards:[
  {h:'Plans do not survive',t:'Any detailed plan is wrong within hours of starting. Armies learned that orders specifying every step leave people helpless when conditions change, which is always.'},
  {h:'Commander’s intent',t:'So give the purpose and the desired end state, and let those closest to the problem choose the method. If a subordinate knows *why* the bridge matters, they can still act correctly when the bridge is gone. The approach is called mission command.'},
  {h:'The checklist',t:'In 1935 Boeing’s new bomber, later the B-17, crashed on a demonstration flight because the pilot forgot to release a control lock. The aircraft was not too hard to fly. It was too much to remember. The pilots’ answer was the first preflight checklist.'},
  {h:'Why experts need them',t:'Checklists do not teach anyone their job. They catch the routine step that skilled people skip under pressure. Surgeon Atul Gawande’s trial of a one-page surgical checklist in eight hospitals cut deaths by more than a third.'},
  {h:'Review and own it',t:'After any significant event, run an **after-action review**: what was supposed to happen, what did happen, why the difference, and what to do next time. Rank is left at the door. And the leader starts by naming their own mistakes. A leader who blames the team teaches the team to hide things.'}
 ],qs:[
  M('Commander’s intent tells subordinates…',['every step to take','the purpose and desired end state','nothing','only the deadline'],1,'So they can adapt when the plan breaks.'),
  M('The aviation checklist was invented after…',['a navigation error','a crash caused by a forgotten step on a complex new aircraft','a fuel shortage','a storm'],1,'The 1935 crash of the Boeing Model 299.'),
  M('An after-action review compares…',['budgets','what was planned with what actually happened, and why','people’s salaries','competitors'],1,'Without assigning blame.')
 ]}
]}
]);

D('lead/priorities','Underneath: why urgent wins','The brain weights immediate things more heavily than distant ones, a bias called present bias. An email that arrived a minute ago feels more pressing than a plan due in a month, whatever their real importance. The four-box grid is a way to make the judgment on paper, where the bias has less grip.');
D('lead/systems','Underneath: the open loop','In the 1920s Bluma Zeigarnik noticed that waiters remembered unpaid orders perfectly and forgot them the moment the bill was settled. Unfinished tasks stay active in the mind. Later studies found that simply writing down a concrete plan for a task quiets it almost as well as finishing it.');
D('lead/goals','Underneath: why specific and hard works','Hundreds of studies by Edwin Locke and Gary Latham found that specific, difficult goals produce better performance than “do your best.” They direct attention, increase effort and persistence, and prompt people to find better methods. The effect holds only if the person accepts the goal and gets feedback.');
D('lead/delegate','Underneath: why control backfires','People who have a say in how they work put in more effort and care more about the result. Close supervision signals distrust, and people tend to become what they are treated as. The paradox of delegation is that giving up control over method is how you gain reliability of outcome.');
D('lead/feedback','Underneath: why criticism bounces off','The brain treats a threat to status much as it treats a physical threat. A person who feels attacked stops processing content and starts defending. Describing behavior and its effect, without judging the person, keeps the threat response low enough for the message to get in.');
D('lead/teams','Underneath: why groups go wrong','People in groups work less hard than they do alone when individual effort cannot be seen, an effect called social loafing. And groups that prize harmony suppress doubts and talk themselves into bad decisions: groupthink. Visible individual contributions cure the first. An assigned dissenter helps with the second.');
D('lead/projects','Underneath: why every project is late','Each task’s estimate is a guess at the most likely duration, but durations are skewed: a task can run three times over and cannot finish in negative time. Add many skewed tasks and the total is almost sure to exceed the sum of the guesses. Add to that the planning fallacy and the fact that early finishes are rarely passed along.');
D('lead/negotiate','Underneath: why splitting the difference fails','It assumes the pie is fixed. But people value things differently, and that difference is where all the gains are. If delivery date matters more to them and price more to you, trading one for the other leaves both better off than any midpoint on either alone.');
})();
