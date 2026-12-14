/* SIX SIGMA & QUALITY TRACK. */
(function(){
var r=String.raw, M=GS.M, N=GS.N, P=GS.P;
GS.track({id:'six',name:'Six Sigma',blurb:'How to find out why a process varies and make it stop. Statistics, root causes, lean, and the tools a Green Belt is expected to know.',units:[
{name:'Variation',lessons:[
 {id:'what',title:'What Six Sigma is',level:1,cards:[
  {h:'The enemy is variation',t:'Customers do not experience your average. They experience the one part that did not fit, the one late delivery. Six Sigma is a method for measuring how much a process varies and reducing it.'},
  {h:'Where it came from',t:'Motorola developed it in the 1980s after finding that Japanese competitors’ defect rates were a small fraction of its own. General Electric made it famous in the 1990s.'},
  {h:'The name',t:'Sigma, σ, is the standard deviation: the typical distance of a result from the average. A “six sigma” process has its nearest specification limit six standard deviations from the mean. Defects become extremely rare.'},
  {h:'3.4 per million',t:'The famous target is 3.4 defects per million opportunities. That figure assumes the process mean will drift by up to 1.5σ over time, so it is really the tail beyond 4.5σ. Without the drift allowance, six sigma would be about 2 per billion.'},
  {h:'Belts',t:'Practitioners are ranked like martial artists. **Green Belts** run improvement projects part-time. **Black Belts** do it full-time and coach others. **Master Black Belts** train the Black Belts.'},
  {h:'Its one rule',t:'Decide with data. Every claim about what is wrong has to be shown by measurement, and every fix has to be shown to have worked.'}
 ],qs:[
  M('Sigma (σ) measures…',['the average','the spread of results around the average','the number of defects','cost'],1,'It is the standard deviation.'),
  N('How many defects per million opportunities is the Six Sigma target?',3.4,'DPMO','It includes an allowance for a 1.5σ long-term shift.',0),
  M('The 3.4 figure assumes the process mean may drift by…',['zero','1.5 standard deviations','3 standard deviations','6 standard deviations'],1,'So short-term six sigma is long-term 4.5 sigma.'),
  M('Six Sigma was first developed at…',['Toyota','Motorola','Ford','Boeing'],1,'In the mid-1980s.')
 ]},
 {id:'normal',title:'The normal curve',level:2,cards:[
  {h:'Why the bell appears everywhere',fig:{n:'bell'},cap:'Tighten the process and watch the tails outside the limits vanish.',t:'When a result is the sum of many small, independent influences, its distribution is bell-shaped, whatever those influences are. Machined dimensions, fill weights and measurement errors all tend toward it.'},
  {h:'Two numbers describe it',t:'The **mean**, μ, is the center. The **standard deviation**, σ, is the width. Know those two and you know the fraction of output that will land anywhere.'},
  {h:'68, 95, 99.7',t:'About 68% of results fall within one σ of the mean. About 95% fall within two. About 99.7% fall within three. Only 0.27% lie outside ±3σ: 2,700 per million.'},
  {h:'Specification limits',t:'The customer sets the **upper and lower specification limits**. The process sets the bell. Quality is how much of the bell sits inside the limits.'},
  {h:'Check before you assume',t:'Not everything is normal. Wait times, flatness and anything bounded at zero are skewed. Plot a histogram first. Many tools in this course assume a bell, and they mislead quietly when it is not one.'}
 ],qs:[
  N('About what percentage of a normal distribution lies within ±2σ?',95,'%','68, 95, 99.7 for one, two and three sigma.',0.6),
  N('About how many parts per million fall outside ±3σ?',2700,'ppm','100% − 99.73% = 0.27%.',50),
  M('A normal distribution tends to arise when a result is…',['controlled by one large cause','the sum of many small independent effects','always positive','measured in inches'],1,'This is the central limit theorem at work.'),
  M('Specification limits come from…',['the process','the customer or the design','the standard deviation','the operator'],1,'The process has to fit inside them.')
 ]},
 {id:'capability',title:'Process capability',level:2,cards:[
  {h:'Does the process fit the spec?',eq:r`C_p = \frac{USL - LSL}{6\sigma}`,defs:[[r`USL, LSL`,'upper and lower specification limits'],[r`6\sigma`,'the natural width of the process']],t:r`$C_p$ compares the width the customer allows with the width the process uses. One means it just fits. Two means the tolerance is twice as wide as the process.`},
  {h:'But is it centered?',eq:r`C_{pk} = \min\!\left(\frac{USL - \mu}{3\sigma},\ \frac{\mu - LSL}{3\sigma}\right)`,t:r`$C_p$ ignores where the process sits. $C_{pk}$ measures the distance from the mean to the *nearer* limit. It is the honest number.`},
  {h:'Reading the two together',t:r`If $C_{pk}$ is much lower than $C_p$, the process is capable but off-center. That is usually a cheap fix: adjust the setting. If both are low, the spread itself is too wide, which is harder.`},
  {h:'Benchmarks',t:r`A $C_{pk}$ of 1.0 puts the nearer limit at 3σ. Many industries require 1.33, which is 4σ. Automotive and aerospace suppliers are often held to 1.67. Six Sigma performance corresponds to a $C_p$ of 2.0.`},
  {h:'Worked example',given:['Spec: 10.00 ± 0.06 mm','Process mean: 10.02 mm','Standard deviation: 0.01 mm'],find:r`$C_p$ and $C_{pk}$`,steps:[r`$C_p = 0.12 / (6 \times 0.01) = 2.0$`,r`Upper side: $(10.06 - 10.02)/0.03 = 1.33$`,r`Lower side: $(10.02 - 9.94)/0.03 = 2.67$`,r`$C_{pk} = 1.33$`],so:'A very tight process running off-center. Re-center it and capability rises to 2.0 for free.'}
 ],qs:[
  N('Tolerance width is 0.12 and σ is 0.02. What is Cp?',1,'',r`$0.12/(6 \times 0.02) = 1.0$.`,0.02),
  M('Cpk is lower than Cp when the process is…',['too wide','off-center','too narrow','unmeasured'],1,'Cpk uses the nearer limit.'),
  N('USL is 50, mean is 47, σ is 1. What is Cpk if the lower side is not limiting?',1,'',r`$(50 - 47)/(3 \times 1) = 1.0$.`,0.02),
  M('A common minimum Cpk requirement in industry is…',['0.5','1.33','5','10'],1,'Equivalent to the nearer limit being 4σ away.')
 ]},
 {id:'spc',title:'Control charts',level:2,cards:[
  {h:'Two kinds of variation',t:'**Common cause** variation is the steady background noise built into a process. **Special cause** variation comes from something that changed: a worn tool, a new batch of material, a different operator.'},
  {h:'Why the difference matters',t:'Special causes should be hunted down. Common causes can only be reduced by changing the process itself. Reacting to ordinary noise as if it were a signal is called **tampering**, and it makes variation worse.'},
  {h:'The chart',t:'Walter Shewhart drew the first one at Bell Labs in 1924. Plot the measurement in time order. Draw the average, and **control limits** at three standard deviations above and below it. The limits are calculated from the process’s own data.'},
  {h:'Reading it',t:'A point outside the limits is a signal. So is a run of eight in a row on one side of the center line, or six in a row steadily rising or falling. Otherwise, leave the process alone.'},
  {h:'Control limits are not spec limits',t:'Control limits are the voice of the process: what it does when nothing has changed. Specification limits are the voice of the customer. A process can be perfectly in control and still make nothing but scrap.'}
 ],qs:[
  M('A worn cutting tool is an example of…',['common cause variation','special cause variation','measurement error','tampering'],1,'Something specific changed.'),
  M('Adjusting a process in response to ordinary random variation is called…',['kaizen','tampering','capability','poka-yoke'],1,'It adds variation instead of removing it.'),
  M('Control limits are usually set at…',['the specification limits','±3 standard deviations from the process average','±1 standard deviation','the customer’s request'],1,'And calculated from the process’s own data.'),
  M('A process that is “in control” is…',['making only good parts','stable and predictable, whether or not it meets spec','finished','certified'],1,'Stability and capability are separate questions.')
 ]}
]},
{name:'The method',lessons:[
 {id:'dmaic',title:'DMAIC',level:1,cards:[
  {h:'Five steps, in order',t:'**Define. Measure. Analyze. Improve. Control.** It is the scientific method with a project plan attached.'},
  {h:'Define',t:'State the problem in terms of what the customer experiences, how big it is, and what it costs. Set the scope. A common tool is a one-page **project charter**. Vague problems get vague fixes.'},
  {h:'Measure',t:'Collect data on how the process performs today. First make sure the measurement itself can be trusted. This baseline is what you will compare against.'},
  {h:'Analyze',t:'Find the causes, and prove them with data. The discipline is to resist fixing what you assume is wrong until the evidence says it is.'},
  {h:'Improve',t:'Develop a fix aimed at the proven causes. Try it on a small scale. Measure again and confirm the change is real and not noise.'},
  {h:'Control',t:'Most improvements decay as people drift back to old habits. Lock the gain in: update the procedure, train, mistake-proof where possible, and keep a control chart running so a relapse is caught.'}
 ],qs:[
  M('The correct order is…',['Define, Analyze, Measure, Improve, Control','Define, Measure, Analyze, Improve, Control','Measure, Define, Improve, Analyze, Control','Define, Measure, Improve, Analyze, Control'],1,'You must measure before you can analyze.'),
  M('The Control phase exists because…',['auditors require it','improvements tend to erode without something holding them','it adds cost','data is lost'],1,'Sustaining a gain is harder than achieving it.'),
  M('In which phase do you prove what the root causes are?',['Define','Measure','Analyze','Control'],2,'With data, before designing a fix.')
 ]},
 {id:'rootcause',title:'Finding root causes',level:1,cards:[
  {h:'Five whys',t:'Ask why the problem happened. Then ask why that happened. Keep going, usually about five times, until you reach something you can change. Stopping at the first answer treats a symptom.'},
  {h:'An example',t:'The machine stopped. Why? A fuse blew. Why? The bearing was overloaded. Why? It was not lubricated. Why? The pump was not delivering oil. Why? Its intake was clogged with chips, because it has no strainer. Replacing the fuse would have fixed nothing.'},
  {h:'The fishbone',t:'Draw the problem at the head of a fish. Draw bones for categories of cause, traditionally the six Ms: **Man, Machine, Material, Method, Measurement** and **Mother Nature** (environment). Brainstorm causes onto each bone. It keeps a team from fixating on one theory.'},
  {h:'Pareto',t:'Count defects by type and sort from most to least. A few types usually account for most of the total: the 80/20 pattern. Work on the tallest bar first.'},
  {h:'Then verify',t:'A cause on a diagram is a hypothesis. Before acting, show that when it is present the problem appears, and when it is removed the problem goes away.'}
 ],qs:[
  M('The purpose of asking “why” repeatedly is to…',['assign blame','get past symptoms to a cause you can act on','fill out a form','slow the process'],1,'The first answer is rarely the root.'),
  M('A fishbone diagram is used to…',['schedule work','organize possible causes by category','calculate Cpk','plot data over time'],1,'It widens the search before narrowing it.'),
  M('A Pareto chart shows that…',['all causes matter equally','a few causes usually produce most of the effect','variation is normal','the process is in control'],1,'Fix the vital few first.')
 ]},
 {id:'lean',title:'Lean and the eight wastes',level:1,cards:[
  {h:'A different question',t:'Six Sigma asks why the process varies. **Lean**, which grew out of the Toyota Production System, asks why it takes so long. Its answer: most of the time, nothing useful is happening to the product.'},
  {h:'Value',t:'An activity adds value only if the customer would pay for it, it changes the product, and it is done right the first time. Everything else is waste, called *muda*.'},
  {h:'Eight wastes',t:'**D**efects. **O**verproduction. **W**aiting. **N**on-used talent. **T**ransportation. **I**nventory. **M**otion. **E**xtra processing. They spell DOWNTIME. Overproduction is considered the worst, because it creates most of the others.'},
  {h:'Flow and pull',t:'Make only what the next step needs, when it needs it. Work is pulled by demand instead of pushed by a schedule. Inventory between steps falls, and problems that the inventory was hiding come to the surface.'},
  {h:'5S',t:'A method for organizing a workspace. **Sort**: remove what is not needed. **Set in order**: a place for everything. **Shine**: clean, and inspect while cleaning. **Standardize**: make it the norm. **Sustain**: keep it that way.'},
  {h:'Kaizen',t:'Continuous improvement: many small changes made by the people who do the work, every day. The famous symbol is the cord any Toyota line worker can pull to stop the line when something is wrong.'}
 ],qs:[
  M('Which waste is considered the worst in lean thinking?',['Motion','Overproduction','Waiting','Transportation'],1,'It leads to inventory, handling, storage and hidden defects.'),
  M('A “pull” system produces…',['as much as possible','only what the next step has asked for','to a forecast','in large batches'],1,'Demand, not schedule, triggers work.'),
  M('The first S of 5S is…',['Shine','Sort','Sustain','Standardize'],1,'Remove what is not needed before organizing the rest.'),
  M('Kaizen means…',['a one-time overhaul','continuous small improvements','inspection','automation'],1,'Made by the people doing the work.')
 ]},
 {id:'fmea',title:'FMEA and mistake-proofing',level:2,cards:[
  {h:'Find failures before they happen',t:'**Failure Mode and Effects Analysis** is a structured walk through a design or process, asking at every step: how could this fail, what would happen, and how would we know?'},
  {h:'Three scores',eq:r`RPN = S \times O \times D`,defs:[[r`S`,'severity of the effect, 1 to 10'],[r`O`,'occurrence: how likely the cause is'],[r`D`,'detection: 10 means it would not be caught']],t:'The **risk priority number** ranks where to spend effort first.'},
  {h:'Use it with judgment',t:'Different combinations give the same product. A severity of 10 with low occurrence is not equivalent to a severity of 2 that happens often. Anything that can hurt someone gets attention regardless of its score.'},
  {h:'Poka-yoke',t:'Mistake-proofing: design the task so the error cannot happen, or is caught immediately. A USB-C plug that fits either way up. A microwave that will not run with the door open. A fixture that only accepts the part in the right orientation.'},
  {h:'Trust the gauge?',t:'Before believing data, test the measurement system. In a **Gage R&R** study, several people measure the same parts several times. Repeatability is the variation of one person re-measuring. Reproducibility is the variation between people. If the gauge uses up more than about 10% of the tolerance, fix the gauge first.'}
 ],qs:[
  N('Severity 8, occurrence 3, detection 5. What is the RPN?',120,'',r`$8 \times 3 \times 5 = 120$.`,0),
  M('In FMEA, a detection score of 10 means…',['always caught','almost certain not to be detected','no defect','ideal'],1,'High detection scores are bad.'),
  M('Poka-yoke is…',['a statistical test','designing so mistakes cannot be made or are caught at once','a control chart','an audit'],1,'Prevention beats inspection.'),
  M('A Gage R&R study evaluates…',['the process','the measurement system','the operator’s speed','the supplier'],1,'Repeatability and reproducibility.')
 ]}
]}
]});
})();
