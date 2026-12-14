/* FINANCE, DEEPER: what money is, how banks and rates work, plus advanced tools and "Underneath" cards. Education, not advice. */
(function(){
var r=String.raw, M=GS.M, N=GS.N, P=GS.P;
function D(key,h,t,x){var c={h:h,t:t}; if(x) for(var k in x) c[k]=x[k]; GS.deepen(key,[c])}

GS.extend('fin',[
{name:'What money is',lessons:[
 {id:'money',title:'Money from first principles',level:1,cards:[
  {h:'The problem money solves',t:'In a barter world, a fisherman who wants shoes must find a shoemaker who wants fish, today. Economists call this the **double coincidence of wants**. It almost never happens. Money removes it: sell to anyone, buy from anyone.'},
  {h:'Three jobs',t:'Money is a **medium of exchange**: everyone accepts it. A **unit of account**: prices are quoted in it. A **store of value**: it holds worth from today until you spend it. Anything that does all three is money. Cigarettes have served in prison camps.'},
  {h:'From metal to promises',t:'Gold and silver worked because they are scarce, durable and divisible. Carrying them was risky, so goldsmiths issued paper receipts, and people began trading the receipts instead. Paper money started as a claim on metal in a vault.'},
  {h:'Fiat',t:'Since 1971 the US dollar has not been redeemable for gold or anything else. It is **fiat money**: valuable because the government accepts it for taxes and because everyone expects everyone else to accept it tomorrow.'},
  {h:'Money is a shared belief',t:'A banknote has no use as an object. Its value is a convention, like which side of the road to drive on. That sounds fragile, and occasionally it is. But a convention everyone has reason to keep is extremely stable.'}
 ],qs:[
  M('The “double coincidence of wants” is the main weakness of…',['fiat money','barter','banking','gold'],1,'Each party must want exactly what the other has.'),
  M('Which is NOT one of money’s three functions?',['Medium of exchange','Unit of account','Store of value','Source of interest'],3,'Interest comes from lending, not from money as such.'),
  M('Fiat money has value because…',['it is backed by gold','people expect others to accept it, and taxes must be paid in it','it is printed on special paper','banks say so'],1,'It is a durable convention backed by the state’s power to tax.')
 ]},
 {id:'banks',title:'How banks create money',level:2,cards:[
  {h:'Most money is not cash',t:'Notes and coins are a small fraction of the money supply. The rest is numbers in bank accounts. Those numbers are created by banks, not by the mint.'},
  {h:'Loans create deposits',t:'When a bank lends you 10,000, it does not hand over someone else’s savings. It types 10,000 into your account and records your promise to repay as its asset. New money now exists. When you repay, it disappears.'},
  {h:'What limits it',t:'A bank must hold enough capital to absorb loan losses and enough reserves to meet withdrawals. It also needs borrowers likely to repay. Regulation and prudence set the ceiling, not a vault of deposits waiting to be lent.'},
  {h:'Why banks are fragile',t:'A bank’s loans run for years. Its deposits can be withdrawn today. If enough depositors ask at once, even a sound bank cannot pay. Fear of that outcome is enough to cause it: a **bank run**.'},
  {h:'The fixes',t:'Deposit insurance, 250,000 dollars per depositor per bank in the US, removes the reason to run. A central bank that lends to solvent banks in a panic, the **lender of last resort**, covers the rest. Both were invented after runs destroyed economies.'}
 ],qs:[
  M('When a commercial bank makes a loan, it…',['lends out another customer’s deposit','creates a new deposit','prints cash','borrows from the government every time'],1,'The loan and the deposit are created together.'),
  M('Banks are vulnerable to runs because…',['they are badly managed','their assets are long-term and their deposits are payable on demand','cash is heavy','of taxes'],1,'This mismatch is built into what a bank is.'),
  M('Deposit insurance prevents runs mainly by…',['making banks richer','removing depositors’ reason to panic','raising interest','limiting loans'],1,'If your money is safe either way, there is no need to be first in line.')
 ]},
 {id:'rates',title:'Interest rates and the central bank',level:2,cards:[
  {h:'Interest is a price',t:'It is the price of having money now instead of later. Lenders are paid for three things: waiting, the risk of not being repaid, and the expected loss of buying power from inflation.'},
  {h:'The rate that sets the others',t:'The Federal Reserve targets the rate at which banks lend to each other overnight. Mortgage, car-loan and savings rates all move with it, each with its own premium for time and risk added on top.'},
  {h:'How raising rates cools prices',t:'Dearer borrowing means fewer houses bought, fewer factories built, less hiring. Spending slows, firms lose the ability to raise prices, and inflation falls. The cost is slower growth and lost jobs. Cutting rates does the reverse.'},
  {h:'The yield curve',t:'Plot the interest rate on government debt against its length. Normally longer loans pay more. When short-term rates rise above long-term ones the curve is **inverted**: investors expect rates, and the economy, to fall. An inversion has preceded most US recessions of the past half century.'},
  {h:'Real versus nominal',eq:r`r_{real} \approx r_{nominal} - \text{inflation}`,t:'A savings account paying 4% while prices rise 5% is losing buying power. What matters to both saver and borrower is the real rate.'}
 ],qs:[
  M('A central bank raises rates in order to…',['increase borrowing','slow spending and bring inflation down','raise stock prices','print money'],1,'Higher borrowing costs cool demand.'),
  M('An inverted yield curve means…',['long-term rates exceed short-term','short-term rates exceed long-term','all rates are zero','inflation is negative'],1,'It signals that markets expect rates to fall.'),
  N('A bond yields 6% while inflation runs at 2.5%. What is the approximate real yield?',3.5,'%','Nominal minus inflation.',0.1)
 ]},
 {id:'inflation',title:'Why prices rise',level:2,cards:[
  {h:'Measuring it',t:'Statisticians price a fixed basket of what households buy, month after month. The change in its cost is the **Consumer Price Index**. Inflation is a rise in the general level of prices, not in one thing.'},
  {h:'Too much spending',t:'If total spending grows faster than the economy’s ability to make things, sellers find they can charge more. Economists call this **demand-pull** inflation. Cheap credit and large government deficits push in this direction.'},
  {h:'Costlier inputs',t:'If oil doubles or a supply chain breaks, costs rise for nearly every firm at once and are passed on. This is **cost-push** inflation. It is the unpleasant kind, because prices rise while output falls.'},
  {h:'Expectations',t:'If workers expect 5% inflation they demand 5% raises, and firms expecting to pay them raise prices 5%. The forecast fulfills itself. Much of a central bank’s job is keeping people convinced that inflation will stay low.'},
  {h:'Why the target is 2%, not zero',t:'Falling prices, **deflation**, are worse. People delay purchases, debts grow heavier in real terms, and rates cannot be cut much below zero. A small positive rate leaves a safety margin and lets wages adjust without pay cuts.'},
  {h:'When it runs away',t:'In hyperinflation, usually caused by a government printing money to pay its bills, prices can double in days. In Germany in 1923 and Zimbabwe in 2008, money lost all three of its functions and people returned to barter and foreign currency.'}
 ],qs:[
  M('Inflation caused by a sudden rise in energy costs is called…',['demand-pull','cost-push','deflation','hyperinflation'],1,'Costs rise for producers and are passed along.'),
  M('Central banks aim for about 2% inflation, not zero, mainly to…',['help the government','keep a buffer against deflation','raise prices for fun','weaken the currency'],1,'Deflation is harder to escape.'),
  M('Inflation expectations matter because…',['they are published','wages and prices are set according to what people expect','they are always right','they lower taxes'],1,'A widely held forecast tends to come true.')
 ]},
 {id:'markets',title:'How a price is made',level:2,cards:[
  {h:'A price is where plans meet',t:'At a high price many will sell and few will buy. At a low price the reverse. The market price is the one at which the amount people want to buy equals the amount others want to sell.'},
  {h:'Inside a stock exchange',t:'An **order book** lists every offer to buy, the bids, and every offer to sell, the asks. The gap between the highest bid and the lowest ask is the **spread**. A trade happens when someone crosses it.'},
  {h:'Market makers',t:'Firms stand ready to both buy and sell at all times, earning the spread. They are why you can trade in a second without finding a counterparty yourself. Heavily traded shares have spreads of a cent.'},
  {h:'Prices carry information',t:'Anyone who knows something relevant can profit by trading on it, and their trade moves the price. So the price ends up reflecting what all participants know. The **efficient market hypothesis** says that, as a result, publicly known news is already in the price.'},
  {h:'What that implies',t:'If the hypothesis is roughly right, you cannot beat the market using information everyone has. That is the case for index funds. It is not perfectly right: bubbles and panics happen. But it is right enough that most professionals fail to beat it after costs.'}
 ],qs:[
  M('The bid–ask spread is…',['a broker’s fee','the gap between the highest buy offer and the lowest sell offer','the daily price range','a tax'],1,'Market makers earn it for providing immediacy.'),
  M('The efficient market hypothesis says that public information is…',['ignored','already reflected in prices','always wrong','illegal to use'],1,'Which makes consistent outperformance on public news very hard.'),
  M('A market maker’s role is to…',['set prices by decree','stand ready to buy and sell so others can trade instantly','regulate the exchange','pick winners'],1,'They supply liquidity.')
 ]}
]}
],1);

GS.extend('fin',[
{name:'Deeper tools',lessons:[
 {id:'options',title:'Options and futures',level:3,cards:[
  {h:'A derivative',t:'A contract whose value depends on the price of something else: a stock, a barrel of oil, an interest rate. The two basic kinds are futures and options.'},
  {h:'Futures began on farms',t:'A wheat farmer and a miller both fear price swings, in opposite directions. In spring they agree a price for delivery in autumn. Each has given up a possible windfall to remove a possible disaster. That is a **futures contract**, and that use is **hedging**.'},
  {h:'Options',t:'A **call** is the right, not the obligation, to buy at a set price before a set date. A **put** is the right to sell. The buyer pays a fee, the **premium**, and can lose no more than that. The seller collects the premium and takes on the risk.'},
  {h:'Insurance and lottery tickets',t:'Owning a stock and buying a put is insurance: a floor under your loss. Buying a call alone is a cheap bet on a rise, with large percentage gains or a total loss. Same instruments, opposite purposes.'},
  {h:'What sets an option’s price',t:'Mostly how much the underlying thing jumps around: its **volatility**. The more it moves, the more a right-without-obligation is worth. Also time remaining, and how far the current price is from the set price. The Black–Scholes formula of 1973 put this on a mathematical footing.'}
 ],qs:[
  M('A call option gives its owner the right to…',['sell at a set price','buy at a set price','collect dividends','borrow'],1,'A put is the right to sell.'),
  M('A farmer who sells wheat futures in spring is…',['speculating','hedging against a price fall','avoiding tax','borrowing'],1,'He locks in a price and removes uncertainty.'),
  M('Other things equal, higher volatility makes an option…',['worthless','more valuable','cheaper','unaffected'],1,'The holder keeps the upside and is shielded from the downside.')
 ]},
 {id:'leverage',title:'Leverage',level:2,cards:[
  {h:'Other people’s money',t:'Leverage means using borrowed money to hold more than you could buy outright. A house bought with 20% down is leveraged five to one.'},
  {h:'It multiplies both ways',t:'Buy a 500,000 house with 100,000 of your own. If it rises 10%, you have gained 50,000 on 100,000: a 50% return. If it falls 10%, you have lost half your stake. At a 20% fall you are wiped out.'},
  {h:'For companies',eq:r`ROE = \frac{\text{Net income}}{\text{Equity}}`,t:'A company financed partly by debt earns a higher return on its owners’ money in good years, because profits are spread over less equity. In bad years the interest is still owed. Debt turns a slump into a bankruptcy.'},
  {h:'The forced sale',t:'Lenders demand a cushion. If your asset falls, they ask for more collateral, a **margin call**. If you cannot pay, they sell your holding at the worst moment. When many are in the same position, the selling drives prices down further and triggers more calls.'},
  {h:'2008 in one card',t:'Banks held mortgage-backed securities financed with thirty or more of borrowed money for each one of their own. A fall of a few percent in those securities erased their capital. Nobody knew who was solvent, lending froze, and the crisis spread to the whole economy.'}
 ],qs:[
  N('You put 100,000 into a 500,000 house. It rises 10%. What is your return on your own money?',50,'%','A 50,000 gain on 100,000 invested.',0.5),
  M('Leverage makes a company’s results…',['safer','more extreme in both directions','unaffected','always better'],1,'Fixed interest is owed in good years and bad.'),
  M('A margin call can worsen a market fall because…',['it raises taxes','forced selling pushes prices down further','it closes the exchange','it creates money'],1,'Selling begets more selling.')
 ]},
 {id:'behavior',title:'Your brain on money',level:1,cards:[
  {h:'Losses loom larger',t:'Experiments by Daniel Kahneman and Amos Tversky found that losing 100 hurts about twice as much as gaining 100 pleases. This is **loss aversion**. It makes people hold losing investments too long and sell winners too soon.'},
  {h:'The herd',t:'When prices rise, the news is good, friends are getting rich, and buying feels safe. When prices fall, selling feels safe. So the typical investor buys high and sells low, and earns noticeably less than the funds they invest in.'},
  {h:'Bubbles',t:'A price rises, the rise attracts buyers who expect it to continue, and their buying makes it continue. Value stops mattering. Dutch tulips in 1637, internet stocks in 2000 and housing in 2006 all followed the script. It ends when there is no one left to buy.'},
  {h:'Overconfidence',t:'Most people rate themselves above-average drivers and above-average investors. Studies of brokerage accounts show that those who trade most earn least, after costs.'},
  {h:'Defenses',t:'Automate: invest a fixed amount every month regardless of the news. This is **dollar-cost averaging**, and it buys more shares when prices are low. Decide your plan in advance and in writing. Look at your balance less often.'}
 ],qs:[
  M('Loss aversion means…',['people ignore losses','a loss hurts more than an equal gain pleases','people seek risk','gains are taxed'],1,'Roughly twice as much, in experiments.'),
  M('A bubble is sustained by…',['rising profits','buyers who expect the price to keep rising','government orders','low volatility'],1,'Price rises feed on themselves until buyers run out.'),
  M('Dollar-cost averaging means…',['buying at the lowest price','investing a fixed amount at regular intervals','selling after gains','borrowing to invest'],1,'It removes timing decisions.')
 ]},
 {id:'taxes',title:'How income tax works',level:1,cards:[
  {h:'Brackets apply in slices',t:'In a progressive system, the first slice of income is taxed at the lowest rate, the next slice at a higher one, and so on. Moving into a higher bracket taxes only the dollars inside that bracket more. A raise never leaves you with less.'},
  {h:'Marginal and effective',t:'Your **marginal rate** is the rate on your last dollar. Your **effective rate** is total tax divided by total income, and it is always lower. Decisions about earning one more dollar depend on the marginal rate.'},
  {h:'Deductions and credits',t:'A **deduction** reduces the income that is taxed, so it is worth its amount times your marginal rate. A **credit** reduces the tax itself, dollar for dollar. A 1,000 credit beats a 1,000 deduction.'},
  {h:'Capital gains',t:'Profit from selling an investment is taxed only when you sell. In the US, gains on assets held more than a year are taxed at lower rates than wages. That rewards patience, and it means an unsold winner compounds untaxed.'},
  {h:'Why tax-deferred accounts are powerful',t:'Money that would have gone to tax each year stays invested and earns returns of its own. Over decades, the difference between taxing growth yearly and taxing it once at the end is large.'}
 ],qs:[
  M('Moving into a higher tax bracket means…',['all your income is taxed at the new rate','only the income within that bracket is taxed at the new rate','you lose money on a raise','your deductions vanish'],1,'Brackets apply to slices of income.'),
  M('Which reduces your tax bill by more?',['A 1,000 deduction','A 1,000 credit','They are equal','Neither does'],1,'A credit comes straight off the tax.'),
  N('You pay 12,000 in tax on 80,000 of income. What is your effective rate?',15,'%',r`$12{,}000/80{,}000 = 15\%$.`,0.2)
 ]},
 {id:'mortgage',title:'Mortgages and amortization',level:2,cards:[
  {h:'A level payment',eq:r`M = P\,\frac{r(1+r)^{n}}{(1+r)^{n} - 1}`,defs:[[r`M`,'monthly payment'],[r`P`,'amount borrowed'],[r`r`,'monthly interest rate'],[r`n`,'number of payments']],t:'A standard mortgage has the same payment every month for its whole life.'},
  {h:'What each payment is made of',t:'Interest is charged on what you still owe. Early on that is nearly the whole loan, so most of each payment is interest. As the balance falls, more of each payment goes to principal. This schedule is called **amortization**.'},
  {h:'The numbers',t:'Borrow 300,000 at 6% for 30 years and the payment is about 1,799 a month. The first month, 1,500 of that is interest. Over the full term you pay about 348,000 in interest, more than you borrowed.'},
  {h:'Why extra payments matter early',t:'An extra dollar of principal in year one stops accruing interest for 29 years. The same dollar in year 25 saves five years’ worth. Small early overpayments shorten a loan dramatically.'},
  {h:'Equity',t:'Your **equity** is the home’s value minus what you owe. It grows as you pay down principal and as the price rises. It is real wealth, but it is locked in the walls: you can reach it only by selling or borrowing against it.'}
 ],qs:[
  M('In the first years of a mortgage, most of each payment goes to…',['principal','interest','taxes','fees'],1,'Interest is charged on the large remaining balance.'),
  N('You owe 300,000 at 6% a year. How much interest accrues in the first month?',1500,'',r`$300{,}000 \times 0.06/12 = 1{,}500$.`,5),
  M('Home equity is…',['your monthly payment','the home’s value minus the loan balance','the interest rate','the down payment only'],1,'It rises with principal paid and with price.')
 ]}
]}
]);

D('fin/tvm','Underneath: why interest exists at all','Three reasons, and they add. People prefer things sooner. A lender might not be repaid. And the lender gives up whatever else the money could have earned. An interest rate is the market price of those three things together.');
D('fin/assets','Underneath: why a share is worth anything','A share is a legal claim on a slice of every future profit the company pays out, and on what is left if it is sold. Its price is the market’s estimate of that stream. **Limited liability**, a 19th-century invention, means owners can lose only what they paid, which is what made it safe for strangers to invest.');
D('fin/diversify','Underneath: the arithmetic of averaging',r`Hold $n$ equally sized, unrelated bets, each with variance $\sigma^2$. The variance of the average is $\sigma^2/n$: it shrinks toward zero. But real assets move together somewhat, and that shared part does not average away. Diversification removes the independent risk and leaves the common risk.`);
D('fin/personal','Underneath: compounding has no loyalty','The same exponential that grows savings grows debt. A balance at 22% doubles in a little over three years. The reason order matters, cushion, then high-interest debt, then investing, is that you should stop the fastest exponential working against you before starting a slower one working for you.');
D('fin/statements','Underneath: every entry is made twice','In **double-entry bookkeeping**, described in print by Luca Pacioli in 1494, each transaction is recorded as both a source and a use. Buy a truck with a loan: assets rise, liabilities rise by the same amount. That is why the balance sheet always balances, and why an imbalance means an error.');
D('fin/valuation','Underneath: why growth cannot stay high','A company growing faster than the economy takes a larger share of it each year. Continue long enough and it would be the whole economy. So every valuation must assume high growth fades. Most of a fast-growing firm’s value rests on the guess about when.');
D('fin/engecon','Underneath: where the hurdle rate comes from','A company’s money comes from lenders, who want interest, and owners, who want a higher return for taking more risk. Blend the two by how much of each is used and you get the **weighted average cost of capital**. A project that earns less than this destroys value even if it shows a profit.');
})();
