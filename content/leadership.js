/* LEADERSHIP & ORGANIZATION TRACK. */
(function(){
var r=String.raw, M=GS.M, N=GS.N, P=GS.P;
GS.track({id:'lead',name:'Leadership',blurb:'Organizing yourself, then organizing other people: priorities, planning, delegation, feedback, teams and negotiation.',units:[
{name:'Organizing yourself',lessons:[
 {id:'priorities',title:'Deciding what matters',level:1,cards:[
  {h:'Urgent is not important',t:'Urgent things demand attention now. Important things move you toward your goals. They are different axes, and the trap is that urgent things feel important.'},
  {h:'The four boxes',t:'Sort tasks by both. **Urgent and important**: do it now. **Important, not urgent**: schedule it. **Urgent, not important**: delegate or shrink it. **Neither**: drop it. The scheme is named for Dwight Eisenhower.'},
  {h:'The second box is the one that counts',t:'Planning, training, maintenance, relationships and health are important and never urgent, so they get postponed forever. Then they turn into crises. People who seem calm and effective are spending their time there.'},
  {h:'80/20',t:'A small share of your tasks produces most of your results. Find those and protect time for them. The rest can be done adequately.'},
  {h:'One thing first',t:'Each day, decide the single most valuable task and do it before opening messages. Willpower and attention are highest early and are spent by decisions. Give them to the work that needs them.'}
 ],qs:[
  M('A task that is important but not urgent should be…',['ignored','scheduled','delegated','done last'],1,'Give it a protected slot before it becomes a crisis.'),
  M('Which box do highly effective people spend the most time in?',['Urgent and important','Important, not urgent','Urgent, not important','Neither'],1,'Prevention and preparation shrink the crisis box.'),
  M('The 80/20 principle suggests you should…',['treat all tasks equally','identify the few tasks that produce most results','work 80 hours','avoid planning'],1,'Effort and results are not evenly matched.')
 ]},
 {id:'systems',title:'A system you can trust',level:1,cards:[
  {h:'Your head is for having ideas',t:'The mind is poor at storing commitments. It reminds you of them at random moments, usually when you can do nothing about them. That background nagging is a real cost.'},
  {h:'Capture',t:'Write every commitment, idea and loose end into one place the moment it occurs. Not five places. Once your mind trusts that nothing is lost, it stops rehearsing the list.'},
  {h:'Next action',t:'“Plan the trip” cannot be done. “Email Sam for dates” can. For each item, write the next physical, visible action. Most procrastination is a task that has not been made concrete.'},
  {h:'Two minutes',t:'If a next action takes under two minutes, do it right then. Tracking it would cost more than doing it.'},
  {h:'Weekly review',t:'Once a week, empty every inbox, look at every project, and choose what matters for the coming week. Without this the system decays and you stop trusting it. These habits come from David Allen’s *Getting Things Done*.'},
  {h:'Deep work',t:'Hard thinking needs long, uninterrupted stretches. After an interruption it can take many minutes to get back to full depth. Block the time on your calendar and guard it as you would a meeting with someone important.'}
 ],qs:[
  M('The main reason to capture everything in one trusted place is to…',['impress others','free your attention from remembering','make longer lists','avoid work'],1,'An uncaptured commitment keeps resurfacing.'),
  M('A good “next action” is…',['a goal','a specific physical step you could do now','a deadline','a feeling'],1,'Vague items stall.'),
  M('The weekly review exists to…',['fill time','keep the system current so you keep trusting it','punish yourself','plan the year'],1,'A stale system gets abandoned.')
 ]},
 {id:'goals',title:'Goals that work',level:1,cards:[
  {h:'Outcome first',t:'An activity is something you do. An outcome is something that is true when you are done. “Work on the report” is an activity. “Report sent to the client by Friday” is an outcome. Plan in outcomes.'},
  {h:'SMART',t:'A useful check on a goal: **Specific**, **Measurable**, **Achievable**, **Relevant**, **Time-bound**. If you cannot tell whether you hit it, it was a wish.'},
  {h:'OKRs',t:'An **objective** says where you want to go, in plain words. Two to four **key results** are numbers that would prove you got there. Intel developed the method and Google made it widespread. Good key results measure effects, not effort.'},
  {h:'Lead and lag',t:'A **lag measure** is the result you want: weight lost, revenue. You cannot act on it directly. A **lead measure** is a behavior you control that predicts it: workouts this week, calls made. Track the lead measure daily.'},
  {h:'Fewer',t:'A team with ten priorities has none. Two or three goals pursued hard beat ten pursued politely.'}
 ],qs:[
  M('Which is an outcome, not an activity?',['Work on the design','Hold meetings','Prototype passes the load test by March 1','Research options'],2,'You can check whether it is true.'),
  M('In an OKR, key results should be…',['inspiring slogans','measurable evidence the objective was reached','tasks','optional'],1,'Numbers that show the effect.'),
  M('A lead measure is…',['the final result','a controllable behavior that predicts the result','a deadline','a budget'],1,'You can act on it today.')
 ]}
]},
{name:'Leading others',lessons:[
 {id:'delegate',title:'Delegation',level:2,cards:[
  {h:'Why leaders fail to do it',t:'“It is faster to do it myself” is true today and false over a year. A leader who does not delegate becomes the bottleneck, and the team never grows.'},
  {h:'Delegate the result, not the method',t:'Say what done looks like, why it matters, the constraints and the deadline. Then let the person choose how. Prescribing each step gets you compliance and nothing more.'},
  {h:'Match the style to the person',t:'Someone new to a task needs clear direction. Someone learning needs coaching and explanation. Someone capable but unsure needs support. Someone expert needs to be left alone. Leading everyone the same way is a mistake. This is **situational leadership**.'},
  {h:'Authority must match responsibility',t:'If someone is accountable for a result but must ask permission for every decision that affects it, they have been set up to fail. Hand over the decisions with the task.'},
  {h:'One owner',t:'Every task has exactly one person who answers for it. A **RACI** chart records who is Responsible, who is Accountable, who must be Consulted and who is merely Informed. When two people own something, nobody does.'}
 ],qs:[
  M('Good delegation specifies…',['every step to follow','the desired result, constraints and deadline','nothing','only the deadline'],1,'Leave the method to the person doing it.'),
  M('Situational leadership says to…',['lead everyone identically','adapt your style to the person’s skill and confidence on that task','avoid direction','always coach'],1,'The same person may need different styles for different tasks.'),
  M('In RACI, the “A” stands for the one person who is…',['Available','Accountable','Assisting','Advised'],1,'There should be exactly one.')
 ]},
 {id:'feedback',title:'Feedback',level:2,cards:[
  {h:'Most feedback fails on delivery',t:'“You need to be more professional” gives the listener nothing to act on and plenty to resent. Useful feedback is specific, about behavior, and close in time to the event.'},
  {h:'Situation, behavior, impact',t:'Name the **situation**. Describe the **behavior** you observed, as a camera would have recorded it. State its **impact**. “In this morning’s review, you cut Dana off twice. She stopped contributing after that.” No judgment of character is needed.'},
  {h:'Care and candor',t:'Kim Scott’s framework has two axes: do you care about the person, and are you willing to challenge them directly? Both gives useful candor. Caring without challenging gives comfortable silence, which she calls ruinous empathy. It is the commonest failure.'},
  {h:'Praise works the same way',t:'“Good job” teaches nothing. “The way you laid out the three options with costs let us decide in ten minutes” tells the person exactly what to repeat.'},
  {h:'Ask for it',t:'The quickest way to make feedback normal on a team is to request it yourself, specifically: “What is one thing I could have done better in that meeting?” Then say thank you and do not argue.'}
 ],qs:[
  M('In the SBI model, “behavior” should be described…',['as a personality trait','as observable actions','vaguely','as an intention'],1,'What a camera would have seen.'),
  M('“Ruinous empathy” is…',['challenging without caring','caring but not challenging','neither','both'],1,'Kindness that withholds what the person needs to hear.'),
  M('Effective praise is…',['general','specific about what was done and its effect','rare','public only'],1,'So the person knows what to repeat.')
 ]},
 {id:'teams',title:'How teams work',level:2,cards:[
  {h:'Four stages',t:'Bruce Tuckman described how groups develop. **Forming**: polite and uncertain. **Storming**: conflict over roles and methods. **Norming**: agreement on how to work. **Performing**: the team runs itself. Storming is normal and cannot be skipped.'},
  {h:'Psychological safety',t:'In a large internal study, Google found that the best predictor of a team’s performance was not who was on it. It was whether members felt safe to speak up, ask questions and admit mistakes without being punished.'},
  {h:'Why it matters for engineers',t:'Problems that people are afraid to report do not go away. Accident investigations repeatedly find that someone knew, and did not feel able to say so.'},
  {h:'Motivation',t:'Past a fair wage, more pay does little for complex work. What does: **autonomy** over how you work, **mastery** of something difficult, and **purpose** beyond yourself. Frederick Herzberg made a related point: fixing complaints removes dissatisfaction but does not create motivation.'},
  {h:'Meetings',t:'A meeting should have a stated purpose, the fewest people who can achieve it, and an end. Finish by saying aloud who will do what by when. If no decision or action came out, it could have been a message.'}
 ],qs:[
  M('The conflict-heavy stage of team development is called…',['forming','storming','norming','performing'],1,'It comes right after the polite phase.'),
  M('Psychological safety means team members…',['never disagree','feel able to speak up and admit mistakes','are friends','have job security'],1,'It predicts performance better than individual talent.'),
  M('For complex work, the strongest lasting motivators are…',['bonuses','autonomy, mastery and purpose','titles','fear'],1,'Pay matters mainly when it feels unfair.')
 ]},
 {id:'projects',title:'Running a project',level:2,cards:[
  {h:'The triangle',t:'Scope, time and cost are tied together. Change one and at least one other must move. Quality sits in the middle. A plan that fixes all three with no slack is a wish.'},
  {h:'Break it down',t:'A **work breakdown structure** splits the project into deliverables, and each of those into pieces, until every piece is small enough to estimate and assign to one owner.'},
  {h:'The critical path',t:'Link tasks by what must finish before what can start. The longest chain through that network is the **critical path**. It sets the earliest possible finish, and a day’s slip on it is a day’s slip on the project. Tasks off it have float.'},
  {h:'Estimates are ranges',t:'People estimate as though nothing will go wrong. Ask for an optimistic, a likely and a pessimistic figure, and put the buffer at the end of the project where everyone can see it, not hidden in each task.'},
  {h:'Risks and scope',t:'List what could go wrong, how likely and how bad, and decide in advance what you will do. And watch for **scope creep**: small additions, each reasonable, that together sink the schedule. Every addition gets an explicit trade.'},
  {h:'Adding people',t:'New people need training and add communication paths. Fred Brooks observed of software that adding people to a late project makes it later.'}
 ],qs:[
  M('The critical path is…',['the most important task','the longest chain of dependent tasks, which sets the finish date','the riskiest task','the first task'],1,'Delay there delays everything.'),
  M('If scope grows and the deadline is fixed, then…',['nothing changes','cost or quality must give','the project gets easier','time increases'],1,'The triangle has to balance.'),
  M('Brooks’s law says adding people to a late project…',['speeds it up','makes it later','has no effect','cuts cost'],1,'Training and coordination overhead come first.')
 ]},
 {id:'negotiate',title:'Negotiation',level:2,cards:[
  {h:'Positions and interests',t:'A position is what someone says they want. An interest is why they want it. Two people fighting over an orange may find that one needs the juice and the other the peel. Ask why.'},
  {h:'Your alternative',t:'Before you negotiate, work out what you will do if no deal is reached: your **BATNA**, the best alternative to a negotiated agreement. It is the source of your leverage. Any deal worse than it should be declined.'},
  {h:'Improve your alternative, not your acting',t:'A second job offer does more for a salary negotiation than any tactic. Strength at the table is built before you sit down.'},
  {h:'Anchors',t:'The first number mentioned pulls the final result toward it, even when everyone knows it is arbitrary. If you have good information, go first with an ambitious figure you can justify.'},
  {h:'Expand before you divide',t:'People value things differently. Find what is cheap for you and valuable to them, and trade it for the reverse. Delivery date, payment terms, scope and credit are all currency. These ideas come largely from Fisher and Ury’s *Getting to Yes*.'}
 ],qs:[
  M('BATNA is…',['your opening offer','your best course of action if no agreement is reached','the other side’s price','a deadline'],1,'It sets the worst deal you should accept.'),
  M('An “interest” in negotiation is…',['a stated demand','the underlying reason behind a demand','a bank rate','a threat'],1,'Interests can often be met in more than one way.'),
  M('Anchoring means…',['refusing to move','the first number shapes where the result lands','walking away','splitting the difference'],1,'Even arbitrary anchors have measurable pull.')
 ]}
]}
]});
})();
