/* FE MECHANICAL TRACK, PART 1: the exam, math, statistics, ethics, economics, electricity, statics, dynamics.
   Organized by the NCEES FE Mechanical specification (effective July 2020). Study material, not an official NCEES product. */
(function(){
var r=String.raw, M=GS.M, N=GS.N, P=GS.P;
GS.track({id:'fe',name:'FE Mechanical',practice:'FE-style practice',blurb:'Every topic area on the Fundamentals of Engineering Mechanical exam, in exam order, with the formulas to know and problems worked the way the exam asks them.',units:[
{name:'The exam',lessons:[
 {id:'exam',title:'How the FE works',level:1,cards:[
  {h:'What it is',t:'The Fundamentals of Engineering exam is the first of two exams on the way to a Professional Engineer license. It is written by NCEES and given by computer at test centers all year.'},
  {h:'The format',t:'110 questions in a 6-hour appointment, of which 5 hours 20 minutes is exam time. The rest is a tutorial and an optional break. That works out to a little under three minutes a question.'},
  {h:'The handbook is the whole game',t:'The only reference allowed is the **FE Reference Handbook**, supplied on screen as a searchable PDF. Nearly every formula you need is in it. People who pass have practiced finding things in it fast. Download it free from NCEES and use nothing else while you study.'},
  {h:'Fourteen topic areas',t:'Mathematics. Probability and statistics. Ethics. Engineering economics. Electricity and magnetism. Statics. Dynamics, kinematics and vibrations. Mechanics of materials. Material properties and processing. Fluid mechanics. Thermodynamics. Heat transfer. Measurements, instrumentation and controls. Mechanical design and analysis.'},
  {h:'Where the points are',t:'The heaviest areas, at 10 to 15 questions each, are dynamics, fluid mechanics, thermodynamics and mechanical design. Statics and mechanics of materials follow at 9 to 14, then heat transfer and materials at 7 to 11. Together these eight are well over half the exam. Ethics and economics are small but are the easiest points available.'},
  {h:'Tactics',t:'Both SI and US customary units appear, so watch units on every problem. There is no penalty for a wrong answer: never leave one blank. Do a first pass answering what you can do in two minutes, flag the rest, and come back.'}
 ],qs:[
  N('How many questions are on the FE exam?',110,'','In a 6-hour appointment.',0),
  M('During the exam you may use…',['your own notes','the NCEES FE Reference Handbook provided on screen','any textbook','the internet'],1,'It is the only reference, so practice with it.'),
  M('The best approach to a question you cannot do quickly is to…',['leave it blank','guess, flag it, and return if time allows','spend ten minutes on it','skip the section'],1,'There is no penalty for wrong answers.'),
  N('With 320 minutes for 110 questions, about how many minutes per question?',2.9,'min',r`$320/110 = 2.9$.`,0.1)
 ]}
]},
{name:'Mathematics and statistics',lessons:[
 {id:'vectors',title:'Geometry and vectors',level:1,cards:[
  {h:'Lines and conics',eq:r`y = mx + b \qquad (x-h)^2 + (y-k)^2 = r^2`,t:'Know the slope-intercept line, the distance between two points, and the standard forms of circle, parabola, ellipse and hyperbola. Perpendicular lines have slopes that multiply to −1.'},
  {h:'Trig you must not look up',eq:r`\sin^2\theta + \cos^2\theta = 1 \qquad \frac{a}{\sin A} = \frac{b}{\sin B} \qquad c^2 = a^2 + b^2 - 2ab\cos C`,t:'The identity, the law of sines and the law of cosines solve almost every triangle the exam sets.'},
  {h:'Dot product',eq:r`\mathbf{A}\cdot\mathbf{B} = A_xB_x + A_yB_y + A_zB_z = |A||B|\cos\theta`,t:'A scalar. It gives the angle between two vectors and the component of one along the other. Zero means perpendicular. Work is a dot product.'},
  {h:'Cross product',eq:r`|\mathbf{A}\times\mathbf{B}| = |A||B|\sin\theta`,t:'A vector perpendicular to both, by the right-hand rule. Its size is the area of the parallelogram they span. Moment is a cross product: position crossed with force.'},
  {h:'Areas and volumes',t:'Sphere: volume four-thirds πr³, surface 4πr². Cylinder: πr²h. Cone: one-third of the cylinder. These come up inside fluids and heat transfer problems as often as in the math section.'}
 ],qs:[
  N('What is the dot product of (2, 3, 0) and (4, −1, 5)?',5,'',r`$8 - 3 + 0 = 5$.`,0),
  M('Two vectors have a dot product of zero. They are…',['parallel','perpendicular','equal','opposite'],1,r`$\cos 90^\circ = 0$.`),
  N('A line passes through (1, 2) and (3, 8). What is its slope?',3,'',r`$(8-2)/(3-1) = 3$.`,0),
  N('A triangle has sides 3 and 4 with a 90° angle between them. What is the third side?',5,'','Law of cosines reduces to Pythagoras.',0)
 ]},
 {id:'calculus',title:'Calculus',level:2,cards:[
  {h:'Derivatives',eq:r`\frac{d}{dx}x^n = nx^{n-1} \quad \frac{d}{dx}e^{ax} = ae^{ax} \quad \frac{d}{dx}\sin x = \cos x \quad \frac{d}{dx}\ln x = \frac{1}{x}`,t:'Plus the product, quotient and chain rules. The derivative is a rate of change and a slope.'},
  {h:'Maxima and minima',t:'Set the first derivative to zero to find candidates. The second derivative tells you which: positive means a minimum, negative a maximum. Exam problems often dress this up as “find the dimensions that minimize cost.”'},
  {h:'Integrals',eq:r`\int x^n\,dx = \frac{x^{n+1}}{n+1} \qquad \int e^{ax}dx = \frac{e^{ax}}{a} \qquad \int \frac{dx}{x} = \ln|x|`,t:'An integral is an accumulated total and the area under a curve. Position from velocity, work from force, centroid from shape.'},
  {h:'Partial derivatives and gradients',t:'For a function of several variables, differentiate with respect to one while holding the others fixed. The gradient vector points in the direction of steepest increase.'},
  {h:'Series and limits',eq:r`e^x = 1 + x + \frac{x^2}{2!} + \dots \qquad \sin x \approx x \ \text{(small } x)`,t:'For a limit that gives 0/0, use L’Hôpital’s rule: differentiate top and bottom separately and try again.'}
 ],qs:[
  N(r`What is the derivative of $3x^4$ at $x = 2$?`,96,'',r`$12x^3 = 12 \times 8 = 96$.`,0),
  N(r`Evaluate $\int_0^3 2x\,dx$.`,9,'',r`$x^2$ from 0 to 3.`,0),
  M(r`$f(x) = x^2 - 6x + 5$ has a minimum at…`,['x = 1','x = 3','x = 5','x = 6'],1,r`$f' = 2x - 6 = 0$ at $x=3$, and $f''>0$.`),
  N(r`What is $\lim_{x\to0} \sin(5x)/x$?`,5,'','L’Hôpital, or the small-angle approximation.',0)
 ]},
 {id:'odes',title:'Differential equations and linear algebra',level:3,cards:[
  {h:'First order',eq:r`\frac{dy}{dt} + ay = 0 \;\Rightarrow\; y = y_0\,e^{-at}`,t:'Exponential decay toward zero with time constant 1/a. Cooling objects, discharging capacitors and draining tanks all have this form.'},
  {h:'Second order',eq:r`m\ddot{x} + c\dot{x} + kx = 0 \;\Rightarrow\; mr^2 + cr + k = 0`,t:'Solve the characteristic equation. Two real roots: overdamped, no oscillation. A repeated root: critically damped. Complex roots: an oscillation inside a decaying envelope.'},
  {h:'Laplace transforms',eq:r`\mathcal{L}\{e^{-at}\} = \frac{1}{s+a} \qquad \mathcal{L}\{\dot{y}\} = sY(s) - y(0)`,t:'They turn a differential equation in time into algebra in s. The handbook has the table. You will be asked to match a function to its transform.'},
  {h:'Matrices',eq:r`\det\begin{bmatrix} a & b \\ c & d \end{bmatrix} = ad - bc`,t:'Know how to multiply two matrices, take a 2×2 and 3×3 determinant, and invert a 2×2. A zero determinant means no unique solution.'},
  {h:'Numerical methods',eq:r`x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}`,t:'Newton’s method for roots: follow the tangent to the axis and repeat. The trapezoidal rule approximates an integral by averaging the heights at each end of a strip.'}
 ],qs:[
  M(r`The solution of $\dot{y} + 2y = 0$ with $y(0)=5$ is…`,[r`$5e^{2t}$`,r`$5e^{-2t}$`,r`$2e^{-5t}$`,r`$5 - 2t$`],1,'Exponential decay at rate 2.'),
  N(r`What is the determinant of $\begin{bmatrix}3 & 2\\ 1 & 4\end{bmatrix}$?`,10,'',r`$12 - 2 = 10$.`,0),
  M('A characteristic equation with complex roots means the response is…',['overdamped','oscillatory','constant','unbounded always'],1,'An underdamped system.'),
  N(r`One Newton step on $f(x)=x^2-9$ from $x_0=4$ gives what?`,3.125,'',r`$4 - 7/8 = 3.125$.`,0.005)
 ]},
 {id:'probability',title:'Probability',level:2,cards:[
  {h:'The two rules',eq:r`P(A \text{ or } B) = P(A) + P(B) - P(A \text{ and } B) \qquad P(A \text{ and } B) = P(A)\,P(B) \ \text{if independent}`,t:'Add for “or,” subtract the overlap. Multiply for “and,” when the events do not affect each other.'},
  {h:'Counting',eq:r`{}_nP_r = \frac{n!}{(n-r)!} \qquad {}_nC_r = \frac{n!}{r!\,(n-r)!}`,t:'**Permutations** when order matters. **Combinations** when it does not. Choosing 3 people from 10 for a committee is a combination. Choosing a president, treasurer and secretary is a permutation.'},
  {h:'Expected value',eq:r`E[X] = \sum x_i\,p_i`,t:'The long-run average: each outcome weighted by its probability.'},
  {h:'Binomial',eq:r`P(x) = {}_nC_x\,p^x(1-p)^{n-x}`,t:'The chance of exactly x successes in n independent tries, each with probability p. Defective parts in a sample is the standard example.'},
  {h:'Normal distribution',eq:r`z = \frac{x - \mu}{\sigma}`,t:'Convert to a z-score and read the area from the handbook’s unit normal table. Remember 68, 95 and 99.7% within one, two and three standard deviations.'}
 ],qs:[
  N('How many ways can 3 items be chosen from 5 if order does not matter?',10,'',r`$5!/(3!\,2!) = 10$.`,0),
  N('Two independent components each work with probability 0.9. What is the probability both work?',0.81,'',r`$0.9 \times 0.9$.`,0.005),
  N('A game pays 10 with probability 0.3 and 0 otherwise. What is its expected value?',3,'',r`$10 \times 0.3$.`,0),
  N('Mean is 50, standard deviation is 4. What is the z-score of 58?',2,'',r`$(58-50)/4$.`,0)
 ]},
 {id:'stats',title:'Statistics',level:2,cards:[
  {h:'Describing a sample',t:'Mean, median and mode for the center. Range, variance and standard deviation for the spread. The sample standard deviation divides by n − 1.'},
  {h:'Confidence intervals',eq:r`\bar{x} \pm z\,\frac{\sigma}{\sqrt{n}}`,t:'A range that would contain the true mean in a stated percentage of repeated samples. For 95%, z is 1.96. With a small sample and unknown σ, use the t-distribution in place of z.'},
  {h:'Hypothesis tests',t:'State a null hypothesis. Compute a test statistic. Reject the null if the statistic falls in the tail region for your chosen significance level. A Type I error rejects a true null. A Type II error fails to reject a false one.'},
  {h:'Linear regression',eq:r`y = a + bx`,t:'The least-squares line minimizes the sum of squared vertical distances. The correlation coefficient r runs from −1 to 1, and r² is the fraction of variation explained.'},
  {h:'Propagation of error',t:'For a result computed from several measured quantities, the handbook gives a root-sum-square formula. Independent uncertainties add in quadrature, not directly.'}
 ],qs:[
  N('Find the sample standard deviation of 2, 4, 6.',2,'',r`Mean 4, squared deviations sum to 8, divide by $n-1=2$, root is 2.`,0.01),
  N('σ = 10 and n = 25. What is the standard error of the mean?',2,'',r`$10/\sqrt{25}$.`,0),
  M('A Type I error is…',['accepting a false null','rejecting a true null','a calculation mistake','a biased sample'],1,'A false alarm.'),
  M('An r² of 0.90 means…',['90% of points are on the line','the line explains 90% of the variation in y','the slope is 0.9','the error is 10'],1,'It is the coefficient of determination.')
 ]}
]},
{name:'Professional practice',lessons:[
 {id:'ethics',title:'Ethics and professional practice',level:1,cards:[
  {h:'The first obligation',t:'Under the NCEES Model Rules, a licensee’s first duty is to the **health, safety and welfare of the public**. It outranks duty to an employer or client. If an exam answer protects the public, it is almost always the right one.'},
  {h:'Competence',t:'Practice only in areas where you are qualified by education or experience. Sign and seal only work you prepared or directly supervised. Sealing a drawing you have not reviewed is a violation, whoever asks.'},
  {h:'Conflicts of interest',t:'Disclose anything that could influence your judgment, or appear to. Do not accept gifts of value from contractors or suppliers. Do not take pay from more than one party on the same project unless everyone knows and agrees.'},
  {h:'Honesty and confidentiality',t:'Be truthful in reports and testimony. Keep a client’s information confidential, unless silence would endanger the public. In that case you must notify the client and, if nothing is done, the proper authority.'},
  {h:'Intellectual property',t:'A **patent** protects an invention, for 20 years. A **copyright** protects an expression, such as drawings, software and text. A **trademark** protects a name or mark that identifies a source. A **trade secret** is protected only as long as it is kept secret.'},
  {h:'Licensure',t:'The usual path: an accredited degree, pass the FE, about four years of supervised experience, then pass the PE. Licenses are granted by each state, and only a licensed engineer may offer engineering services to the public.'}
 ],qs:[
  M('An engineer’s paramount obligation is to…',['the employer','the client','public health, safety and welfare','the profession’s reputation'],2,'It overrides the others when they conflict.'),
  M('A supplier offers you an expensive gift while you are evaluating bids. You should…',['accept quietly','decline','accept and disclose later','ask for a larger one'],1,'It creates a conflict of interest.'),
  M('You may seal drawings that…',['your boss asks you to','you prepared or directly supervised','look correct','another engineer vouches for'],1,'Responsible charge is required.'),
  M('A new mechanism you invented is protected by a…',['copyright','patent','trademark','license'],1,'Patents cover inventions.'),
  M('You discover a design flaw that endangers the public and your client refuses to act. You must…',['stay silent','notify the appropriate authority','resign and say nothing','wait a year'],1,'Public safety overrides confidentiality.')
 ]},
 {id:'econ',title:'Engineering economics: factors',level:2,cards:[
  {h:'Cash flow diagrams',t:'Draw a time line. Arrows up are money in, arrows down are money out. Every economics problem becomes clear once this is drawn, and most mistakes are a payment placed in the wrong year.'},
  {h:'Single payment',eq:r`F = P(1+i)^n \qquad P = F(1+i)^{-n}`,defs:[[r`P`,'present amount'],[r`F`,'future amount'],[r`i`,'interest rate per period'],[r`n`,'number of periods']]},
  {h:'Uniform series',eq:r`P = A\,\frac{(1+i)^n - 1}{i(1+i)^n} \qquad F = A\,\frac{(1+i)^n - 1}{i}`,defs:[[r`A`,'equal payment at the end of each period']],t:'The handbook tabulates these as factors. Read “(P/A, i, n)” as “find P given A.”'},
  {h:'Using the tables',t:'Write the problem in factor notation first: P = 5,000 (P/A, 8%, 10). Then look up the factor, 6.7101, and multiply. On the exam this is faster and safer than the formula.'},
  {h:'Nominal and effective rates',eq:r`i_e = \left(1 + \frac{r}{m}\right)^m - 1`,defs:[[r`r`,'nominal annual rate'],[r`m`,'compounding periods per year']],t:'12% compounded monthly is 1% a month, which is 12.68% effective per year.'}
 ],qs:[
  N('1,000 is invested at 10% a year. What is it worth after 3 years?',1331,'',r`$1000 \times 1.1^3$.`,1),
  N('What is the effective annual rate for 12% compounded monthly, in percent?',12.68,'%',r`$1.01^{12} - 1$.`,0.03),
  N('The factor (P/A, 8%, 10) is 6.7101. What is the present worth of 1,000 a year for 10 years?',6710,'',r`$1000 \times 6.7101$.`,2),
  M('In factor notation, (F/P, i, n) means…',['find P given F','find F given P','find A given F','find i'],1,'Read it as “F given P.”')
 ]},
 {id:'econ2',title:'Engineering economics: choosing',level:2,cards:[
  {h:'Present worth',t:'Convert every cash flow of each alternative to today and add. Choose the highest present worth, or the lowest present cost. The alternatives must be compared over the same span of time.'},
  {h:'Annual worth',t:'Convert everything to an equal yearly amount instead. The advantage is that alternatives with different lives can be compared directly, because each is assumed to repeat.'},
  {h:'Rate of return and benefit–cost',t:'The **rate of return** is the interest rate that makes present worth zero. Accept if it exceeds the minimum acceptable rate. A **benefit–cost ratio** above one means benefits exceed costs.'},
  {h:'Depreciation',eq:r`D = \frac{C - S}{n}`,defs:[[r`C`,'first cost'],[r`S`,'salvage value'],[r`n`,'life in years']],t:'That is **straight line**. Book value is cost minus accumulated depreciation. **MACRS** uses percentage tables from the handbook and ignores salvage value.'},
  {h:'Break-even',t:'Set total revenue equal to total cost: fixed cost plus variable cost per unit times quantity. Solve for quantity. Below it you lose money and above it you profit.'}
 ],qs:[
  N('A machine costs 50,000 with a salvage value of 5,000 after 9 years. What is the annual straight-line depreciation?',5000,'',r`$(50{,}000-5{,}000)/9$.`,5),
  N('Fixed cost is 20,000, variable cost is 6 per unit, and price is 10 per unit. What is the break-even quantity?',5000,'units',r`$20{,}000/(10-6)$.`,0),
  M('To compare alternatives with different service lives, the most convenient method is…',['present worth over one life each','annual worth','payback','book value'],1,'Annual worth handles unequal lives directly.'),
  M('A project is acceptable if its rate of return is…',['positive','greater than the minimum acceptable rate of return','equal to inflation','less than the interest rate'],1,'The hurdle rate.')
 ]}
]},
{name:'Electricity and magnetism',lessons:[
 {id:'dc',title:'DC circuits',level:1,cards:[
  {h:'The basics',eq:r`V = IR \qquad P = VI = I^2R = \frac{V^2}{R}`,t:'Series resistors add. Parallel resistors add as reciprocals. Capacitors do the opposite: they add in parallel.'},
  {h:'Kirchhoff',t:'Currents into a node sum to zero. Voltages around a loop sum to zero. Write one equation per unknown and solve.'},
  {h:'Thevenin equivalent',t:'Any network of sources and resistors, seen from two terminals, behaves like one voltage source in series with one resistor. The voltage is the open-circuit voltage. The resistance is what you see looking in with the sources turned off.'},
  {h:'Maximum power transfer',t:'A source delivers the most power to a load whose resistance equals the source’s Thevenin resistance. At that point, half the power is lost in the source.'},
  {h:'Capacitors and inductors',eq:r`i = C\frac{dv}{dt} \quad v = L\frac{di}{dt} \quad E_C = \tfrac{1}{2}Cv^2 \quad E_L = \tfrac{1}{2}Li^2`,t:'At DC steady state a capacitor is an open circuit and an inductor is a short. Time constants are RC and L/R.'}
 ],qs:[
  N('Resistors of 6 Ω and 3 Ω are in parallel. What is the equivalent resistance?',2,'Ω',r`$1/(1/6+1/3)$.`,0.02),
  N('24 V is applied across 8 Ω. How much power is dissipated?',72,'W',r`$V^2/R = 576/8$.`,0.5),
  M('In DC steady state, an inductor behaves as…',['an open circuit','a short circuit','a battery','a capacitor'],1,'No changing current, no voltage.'),
  M('Maximum power is delivered to a load when its resistance…',['is zero','equals the source resistance','is infinite','is twice the source resistance'],1,'The maximum power transfer theorem.')
 ]},
 {id:'acm',title:'AC circuits and machines',level:2,cards:[
  {h:'Impedance',eq:r`Z_R = R \qquad Z_L = j\omega L \qquad Z_C = \frac{1}{j\omega C}`,t:'Treat AC circuits like DC ones with complex numbers. An inductor’s voltage leads its current by 90°. A capacitor’s lags by 90°.'},
  {h:'RMS',eq:r`V_{rms} = \frac{V_{peak}}{\sqrt{2}}`,t:'The value that gives the same heating as DC. Meters and nameplates quote RMS.'},
  {h:'Three kinds of power',eq:r`S = VI \qquad P = VI\cos\phi \qquad Q = VI\sin\phi`,defs:[[r`S`,'apparent power, VA'],[r`P`,'real power, W: does work'],[r`Q`,'reactive power, VAR: sloshes back and forth'],[r`\cos\phi`,'power factor']],t:'They form a right triangle.'},
  {h:'Power factor',t:'Motors are inductive, so current lags and the power factor falls below 1. The utility must supply more current for the same real power. Adding capacitors in parallel corrects it.'},
  {h:'Motors and transformers',eq:r`n_s = \frac{120 f}{p} \qquad \frac{V_1}{V_2} = \frac{N_1}{N_2}`,defs:[[r`n_s`,'synchronous speed, rpm'],[r`f`,'line frequency'],[r`p`,'number of poles']],t:'An induction motor runs slightly slower than synchronous speed. The difference, as a fraction, is the slip.'}
 ],qs:[
  N('What is the RMS value of a 170 V peak sine wave?',120,'V',r`$170/\sqrt2$.`,1),
  N('A load draws 10 A at 120 V with a power factor of 0.8. What is the real power?',960,'W',r`$120 \times 10 \times 0.8$.`,5),
  N('What is the synchronous speed of a 4-pole motor on 60 Hz?',1800,'rpm',r`$120 \times 60/4$.`,0),
  M('A lagging power factor is corrected by adding…',['resistors','capacitors','inductors','fuses'],1,'They supply the reactive power locally.')
 ]}
]},
{name:'Statics',lessons:[
 {id:'equil',title:'Forces, moments and equilibrium',level:1,cards:[
  {h:'Resolve everything',eq:r`F_x = F\cos\theta \qquad F_y = F\sin\theta`,t:'Break each force into components along the axes, add the components, and recombine. The resultant’s size is the root of the sum of squares.'},
  {h:'Moment',eq:r`M = F\,d`,t:'Force times the perpendicular distance from the point to the force’s line of action. Pick a sign convention, usually counterclockwise positive, and keep it.'},
  {h:'Couples',t:'Two equal, opposite, parallel forces a distance apart make a **couple**. Its moment is force times separation, and it is the same about every point. A couple can be moved anywhere on a rigid body.'},
  {h:'Equilibrium',eq:r`\sum F_x = 0 \qquad \sum F_y = 0 \qquad \sum M = 0`,t:'Three equations in two dimensions, so at most three unknowns. In three dimensions there are six.'},
  {h:'The free-body diagram',t:'Isolate the body. Draw every external force and every reaction. A pin gives two force components. A roller gives one force perpendicular to its surface. A fixed support gives two forces and a moment. Take moments about the point with the most unknowns to eliminate them.'}
 ],qs:[
  N('A 100 N force acts at 30° above horizontal. What is its horizontal component?',86.6,'N',r`$100\cos30^\circ$.`,0.5),
  N('A simply supported 6 m beam carries 12 kN at 2 m from the left support. What is the left reaction?',8,'kN',r`Moments about the right: $R_L \times 6 = 12 \times 4$.`,0.05),
  M('A roller support provides…',['two forces and a moment','one force perpendicular to the surface','two force components','no reaction'],1,'It cannot resist motion along the surface.'),
  N('Forces of 3 N east and 4 N north act on a point. What is the resultant?',5,'N',r`$\sqrt{9+16}$.`,0)
 ]},
 {id:'truss',title:'Trusses, frames and friction',level:2,cards:[
  {h:'Truss assumptions',t:'Members are joined by frictionless pins and loaded only at the joints. So every member is a **two-force member**, carrying pure tension or pure compression along its length.'},
  {h:'Method of joints',t:'Isolate one pin at a time and apply the two force equations. Start at a joint with no more than two unknown members. Good when you need every member force.'},
  {h:'Method of sections',t:'Cut through the truss, isolate one side, and apply all three equilibrium equations. Cut through no more than three unknown members. Good when you need one specific member.'},
  {h:'Zero-force members',t:'At a joint with only two non-collinear members and no load, both are zero. At a joint with three members, two of them in line and no load, the third is zero. Spotting these saves minutes.'},
  {h:'Friction',eq:r`F \le \mu_s N \qquad F_k = \mu_k N`,t:'Static friction is whatever is needed to prevent motion, up to a maximum. On an incline, a block is on the point of sliding when the tangent of the angle equals the static coefficient.'}
 ],qs:[
  M('In an ideal truss, each member carries…',['bending','only axial tension or compression','shear only','torsion'],1,'They are two-force members.'),
  N('A 200 N block rests on a horizontal surface with μs = 0.4. What horizontal force starts it moving?',80,'N',r`$0.4 \times 200$.`,0.5),
  N('A block begins to slide when the incline reaches 30°. What is μs?',0.577,'',r`$\tan30^\circ$.`,0.005),
  M('The method of sections is preferred when you need…',['all member forces','the force in one or two specific members','support reactions only','deflections'],1,'One cut gets straight to it.')
 ]},
 {id:'centroid',title:'Centroids and moments of inertia',level:2,cards:[
  {h:'Centroid',eq:r`\bar{x} = \frac{\sum A_i\,\bar{x}_i}{\sum A_i}`,t:'The geometric center. For a composite shape, split it into simple pieces, weight each piece’s centroid by its area, and divide by total area. A hole counts as negative area.'},
  {h:'Area moment of inertia',eq:r`I_{rect} = \frac{bh^3}{12} \qquad I_{circle} = \frac{\pi d^4}{64}`,t:'It measures how far the area is spread from an axis, and it sets bending stiffness. Note the cube: the dimension perpendicular to the bending axis dominates.'},
  {h:'Parallel axis theorem',eq:r`I = I_c + A d^2`,defs:[[r`I_c`,'moment of inertia about the centroidal axis'],[r`d`,'distance between the parallel axes']],t:'Used to build the moment of inertia of an I-beam or T-section from its rectangles.'},
  {h:'Polar moment and radius of gyration',eq:r`J_{circle} = \frac{\pi d^4}{32} \qquad r = \sqrt{I/A}`,t:'The polar moment governs torsion. The radius of gyration appears in column buckling.'},
  {h:'Distributed loads',t:'Replace a distributed load by a single force equal to the area under the load diagram, acting at that area’s centroid. A uniform load acts at mid-length. A triangular one acts a third of the way from the tall end.'}
 ],qs:[
  N('A rectangle is 4 cm wide and 6 cm tall. What is I about its horizontal centroidal axis?',72,'cm⁴',r`$4 \times 6^3/12$.`,0.5),
  N('A shape has I_c = 100 cm⁴ and area 20 cm². What is I about a parallel axis 3 cm away?',280,'cm⁴',r`$100 + 20 \times 9$.`,1),
  M('A triangular distributed load’s resultant acts…',['at mid-length','one-third of the length from the larger end','at the small end','two-thirds from the larger end'],1,'At the triangle’s centroid.'),
  N('A uniform load of 2 kN/m acts over 5 m. What is the equivalent point load?',10,'kN','Area of the load diagram.',0)
 ]}
]},
{name:'Dynamics and vibrations',lessons:[
 {id:'kinematics',title:'Kinematics',level:1,cards:[
  {h:'Constant acceleration',eq:r`v = v_0 + at \qquad s = s_0 + v_0t + \tfrac{1}{2}at^2 \qquad v^2 = v_0^2 + 2a(s - s_0)`,t:'Three equations that solve any straight-line problem with constant acceleration. Pick the one that does not contain the quantity you neither know nor want.'},
  {h:'Projectiles',t:'Treat horizontal and vertical motion separately. Horizontal velocity is constant. Vertical motion has acceleration g downward. Time links the two. On level ground, range is greatest at 45°.'},
  {h:'Circular motion',eq:r`v = r\omega \qquad a_t = r\alpha \qquad a_n = \frac{v^2}{r} = r\omega^2`,t:'Tangential acceleration changes speed. Normal acceleration, pointing to the center, changes direction. It exists even at constant speed.'},
  {h:'Relative motion',eq:r`\mathbf{v}_B = \mathbf{v}_A + \mathbf{v}_{B/A}`,t:'The velocity of B equals the velocity of A plus B’s velocity as seen from A. This vector equation solves crossing boats, linkages and aircraft in wind.'},
  {h:'Rotation',eq:r`\omega = \omega_0 + \alpha t \qquad \theta = \omega_0 t + \tfrac{1}{2}\alpha t^2`,t:'The same equations with angle, angular velocity and angular acceleration. Convert rpm to rad/s by multiplying by 2π/60.'}
 ],qs:[
  N('A car accelerates from rest at 3 m/s² for 4 s. How far does it travel?',24,'m',r`$\tfrac12 \times 3 \times 16$.`,0.2),
  N('A ball is thrown straight up at 20 m/s. How high does it rise? (g = 9.81)',20.4,'m',r`$v^2/2g = 400/19.62$.`,0.2),
  N('A point is 0.5 m from the axis of a wheel turning at 10 rad/s. What is its normal acceleration?',50,'m/s²',r`$r\omega^2 = 0.5 \times 100$.`,0.5),
  N('Convert 600 rpm to rad/s.',62.8,'rad/s',r`$600 \times 2\pi/60$.`,0.5)
 ]},
 {id:'kinetics',title:'Kinetics of particles',level:2,cards:[
  {h:'Newton’s second law',eq:r`\sum F = ma`,t:'Draw the free-body diagram, choose axes along and across the motion, and write one equation per axis. For connected bodies, write one per body and relate their accelerations.'},
  {h:'Work and energy',eq:r`T_1 + U_{1\to2} = T_2 \qquad T = \tfrac{1}{2}mv^2 \qquad V_g = mgh \qquad V_s = \tfrac{1}{2}kx^2`,t:'Use energy when the question links speed to position and does not ask about time or acceleration. Friction does negative work equal to force times distance.'},
  {h:'Impulse and momentum',eq:r`m v_1 + \int F\,dt = m v_2`,t:'Use momentum when the question links force to time, and for all collisions.'},
  {h:'Collisions',eq:r`e = \frac{v_{2}' - v_{1}'}{v_1 - v_2}`,t:'Momentum is conserved in every collision. The **coefficient of restitution** e is 1 for perfectly elastic and 0 for perfectly plastic, where the bodies stick together. Kinetic energy is conserved only when e is 1.'},
  {h:'Power and efficiency',eq:r`P = Fv = T\omega \qquad \eta = \frac{P_{out}}{P_{in}}`,t:'One horsepower is 550 ft·lbf/s, or 746 W. Both conversions are worth memorizing.'}
 ],qs:[
  N('A 2 kg block slides from rest down a frictionless 5 m high incline. What is its speed at the bottom? (g = 9.81)',9.9,'m/s',r`$\sqrt{2gh} = \sqrt{98.1}$.`,0.1),
  N('A 1,000 kg car at 20 m/s hits and sticks to a stationary 1,000 kg car. What is their common speed?',10,'m/s','Momentum is conserved: 20,000 = 2,000 v.',0.1),
  N('A 50 N force acts for 4 s on a 10 kg mass initially at rest. What is its final speed?',20,'m/s',r`$Ft = mv$.`,0.2),
  M('In a perfectly plastic collision…',['kinetic energy is conserved','the bodies stick together','momentum is not conserved','e = 1'],1,'e = 0.')
 ]},
 {id:'rigid',title:'Rigid-body dynamics',level:3,cards:[
  {h:'Rotation about a fixed axis',eq:r`\sum M = I\alpha`,t:'The rotational form of F = ma. Mass moment of inertia measures resistance to angular acceleration.'},
  {h:'Mass moments of inertia',eq:r`I_{disk} = \tfrac{1}{2}mr^2 \quad I_{rod,center} = \tfrac{1}{12}mL^2 \quad I_{rod,end} = \tfrac{1}{3}mL^2 \quad I_{sphere} = \tfrac{2}{5}mr^2`,t:'The parallel axis theorem works here too, with mass in place of area.'},
  {h:'Kinetic energy of a rigid body',eq:r`T = \tfrac{1}{2}mv_G^2 + \tfrac{1}{2}I_G\omega^2`,t:'Translation of the mass center plus rotation about it. A rolling wheel has both.'},
  {h:'Rolling without slipping',eq:r`v_G = r\omega \qquad a_G = r\alpha`,t:'The contact point is momentarily at rest, so friction there does no work. A solid cylinder beats a hoop down a ramp, because less of its energy goes into spinning.'},
  {h:'Instant center',t:'At any instant a body in plane motion is rotating about some point with zero velocity. Find it by drawing perpendiculars to two known velocity directions. Every other point’s speed is then its distance from that point times ω.'}
 ],qs:[
  N('A 10 kg disk of radius 0.2 m has what mass moment of inertia about its axis?',0.2,'kg·m²',r`$\tfrac12 \times 10 \times 0.04$.`,0.005),
  N('A torque of 6 N·m acts on a flywheel with I = 2 kg·m². What is the angular acceleration?',3,'rad/s²',r`$M/I$.`,0.03),
  N('A wheel of radius 0.3 m rolls without slipping at 6 m/s. What is its angular velocity?',20,'rad/s',r`$v/r$.`,0.2),
  M('Down the same ramp from rest, which arrives first?',['A hoop','A solid cylinder','They tie','Depends on mass'],1,'Less rotational inertia relative to its mass.')
 ]},
 {id:'vib',title:'Vibrations',level:3,cards:[
  {h:'Free vibration',eq:r`\omega_n = \sqrt{\frac{k}{m}} \qquad f_n = \frac{\omega_n}{2\pi} \qquad \tau = \frac{1}{f_n}`,t:'A mass on a spring oscillates at its natural frequency. For a hanging mass, the static deflection gives it directly: ωₙ = √(g/δ).'},
  {h:'Springs in combination',eq:r`k_{parallel} = k_1 + k_2 \qquad \frac{1}{k_{series}} = \frac{1}{k_1} + \frac{1}{k_2}`,t:'Opposite to resistors. Parallel springs share the load and are stiffer together. Series springs each stretch and are softer together.'},
  {h:'Damping',eq:r`\zeta = \frac{c}{2\sqrt{km}} \qquad \omega_d = \omega_n\sqrt{1 - \zeta^2}`,t:'The damping ratio. Below 1: underdamped, oscillates and decays. Exactly 1: critically damped, the fastest return with no overshoot. Above 1: overdamped, slow and no oscillation.'},
  {h:'Forced vibration and resonance',t:'Drive a system near its natural frequency and the response is amplified. With light damping the amplification at resonance is about 1/(2ζ). Well above resonance the response falls off, which is how isolation mounts work.'},
  {h:'Isolation',t:'Transmitted force drops below the applied force only when the driving frequency exceeds √2 times the natural frequency. So isolators are made soft, to push the natural frequency well below the operating speed.'}
 ],qs:[
  N('k = 1,600 N/m and m = 4 kg. What is the natural frequency in rad/s?',20,'rad/s',r`$\sqrt{1600/4}$.`,0.2),
  N('Two 500 N/m springs are in series. What is the combined stiffness?',250,'N/m','Half of one.',2),
  M('A damping ratio of 1 is called…',['underdamped','critically damped','overdamped','undamped'],1,'The boundary between oscillating and not.'),
  N('A system has ζ = 0.05. Roughly what is its amplification at resonance?',10,'',r`$1/(2\zeta)$.`,0.2),
  M('Vibration isolation is effective when the forcing frequency is…',['equal to the natural frequency','well above the natural frequency','zero','just below it'],1,r`Above $\sqrt2\,\omega_n$.`)
 ]}
]}
]});
})();
