/* SIX SIGMA, DEEPER: the statistics underneath, advanced tools, plus "Underneath" cards. */
(function(){
var r=String.raw, M=GS.M, N=GS.N, P=GS.P;
function D(key,h,t,x){var c={h:h,t:t}; if(x) for(var k in x) c[k]=x[k]; GS.deepen(key,[c])}

GS.extend('six',[
{name:'The statistics underneath',lessons:[
 {id:'data',title:'Describing data',level:1,cards:[
  {h:'Two kinds of data',t:'**Continuous** data is measured: length, time, temperature. **Attribute** data is counted: pass or fail, number of scratches. Continuous data tells you far more per sample. Knowing a shaft is 0.02 mm oversize beats knowing it failed.'},
  {h:'Center',t:'The **mean** is the sum divided by the count. The **median** is the middle value when sorted. One wild reading drags the mean and barely moves the median. If the two differ a lot, the data is skewed and the mean is misleading.'},
  {h:'Spread',eq:r`s = \sqrt{\frac{\sum (x_i - \bar{x})^{2}}{n - 1}}`,defs:[[r`s`,'sample standard deviation'],[r`\bar{x}`,'sample mean'],[r`n`,'number of readings']],t:'The standard deviation is, roughly, the typical distance of a reading from the mean. Its square is the **variance**.'},
  {h:'Why n − 1',t:'You measured deviations from the sample’s own mean, which sits closer to the sample than the true mean does. So the deviations come out slightly too small. Dividing by n − 1 instead of n corrects for it. With 30 readings the difference hardly matters. With 5 it does.'},
  {h:'Variances add. Standard deviations do not',eq:r`\sigma_{total}^{2} = \sigma_1^{2} + \sigma_2^{2} + \dots`,t:'When independent sources of variation combine, their variances sum. This single fact drives tolerance analysis, measurement studies and most of what follows.'}
 ],qs:[
  M('Which is continuous data?',['Number of rejects','Shaft diameter in mm','Pass or fail','Count of scratches'],1,'It is measured on a scale.'),
  M('One extreme outlier affects which more?',['The median','The mean','Both equally','Neither'],1,'The median only cares about order.'),
  N('Two independent sources have standard deviations of 3 and 4. What is the combined standard deviation?',5,'',r`$\sqrt{3^2 + 4^2} = 5$.`,0.05),
  M('Dividing by n − 1 when computing sample variance corrects for…',['rounding','deviations measured from the sample’s own mean being too small','outliers','units'],1,'It removes a small downward bias.')
 ]},
 {id:'clt',title:'Why averages behave',level:2,cards:[
  {h:'The central limit theorem',t:'Take samples of any size from almost any distribution, skewed, lumpy, whatever, and compute each sample’s average. Those averages form a bell curve. The more readings per sample, the closer to a perfect bell.'},
  {h:'Why it is true, roughly',t:'An average mixes many independent values. High ones and low ones tend to cancel. Extreme averages need many values to line up the same way, which is rare. The pile-up in the middle is the bell.'},
  {h:'Averages are steadier than individuals',eq:r`\sigma_{\bar{x}} = \frac{\sigma}{\sqrt{n}}`,defs:[[r`\sigma_{\bar{x}}`,'standard error: the spread of sample averages'],[r`n`,'readings per sample']],t:'Average four readings and the scatter halves. To halve it again you need sixteen. Precision costs the square of the effort.'},
  {h:'Why control charts use subgroups',t:'Plotting the average of five parts instead of single parts does two things. The averages are near-normal whatever the process looks like, so the ±3σ limits mean what they should. And a small shift in the process shows up sooner.'},
  {h:'The catch',t:'The theorem needs independent readings. Five parts taken in a row from one machine share whatever was going on that minute. The assumption is quietly violated more often than it is met.'}
 ],qs:[
  M('The central limit theorem says sample averages tend toward…',['a uniform distribution','a normal distribution','the original distribution','zero'],1,'Regardless of the shape you started from.'),
  N('Individual readings have σ = 8. What is the standard deviation of averages of 16 readings?',2,'',r`$8/\sqrt{16} = 2$.`,0.02),
  M('To halve the standard error you must take…',['twice as many readings','four times as many readings','half as many','the same number'],1,'It goes with the square root of n.')
 ]},
 {id:'hypothesis',title:'Is the difference real?',level:3,cards:[
  {h:'The question',t:'You changed a setting and the next ten parts measured better. Did the change work, or would ten parts have looked that good by chance? Hypothesis testing is a disciplined way to answer.'},
  {h:'Assume nothing happened',t:'Start with the **null hypothesis**: the change made no difference. Then ask how likely your data, or anything more extreme, would be if that were true. That probability is the **p-value**.'},
  {h:'Reading a p-value',t:'A small one, conventionally under 0.05, means the data would be surprising if nothing had changed, so you reject that idea. It is *not* the probability that the change did nothing. And it says nothing about whether the effect is big enough to matter.'},
  {h:'Two ways to be wrong',t:'**Type I error**: declaring an effect that is not there. A false alarm. Its rate is alpha, the threshold you chose. **Type II error**: missing an effect that is there. Its rate is beta. More data reduces both. With fixed data, lowering one raises the other.'},
  {h:'Confidence intervals say more',t:'Instead of yes or no, report a range: “the change reduced scrap by 2 to 6 percentage points, with 95% confidence.” That shows both whether the effect is real and whether it is worth having.'}
 ],qs:[
  M('The null hypothesis usually states that…',['the change worked','there is no effect','the data is wrong','the mean is zero'],1,'You look for evidence against it.'),
  M('A p-value of 0.03 means…',['a 3% chance the change did nothing','data this extreme would occur 3% of the time if there were no effect','the effect is large','97% of parts are good'],1,'It is a statement about the data given no effect.'),
  M('A Type II error is…',['a false alarm','failing to detect a real effect','a calculation mistake','a biased sample'],1,'Usually from too little data.')
 ]},
 {id:'correlation',title:'Correlation and regression',level:2,cards:[
  {h:'Plot it first',t:'A scatter plot of one variable against another shows in a second what no statistic can: whether there is a pattern, what shape it has, and whether one odd point is creating it.'},
  {h:'The correlation coefficient',t:'A number $r$ between −1 and +1. Plus one is a perfect rising line, minus one a perfect falling line, zero no straight-line relationship at all. It measures only *linear* association. A perfect U-shape can have $r$ of zero.'},
  {h:'Regression',eq:r`y = b_0 + b_1 x`,t:'Fit the line that makes the squared vertical misses as small as possible. The slope tells you how much $y$ changes per unit of $x$. The fraction of the variation in $y$ that the line accounts for is $r^2$.'},
  {h:'Correlation is not causation',t:'Two things can move together because one causes the other, because the other causes the one, because a third thing drives both, or by chance. Furnace temperature and defect rate both rise on humid days. Lowering the furnace will not help.'},
  {h:'How to get causation',t:'Do not just observe. Change the factor yourself, on purpose, while holding or randomizing everything else, and see whether the result follows. That is an experiment, and it is the next lesson.'}
 ],qs:[
  M('A correlation coefficient of −0.9 indicates…',['no relationship','a strong falling linear relationship','a weak relationship','causation'],1,'The sign gives direction and the size gives strength.'),
  N('r = 0.8. What fraction of the variation in y does the line explain, in percent?',64,'%',r`$r^2 = 0.64$.`,0.5),
  M('To establish that X causes Y you should…',['collect more observations','deliberately change X in a controlled experiment','compute r more precisely','use a bigger chart'],1,'Observation alone cannot rule out a hidden third factor.')
 ]},
 {id:'doe',title:'Designed experiments',level:3,cards:[
  {h:'One factor at a time fails',t:'The intuitive method is to vary temperature with everything else fixed, pick the best, then vary pressure. It is slow, and it cannot see **interactions**: cases where the best temperature depends on the pressure.'},
  {h:'Vary everything together',t:'In a **factorial design** you test every combination of factor settings. Two factors at two levels each is four runs. Three factors is eight. Each run does double duty, informing you about every factor at once.'},
  {h:'Main effects and interactions',t:'A factor’s **main effect** is the average change in the result when it goes from low to high. An **interaction** is when that change differs depending on another factor. Adhesive strength may rise with cure time only if temperature is high. That is where the real findings usually are.'},
  {h:'Three safeguards',t:'**Randomize** the run order, so that drift over the day does not masquerade as an effect. **Replicate**, so you can tell an effect from noise. **Block**, grouping runs by something you cannot control, such as material batch, so its influence can be removed.'},
  {h:'When there are many factors',t:'Seven factors would need 128 runs. A **fractional factorial** runs a carefully chosen subset, perhaps 16, and gives up the ability to separate some high-order interactions that are almost always negligible. Screen first, then study the few that matter in detail.'}
 ],qs:[
  N('How many runs does a full two-level factorial with 4 factors need?',16,'',r`$2^4 = 16$.`,0),
  M('An interaction between two factors means…',['they are correlated','the effect of one depends on the level of the other','they cancel out','neither matters'],1,'One-factor-at-a-time testing cannot detect this.'),
  M('Run order is randomized in an experiment to…',['save time','prevent time-related drift from being mistaken for an effect','reduce cost','please auditors'],1,'Otherwise anything that changes through the day is confounded with your factors.')
 ]}
]}
],1);

GS.extend('six',[
{name:'Beyond the basics',lessons:[
 {id:'yield',title:'Yield and the cost of poor quality',level:2,cards:[
  {h:'Defects per million opportunities',eq:r`DPMO = \frac{\text{defects}}{\text{units} \times \text{opportunities per unit}} \times 10^{6}`,t:'Counting per opportunity lets you compare a simple part with a complex assembly fairly. A circuit board with 400 solder joints has 400 chances to be wrong.'},
  {h:'First-pass yield',t:'The fraction of units that go through a step correctly the first time, with no rework. Counting reworked units as good hides the **hidden factory**: the people and floor space devoted to fixing what should have been right.'},
  {h:'Rolled throughput yield',eq:r`RTY = Y_1 \times Y_2 \times \dots \times Y_n`,t:'Multiply the first-pass yields of every step. Ten steps at 95% each give under 60% overall. Long processes need each step to be extremely good.'},
  {h:'The 1-10-100 rule',t:'A defect costs about 1 to prevent in design, 10 to catch in the factory and 100 once it reaches the customer. The exact ratios vary. The direction never does.'},
  {h:'Cost of poor quality',t:'Add up scrap, rework, inspection, warranty claims, expediting and lost customers. In companies that have never measured it, the total is often 15 to 30% of sales. Stating the problem in money is what gets a project approved.'}
 ],qs:[
  N('A process has five steps, each with 90% first-pass yield. What is the rolled throughput yield?',59,'%',r`$0.9^5 = 0.59$.`,1),
  N('500 units, 20 opportunities each, 25 defects found. What is the DPMO?',2500,'',r`$25/(500 \times 20) \times 10^6 = 2{,}500$.`,10),
  M('The “hidden factory” refers to…',['a secret plant','resources spent on rework and correction','night shift','suppliers'],1,'It disappears from the numbers when reworked units are counted as good.')
 ]},
 {id:'flow',title:'Flow, takt and bottlenecks',level:2,cards:[
  {h:'Map the value stream',t:'Walk the process from order to delivery and draw every step, every pile of inventory and every delay. Mark how long each step actually works on the product. Typically value is being added for well under 5% of the total elapsed time.'},
  {h:'Takt time',eq:r`\text{Takt} = \frac{\text{available working time}}{\text{customer demand}}`,t:'The pace at which you must finish units to meet demand exactly. If customers want 240 a day and you work 480 minutes, takt is two minutes. Every step should be designed to that beat.'},
  {h:'The bottleneck rules everything',t:'A line can go no faster than its slowest step. An hour lost at the bottleneck is an hour lost for the whole plant. An hour saved anywhere else is worth nothing. This is Eliyahu Goldratt’s **theory of constraints**.'},
  {h:'So what do you do?',t:'Find the constraint: it is the step with the pile in front of it. Make sure it never waits, never works on defective parts and never stops for lunch. Pace everything else to it. Only then consider adding capacity.'},
  {h:'OEE',eq:r`OEE = \text{Availability} \times \text{Performance} \times \text{Quality}`,t:'Overall equipment effectiveness: the share of scheduled time a machine spends making good parts at full speed. Each term sounds fine at 90%. Together that is 73%. World class is about 85%.'}
 ],qs:[
  N('Demand is 120 units per shift and available time is 420 minutes. What is the takt time?',3.5,'min',r`$420/120 = 3.5$ minutes.`,0.05),
  M('Improving a non-bottleneck step…',['raises plant output','does not raise plant output','lowers quality','reduces takt time'],1,'Output is set by the constraint.'),
  N('Availability 90%, performance 80%, quality 95%. What is the OEE?',68.4,'%',r`$0.9 \times 0.8 \times 0.95 = 0.684$.`,0.6)
 ]},
 {id:'tolerance',title:'Tolerance stack-ups',level:3,cards:[
  {h:'The problem',t:'Five parts are assembled end to end. Each is toleranced at ±0.1 mm. How much can the total length vary? The answer decides whether the assembly fits.'},
  {h:'Worst case',t:'Assume every part is at its limit in the same direction: ±0.5 mm. This guarantees fit for every assembly ever built. It also forces tight, expensive tolerances on each part to protect against something that almost never happens.'},
  {h:'Root sum square',eq:r`T_{total} = \sqrt{T_1^{2} + T_2^{2} + \dots + T_n^{2}}`,t:r`Variances add, not tolerances. For five parts at ±0.1 that gives ±0.22 mm: less than half the worst case. It rests on the parts being independent and centered on nominal.`},
  {h:'Why it works',t:'For all five parts to be at their upper limit at once, five independent unlikely things must coincide. Statistical tolerancing accepts that a tiny, known fraction of assemblies will not fit, in exchange for much looser and cheaper part tolerances.'},
  {h:'Taguchi’s loss function',t:'The traditional view is that anything inside the limits is equally good. Genichi Taguchi argued that loss grows with the square of the distance from target. A part barely inside the limit is nearly as bad as one barely outside. Aim for the target, not merely for inside the fence.'}
 ],qs:[
  N('Four parts, each ±0.2 mm. What is the worst-case stack?',0.8,'mm','Tolerances simply add.',0.01),
  N('Same four parts. What is the root-sum-square stack?',0.4,'mm',r`$\sqrt{4 \times 0.2^2} = 0.4$.`,0.01),
  M('Statistical tolerancing assumes the part dimensions are…',['all at their limits','independent and centered on nominal','perfectly identical','unmeasured'],1,'If the process is off-center the assumption fails.')
 ]},
 {id:'reliability',title:'Reliability',level:3,cards:[
  {h:'Quality over time',t:'Quality asks whether a product works when it leaves the factory. **Reliability** asks whether it is still working after a given time under given conditions. It is a probability.'},
  {h:'The bathtub curve',t:'Failure rate over a product’s life has three phases. **Infant mortality**: early failures from defects, falling quickly. **Useful life**: a low, roughly constant rate of random failures. **Wear-out**: rising as parts fatigue and corrode. Burn-in testing exists to get past the first phase before shipping.'},
  {h:'The constant-rate model',eq:r`R(t) = e^{-t/MTBF}`,defs:[[r`R(t)`,'probability of surviving to time t'],[r`MTBF`,'mean time between failures']],t:'During useful life. Note what it implies: at a time equal to the MTBF, only 37% of units are still working. MTBF is not a lifetime.'},
  {h:'Series and parallel',eq:r`R_{series} = R_1 R_2 \cdots R_n \qquad R_{parallel} = 1 - (1 - R_1)(1 - R_2)`,t:'If everything must work, multiply. A hundred parts each 99.9% reliable give 90%. If either of two will do, the system fails only when both do. Two 90% units in parallel give 99%.'},
  {h:'How reliability is designed in',t:'Fewer parts. **Derating**: running components well below their limits. **Redundancy** where failure is unacceptable, which is why aircraft carry three hydraulic systems. And removing common causes, so that one event cannot take out all the backups together.'}
 ],qs:[
  N('What fraction of units survive to a time equal to the MTBF, in percent?',37,'%',r`$e^{-1} = 0.368$.`,1),
  N('Three components in series are each 90% reliable. What is the system reliability?',72.9,'%',r`$0.9^3 = 0.729$.`,0.5),
  N('Two 80% reliable units are in parallel. What is the system reliability?',96,'%',r`$1 - 0.2 \times 0.2 = 0.96$.`,0.3),
  M('The first phase of the bathtub curve is dominated by…',['wear-out','early failures from manufacturing defects','random failures','operator error'],1,'Burn-in screens these out.')
 ]}
]}
]);

D('six/what','Underneath: why variation, not the average','A process aimed perfectly at the target but with wide spread makes scrap on both sides. One with a tight spread can be re-aimed with a single adjustment. Spread is the hard thing to fix and the thing customers feel, so it is what the method attacks.');
D('six/normal','Underneath: where the bell comes from','Add many small independent pushes, some up and some down, and count the ways each total can arise. There are vastly more ways to land near the middle than at an extreme. The bell curve is simply that count. It is the central limit theorem, and the next unit proves it to you.');
D('six/capability','Underneath: the hidden assumptions',r`$C_{pk}$ assumes the data is normal, the process is stable, and your estimate of σ is good. Thirty parts give a $C_{pk}$ that could easily be off by 20% either way. Check stability on a control chart first. A capability index from an unstable process describes nothing.`);
D('six/spc','Underneath: why three sigma','With limits at ±3σ, a stable process sends a false alarm about 3 times in 1,000 points. Tighter limits would have people chasing noise constantly. Wider ones would miss real shifts. Shewhart chose three as the economic balance, not for any mathematical necessity.');
D('six/dmaic','Underneath: it is the scientific method','Define is the question. Measure is observation. Analyze is forming and testing hypotheses. Improve is the experiment. Control is replication. The structure exists to stop the most natural human move, which is to jump from a vague complaint straight to a favorite fix.');
D('six/rootcause','Underneath: why the first answer is wrong','The cause nearest the failure is usually a person or a part. Stop there and you retrain the person or replace the part, and it recurs. Keep asking and you reach a decision or a missing safeguard in the system. Fixing that removes the whole family of failures.');
D('six/lean','Underneath: inventory hides problems','Toyota’s image is a river and rocks. Inventory is the water level. When it is high, the rocks, machine breakdowns, long changeovers, defects, are covered and the boat floats over them. Lower the water and they are exposed, which is painful and is exactly the point.');
D('six/fmea','Underneath: why prevention beats detection','Inspection catches a fraction of defects, never all of them. Even three independent 90% inspections let one in a thousand through, and real inspections are not independent, because each inspector relaxes knowing others are there. A cause removed at the source needs no catching.');
})();
