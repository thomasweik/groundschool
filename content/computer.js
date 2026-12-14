/* COMPUTER ENGINEERING TRACK: from the vacuum tube to the GPU. */
(function(){
var r=String.raw, M=GS.M, N=GS.N, P=GS.P;
GS.track({id:'comp',name:'Computer Engineering',blurb:'How a machine made of switches comes to think. From glowing glass tubes to transistors, gates, adders, memory, a working processor and a graphics chip.',units:[
{name:'From light bulbs to silicon',lessons:[
 {id:'switch',title:'All you need is a switch',level:1,cards:[
  {h:'The whole idea',t:'A computer is a very large number of switches, arranged so that switches control other switches. That is all it is. Every other idea in this course is about how to build the switch or how to arrange it.'},
  {h:'What kind of switch',t:'A light switch needs a finger. A computer needs a switch that is operated by electricity, so that the output of one can flip the next. It must also be an **amplifier**: a small signal in has to control a larger one out, or the signal fades after a few stages.'},
  {h:'The relay',t:'An electromagnet pulls a metal contact closed. Current in the coil controls current through the contact. Telephone exchanges used millions of them. In 1937 Claude Shannon showed that circuits of relays can carry out any operation of logic.'},
  {h:'Relay computers',t:'Konrad Zuse’s Z3 of 1941 and Harvard’s Mark I of 1944 computed with thousands of relays. They worked. But a relay has a moving part, so it takes milliseconds to switch, wears out, and clatters. A few additions per second was the limit.'},
  {h:'The requirement',t:'Faster meant no moving parts. Something had to be found in which electricity alone, with nothing mechanical, could switch electricity.'}
 ],qs:[
  M('At bottom, a computer is built from…',['tiny calculators','switches that control other switches','magnets only','lenses'],1,'Everything else is arrangement.'),
  M('A computing switch must also amplify because…',['it looks better','otherwise signals fade after a few stages','it saves power','of tradition'],1,'Each stage must be able to drive the next.'),
  M('The main limit of relay computers was…',['cost of copper','the speed and wear of moving parts','lack of electricity','binary'],1,'Mechanical contacts switch in milliseconds.')
 ]},
 {id:'tubes',title:'The vacuum tube',level:1,cards:[
  {h:'It started in a light bulb',t:'In 1883 Thomas Edison, trying to stop his bulbs blackening, sealed an extra metal plate inside one. He found that current would flow from the hot filament to the plate across the empty space, but only one way. He patented it and moved on.'},
  {h:'Why it happens',t:'Heat a metal enough and electrons boil off its surface. This is **thermionic emission**. In a vacuum there is nothing to stop them. A positive plate attracts them and a negative one repels them. So current flows in one direction only.'},
  {h:'The diode',t:'In 1904 John Ambrose Fleming used that one-way property to detect radio signals. Two electrodes, a filament and a plate: the vacuum **diode**. It is a valve, which is what the British still call a tube.'},
  {h:'The triode: a switch at last',t:'In 1906 Lee de Forest put a wire mesh, the **grid**, between filament and plate. A small negative voltage on the grid repels the electrons and shuts the current off. A small voltage controls a large current, with nothing moving but electrons. That is an electrically operated switch and an amplifier.'},
  {h:'ENIAC',t:'Completed in 1945, it used about 17,500 tubes, weighed 30 tons and drew 150 kilowatts. It ran thousands of times faster than any relay machine. It also lost a tube every day or two, and finding the dead one took longer than the calculation.'},
  {h:'The dead end',t:'Each tube needs a red-hot filament. That means heat, power and a limited life. A machine a hundred times bigger than ENIAC would never stay running long enough to finish a job. The switch had to stop being a light bulb.'}
 ],qs:[
  M('Thermionic emission is…',['light from a filament','electrons boiling off a heated metal','current in a relay','a chemical reaction'],1,'It is what makes a vacuum tube conduct.'),
  M('In a triode, the grid…',['heats the filament','controls the electron flow with a small voltage','collects electrons','emits light'],1,'That control is what makes it a switch and an amplifier.'),
  M('The fundamental weakness of tube computers was…',['they were too slow','hot filaments: heat, power and frequent failures','they could not do logic','they needed relays'],1,'Reliability fell as the tube count rose.')
 ]},
 {id:'transistor',title:'The transistor',level:2,cards:[
  {h:'The search',t:'Bell Telephone needed a replacement for the tubes and relays in its network. After the war it set a group of physicists to find a solid-state amplifier: something with no vacuum, no filament and nothing to burn out.'},
  {h:'December 1947',t:'John Bardeen and Walter Brattain pressed two gold contacts a hair’s width apart onto a slab of germanium. A small current into one contact controlled a larger current through the other. It amplified. Their group leader, William Shockley, soon devised a sturdier version made of three layers.'},
  {h:'Why a solid can do it',t:'In a semiconductor the number of charge carriers is not fixed. It can be changed by a voltage or by a current injected nearby. So one electrical signal can turn the conduction of a piece of material on or off. No heat is needed to free the electrons.'},
  {h:'What it bought',t:'A transistor is cold, tiny and uses a thousandth of the power. It does not wear out. It switches in a billionth of a second where a tube takes a millionth. The three inventors shared the 1956 Nobel Prize.'},
  {h:'From germanium to silicon',t:'Germanium was easier to purify, but it fails when warm. Silicon works at higher temperatures and has a remarkable gift: heated in oxygen it grows a thin, perfect insulating layer of glass on its surface. That oxide layer turned out to be the key to everything after.'},
  {h:'The MOSFET',t:'In 1959 Mohamed Atalla and Dawon Kahng at Bell Labs built a transistor in which a metal gate, separated from the silicon by that oxide, controls a channel beneath it by electric field alone. It is flat, simple and shrinks beautifully. Nearly every transistor made since is one of these.'}
 ],qs:[
  M('The first transistor was demonstrated at…',['MIT','Bell Labs','IBM','Intel'],1,'In December 1947.'),
  M('A transistor beats a vacuum tube mainly because it…',['glows brighter','needs no heated filament, so it is small, cool and reliable','is made of glass','uses relays'],1,'Carriers in a semiconductor are freed without heat.'),
  M('Silicon won over germanium largely because…',['it is rarer','it grows a high-quality insulating oxide on its own surface','it is a metal','it is magnetic'],1,'That oxide insulates the MOSFET gate and protects the surface.')
 ]},
 {id:'ic',title:'The integrated circuit',level:2,cards:[
  {h:'The tyranny of numbers',t:'By the late 1950s engineers could design a computer of 100,000 transistors and could not build one. Every transistor was a separate part, and every connection was soldered by hand. Each joint was a chance of failure.'},
  {h:'Make it all from one piece',t:'In 1958 Jack Kilby at Texas Instruments built transistors, resistors and a capacitor from a single sliver of germanium. Months later Robert Noyce at Fairchild found the practical route: build everything flat on a silicon wafer, and connect it with metal lines printed on top of the oxide.'},
  {h:'Printing, not assembling',t:'The **planar process** makes components by photography. Coat the wafer with a light-sensitive film, project a pattern, etch, add impurities, repeat. A million transistors cost no more to print than one. The cost is per wafer, not per part.'},
  {h:'Moore’s law',t:'In 1965 Gordon Moore observed that the number of components on a chip had doubled every year and predicted it would continue. Revised to every two years, it held for half a century. The first microprocessor, Intel’s 4004 of 1971, had 2,300 transistors. Today’s have tens of billions.'},
  {h:'Why smaller was better in every way',t:'Shrink a transistor and it switches faster, because charges have less far to go. It uses less energy per switch. And more fit on a wafer, so each costs less. For decades there was no trade-off, which is why progress was so relentless.'}
 ],qs:[
  M('The “tyranny of numbers” was the problem of…',['too little math','hand-wiring huge numbers of separate components','slow relays','tube heat'],1,'Reliability and cost collapsed as part counts grew.'),
  M('The planar process makes chips by…',['hand assembly','photographic patterning of a flat wafer','casting','winding wire'],1,'So complexity is nearly free.'),
  M('Moore’s law, as revised, says transistor counts double about every…',['two months','two years','ten years','century'],1,'It held from the 1970s into the 2010s.')
 ]}
]},
{name:'Logic',lessons:[
 {id:'cmos',title:'Building a gate from transistors',level:2,cards:[
  {h:'Two flavors of switch',t:'An **n-channel** MOSFET conducts when its gate is high. A **p-channel** MOSFET conducts when its gate is low. They are opposites, and using them in pairs is the basis of all modern logic: **CMOS**, for complementary.'},
  {h:'The inverter',t:'Stack a p-channel on top, connected to the supply, and an n-channel below, connected to ground. Tie their gates together as the input. Input high: the bottom one conducts and pulls the output low. Input low: the top one conducts and pulls the output high. The output is always the opposite. That is a **NOT** gate.'},
  {h:'Why CMOS won',t:'In either state, one of the two transistors is off, so there is no path from supply to ground. A gate that is sitting still draws almost nothing. Power is used only during the instant of switching. Without this, a chip with a billion gates would melt.'},
  {h:'NAND',t:'Put two n-channels in series at the bottom and two p-channels in parallel at the top. The output is pulled low only if **both** inputs are high. Otherwise at least one top transistor pulls it high. Four transistors make a NAND gate.'},
  {h:'Voltage becomes logic',t:'Nothing in the circuit knows about ones and zeros. There are only voltages near the supply and voltages near ground. We agree to call them 1 and 0. Because every gate restores its output to a clean high or low, small errors do not accumulate. That is why digital won.'}
 ],qs:[
  M('A CMOS inverter is made of…',['two resistors','one n-channel and one p-channel MOSFET','two diodes','a relay'],1,'One pulls up, one pulls down, never both.'),
  M('A CMOS gate that is not switching draws almost no power because…',['it is off','one of each transistor pair is always off, blocking the path to ground','it has no supply','of the oxide'],1,'There is no steady current path.'),
  N('How many transistors are in a two-input CMOS NAND gate?',4,'','Two n-channel in series, two p-channel in parallel.',0),
  M('Digital signals resist noise because each gate…',['is shielded','restores its output to a clean high or low','runs slowly','uses gold'],1,'Errors are wiped out at every stage instead of adding up.')
 ]},
 {id:'boolean',title:'Boolean logic',level:1,cards:[
  {h:'An algebra of true and false',fig:{n:'gates'},cap:'Tap the inputs. Every digital circuit is built from these.',t:'In 1854 George Boole worked out an algebra with only two values. Three operations are enough. **AND**: true if both are. **OR**: true if either is. **NOT**: the opposite.'},
  {h:'Truth tables',t:'List every combination of inputs and write the output beside each. For two inputs that is four rows. A truth table is a complete specification of a logic function. Any circuit that matches it is correct.'},
  {h:'XOR',t:'**Exclusive OR** is true when the inputs differ. It turns up everywhere: it is the sum bit when adding two binary digits, it detects a change, and it underlies error checking and encryption.'},
  {h:'De Morgan’s laws',eq:r`\overline{A \cdot B} = \overline{A} + \overline{B} \qquad \overline{A + B} = \overline{A}\cdot\overline{B}`,t:'“Not (A and B)” is the same as “not A, or not B.” These let a designer swap ANDs for ORs by moving the inversions, which matters because NAND and NOR are the cheapest gates to build.'},
  {h:'One gate is enough',t:'Tie both inputs of a NAND together and it is a NOT. Follow a NAND with that and you have AND. Invert both inputs of a NAND and you have OR. So any logic function whatever can be built from NAND gates alone. A processor is, in principle, one kind of part repeated.'}
 ],qs:[
  M('An AND gate outputs 1 when…',['either input is 1','both inputs are 1','the inputs differ','both are 0'],1,'Only the 1,1 row gives 1.'),
  M('By De Morgan’s law, NOT (A AND B) equals…',['NOT A AND NOT B','NOT A OR NOT B','A OR B','A AND B'],1,'Break the bar, change the sign.'),
  M('How many rows does a truth table for 3 inputs have?',['3','6','8','9'],2,r`$2^3 = 8$ combinations.`),
  M('Which gate alone can build every other?',['AND','OR','NAND','XOR'],2,'NAND, and also NOR, is functionally complete.')
 ]},
 {id:'adders',title:'Teaching switches to add',level:2,cards:[
  {h:'Binary addition',t:'In binary the rules are short. 0 + 0 = 0. 0 + 1 = 1. 1 + 1 = 10: write 0, carry 1. Column by column from the right, exactly as you learned in decimal.'},
  {h:'The half adder',t:'Add two bits. The **sum** bit is 1 when the inputs differ: that is XOR. The **carry** is 1 only when both are 1: that is AND. Two gates, and a circuit of switches has done arithmetic.'},
  {h:'The full adder',fig:{n:'adder'},cap:'Flip the bits of A and B and watch the carries ripple.',t:'Every column but the first must also add the carry coming in. A **full adder** takes three bits and produces a sum and a carry out. It is two half adders and an OR gate.'},
  {h:'Chain them',t:'Wire the carry out of each full adder to the carry in of the next, and you can add numbers of any width. This is a **ripple-carry adder**. Its weakness is that the last bit must wait for the carry to pass through every stage before it. Fast adders compute the carries ahead in parallel.'},
  {h:'Negative numbers for free',t:'To represent −x, flip every bit of x and add one. This is **two’s complement**. Its beauty is that the same adder now subtracts: A − B is A plus the two’s complement of B. No separate subtraction circuit is needed.'},
  {h:'The limit',t:'An 8-bit adder holds values from 0 to 255. Add 1 to 255 and it wraps to 0, with a carry out the top. Software that ignores this is how counters roll over and how some famous failures began.'}
 ],qs:[
  M('In a half adder, the sum bit is produced by…',['an AND gate','an XOR gate','an OR gate','a NOT gate'],1,'The sum is 1 when exactly one input is 1.'),
  N('What is binary 0110 + 0011, in decimal?',9,'',r`$6 + 3 = 9$, which is 1001.`,0),
  M('A ripple-carry adder is slow because…',['it uses too many gates','each stage must wait for the carry from the one before','XOR is slow','of the clock'],1,'The carry may have to propagate the full width.'),
  M('In two’s complement, −x is formed by…',['adding a minus bit','inverting all bits and adding one','shifting left','doubling'],1,'Then ordinary addition performs subtraction.')
 ]},
 {id:'alu',title:'Choosing and computing',level:2,cards:[
  {h:'The multiplexer',t:'A **multiplexer** has several data inputs, one output, and select lines that choose which input gets through. It is a switch controlled by a number. Processors use thousands of them to route data.'},
  {h:'The decoder',t:'A **decoder** does the reverse. Give it a binary number and it raises exactly one of its output lines. With 3 inputs it has 8 outputs. This is how an address selects one memory location among many.'},
  {h:'Do everything, then choose',t:'To build a unit that can add, subtract, AND and OR, the simplest method is to build all four circuits, let them all compute at once, and use a multiplexer to pick which result to pass on.'},
  {h:'The ALU',t:'That unit is the **arithmetic logic unit**. Two numbers go in, along with a few control bits saying which operation to perform. One result comes out, plus flag bits: was the result zero, was it negative, did it carry. Those flags are how a program makes decisions.'},
  {h:'Combinational logic',t:'Everything so far has the property that the outputs depend only on the present inputs. Change an input and, after a brief delay for the signal to pass through the gates, the output follows. Such circuits can compute. They cannot remember.'}
 ],qs:[
  M('A multiplexer…',['adds numbers','selects one of several inputs to pass to its output','stores a bit','generates a clock'],1,'The select lines choose the path.'),
  N('How many output lines does a decoder with 4 inputs have?',16,'',r`$2^4 = 16$.`,0),
  M('An ALU’s “flags” are used to…',['hold data','record facts about the last result so a program can branch','store instructions','time the clock'],1,'Zero, negative and carry flags drive conditional jumps.'),
  M('Combinational logic cannot…',['add','remember','select','invert'],1,'Its outputs depend only on current inputs.')
 ]}
]},
{name:'Memory and time',lessons:[
 {id:'latch',title:'A circuit that remembers',level:2,cards:[
  {h:'Feed the output back',t:'Take two NOR gates and connect the output of each to an input of the other. The circuit now has two stable states and will sit in whichever one it was last pushed into. That loop is memory.'},
  {h:'The SR latch',t:'One spare input **sets** the stored bit to 1 and the other **resets** it to 0. Release both and the latch holds its value for as long as it has power. One bit of storage from two gates.'},
  {h:'The problem of when',t:'In a large circuit, signals arrive at different moments as they ripple through different numbers of gates. If memory elements grabbed whatever was on their inputs at any instant, they would capture half-finished results.'},
  {h:'The clock',t:'The fix is a single signal, a steady square wave, sent to every memory element. Each one samples its input only at the instant the clock rises. Between ticks the logic has time to settle. The clock is the drumbeat that keeps billions of parts in step.'},
  {h:'The D flip-flop',t:'This is the workhorse: on each rising clock edge it copies its input to its output and holds it until the next. Everything a processor stores between one step and the next lives in flip-flops.'},
  {h:'What sets the clock speed',t:'The clock period must be longer than the slowest path of logic between any two flip-flops. That path is the **critical path**. A “3 GHz” processor has arranged that no signal needs more than a third of a nanosecond to get where it is going.'}
 ],qs:[
  M('Memory in a latch comes from…',['a capacitor','feeding gate outputs back to their inputs','a magnet','the clock'],1,'The loop has two self-sustaining states.'),
  M('The clock exists to…',['supply power','make every memory element capture its input at the same instant','cool the chip','generate numbers'],1,'So only settled results are stored.'),
  M('A D flip-flop copies its input to its output…',['continuously','on the clock edge','when reset','never'],1,'And holds it until the next edge.'),
  M('Maximum clock frequency is limited by…',['the number of flip-flops','the slowest logic path between flip-flops','the power cord','the display'],1,'The critical path must finish within one period.')
 ]},
 {id:'state',title:'Registers and state machines',level:2,cards:[
  {h:'A register',t:'Put 64 flip-flops side by side on one clock and you can hold a 64-bit number. That is a **register**. A processor has a few dozen of them, and they are the fastest storage it has.'},
  {h:'A counter',t:'Feed a register’s output through an adder that adds one, and back into its input. On every clock tick it steps to the next number. A circuit has just done something *over time*.'},
  {h:'State',t:'The contents of all the flip-flops at one instant are the machine’s **state**. Combinational logic looks at the current state and the inputs and works out the next state. The clock ticks, and the next state becomes the current one.'},
  {h:'The finite state machine',t:'That arrangement, memory plus logic in a loop, is a **state machine**. A traffic light controller is one. So is a vending machine. So is the control unit of a processor.'},
  {h:'Why this is enough',t:'Give a state machine an unlimited memory to read and write and it can compute anything that can be computed at all. Alan Turing proved this in 1936, before any electronic computer existed. Everything since has been engineering.'}
 ],qs:[
  M('A register is…',['a kind of adder','a group of flip-flops holding a multi-bit value','a clock generator','a decoder'],1,'One flip-flop per bit, sharing a clock.'),
  M('A state machine combines…',['two clocks','memory and combinational logic in a loop','analog and digital','two adders'],1,'Current state and inputs determine the next state.'),
  M('A counter is built from a register and…',['a multiplexer','an adder that adds one','a decoder','a latch'],1,'Its own output plus one is fed back in.')
 ]},
 {id:'memory',title:'How memory chips work',level:2,cards:[
  {h:'A grid of cells',t:'Memory is an array with one cell per bit. A decoder turns the row address into a single active **word line**. The cells on that row connect to vertical **bit lines**, which are read or driven at the edge of the array.'},
  {h:'SRAM: six transistors',t:'Each **static RAM** cell is a latch made of two cross-coupled inverters, plus two access transistors. It holds its bit as long as power is on and is very fast. It is also large, so it is used where speed matters most: the caches inside the processor.'},
  {h:'DRAM: one transistor, one capacitor',t:'**Dynamic RAM** stores a bit as charge on a tiny capacitor behind a single transistor. It is several times denser and cheaper. But the charge leaks away in milliseconds, so every cell must be read and rewritten many times a second. That is the “dynamic.” Your computer’s main memory is this.'},
  {h:'Flash: a trapped charge',t:'A flash cell is a MOSFET with an extra, electrically isolated gate buried in the oxide. Force electrons onto it and they stay for years with no power, shifting the voltage at which the transistor turns on. Each write damages the oxide slightly, so cells wear out.'},
  {h:'Why there is a hierarchy',t:'Fast memory is expensive and small. Cheap memory is slow. So computers stack them: registers, then small fast caches, then main memory, then flash storage. Each level is roughly ten to a thousand times larger and slower than the one above.'}
 ],qs:[
  M('A DRAM cell stores a bit as…',['a latch state','charge on a capacitor','a magnetic domain','a burnt fuse'],1,'Which leaks, so it must be refreshed.'),
  M('SRAM is used for processor caches because it is…',['cheapest','fastest','densest','non-volatile'],1,'At the cost of six transistors per bit.'),
  M('Flash memory keeps data without power by…',['constant refresh','trapping electrons on an isolated gate','using a battery','magnetism'],1,'The oxide holds the charge for years.'),
  N('How many transistors are in a standard SRAM cell?',6,'','Four in the two inverters, two for access.',0)
 ]}
]},
{name:'The processor',lessons:[
 {id:'stored',title:'The stored program',level:2,cards:[
  {h:'ENIAC was programmed with cables',t:'To change what the first electronic computers did, people spent days replugging wires and setting switches. The machine was general in principle and a single-purpose device in practice.'},
  {h:'The decisive idea',t:'Put the instructions in the same memory as the data, encoded as numbers. Then changing the program is just loading different numbers. The idea is credited to John von Neumann’s 1945 report, though others shared in it. The first machine to run a stored program did so in Manchester in 1948.'},
  {h:'An instruction is a number',t:'Some bits, the **opcode**, say what to do: add, load, jump. The rest say what to do it to: which registers, which memory address. A 32-bit pattern might mean “add register 2 to register 3 and put the result in register 1.”'},
  {h:'The instruction set',t:'The full list of instructions a processor understands is its **instruction set architecture**: x86 in most PCs, ARM in phones and newer Macs, RISC-V in open designs. It is the contract between hardware and software. Chips that honor the same contract run the same programs.'},
  {h:'Programs can treat programs as data',t:'Because instructions are numbers in memory, one program can read, write or produce another. That is what a compiler does, and an operating system loading an app. It is also what a virus does.'}
 ],qs:[
  M('The stored-program concept means…',['programs are wired in','instructions are held in memory as numbers, like data','data is stored on tape','the clock is stored'],1,'So a program can be changed by loading different numbers.'),
  M('The opcode of an instruction specifies…',['the data','which operation to perform','the clock speed','the memory size'],1,'The remaining bits name the operands.'),
  M('Two different chips can run the same program if they share…',['a manufacturer','an instruction set architecture','a clock speed','a case'],1,'It is the hardware–software contract.')
 ]},
 {id:'datapath',title:'Inside a processor',level:3,cards:[
  {h:'The parts',fig:{n:'cpu'},t:'A **program counter** register holds the address of the next instruction. An **instruction register** holds the one being worked on. A small bank of **registers** holds working values. The **ALU** computes. The **control unit** directs traffic.'},
  {h:'Fetch',t:'The address in the program counter is sent to memory. The instruction stored there comes back and is latched into the instruction register. The program counter is advanced to point at the next one.'},
  {h:'Decode',t:'The control unit, a block of logic, examines the opcode bits. From them it works out a set of control signals: which registers to read, which ALU operation to select, whether to write the result to a register or to memory.'},
  {h:'Execute',t:'The chosen registers feed the ALU. It computes. The result is written back where the instruction said. If the instruction was a jump, the result is instead loaded into the program counter, and the program continues from somewhere else.'},
  {h:'Then again',t:'Fetch, decode, execute. Billions of times a second, forever. There is no more to a processor’s basic operation than this loop.'},
  {h:'How decisions happen',t:'A conditional branch says: if the zero flag from the last operation is set, load a new address into the program counter. Otherwise carry on. That one mechanism is every *if*, every loop, and every choice a computer has ever made.'}
 ],qs:[
  M('The program counter holds…',['the result of the last sum','the address of the next instruction','the clock rate','the opcode'],1,'It is advanced after each fetch, or loaded by a jump.'),
  M('During “decode”, the control unit…',['adds the operands','turns the opcode into control signals for the rest of the processor','writes to disk','resets the clock'],1,'It decides which paths open and which operation runs.'),
  M('A conditional branch works by…',['stopping the clock','loading a new address into the program counter if a flag is set','erasing memory','skipping the ALU'],1,'Otherwise execution simply continues.'),
  M('The correct order of the basic cycle is…',['execute, fetch, decode','fetch, decode, execute','decode, execute, fetch','fetch, execute, decode'],1,'Get it, understand it, do it.')
 ]},
 {id:'pipeline',title:'Pipelines and prediction',level:3,cards:[
  {h:'The assembly line',t:'Finishing one instruction completely before starting the next wastes hardware. Instead, split the work into stages, say fetch, decode, execute, memory and write-back, with registers between. Now five instructions are in progress at once, each at a different stage.'},
  {h:'The gain',t:'Each stage is short, so the clock can run several times faster. One instruction still takes five ticks to get through, but one *finishes* on every tick. This is **pipelining**, and every processor since the 1980s does it.'},
  {h:'Hazards',t:'An instruction may need a result that the one ahead of it has not written yet. Hardware detects this and either forwards the value straight from where it was computed or stalls for a cycle.'},
  {h:'The branch problem',t:'When a conditional branch enters the pipeline, the processor does not yet know which way it will go, and so does not know what to fetch next. Waiting would waste several cycles on every branch, and roughly one instruction in five is a branch.'},
  {h:'So it guesses',t:'A **branch predictor** keeps a history of how each branch went before and bets accordingly. Modern predictors are right more than 95% of the time. The processor runs ahead on the guess. If it was wrong, the work is thrown away and it starts again from the correct place.'},
  {h:'Out of order',t:'High-performance processors go further. They look hundreds of instructions ahead, run whichever ones have their inputs ready, and then put the results back in program order. The Spectre flaws of 2018 came from this: work done on a wrong guess is discarded, but it leaves traces in the cache that can leak secrets.'}
 ],qs:[
  M('Pipelining increases performance by…',['making each instruction take fewer steps','overlapping the stages of several instructions','removing the clock','using more memory'],1,'Throughput rises even though each instruction’s latency does not fall.'),
  M('A branch predictor is needed because…',['branches are rare','the processor must fetch the next instructions before the branch outcome is known','memory is slow','of the ALU'],1,'Guessing avoids stalling on every branch.'),
  M('When a branch is mispredicted, the processor…',['crashes','discards the speculative work and restarts from the correct path','continues anyway','halves the clock'],1,'The cost is a handful of wasted cycles.'),
  M('Out-of-order execution means…',['results are returned in random order','instructions run as their inputs become ready, then are committed in program order','the program is rewritten','the clock runs backward'],1,'The visible result is as if they ran in sequence.')
 ]},
 {id:'cache',title:'Caches',level:3,cards:[
  {h:'The gap',t:'A processor can do an operation in a fraction of a nanosecond. Fetching a value from main memory takes around 100 nanoseconds. If every access went to main memory, the processor would spend nearly all its time waiting.'},
  {h:'Locality',t:'Programs are not random. If you just used a value, you will probably use it again soon. If you used one location, you will probably use its neighbor next. Loops and arrays guarantee it. This is **locality**, and it is what makes caching work.'},
  {h:'The cache',t:'A small, fast SRAM memory sits between processor and main memory and holds copies of recently used data. Check it first. A **hit** costs about a nanosecond. A **miss** means going to main memory and bringing back not just the value but a whole block around it.'},
  {h:'Levels',t:'Modern chips have three. L1 is tiny, tens of kilobytes, and answers in about 4 clock cycles. L2 is larger and slower. L3 is megabytes, shared between cores. Typically over 95% of accesses are satisfied without touching main memory.'},
  {h:'Why programmers care',t:'Walk through a large array in order and nearly every access hits. Jump around it at random and nearly every access misses. The same algorithm can run ten times slower with a cache-hostile layout. Much of performance engineering is arranging data so it arrives before it is needed.'}
 ],qs:[
  M('Caches work because programs exhibit…',['randomness','locality: reuse of recent and nearby data','recursion','parallelism'],1,'Recent and adjacent data is likely to be needed again.'),
  M('A cache miss means…',['data was corrupted','the data must be fetched from slower memory','the processor halts','the cache is full'],1,'And a block is brought in around it.'),
  M('The L1 cache, compared with L3, is…',['larger and slower','smaller and faster','the same','off the chip'],1,'Small size is what allows the speed.'),
  M('Traversing an array in order is fast mainly because…',['arrays are sorted','consecutive elements share cache blocks','the ALU likes it','of the clock'],1,'One miss brings in many of the next elements.')
 ]},
 {id:'power',title:'Why clocks stopped getting faster',level:3,cards:[
  {h:'The free ride',t:'From the 1970s to about 2005, each generation of transistors was smaller, faster and ran at lower voltage, so that power per unit of chip area stayed the same. This was **Dennard scaling**. Clock speeds rose from 1 MHz to over 3 GHz.'},
  {h:'Where the power goes',eq:r`P \approx C\,V^{2} f`,defs:[[r`C`,'capacitance being switched'],[r`V`,'supply voltage'],[r`f`,'clock frequency']],t:'Every switch charges or discharges a little capacitance. Power goes with frequency and with voltage squared, which is why lowering voltage mattered so much.'},
  {h:'The wall',t:'Below about one volt, transistors stop turning fully off. Electrons leak through barriers only a few atoms thick. Voltage could not keep dropping, so power density began to climb. A chip already gives off more heat per square centimeter than a hot plate.'},
  {h:'So: more cores',t:'Unable to make one processor faster, designers put several on the same chip. But a second core does nothing for a program written to do one thing at a time. The burden moved to software.'},
  {h:'Amdahl’s law',eq:r`\text{Speedup} = \frac{1}{(1 - p) + p/n}`,defs:[[r`p`,'fraction of the work that can run in parallel'],[r`n`,'number of cores']],t:'If 90% of a job can be parallelized, even infinite cores make it only 10 times faster. The serial part sets the limit.'}
 ],qs:[
  M('Clock speeds stalled around 2005 mainly because of…',['lack of demand','power density and heat','software bugs','memory prices'],1,'Voltage could no longer scale down, so power climbed.'),
  M('Dynamic power in a chip is proportional to…',['voltage','voltage squared','voltage cubed','the square root of voltage'],1,r`$P \approx CV^2f$.`),
  N('A program is 80% parallelizable. What is the maximum possible speedup with unlimited cores?',5,'×',r`$1/(1 - 0.8) = 5$.`,0.05),
  M('Adding cores does not speed up a program that…',['uses memory','does its work strictly in sequence','is large','is new'],1,'Only parallel work can be divided.')
 ]}
]},
{name:'Beyond the processor',lessons:[
 {id:'gpu',title:'How a GPU works',level:3,cards:[
  {h:'A different shape of problem',t:'A screen has millions of pixels, and each needs the same kind of calculation, sixty or more times a second. No pixel depends on its neighbor. That is a huge number of small, identical, independent jobs.'},
  {h:'A different shape of chip',t:'A CPU has a handful of very clever cores, each built to race through unpredictable, branching code. A GPU has thousands of simple cores built to do the same arithmetic on different data at once. It gives up cleverness for sheer width.'},
  {h:'From triangles to pixels',t:'A 3D scene is a mesh of triangles. First, each corner’s position is transformed by matrix multiplication to where it appears on screen. Then **rasterization** works out which pixels each triangle covers. Then a small program, a **shader**, runs for every one of those pixels to compute its color from lighting and texture.'},
  {h:'Why it is all matrix math',t:'Rotating, moving and projecting a point are each a multiplication by a small matrix. Do it for millions of points and you need a machine that multiplies and adds numbers in bulk. That is all a GPU fundamentally is.'},
  {h:'The accident that changed computing',t:'A neural network is also layer upon layer of matrix multiplications. Around 2012 researchers found that graphics chips ran them ten to fifty times faster than CPUs. Hardware built for video games became the engine of modern AI.'},
  {h:'The catch',t:'A GPU is poor at work that is sequential, branchy or small. Moving data to it and back costs time. So the two work as a pair: the CPU runs the program’s logic and hands the heavy, regular number-crunching across.'}
 ],qs:[
  M('Compared with a CPU, a GPU has…',['fewer, more complex cores','many simpler cores for parallel work','no memory','a slower clock only'],1,'Thousands of them, doing the same operation on different data.'),
  M('Rasterization is the step that…',['multiplies matrices','determines which pixels each triangle covers','stores textures','compresses video'],1,'It turns geometry into pixels to be shaded.'),
  M('GPUs are well suited to neural networks because both rely on…',['branch prediction','large numbers of matrix multiplications','small caches','serial logic'],1,'The same hardware fits both jobs.'),
  M('A GPU is a poor choice for…',['shading pixels','highly sequential, branch-heavy code','matrix multiplication','image filters'],1,'That is what a CPU core is built for.')
 ]},
 {id:'stack',title:'From your code to electrons',level:2,cards:[
  {h:'Layers',t:'Nobody could design a computer by thinking about transistors and web browsers at once. The machine is a stack of layers, each of which hides the one below and offers something simpler to the one above.'},
  {h:'The compiler',t:'You write a line such as a = b + c. A **compiler** translates it into the processor’s own instructions: load b into a register, load c into another, add them, store the result. One line of source can become several machine instructions, or thousands.'},
  {h:'The operating system',t:'An **operating system** is the program that manages the hardware on behalf of all the others. It decides which program runs on which core, gives each its own private view of memory, and is the only code allowed to touch devices directly.'},
  {h:'Interrupts',t:'When you press a key, the keyboard does not wait to be asked. It raises a signal that makes the processor drop what it is doing, save its place, run a short routine to handle the key, and go back. That is an **interrupt**. It is how a machine doing one thing at a time appears to attend to everything.'},
  {h:'All the way down',t:'A tap on a screen becomes an interrupt, which runs operating system code, which wakes an app, whose compiled instructions are fetched and decoded, setting control lines that steer bits through an adder made of gates made of transistors, each one an electric field opening a channel in silicon.'}
 ],qs:[
  M('A compiler…',['runs programs','translates source code into machine instructions','manages memory at run time','draws the screen'],1,'It bridges the language you write and the one the chip runs.'),
  M('The operating system’s core job is to…',['make the processor faster','manage hardware and share it among programs','write applications','store files only'],1,'Scheduling, memory protection and device access.'),
  M('An interrupt is…',['a crash','a signal that makes the processor pause and handle an event','a kind of memory','a compiler error'],1,'After handling it, the processor resumes where it left off.')
 ]},
 {id:'fab',title:'How a chip is made',level:3,cards:[
  {h:'Sand',t:'Silicon is refined from quartz to a purity of 99.9999999% and grown as a single crystal a meter long. It is sliced into mirror-polished wafers 300 mm across and less than a millimeter thick.'},
  {h:'Layer by layer',t:'The chip is built upward in dozens of layers. For each: deposit a film, coat it with light-sensitive resist, expose a pattern, develop, etch away what is unprotected, and strip the resist. A leading-edge chip needs over a thousand process steps and about three months.'},
  {h:'Light that barely exists',t:'Features are now far smaller than visible light’s wavelength. The newest machines use **extreme ultraviolet** at 13.5 nm, made by hitting droplets of molten tin with a laser fifty thousand times a second. Nothing transmits it, so the optics are all mirrors in vacuum. One machine costs well over a hundred million dollars.'},
  {h:'Transistors went 3D',t:'When flat transistors began to leak, the channel was raised into a thin vertical fin that the gate wraps on three sides: the **FinFET**. The newest designs wrap it on all four. Better grip on the channel means it can be shut off properly.'},
  {h:'What “3 nanometer” means',t:'Not a measurement of anything. Node names stopped corresponding to physical dimensions years ago. They are generation labels. Actual feature spacings are a few tens of nanometers, still only a couple of hundred atoms.'},
  {h:'Yield',t:'A single stray particle can kill a chip, so fabs are thousands of times cleaner than an operating theatre. The fraction of chips on a wafer that work is the **yield**, and it decides whether a process makes money.'}
 ],qs:[
  M('Chips are built on wafers of…',['copper','single-crystal silicon','glass','plastic'],1,'Sliced from a grown crystal and polished.'),
  M('EUV lithography uses light with a wavelength of about…',['13.5 nm','193 nm','550 nm','1 µm'],0,'Generated from laser-struck tin plasma.'),
  M('A FinFET improves on a flat transistor by…',['using more silicon','wrapping the gate around a raised channel for better control','running hotter','removing the oxide'],1,'So it can turn off with less leakage.'),
  M('A process node name such as “3 nm” is…',['the gate length','a generation label, not a physical dimension','the wafer thickness','the wavelength used'],1,'Real spacings are several times larger.')
 ]},
 {id:'limits',title:'Limits and what comes next',level:3,cards:[
  {h:'Atoms are in the way',t:'The insulating layers in a transistor are now a few atoms thick. Electrons tunnel straight through barriers that thin. And a feature a few dozen atoms wide varies noticeably if it is one atom off. Shrinking further is no longer just engineering.'},
  {h:'Build upward',t:'If you cannot shrink sideways, stack. Flash memory already has over two hundred layers. Processors are beginning to stack memory directly on logic and to bond separately made chips together into one package.'},
  {h:'Specialize',t:'A general-purpose processor spends most of its energy on generality. A chip designed for one job, video decoding or neural networks or signal processing, can be ten to a hundred times more efficient at it. Your phone’s chip is mostly a collection of such accelerators around a few CPU cores.'},
  {h:'Quantum computing',t:'A quantum bit can be in a blend of 0 and 1, and several can be linked so that their states cannot be described separately. For a few kinds of problem, notably factoring large numbers and simulating molecules, that allows algorithms no ordinary computer can match. For most tasks it offers nothing.'},
  {h:'What does not change',t:'Whatever the switch is made of, the structure above it stays: gates from switches, arithmetic and memory from gates, a processor from those, software on top. Each layer was designed so that the one below could be replaced.'}
 ],qs:[
  M('A fundamental obstacle to further shrinking is…',['lack of silicon','electrons tunneling through barriers a few atoms thick','software','screen size'],1,'Leakage rises as insulators thin.'),
  M('Specialized accelerators are more efficient because…',['they are larger','they do one kind of work without the overhead of generality','they use quantum effects','they need no power'],1,'Hardware shaped to the job wastes less.'),
  M('Quantum computers are expected to excel at…',['everything','a few specific problems such as factoring and molecular simulation','word processing','graphics'],1,'They are not general replacements.')
 ]}
]}
]});
})();
