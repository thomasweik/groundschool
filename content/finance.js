/* FINANCE TRACK. General education, not personal financial advice. */
(function(){
var r=String.raw, M=GS.M, N=GS.N, P=GS.P;
GS.track({id:'fin',name:'Finance',blurb:'How money grows, what stocks and bonds actually are, and how to judge whether a project is worth doing. Education, not advice.',units:[
{name:'How money works',lessons:[
 {id:'tvm',title:'The time value of money',level:1,cards:[
  {h:'A dollar today beats a dollar later',t:'Money in hand can be put to work and earn more. So a payment in the future is worth less than the same payment now. Almost all of finance is this one idea applied carefully.'},
  {h:'Future value',eq:r`FV = PV\,(1 + r)^{n}`,defs:[[r`PV`,'present value: what you have now'],[r`r`,'return per period'],[r`n`,'number of periods']],fig:{n:'plot',p:'grow'},t:'Each period’s growth is earned on the previous periods’ growth too. That is compounding.'},
  {h:'Present value',eq:r`PV = \frac{FV}{(1 + r)^{n}}`,t:'Run it backward to ask what a future amount is worth today. This is **discounting**, and $r$ is called the discount rate.'},
  {h:'Worked example',given:['You are promised 1,000 in 10 years','Discount rate: 7% a year'],find:'What that promise is worth today',steps:[r`$PV = 1000 / (1.07)^{10}$`,r`$(1.07)^{10} = 1.967$`,r`$PV = 1000 / 1.967 = 508$`],so:'About 508. Waiting ten years cut its value roughly in half.'},
  {h:'Inflation',t:'Prices rise, so each dollar buys less over time. Your **real** return is roughly your stated return minus inflation. Seven percent with three percent inflation is about four percent in buying power.'}
 ],qs:[
  N('1,000 grows at 10% a year for 2 years. What is it worth?',1210,'',r`$1000 \times 1.1^2 = 1210$.`,1),
  M('Discounting means…',['adding interest','finding today’s value of a future amount','reducing a price','paying tax'],1,'It is compounding run in reverse.'),
  N('Your investment returns 7% and inflation is 3%. About what is your real return?',4,'%','Roughly the difference.',0.2),
  M('A higher discount rate makes a distant payment worth…',['more today','less today','the same','infinitely more'],1,'You divide by a larger number.')
 ]},
 {id:'assets',title:'Stocks and bonds',level:1,cards:[
  {h:'A stock is a slice of a company',t:'Owning a share means owning a fraction of the business: its assets, and its profits after everyone else is paid. Profits come to you as dividends or stay in the company to make it worth more.'},
  {h:'A bond is a loan',t:'You lend money to a company or government. They pay interest on a schedule and return the principal at the end. Bondholders are paid before shareholders, so bonds are safer and return less.'},
  {h:'Why bond prices fall when rates rise',t:'A bond’s payments are fixed. If new bonds start paying more, nobody will buy your old one at full price. Its price drops until its yield matches the market. Long-dated bonds swing the most.'},
  {h:'Risk and return travel together',t:'Over the past century US stocks have returned roughly 10% a year before inflation and long-term government bonds about half that. The extra is payment for enduring years when stocks lose a third or more of their value.'},
  {h:'Price is not value',t:'A share price by itself says nothing. A company’s total price is its **market capitalization**: share price times number of shares. That is the figure to compare against what the business earns.'}
 ],qs:[
  M('A share of stock represents…',['a loan to the company','part ownership of the company','a guaranteed payment','a government promise'],1,'Owners get what is left after lenders are paid.'),
  M('When interest rates rise, existing bond prices…',['rise','fall','do not move','double'],1,'Their fixed payments are worth less next to new, higher-paying bonds.'),
  M('Stocks have historically returned more than bonds because…',['they are safer','investors demand payment for bearing more risk','of luck','companies are generous'],1,'The risk premium.'),
  M('Market capitalization is…',['annual profit','share price times shares outstanding','total debt','the dividend'],1,'It is the price of the whole company.')
 ]},
 {id:'diversify',title:'Risk and diversification',level:2,cards:[
  {h:'Two kinds of risk',t:'One company can fail for its own reasons: a bad product, a fraud, a lawsuit. That is **specific risk**. Or the whole market can fall in a recession. That is **market risk**.'},
  {h:'The one free lunch',t:'Hold many unrelated companies and their individual accidents average out. Specific risk nearly vanishes at no cost in expected return. Market risk stays, because everything falls together.'},
  {h:'Correlation is what matters',t:'Combining two assets lowers risk only to the extent they do not move together. Twenty technology stocks are barely diversified. A mix of stocks, bonds and other countries is.'},
  {h:'Index funds',t:'An index fund simply buys every company in a list, such as the 500 largest in the US, in proportion to its size. No one is picking. Costs are tiny, and you receive the market’s return.'},
  {h:'Why fees matter so much',t:'A 1% annual fee sounds small. Over 40 years of compounding it consumes nearly a third of the final balance. And after fees, most professional stock-pickers trail the index over long periods.'}
 ],qs:[
  M('Diversification can remove most…',['market risk','company-specific risk','inflation','taxes'],1,'Individual mishaps average out across many holdings.'),
  M('Two assets diversify each other best when their returns are…',['perfectly correlated','weakly or negatively correlated','identical','both rising'],1,'They need to zig when the other zags.'),
  M('An index fund…',['tries to pick winners','holds every company in an index in proportion to size','holds only bonds','guarantees returns'],1,'Low cost is its main advantage.'),
  N('10,000 grows for 40 years at 7%, versus 6% after a 1% fee. Roughly what fraction of the final balance does the fee cost, in percent?',31,'%',r`$1.07^{40} \approx 15.0$ and $1.06^{40} \approx 10.3$. The difference is about 31% of the larger figure.`,4)
 ]},
 {id:'personal',title:'Accounts and habits',level:1,cards:[
  {h:'First, a cushion',t:'An emergency fund of a few months’ expenses, kept somewhere boring and accessible, keeps a car repair from becoming credit-card debt. It is insurance, not an investment.'},
  {h:'High-interest debt first',t:'Paying off a card charging 22% is a guaranteed, tax-free 22% return. Nothing in the market offers that. Clearing such debt usually beats investing.'},
  {h:'Tax-advantaged accounts',t:'In the US, a **401(k)** is a retirement account through an employer, often with matching contributions. An **IRA** is one you open yourself. **Traditional** versions give a tax deduction now and tax withdrawals later. **Roth** versions are taxed now and grow tax-free.'},
  {h:'The match',t:'If an employer adds fifty cents for each dollar you contribute, that is an instant 50% return before the money is even invested. Not collecting the full match is leaving pay on the table.'},
  {h:'Credit score',t:'A number, usually 300 to 850, that estimates how likely you are to repay. The two biggest inputs are whether you pay on time and how much of your available credit you are using. It affects the rate you are offered on a mortgage or car loan.'},
  {h:'The dull truth',t:'Outcomes are driven mostly by how much you save and for how long, far less by what you pick. Starting ten years earlier typically matters more than any clever choice.'}
 ],qs:[
  M('A Roth account is taxed…',['never','on contributions now, with tax-free growth','only on withdrawal','twice'],1,'Traditional accounts are the reverse.'),
  M('An employer match of 50% on your contribution is best thought of as…',['a loan','an immediate 50% return','a fee','taxable debt'],1,'Before any investment gain.'),
  M('The largest factors in a credit score are…',['income and age','payment history and how much credit you use','your bank','your job title'],1,'Income is not part of the score.'),
  M('Paying off a 22% credit card is equivalent to…',['losing 22%','a guaranteed 22% return','nothing','a 2% return'],1,'Interest not paid is money earned.')
 ]}
]},
{name:'Judging a business or a project',lessons:[
 {id:'statements',title:'Three financial statements',level:2,cards:[
  {h:'Income statement: a film',t:'Covers a period. Revenue at the top. Subtract the cost of what was sold to get **gross profit**. Subtract operating costs to get **operating income**. Subtract interest and tax to get **net income**: the bottom line.'},
  {h:'Balance sheet: a snapshot',eq:r`\text{Assets} = \text{Liabilities} + \text{Equity}`,t:'What the company owns, what it owes, and what is left for the owners, at one instant. The two sides always balance, because everything owned was paid for with either borrowed money or owners’ money.'},
  {h:'Cash flow statement: the truth',t:'Profit is an opinion and cash is a fact. This statement tracks actual money in and out, from operations, from investing in equipment, and from financing. A company can report profits and still run out of cash.'},
  {h:'Why profit and cash differ',t:'A sale counts as revenue when it is made, even if the customer pays in 90 days. A machine’s cost is spread over its life as **depreciation**, though the cash left on day one. Growing companies often burn cash while showing a profit.'},
  {h:'Margins',t:'Divide each profit line by revenue. Gross margin shows pricing power. Operating margin shows how efficiently the business runs. Software companies have gross margins near 80%. Grocers live on 2% net.'}
 ],qs:[
  M('The balance sheet equation is…',['Revenue − Costs = Profit','Assets = Liabilities + Equity','Cash = Profit','Price = Value'],1,'Everything owned is financed by debt or by owners.'),
  M('Which statement best shows whether a company can pay its bills?',['Income statement','Cash flow statement','The annual letter','The logo'],1,'It tracks real money moving.'),
  M('Depreciation is…',['a cash payment each year','spreading an asset’s cost over its useful life','a tax','lost inventory'],1,'The cash went out when the asset was bought.'),
  N('Revenue is 200 and cost of goods sold is 120. What is the gross margin?',40,'%',r`$(200 - 120)/200 = 40\%$.`,0.5)
 ]},
 {id:'valuation',title:'What is something worth?',level:3,cards:[
  {h:'Value is future cash, discounted',eq:r`V = \sum_{t=1}^{n} \frac{CF_t}{(1 + r)^{t}}`,defs:[[r`CF_t`,'cash the asset produces in year t'],[r`r`,'the return you require']],t:'A business, a bond, a rental house and a machine are all worth the cash they will hand you, each payment discounted for how long you wait and how sure you are.'},
  {h:'A shortcut: the multiple',t:'The **price-to-earnings ratio** is price divided by annual profit. A ratio of 20 means paying 20 for each 1 of yearly earnings. High multiples are bets on growth. Low ones signal doubt.'},
  {h:'Growth, and its limits',eq:r`V = \frac{CF_1}{r - g}`,defs:[[r`g`,'constant growth rate of the cash flow']],t:'For cash that grows steadily forever, the sum collapses to this. It shows how sensitive value is: with a required return of 8%, raising assumed growth from 3% to 4% lifts the value by a quarter.'},
  {h:'Why prices move on interest rates',t:'Raise $r$ and every future payment is worth less, and distant ones most of all. That is why companies whose profits lie far in the future fall hardest when rates rise.'},
  {h:'Humility',t:'Small changes in the assumptions swing the answer enormously. A valuation is a way of stating clearly what you would have to believe. It is not a measurement.'}
 ],qs:[
  M('The value of any investment is…',['its past price','its future cash flows, discounted to today','what it cost to build','its revenue'],1,'Only future cash matters, adjusted for time and risk.'),
  N('A stock costs 60 and earns 3 per share. What is its P/E?',20,'',r`$60/3 = 20$.`,0),
  N('Next year’s cash flow is 100, required return is 8%, growth is 3%. What is the value?',2000,'',r`$100/(0.08 - 0.03) = 2000$.`,5),
  M('When interest rates rise, the present value of distant cash flows…',['rises','falls','is unchanged','becomes negative'],1,'A higher discount rate hits far-off payments hardest.')
 ]},
 {id:'engecon',title:'Is the project worth it?',level:2,cards:[
  {h:'Net present value',eq:r`NPV = -C_0 + \sum_{t=1}^{n}\frac{CF_t}{(1+r)^{t}}`,defs:[[r`C_0`,'cost today'],[r`r`,'the company’s required return, or hurdle rate']],t:'Discount every future benefit back to today and subtract the up-front cost. Positive means the project earns more than the hurdle rate. This is the standard test.'},
  {h:'Internal rate of return',t:'The discount rate at which NPV comes out to exactly zero. Think of it as the project’s own interest rate. If it beats the hurdle rate, the project clears.'},
  {h:'Payback period',t:'How long until the cash returned equals the cash spent. Easy to explain and popular, but it ignores everything after payback and ignores the time value of money.'},
  {h:'Worked example',given:['A machine costs 10,000','It saves 4,000 a year for 3 years','Hurdle rate: 10%'],find:'Net present value',steps:[r`Year 1: $4000/1.1 = 3636$`,r`Year 2: $4000/1.21 = 3306$`,r`Year 3: $4000/1.331 = 3005$`,r`Sum $= 9947$; $NPV = 9947 - 10000 = -53$`],so:'Slightly negative. It pays back in 2.5 years and still fails at 10%.'},
  {h:'Sunk costs do not count',t:'Money already spent is the same whichever way you decide, so leave it out. Compare only the future costs and benefits of each option. And remember the **opportunity cost**: what the same money would earn elsewhere.'}
 ],qs:[
  M('A project should generally go ahead if its NPV is…',['negative','positive','exactly the cost','unknown'],1,'It earns more than the required return.'),
  M('The internal rate of return is the discount rate at which…',['payback is one year','NPV equals zero','profit is maximized','cost is zero'],1,'It is the project’s break-even rate.'),
  N('A project costs 12,000 and returns 4,000 a year. What is the payback period?',3,'years',r`$12000/4000 = 3$.`,0),
  M('The main weakness of payback period is that it ignores…',['the initial cost','cash flows after payback and the time value of money','the project name','inflation only'],1,'Two projects with the same payback can differ hugely in value.')
 ]}
]}
]});
})();
