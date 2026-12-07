export interface EasyWorkedExample {
  title: string;
  question: string;
  steps: string[];
  answer: string;
}

export interface SimpleTopicGuide {
  plainEnglish: string;
  whyItWorks?: string;
  quickSteps: string[];
  easyExamples: EasyWorkedExample[];
}

export const QUANT_SIMPLE_GUIDES: Record<string, SimpleTopicGuide> = {
  'pct-type-1': {
    plainEnglish:
      'Think of percentage as "out of 100". Converting common percentages to simple fractions (like 25% = 1/4 or 20% = 1/5) turns messy multiplication into tiny mental division. Whatever word comes right after "than" or "of" is always the bottom number (base).',
    quickSteps: [
      'Convert the % to a simple fraction (e.g., 25% = 1/4, 20% = 1/5).',
      'Identify the BASE: the value after "of" or "than" goes in the denominator.',
      'For reverse comparison (+1/n more ⇒ −1/(n+1) less), just add 1 to the denominator.',
    ],
    easyExamples: [
      {
        title: '1/4 Fraction Shortcut',
        question: 'What is 25% of 80?',
        steps: ['25% is just 1/4.', 'Divide 80 by 4 → 80 ÷ 4 = 20.'],
        answer: '20',
      },
      {
        title: 'Base Comparison',
        question: '15 is what % of 60?',
        steps: ['Base after "of" is 60.', 'Fraction = 15/60 = 1/4 = 25%.'],
        answer: '25%',
      },
      {
        title: 'Reverse More/Less',
        question: 'If Ram earns 20% more than Shyam, Shyam earns what % less than Ram?',
        steps: ['20% = +1/5 more.', 'Flip by adding 1 to denominator: 1/(5+1) = 1/6 = 16.67% less.'],
        answer: '16.67%',
      },
    ],
  },
  'pct-type-2': {
    plainEnglish:
      'When a price changes twice in a row (say +10% then +10%), the second change happens on the NEW price, not the original ₹100! If you spend the exact same money when prices rise, you naturally have to buy less quantity.',
    quickSteps: [
      'Assume starting value = 100 for super-easy mental tracking.',
      'Apply the 1st % change, then apply the 2nd % change on that new number.',
      'For equal +x% and −x%, the net result is always a loss of (x²/100)%.',
    ],
    easyExamples: [
      {
        title: 'Two Hikes in a Row',
        question: 'A shirt costs ₹100. Price increases by 10%, then 10% again. Final price?',
        steps: ['Start at ₹100 → +10% gives ₹110.', 'Now +10% of ₹110 = +₹11 → ₹121 (net +21%).'],
        answer: '₹121 (+21%)',
      },
      {
        title: 'Equal Up & Down',
        question: 'Salary rises 20% and then drops 20%. Net % change?',
        steps: ['Start 100 → +20% = 120.', '20% of 120 = 24 → 120 − 24 = 96 (4% loss).'],
        answer: '4% decrease',
      },
      {
        title: 'Price Up, Budget Fixed',
        question: 'Sugar price jumps 25%. By what % should consumption drop to keep spend same?',
        steps: ['25% = +1/4 price rise.', 'Cut consumption by 1/(4+1) = 1/5 = 20%.'],
        answer: '20%',
      },
    ],
  },
  'pct-type-3': {
    plainEnglish:
      'Town population growing each year works just like compound interest on money. For Venn-style survey questions ("likes Tea vs Coffee"), draw two overlapping circles: everyone in the middle was counted twice, so subtract the overlap once!',
    quickSteps: [
      'Population after 2 years = Start × (1 ± r/100)².',
      'In 2-set surveys: Total = Set A + Set B − Both + Neither.',
      'Keep everything in percentages out of 100% to avoid big numbers.',
    ],
    easyExamples: [
      {
        title: '2-Year Town Growth',
        question: 'A town has 1,000 people and grows 10% every year. Population after 2 years?',
        steps: ['Year 1: 1,000 + 100 = 1,100.', 'Year 2: 1,100 + 10% (110) = 1,210.'],
        answer: '1,210',
      },
      {
        title: 'Machine Value Drop',
        question: 'A bike worth ₹10,000 loses 10% value per year. Value after 2 years?',
        steps: ['Year 1: 10,000 − 1,000 = 9,000.', 'Year 2: 9,000 − 900 = ₹8,100.'],
        answer: '₹8,100',
      },
      {
        title: 'Two-Subject Pass %',
        question: 'In a class, 60% passed Math, 50% passed English, 20% passed both. Pass %?',
        steps: ['At least one = 60% + 50% − 20% = 90%.', 'Only 10% failed both.'],
        answer: '90%',
      },
    ],
  },
  'pl-type-1': {
    plainEnglish:
      'Cost Price (CP) is what the shopkeeper pays; Selling Price (SP) is what the customer pays. Profit or Loss % is ALWAYS measured on what the shopkeeper spent (CP), unless the question says otherwise.',
    quickSteps: [
      'Profit = SP − CP; Loss = CP − SP.',
      'Profit% = (Profit / CP) × 100.',
      'Multiply CP by (1 + Profit%/100) to jump straight to SP.',
    ],
    easyExamples: [
      {
        title: 'Simple Profit %',
        question: 'Buy a pen for ₹20 and sell for ₹25. Profit %?',
        steps: ['Profit = ₹25 − ₹20 = ₹5.', 'Profit% = (5 / 20) × 100 = 25%.'],
        answer: '25%',
      },
      {
        title: 'Simple Loss %',
        question: 'Buy a book for ₹200 and sell for ₹160. Loss %?',
        steps: ['Loss = ₹200 − ₹160 = ₹40.', 'Loss% = (40 / 200) × 100 = 20%.'],
        answer: '20%',
      },
      {
        title: 'Find Original Cost',
        question: 'Sold a watch for ₹240 at 20% profit. What was the Cost Price?',
        steps: ['SP = 120% of CP = ₹240.', '1% = ₹2 ⇒ 100% (CP) = ₹200.'],
        answer: '₹200',
      },
    ],
  },
  'pl-type-2': {
    plainEnglish:
      'Think of Marked Price (MP) as the price tag in the showroom. The shopkeeper gives a discount on the price tag (MP), and still wants a profit on their cost (CP).',
    quickSteps: [
      'Discount is ALWAYS on Marked Price (MP), never on Cost Price.',
      'Magic Ratio: CP / MP = (100 − Discount%) / (100 + Profit%).',
      'Two discounts d₁%, d₂% give net discount = d₁ + d₂ − (d₁d₂)/100.',
    ],
    easyExamples: [
      {
        title: 'Tag Discount',
        question: 'A bag is tagged ₹500 with a 20% discount. What do you pay?',
        steps: ['Discount = 20% of ₹500 = ₹100.', 'Selling Price = ₹500 − ₹100 = ₹400.'],
        answer: '₹400',
      },
      {
        title: 'CP to MP Bridge',
        question: 'CP is ₹80. Marked up by 50%, then 20% discount given. Profit?',
        steps: ['MP = ₹80 + 50% (₹40) = ₹120.', 'SP = ₹120 − 20% (₹24) = ₹96 ⇒ Profit = ₹16 (20%).'],
        answer: '₹16 (20%)',
      },
      {
        title: 'Two Successive Discounts',
        question: 'Discount of 10% followed by 10% equals what single discount?',
        steps: ['On ₹100: −10% → ₹90.', '−10% of 90 (−9) → ₹81 ⇒ Total discount = 19%.'],
        answer: '19%',
      },
    ],
  },
  'pl-type-3': {
    plainEnglish:
      'A dishonest trader makes extra profit by giving fewer grams while charging for 1,000 grams. Whatever grams actually leave their shop is their real Cost!',
    quickSteps: [
      'Shopkeeper pays for: True Weight given (Denominator).',
      'Customer pays for: Claimed Weight (Numerator).',
      'Profit% = [(Claimed − Given) / Given] × 100.',
    ],
    easyExamples: [
      {
        title: '800g for 1kg',
        question: 'A grocer gives 800g instead of 1,000g at Cost Price. Profit %?',
        steps: ['Extra saved = 1000 − 800 = 200g.', 'Actual cost spent = 800g ⇒ 200/800 = 25%.'],
        answer: '25%',
      },
      {
        title: '900g Weight',
        question: 'Uses a 900g weight for 1 kg. Profit %?',
        steps: ['Gain = 100g on 900g given.', '100/900 = 1/9 = 11.11%.'],
        answer: '11.11%',
      },
      {
        title: 'Equal Goods Profit',
        question: 'Selling 10 pens brings in the cost of 12 pens. Profit %?',
        steps: ['Gain = 12 − 10 = 2 pens on 10 sold.', '2/10 = 20%.'],
        answer: '20%',
      },
    ],
  },
  'rat-type-1': {
    plainEnglish:
      'A ratio is just a recipe! If tea needs 2 cups milk and 1 cup water (2:1), doubling both keeps the exact same taste. Convert ratios to simple unit parts ("2x and 3x") to split any amount.',
    quickSteps: [
      'Sum the ratio parts to find the value of 1 unit.',
      'To combine A:B and B:C, make the shared middle term (B) equal.',
      'Mean proportional of a and b is simply √(a × b).',
    ],
    easyExamples: [
      {
        title: 'Split ₹100',
        question: 'Divide ₹100 between A and B in the ratio 2 : 3.',
        steps: ['Total parts = 2 + 3 = 5.', '1 part = 100 ÷ 5 = ₹20 ⇒ A = ₹40, B = ₹60.'],
        answer: '₹40 and ₹60',
      },
      {
        title: 'Chain Ratios',
        question: 'If A:B = 2:3 and B:C = 3:5, find A:B:C.',
        steps: ['Notice B is already 3 in both!', 'So A:B:C = 2:3:5 directly.'],
        answer: '2 : 3 : 5',
      },
      {
        title: 'Mean Proportional',
        question: 'Find the mean proportional between 4 and 9.',
        steps: ['Multiply them: 4 × 9 = 36.', 'Take square root: √36 = 6.'],
        answer: '6',
      },
    ],
  },
  'rat-type-2': {
    plainEnglish:
      'In a business partnership, whoever puts in more money OR keeps their money in for more months deserves a bigger slice of the profit: Share ∝ Money × Months.',
    quickSteps: [
      'Multiply each partner’s investment by the number of months they stayed.',
      'Simplify the resulting ratio.',
      'Divide total profit in that ratio.',
    ],
    easyExamples: [
      {
        title: 'Equal Time Split',
        question: 'A invests ₹2,000 and B invests ₹4,000 for 1 year. Profit = ₹900. A’s share?',
        steps: ['Ratio = 2,000 : 4,000 = 1 : 2 (3 parts).', 'A gets 1/3 of ₹900 = ₹300.'],
        answer: '₹300',
      },
      {
        title: 'Different Time Split',
        question: 'A puts ₹1,000 for 6 months, B puts ₹1,000 for 12 months. Profit = ₹300. B’s share?',
        steps: ['Ratio = (1×6) : (1×12) = 1 : 2.', 'B gets 2/3 of ₹300 = ₹200.'],
        answer: '₹200',
      },
      {
        title: 'Combined Investment × Time',
        question: 'A invests ₹200 for 3 months, B invests ₹300 for 4 months. Profit ratio?',
        steps: ['A = 200×3 = 600; B = 300×4 = 1200.', 'Ratio = 600 : 1200 = 1 : 2.'],
        answer: '1 : 2',
      },
    ],
  },
  'rat-type-3': {
    plainEnglish:
      'Alligation is a quick see-saw trick to mix a cheap item and an expensive item to hit a target price. Write the two prices on top, target in the middle, and subtract diagonally!',
    quickSteps: [
      'Cross-subtract: (High − Mean) gives cheap quantity; (Mean − Low) gives dear quantity.',
      'For milk-water replacement n times: Left = Total × (1 − Drawn/Total)ⁿ.',
    ],
    easyExamples: [
      {
        title: 'Mixing Rice',
        question: 'Mix ₹20/kg rice and ₹30/kg rice to make ₹24/kg mix. In what ratio?',
        steps: ['30 − 24 = 6 (cheap part); 24 − 20 = 4 (dear part).', 'Ratio = 6 : 4 = 3 : 2.'],
        answer: '3 : 2',
      },
      {
        title: 'Adding Water to Milk',
        question: '20 L of 50% milk has 5 L water added. New milk %?',
        steps: ['Original milk = 50% of 20 = 10 L.', 'New total = 25 L ⇒ 10/25 = 40% milk.'],
        answer: '40%',
      },
      {
        title: 'Single Replacement',
        question: 'From 10 L pure juice, 2 L is taken out and replaced with water once. Juice left?',
        steps: ['10 − 2 = 8 L pure juice remains.', 'Percentage = 80%.'],
        answer: '8 L (80%)',
      },
    ],
  },
  'tw-type-1': {
    plainEnglish:
      'Never use ugly fractions like 1/10 + 1/15! Pick a "Total Work" number that both days divide cleanly (their LCM, like chocolate bars to eat). Then daily speed is just integer chocolates per day!',
    quickSteps: [
      'Take LCM of days as Total Work (e.g., 10 & 15 days → 30 units).',
      'Daily Rate = Total Work ÷ Days.',
      'Together Days = Total Work ÷ (Rate A + Rate B).',
    ],
    easyExamples: [
      {
        title: 'Chocolate LCM Method',
        question: 'A paints a room in 6 days, B in 12 days. How long together?',
        steps: ['Assume Total Work = 12 units (LCM of 6, 12).', 'A does 2/day, B does 1/day ⇒ Together 3/day ⇒ 12 ÷ 3 = 4 days.'],
        answer: '4 days',
      },
      {
        title: 'Same Speed Pair',
        question: 'A and B each take 10 days alone. Together?',
        steps: ['Total = 10 units; each does 1/day.', 'Together 2/day ⇒ 10 ÷ 2 = 5 days.'],
        answer: '5 days',
      },
      {
        title: 'One Helps, One Leaves',
        question: 'A takes 10 days (2/day on 20 units), B takes 20 days (1/day). A works 4 days alone, then B finishes.',
        steps: ['A finishes 4 × 2 = 8 units; 12 units left.', 'B (1/day) finishes 12 units in 12 days.'],
        answer: '12 days',
      },
    ],
  },
  'tw-type-2': {
    plainEnglish:
      'Work done equals Workers × Days × Efficiency. Twice as many workers finish the exact same job in half the days. Always pay workers in proportion to how much work they finished!',
    quickSteps: [
      'Apply M₁ × D₁ × H₁ / W₁ = M₂ × D₂ × H₂ / W₂.',
      'Efficiency ∝ 1 / Time (faster worker takes fewer days).',
      'Money is shared in the ratio of work done (or daily rate if working equal days).',
    ],
    easyExamples: [
      {
        title: 'Men × Days Balance',
        question: '4 painters finish a wall in 6 days. How many days for 8 painters?',
        steps: ['Total effort = 4 × 6 = 24 painter-days.', '24 ÷ 8 painters = 3 days.'],
        answer: '3 days',
      },
      {
        title: '2x Faster Worker',
        question: 'A is twice as fast as B. If A takes 5 days, how long does B take?',
        steps: ['Half the speed means double the time.', 'B takes 5 × 2 = 10 days.'],
        answer: '10 days',
      },
      {
        title: 'Wage Split',
        question: 'A finishes in 4 days, B in 8 days. Together they earn ₹300. A’s share?',
        steps: ['Daily rates ratio = 1/4 : 1/8 = 2 : 1 (3 parts).', 'A gets 2/3 of ₹300 = ₹200.'],
        answer: '₹200',
      },
    ],
  },
  'tw-type-3': {
    plainEnglish:
      'Pipes filling a tank are just like workers building a wall, except a leak (drain pipe) works backwards—it subtracts water every hour!',
    quickSteps: [
      'Take LCM of all pipe times as Tank Capacity in Liters.',
      'Inlet pipes have POSITIVE rates (+L/hr); drain pipes have NEGATIVE rates (−L/hr).',
      'Time to fill = Capacity ÷ Net Rate per hour.',
    ],
    easyExamples: [
      {
        title: 'Fill + Empty Together',
        question: 'Pipe A fills a 12 L tank in 4 hrs (+3 L/hr); Leak drains it in 6 hrs (−2 L/hr). Net fill time?',
        steps: ['Net rate = +3 − 2 = +1 L/hr.', '12 L ÷ 1 L/hr = 12 hours.'],
        answer: '12 hours',
      },
      {
        title: 'Two Inlet Taps',
        question: 'Tap 1 fills in 10 min, Tap 2 in 15 min. Together?',
        steps: ['Capacity = 30 L ⇒ Rates 3 L/m + 2 L/m = 5 L/m.', '30 ÷ 5 = 6 minutes.'],
        answer: '6 minutes',
      },
      {
        title: 'Half Full Tank',
        question: 'A tap fills a tank in 8 hrs. How long to fill half the tank?',
        steps: ['Half capacity takes half time.', '8 ÷ 2 = 4 hours.'],
        answer: '4 hours',
      },
    ],
  },
  'tsd-type-1': {
    plainEnglish:
      'Speed × Time = Distance. To convert km/h to m/s quickly, remember 18 km/h = 5 m/s (multiply by 5/18). For equal distances back and forth, average speed is NOT (u+v)/2—it is slightly lower: 2uv/(u+v)!',
    quickSteps: [
      'Distance = Speed × Time.',
      'km/h × 5/18 = m/s; m/s × 18/5 = km/h.',
      'Equal distances at u and v: Avg Speed = 2uv / (u + v).',
    ],
    easyExamples: [
      {
        title: 'Unit Conversion',
        question: 'Convert 36 km/h into m/s.',
        steps: ['36 × (5/18) = 2 × 5 = 10 m/s.', 'Tip: 36 is double of 18, so answer is double of 5!'],
        answer: '10 m/s',
      },
      {
        title: 'Round-Trip Avg Speed',
        question: 'Go at 20 km/h and return the same road at 30 km/h. Average speed?',
        steps: ['Use 2uv/(u+v): (2 × 20 × 30) / (20 + 30).', '1200 / 50 = 24 km/h.'],
        answer: '24 km/h',
      },
      {
        title: 'Catch-Up Time',
        question: 'Thief is 100m ahead running at 8 m/s; Police chases at 10 m/s. Catch-up time?',
        steps: ['Closing speed = 10 − 8 = 2 m/s.', 'Time = 100m ÷ 2 m/s = 50 seconds.'],
        answer: '50 s',
      },
    ],
  },
  'tsd-type-2': {
    plainEnglish:
      'Think of a train crossing a skinny pole: it only has to move its own length. Crossing a long bridge: it must move Train Length + Bridge Length. Moving in opposite directions adds speeds; same direction subtracts speeds.',
    quickSteps: [
      'Pole/Person: Distance = Train Length.',
      'Platform/Bridge: Distance = Train Length + Platform Length.',
      'Opposite direction = Add speeds; Same direction = Subtract speeds.',
    ],
    easyExamples: [
      {
        title: 'Train Past a Pole',
        question: 'A 100m train runs at 10 m/s. How long to pass a lamp post?',
        steps: ['Distance = 100m (just train length).', 'Time = 100 ÷ 10 = 10 seconds.'],
        answer: '10 s',
      },
      {
        title: 'Train Past a Bridge',
        question: 'A 100m train at 20 m/s crosses a 200m bridge. Time taken?',
        steps: ['Total distance = 100 + 200 = 300m.', 'Time = 300 ÷ 20 = 15 seconds.'],
        answer: '15 s',
      },
      {
        title: 'Opposite Trains',
        question: 'Two 100m trains run toward each other at 10 m/s and 15 m/s. Time to cross?',
        steps: ['Distance = 100 + 100 = 200m; Relative speed = 10 + 15 = 25 m/s.', 'Time = 200 ÷ 25 = 8 seconds.'],
        answer: '8 s',
      },
    ],
  },
  'tsd-type-3': {
    plainEnglish:
      'Going downstream means the river pushes you from behind (Speed = Boat + Stream). Going upstream means fighting the current (Speed = Boat − Stream).',
    quickSteps: [
      'Downstream D = b + s; Upstream U = b − s.',
      'Still-water Boat speed b = (D + U) / 2.',
      'Stream speed s = (D − U) / 2.',
    ],
    easyExamples: [
      {
        title: 'Find Downstream & Upstream',
        question: 'Boat speed = 10 km/h, stream = 2 km/h. Find D and U.',
        steps: ['With stream D = 10 + 2 = 12 km/h.', 'Against stream U = 10 − 2 = 8 km/h.'],
        answer: 'D = 12, U = 8 km/h',
      },
      {
        title: 'Recover Boat Speed',
        question: 'Downstream = 14 km/h, Upstream = 6 km/h. Boat speed in still water?',
        steps: ['Midpoint of 14 and 6 = (14 + 6) / 2 = 10 km/h.', 'Stream speed = (14 − 6) / 2 = 4 km/h.'],
        answer: '10 km/h',
      },
      {
        title: 'Downstream Trip Time',
        question: 'Cover 36 km downstream at D = 12 km/h. Time?',
        steps: ['Time = Distance ÷ Downstream speed.', '36 ÷ 12 = 3 hours.'],
        answer: '3 hours',
      },
    ],
  },
  'sici-type-1': {
    plainEnglish:
      'Simple Interest pays the exact same ₹ every year on the original Principal. Double the years means double the interest.',
    quickSteps: [
      'SI = (P × R × T) / 100.',
      'Amount = Principal + SI.',
      'Doubling money at R% takes T = 100 / R years.',
    ],
    easyExamples: [
      {
        title: '2-Year SI',
        question: 'Find SI on ₹1,000 at 10% p.a. for 2 years.',
        steps: ['10% of 1,000 = ₹100 per year.', 'For 2 years = ₹200.'],
        answer: '₹200',
      },
      {
        title: 'Years to Double',
        question: 'In how many years does money double at 20% Simple Interest?',
        steps: ['To double, SI must equal 100% of Principal.', '100% ÷ 20%/yr = 5 years.'],
        answer: '5 years',
      },
      {
        title: 'Find Rate',
        question: '₹500 earns ₹150 SI in 3 years. Rate % per annum?',
        steps: ['Yearly SI = ₹150 ÷ 3 = ₹50.', 'Rate = (50 / 500) × 100 = 10%.'],
        answer: '10%',
      },
    ],
  },
  'sici-type-2': {
    plainEnglish:
      'Compound Interest pays "interest on your previous interest"—like a snowball rolling downhill! For 2 years, CI just adds an extra (R% of Year-1 Interest) on top of SI.',
    quickSteps: [
      'Year 1: CI = SI.',
      'Year 2 CI − SI Difference = P(R/100)² (just interest on Year-1 interest!).',
      'Half-yearly: Halve the Rate, Double the Time periods.',
    ],
    easyExamples: [
      {
        title: '2-Year CI Snowball',
        question: 'Find CI on ₹1,000 at 10% p.a. for 2 years.',
        steps: ['Year 1 interest = ₹100.', 'Year 2 = ₹100 + 10% of ₹100 (₹10) = ₹110 ⇒ Total = ₹210.'],
        answer: '₹210',
      },
      {
        title: 'CI vs SI Difference',
        question: 'Find CI − SI on ₹1,000 at 10% for 2 years.',
        steps: ['Difference = 10% of Year-1 interest (₹100).', 'Or P(R/100)² = 1000 × 0.01 = ₹10.'],
        answer: '₹10',
      },
      {
        title: 'Half-Yearly Rule',
        question: '₹1,000 at 20% p.a. compounded half-yearly for 1 year?',
        steps: ['Rate becomes 10% per 6 months for 2 periods.', '1000 → 1100 → ₹1,210 (CI = ₹210).'],
        answer: '₹210',
      },
    ],
  },
  'sici-type-3': {
    plainEnglish:
      'With Compound Interest, money multiplies by the SAME factor in equal blocks of years (e.g., if it doubles in 4 years, it doubles again in the next 4 years!). In equal installments, each payment clears discounted principal.',
    quickSteps: [
      'If money becomes k× in t years under CI, it becomes k²× in 2t years.',
      'Equal installment of X after 1 & 2 yrs: P = X/(1+r) + X/(1+r)².',
    ],
    easyExamples: [
      {
        title: 'CI Doubling Clock',
        question: 'A sum doubles in 5 years under CI. In how many years does it become 4×?',
        steps: ['4× is 2² (two doublings).', 'Time = 5 + 5 = 10 years.'],
        answer: '10 years',
      },
      {
        title: '8x Rule',
        question: 'Money doubles in 3 years under CI. Years to reach 8×?',
        steps: ['8 = 2³ (three doublings).', '3 × 3 = 9 years.'],
        answer: '9 years',
      },
      {
        title: '2-Year Installment Check',
        question: 'At 10% CI, present value of ₹121 due in 2 years?',
        steps: ['Multiplier is 1.1² = 1.21.', 'Present value = 121 / 1.21 = ₹100.'],
        answer: '₹100',
      },
    ],
  },
  'avg-type-1': {
    plainEnglish:
      'Think of Average as "fair share" (Robin Hood rule): take from the rich and give to the poor until everyone has the same amount! Adding a new person higher than the average pulls everyone up.',
    quickSteps: [
      'Sum = Average × Count.',
      'For consecutive numbers (AP), Average = Exact Middle Term = (First + Last) / 2.',
      'Replacement: New Value = Old Value + Count × (Change in Avg).',
    ],
    easyExamples: [
      {
        title: 'Exact Middle Trick',
        question: 'Find the average of 10, 12, 14, 16, 18.',
        steps: ['Equally spaced numbers → pick the middle one!', 'Or (10 + 18)/2 = 14.'],
        answer: '14',
      },
      {
        title: 'Newcomer Joins',
        question: 'Avg weight of 4 kids is 30 kg. Teacher joins and avg becomes 35 kg. Teacher’s weight?',
        steps: ['Everyone’s share rises by +5 kg for 5 people = +25 kg.', 'Teacher = 30 + 25 = 55 kg.'],
        answer: '55 kg',
      },
      {
        title: 'Swap Member',
        question: 'Avg of 5 players rises by 2 yrs when a 20-yr-old is replaced. New player’s age?',
        steps: ['Total age increased by 5 × 2 = +10 yrs.', 'New player = 20 + 10 = 30 yrs.'],
        answer: '30 yrs',
      },
    ],
  },
  'avg-type-2': {
    plainEnglish:
      'Age gaps NEVER change! If your sister is 4 years older than you today, she will still be 4 years older 20 years from now. Write ratios from today as simple "2x, 3x" and shift years forward or backward.',
    quickSteps: [
      'Age difference between two people stays constant forever.',
      'Check if ratio parts step cleanly (e.g. 2:3 → 3:4 after +5 yrs means 1 part = 5 yrs!).',
    ],
    easyExamples: [
      {
        title: 'Clean Ratio Step',
        question: 'Ages of A and B are in ratio 2:3. After 5 years, ratio is 3:4. Find A’s age.',
        steps: ['Both parts stepped up by +1 (2→3 and 3→4) in 5 yrs.', '1 part = 5 ⇒ A = 2 × 5 = 10 yrs.'],
        answer: '10 yrs',
      },
      {
        title: 'Sum & Difference',
        question: 'Sum of A and B is 40; A is 10 yrs older than B. Find B.',
        steps: ['Take away the 10 extra: 40 − 10 = 30.', 'Split equally: 30 ÷ 2 = 15 (A = 25, B = 15).'],
        answer: '15 yrs',
      },
      {
        title: 'Sum After N Years',
        question: 'Avg age of 2 friends is 20 today. Sum of their ages 5 years from now?',
        steps: ['Current sum = 2 × 20 = 40.', 'Each gains 5 yrs (+10 total) → 50.'],
        answer: '50 yrs',
      },
    ],
  },
  'avg-type-3': {
    plainEnglish:
      'To blend two group averages (say Section A avg 70 and Section B avg 90), weight each average by how many students are in that group.',
    quickSteps: [
      'Weighted Avg = (n₁A₁ + n₂A₂) / (n₁ + n₂).',
      'Always sits between the two group averages, closer to the bigger group.',
    ],
    easyExamples: [
      {
        title: 'Weighted Class Avg',
        question: '10 boys avg 60 marks; 20 girls avg 90 marks. Combined avg?',
        steps: ['Total = 10×60 + 20×90 = 600 + 1800 = 2400.', '2400 ÷ 30 students = 80.'],
        answer: '80',
      },
      {
        title: 'Equal Groups',
        question: '5 apples avg ₹10, 5 oranges avg ₹20. Overall avg price?',
        steps: ['Counts are equal (5 & 5), so simple midpoint!', '(10 + 20) / 2 = ₹15.'],
        answer: '₹15',
      },
      {
        title: 'Missing Group',
        question: '20 students avg 50. First 10 avg 40. Remaining 10 avg?',
        steps: ['Midpoint of 40 and x is 50 ⇒ x = 60.', 'Check: (40 + 60)/2 = 50.'],
        answer: '60',
      },
    ],
  },
  'ns-type-1': {
    plainEnglish:
      'Divisibility rules let you check huge numbers in 2 seconds by looking only at the last few digits (for 2, 4, 8, 5) or the sum of digits (for 3, 9).',
    quickSteps: [
      'Last 1 digit ÷ 2 | Last 2 digits ÷ 4 | Last 3 digits ÷ 8.',
      'Digit sum ÷ 3 or ÷ 9 → whole number divisible by 3 or 9.',
      'For 11: |(Sum of odd positions) − (Sum of even positions)| = 0 or 11.',
    ],
    easyExamples: [
      {
        title: 'Check ÷ 9 Quickly',
        question: 'Is 4,572 divisible by 9?',
        steps: ['Add digits: 4 + 5 + 7 + 2 = 18.', '18 is divisible by 9 ⇒ YES!'],
        answer: 'Yes (remainder 0)',
      },
      {
        title: 'Find Missing Digit for 3',
        question: 'If 2_4 is divisible by 3, what smallest digit replaces _?',
        steps: ['2 + _ + 4 = 6 + _.', '6 is already a multiple of 3 ⇒ smallest digit = 0.'],
        answer: '0',
      },
      {
        title: 'Remainder Shift',
        question: 'A number leaves remainder 5 when divided by 12. Remainder when divided by 4?',
        steps: ['Since 4 divides 12 cleanly, just divide the old remainder by 4!', '5 ÷ 4 leaves remainder 1.'],
        answer: '1',
      },
    ],
  },
  'ns-type-2': {
    plainEnglish:
      'When you multiply a number by itself many times (like 7²⁵), the last digit repeats in a tiny loop of length 4! Just divide the power by 4 and keep the remainder.',
    quickSteps: [
      '0, 1, 5, 6 ALWAYS keep the same last digit for any power ≥ 1.',
      'For 2, 3, 7, 8: divide power by 4; if remainder = 0, use power 4.',
      'Trailing zeros in n! come from counting pairs of 5s: ⌊n/5⌋ + ⌊n/25⌋.',
    ],
    easyExamples: [
      {
        title: 'Always-Same Digits',
        question: 'What is the unit digit of 125⁹⁹ + 31⁶⁰?',
        steps: ['5 raised to anything ends in 5; 1 raised to anything ends in 1.', '5 + 1 = 6.'],
        answer: '6',
      },
      {
        title: 'Power Mod 4 Cycle',
        question: 'Find the unit digit of 2¹³.',
        steps: ['13 ÷ 4 leaves remainder 1.', 'Use 2¹ = 2.'],
        answer: '2',
      },
      {
        title: 'Trailing Zeros in Factorial',
        question: 'How many zeros at the end of 25!?',
        steps: ['Divide 25 by 5 repeatedly: ⌊25/5⌋ = 5; ⌊25/25⌋ = 1.', 'Total = 5 + 1 = 6 zeros.'],
        answer: '6',
      },
    ],
  },
  'ns-type-3': {
    plainEnglish:
      'HCF is the biggest number that divides both numbers; LCM is the smallest number both divide into. Remember one golden rule: First × Second = HCF × LCM.',
    quickSteps: [
      'Product of 2 numbers = HCF × LCM.',
      'Fraction HCF = HCF(tops) / LCM(bottoms); Fraction LCM = LCM(tops) / HCF(bottoms).',
    ],
    easyExamples: [
      {
        title: 'Find Other Number',
        question: 'HCF = 4, LCM = 24, One number = 12. Other number?',
        steps: ['12 × Other = 4 × 24 = 96.', 'Other = 96 ÷ 12 = 8.'],
        answer: '8',
      },
      {
        title: 'Traffic Lights Meet',
        question: 'Two bells ring every 4s and 6s. After how many seconds do they ring together?',
        steps: ['Find LCM(4, 6).', 'Multiples of 6: 6, 12 (4 divides 12!) ⇒ 12 seconds.'],
        answer: '12 s',
      },
      {
        title: 'Co-Prime Check',
        question: 'What is the HCF of any two consecutive integers (like 14 and 15)?',
        steps: ['No number > 1 can divide two neighbors.', 'HCF is always 1.'],
        answer: '1',
      },
    ],
  },
  'alg-type-1': {
    plainEnglish:
      'Think of (a+b)² and (a−b)² as reusable puzzle shortcuts—especially when you see x + 1/x = k, because x × (1/x) cancels to 1 cleanly!',
    quickSteps: [
      'If x + 1/x = k ⇒ x² + 1/x² = k² − 2.',
      'If x + 1/x = k ⇒ x³ + 1/x³ = k³ − 3k.',
      'a² − b² = (a − b)(a + b).',
    ],
    easyExamples: [
      {
        title: 'Square Reciprocal Shortcut',
        question: 'If x + 1/x = 4, find x² + 1/x².',
        steps: ['Use k² − 2: 4² − 2.', '16 − 2 = 14.'],
        answer: '14',
      },
      {
        title: 'Cube Reciprocal Shortcut',
        question: 'If x + 1/x = 3, find x³ + 1/x³.',
        steps: ['Use k³ − 3k: 3³ − 3(3).', '27 − 9 = 18.'],
        answer: '18',
      },
      {
        title: 'Difference of Squares',
        question: 'Evaluate 102² − 98² mentally.',
        steps: ['(102 − 98)(102 + 98) = 4 × 200.', '= 800.'],
        answer: '800',
      },
    ],
  },
  'alg-type-2': {
    plainEnglish:
      'For ax² + bx + c = 0, you rarely need the big formula! Sum of roots = −b/a and Product = c/a. Check the discriminant b² − 4ac to know if roots are real.',
    quickSteps: [
      'Sum of roots α + β = −b/a; Product αβ = c/a.',
      'b² − 4ac > 0 ⇒ 2 distinct real roots; = 0 ⇒ equal roots.',
    ],
    easyExamples: [
      {
        title: 'Sum & Product of Roots',
        question: 'For x² − 5x + 6 = 0, find sum and product of roots.',
        steps: ['Sum = −(−5)/1 = 5.', 'Product = 6/1 = 6 (roots are 2 & 3).'],
        answer: 'Sum = 5, Product = 6',
      },
      {
        title: 'Equal Roots Condition',
        question: 'Find positive k if x² − kx + 9 = 0 has equal roots.',
        steps: ['b² − 4ac = 0 ⇒ k² − 4(1)(9) = 0.', 'k² = 36 ⇒ k = 6.'],
        answer: '6',
      },
      {
        title: '2-Line System',
        question: 'If 2x + y = 10 and x + y = 6, find x.',
        steps: ['Subtract the two equations: (2x+y) − (x+y) = 10 − 6.', 'x = 4 (and y = 2).'],
        answer: 'x = 4',
      },
    ],
  },
  'alg-type-3': {
    plainEnglish:
      'For any equation like f(x) divided by (x − a), the remainder is literally just plugging in x = a! For inequalities like |x − 3| < 5, just trap (x − 3) between −5 and +5.',
    quickSteps: [
      'Remainder Theorem: divide by (x − a) ⇒ plug x = a.',
      '|x − c| < d means c − d < x < c + d.',
    ],
    easyExamples: [
      {
        title: '1-Second Remainder',
        question: 'Find remainder when x² + 3x + 1 is divided by (x − 1).',
        steps: ['Set x − 1 = 0 ⇒ x = 1.', 'Plug in x = 1: 1² + 3(1) + 1 = 5.'],
        answer: '5',
      },
      {
        title: 'Modulus Interval',
        question: 'Solve |x − 2| ≤ 3.',
        steps: ['−3 ≤ x − 2 ≤ 3.', 'Add 2 everywhere ⇒ −1 ≤ x ≤ 5.'],
        answer: '−1 ≤ x ≤ 5',
      },
      {
        title: 'Integer Solutions Count',
        question: 'How many integers satisfy 1 < x ≤ 5?',
        steps: ['Integers > 1 and ≤ 5: 2, 3, 4, 5.', 'Count = 4 integers.'],
        answer: '4',
      },
    ],
  },
  'geo-type-1': {
    plainEnglish:
      'In a triangle, all three inner angles ALWAYS add up to 180°. The exterior angle is simply the sum of the two opposite inside angles! Watch out for famous Pythagorean triples like (3,4,5) and (5,12,13).',
    quickSteps: [
      'Triangle angle sum = 180°; Straight line = 180°.',
      'Similar triangles: Side ratio a:b ⇒ Area ratio a²:b².',
      'Memorize triples: (3,4,5), (5,12,13), (8,15,17).',
    ],
    easyExamples: [
      {
        title: 'Exterior Angle Shortcut',
        question: 'Two interior opposite angles are 40° and 65°. Find the exterior angle.',
        steps: ['Exterior angle = sum of opposite interior angles.', '40° + 65° = 105°.'],
        answer: '105°',
      },
      {
        title: '3-4-5 Triple',
        question: 'Right triangle has legs 6 cm and 8 cm. Hypotenuse?',
        steps: ['6 and 8 are double of (3, 4).', 'Hypotenuse = double of 5 = 10 cm.'],
        answer: '10 cm',
      },
      {
        title: 'Area Scaling',
        question: 'Two similar triangles have sides in ratio 2 : 3. Area ratio?',
        steps: ['Square both side numbers: 2² : 3².', '= 4 : 9.'],
        answer: '4 : 9',
      },
    ],
  },
  'geo-type-2': {
    plainEnglish:
      'In any circle, the angle at the center is ALWAYS double the angle on the edge looking at the same arc. Opposite angles in a cyclic quadrilateral (4 corners on a circle) always sum to 180°.',
    quickSteps: [
      'Center angle = 2 × Inscribed angle on the same arc.',
      'Angle in a semicircle is ALWAYS 90°.',
      'Tangent is always 90° perpendicular to the radius at contact point.',
    ],
    easyExamples: [
      {
        title: 'Center vs Edge Angle',
        question: 'Angle at circumference on chord AB is 35°. Angle at center?',
        steps: ['Center angle = 2 × circumference angle.', '2 × 35° = 70°.'],
        answer: '70°',
      },
      {
        title: 'Cyclic Opposite Angles',
        question: 'In cyclic quad ABCD, ∠A = 70°. Find opposite ∠C.',
        steps: ['Opposite angles add to 180°.', '180° − 70° = 110°.'],
        answer: '110°',
      },
      {
        title: 'Two Equal Tangents',
        question: 'Tangent PA from external point P is 9 cm. Length of other tangent PB?',
        steps: ['Tangents from the same external point are always equal.', 'PB = 9 cm.'],
        answer: '9 cm',
      },
    ],
  },
  'geo-type-3': {
    plainEnglish:
      'No matter how many sides a polygon has, walking all the way around its outside turns exactly 360°! Divide 360° by the number of sides to get each exterior angle instantly.',
    quickSteps: [
      'Each Exterior Angle = 360° / n.',
      'Interior Angle = 180° − Exterior Angle.',
      'Number of diagonals = n(n − 3) / 2.',
    ],
    easyExamples: [
      {
        title: 'Hexagon Angles',
        question: 'Find each exterior angle of a regular 6-sided hexagon.',
        steps: ['360° ÷ 6 = 60°.', 'Interior angle = 180° − 60° = 120°.'],
        answer: '60° exterior (120° interior)',
      },
      {
        title: 'Diagonals of Pentagon',
        question: 'How many diagonals does a 5-sided pentagon have?',
        steps: ['n(n − 3)/2 = 5(5 − 3)/2.', '= (5 × 2)/2 = 5 diagonals.'],
        answer: '5',
      },
      {
        title: 'Midpoint of Two Points',
        question: 'Find the midpoint between (2, 4) and (6, 8).',
        steps: ['Average x: (2+6)/2 = 4; Average y: (4+8)/2 = 6.', 'Midpoint = (4, 6).'],
        answer: '(4, 6)',
      },
    ],
  },
  'men-type-1': {
    plainEnglish:
      '2D Area is how much paint fills a flat shape; Perimeter is how much fence wraps around it. Learn Triangle = 1/2×b×h, Circle = πr², and Rhombus = 1/2×d₁×d₂.',
    quickSteps: [
      'Circle: Area = πr², Circumference = 2πr.',
      'Rhombus Area = 1/2 × Diagonal₁ × Diagonal₂.',
      'Equilateral Triangle Area = (√3 / 4) × side².',
    ],
    easyExamples: [
      {
        title: 'Circle Area (r=7)',
        question: 'Find area of a circle of radius 7 cm (use π = 22/7).',
        steps: ['πr² = (22/7) × 7 × 7.', 'One 7 cancels ⇒ 22 × 7 = 154 cm².'],
        answer: '154 cm²',
      },
      {
        title: 'Rhombus Diagonals',
        question: 'Diagonals of a rhombus are 6 cm and 8 cm. Area?',
        steps: ['Area = 1/2 × 6 × 8.', '= 24 cm².'],
        answer: '24 cm²',
      },
      {
        title: 'Square From Diagonal',
        question: 'A square has diagonal 6 cm. Find its area without finding the side!',
        steps: ['Area = diagonal² / 2.', '6² / 2 = 36 / 2 = 18 cm².'],
        answer: '18 cm²',
      },
    ],
  },
  'men-type-2': {
    plainEnglish:
      'Every straight pillar shape (Cube, Cuboid, Cylinder) has Volume = Base Area × Height. A pointy version (Cone or Pyramid) is ALWAYS 1/3 of its matching pillar!',
    quickSteps: [
      'Cylinder = πr²h | Cone = ⅓πr²h (exactly 1/3 of cylinder!).',
      'Sphere Volume = ⁴⁄₃πr³ | Surface Area = 4πr².',
      'When melting/recasting shapes, Total Volume stays identical.',
    ],
    easyExamples: [
      {
        title: 'Cylinder vs Cone',
        question: 'A cylinder has volume 90 cm³. Volume of a cone with the same radius & height?',
        steps: ['Cone is 1/3 of matching cylinder.', '90 ÷ 3 = 30 cm³.'],
        answer: '30 cm³',
      },
      {
        title: 'Cube Diagonal',
        question: 'Side of a cube is 4 cm. Volume and longest diagonal?',
        steps: ['Volume = 4³ = 64 cm³.', 'Space diagonal = side × √3 = 4√3 cm.'],
        answer: '64 cm³, 4√3 cm',
      },
      {
        title: 'Hemisphere Surface',
        question: 'Why is a solid hemisphere’s Total Surface Area 3πr² instead of 2πr²?',
        steps: ['Curved dome = 2πr².', 'Plus flat circular base πr² ⇒ 3πr².'],
        answer: '3πr²',
      },
    ],
  },
  'men-type-3': {
    plainEnglish:
      'Scaling works cleanly: if you double every length of a box or circle, flat Areas become 4× (2²) and 3D Volumes become 8× (2³)!',
    quickSteps: [
      'Length scales by k ⇒ Area scales by k², Volume scales by k³.',
      'For rectangular path/border inside or outside: draw outer box minus inner box.',
    ],
    easyExamples: [
      {
        title: 'Double Radius Effect',
        question: 'If a circle’s radius is doubled, by what % does its area increase?',
        steps: ['New area = 2² = 4× original area (400%).', 'Increase = 400% − 100% = +300%.'],
        answer: '300% increase',
      },
      {
        title: 'Cube Edge +10%',
        question: 'Each edge of a cube increases by 10%. Find % increase in volume.',
        steps: ['1.1³ = 1.331.', 'Increase = +33.1%.'],
        answer: '33.1%',
      },
      {
        title: 'Border Around Garden',
        question: 'A 10m × 6m lawn has a 1m wide path around it outside. Area of path?',
        steps: ['Outer box = 12m × 8m = 96 m².', 'Subtract lawn (60 m²) ⇒ 96 − 60 = 36 m².'],
        answer: '36 m²',
      },
    ],
  },
  'pc-type-1': {
    plainEnglish:
      'Think of counting choices as filling blank slots: if you have 3 shirts and 4 pants, you have 3 × 4 = 12 outfits. When rearranging word letters, divide by factorials of repeated letters.',
    quickSteps: [
      'Multiply choices across independent slots ("AND" = ×).',
      'Arranging n distinct items = n!.',
      'To keep k items ALWAYS together, tie them into 1 super-block!',
    ],
    easyExamples: [
      {
        title: 'Outfit Combinations',
        question: '3 shirts and 4 pants. How many outfits?',
        steps: ['Slot 1 (shirt) = 3; Slot 2 (pant) = 4.', '3 × 4 = 12 outfits.'],
        answer: '12',
      },
      {
        title: 'Word Arrangements',
        question: 'In how many ways can letters of "CAT" be arranged?',
        steps: ['3 distinct letters: 3 × 2 × 1.', '3! = 6 ways.'],
        answer: '6',
      },
      {
        title: 'Repeated Letter Rule',
        question: 'How many distinct words from letters of "BEE"?',
        steps: ['3! / 2! (since E repeats twice).', '6 / 2 = 3 ways (BEE, EBE, EEB).'],
        answer: '3',
      },
    ],
  },
  'pc-type-2': {
    plainEnglish:
      'Combinations (nCr) mean ORDER DOES NOT MATTER—like picking 2 friends for a team (Ram + Shyam is the same team as Shyam + Ram). Circular table seating fixes 1 person first, leaving (n−1)!.',
    quickSteps: [
      'nCr = n! / [r!(n − r)!] (order does NOT matter).',
      'Total Handshakes among n people = n(n − 1) / 2.',
      'Circular arrangement of n people = (n − 1)!.',
    ],
    easyExamples: [
      {
        title: 'Team Selection',
        question: 'Pick 2 players out of 5. How many teams?',
        steps: ['5C2 = (5 × 4) / (2 × 1).', '20 / 2 = 10 teams.'],
        answer: '10',
      },
      {
        title: 'Party Handshakes',
        question: '6 people shake hands once with each other. Total handshakes?',
        steps: ['6C2 = (6 × 5) / 2.', '= 15 handshakes.'],
        answer: '15',
      },
      {
        title: 'Round Table Seating',
        question: 'In how many ways can 4 friends sit around a round table?',
        steps: ['Fix 1 friend to stop rotation duplicates.', '(4 − 1)! = 3! = 6 ways.'],
        answer: '6',
      },
    ],
  },
  'pc-type-3': {
    plainEnglish:
      'Probability is just Favorable Cases ÷ Total Possible Cases. Whenever a question says "At least one...", it is 10x easier to calculate 1 − P(None)!',
    quickSteps: [
      'P(Event) = Favorable / Total (always between 0 and 1).',
      'P(At least one) = 1 − P(None).',
      'Two fair dice have 6 × 6 = 36 equally likely pairs.',
    ],
    easyExamples: [
      {
        title: 'Single Die Roll',
        question: 'Roll a fair die. Probability of getting an even number?',
        steps: ['Even faces: {2, 4, 6} = 3 out of 6.', '3 / 6 = 1/2.'],
        answer: '1/2',
      },
      {
        title: 'At Least One Head',
        question: 'Flip 2 coins. Probability of getting at least 1 Head?',
        steps: ['Only "no head" case is TT (1 out of 4).', '1 − 1/4 = 3/4.'],
        answer: '3/4',
      },
      {
        title: 'Bag of Marbles',
        question: 'Bag has 3 Red and 2 Blue balls. Draw 1 ball: P(Red)?',
        steps: ['Total = 5 balls; Red = 3.', '3 / 5.'],
        answer: '3/5',
      },
    ],
  },
  'pls-type-1': {
    plainEnglish:
      'An Arithmetic Progression (AP) simply adds the SAME step each time (like 2, 5, 8, 11...). To reach the 10th term, you only take 9 steps from the 1st term!',
    quickSteps: [
      'nth term = a + (n − 1)d (notice n−1 steps!).',
      'Sum of n terms = (n / 2) × (First + Last).',
    ],
    easyExamples: [
      {
        title: 'Find 10th Term',
        question: 'Find the 10th term of 3, 7, 11, 15, ...',
        steps: ['Start a = 3, step d = +4.', 'Take 9 steps: 3 + 9×4 = 39.'],
        answer: '39',
      },
      {
        title: 'Sum 1 to 10',
        question: 'Sum of 1 + 2 + ... + 10?',
        steps: ['(Count / 2) × (First + Last) = 5 × 11.', '= 55.'],
        answer: '55',
      },
      {
        title: '3-Term AP Property',
        question: 'If 4, x, 10 are in AP, find x.',
        steps: ['Middle term = average of neighbors.', '(4 + 10) / 2 = 7.'],
        answer: '7',
      },
    ],
  },
  'pls-type-2': {
    plainEnglish:
      'A Geometric Progression (GP) multiplies by the SAME factor each step (like 3, 6, 12, 24...). When the factor is smaller than 1 (like halving each step), even an infinite chain stops at a finite sum!',
    quickSteps: [
      'nth term = a × r^(n−1).',
      'Infinite GP sum (|r| < 1): S∞ = a / (1 − r).',
    ],
    easyExamples: [
      {
        title: '5th Term of GP',
        question: 'Find the 5th term of 2, 6, 18, ...',
        steps: ['Multiply by 3 each step (4 steps from 1st).', '2 × 3⁴ = 2 × 81 = 162.'],
        answer: '162',
      },
      {
        title: 'Infinite Halving Sum',
        question: 'Find 1 + 1/2 + 1/4 + 1/8 + ... to infinity.',
        steps: ['a = 1, r = 1/2.', 'S∞ = 1 / (1 − 1/2) = 2.'],
        answer: '2',
      },
      {
        title: 'Geometric Mean',
        question: 'If 2, x, 18 are in GP (positive), find x.',
        steps: ['Middle term = √(First × Last).', '√(2 × 18) = √36 = 6.'],
        answer: '6',
      },
    ],
  },
  'pls-type-3': {
    plainEnglish:
      'Logarithm just asks: "What power do I raise the base to?" For example, log₂(8) asks "2 to what power gives 8?" — Answer: 3! Sets just count overlap between groups.',
    quickSteps: [
      'log_b(b^k) = k.',
      'log(AB) = log A + log B | log(A/B) = log A − log B.',
      'n(A ∪ B) = n(A) + n(B) − n(A ∩ B).',
    ],
    easyExamples: [
      {
        title: 'Read a Log',
        question: 'Evaluate log₂(16) + log₁₀(100).',
        steps: ['2⁴ = 16 ⇒ log₂(16) = 4.', '10² = 100 ⇒ log₁₀(100) = 2 ⇒ 4 + 2 = 6.'],
        answer: '6',
      },
      {
        title: 'Combine Two Logs',
        question: 'Simplify log₁₀(5) + log₁₀(2).',
        steps: ['Plus turns into multiply inside: log₁₀(5 × 2) = log₁₀(10).', '= 1.'],
        answer: '1',
      },
      {
        title: '2-Set Overlap',
        question: 'n(A) = 20, n(B) = 15, n(A ∩ B) = 5. Find n(A ∪ B).',
        steps: ['Add and subtract overlap: 20 + 15 − 5.', '= 30.'],
        answer: '30',
      },
    ],
  },
  'di-type-1': {
    plainEnglish:
      'Tables & Bar Charts look big, but you rarely need to calculate every row! Always scan the question first, round numbers slightly when options are far apart, and check percentages carefully.',
    quickSteps: [
      '% Growth = (New − Old) / Old × 100.',
      'Approximate to nearest clean fraction (e.g., 24.8/99 ≈ 1/4 = 25%).',
    ],
    easyExamples: [
      {
        title: 'Bar Growth %',
        question: 'Sales grew from ₹80 Cr in 2023 to ₹100 Cr in 2024. Growth %?',
        steps: ['Increase = ₹20 Cr on Old base ₹80 Cr.', '20/80 = 1/4 = 25%.'],
        answer: '25%',
      },
      {
        title: 'Quick Share Ratio',
        question: 'Unit A makes 150 items, Unit B makes 200 items. Ratio A : B?',
        steps: ['Divide both by 50.', '150:200 = 3:4.'],
        answer: '3 : 4',
      },
      {
        title: 'Fast Approximation',
        question: 'Approximate 199 / 798 as a percentage.',
        steps: ['Close to 200 / 800 = 1/4.', '≈ 25%.'],
        answer: '≈ 25%',
      },
    ],
  },
  'di-type-2': {
    plainEnglish:
      'A full pie chart circle is 360° AND also 100%! So every 1% of the pie is simply 3.6° (and 10% is 36°). When finding ratios between two slices, you don’t even need the total rupees!',
    quickSteps: [
      '100% = 360° ⇒ 10% = 36° | 25% = 90° | 50% = 180°.',
      'Degrees to % = (Angle / 360) × 100.',
    ],
    easyExamples: [
      {
        title: '% to Degrees',
        question: 'What central angle represents 25% of a pie chart?',
        steps: ['25% = 1/4 of a full 360° circle.', '360° ÷ 4 = 90°.'],
        answer: '90°',
      },
      {
        title: 'Degrees to Value',
        question: 'Total budget is ₹720 Cr. How much is a 60° slice?',
        steps: ['60° / 360° = 1/6 of total.', '₹720 ÷ 6 = ₹120 Cr.'],
        answer: '₹120 Cr',
      },
      {
        title: 'Slice Ratio Without Total',
        question: 'Slice A is 72° and Slice B is 108°. Ratio A : B?',
        steps: ['Divide both angles by 36°.', '72 : 108 = 2 : 3.'],
        answer: '2 : 3',
      },
    ],
  },
  'di-type-3': {
    plainEnglish:
      'Caselet DI hides the table inside a short story paragraph. Your #1 move is to sketch a tiny 2×2 or 3×3 grid on rough paper and fill in every given number before reading the questions.',
    quickSteps: [
      'Draw rows vs columns immediately from the paragraph.',
      'Fill direct numbers first, then subtract from row/column totals.',
    ],
    easyExamples: [
      {
        title: 'Mini 2×2 Grid',
        question: '100 students: 60 boys. 70 play cricket total, including 40 boys. How many girls play cricket?',
        steps: ['Girls total = 100 − 60 = 40.', 'Girls playing cricket = 70 total − 40 boys = 30.'],
        answer: '30',
      },
      {
        title: 'Difference Check',
        question: 'From above, how many girls do NOT play cricket?',
        steps: ['Total girls = 40; 30 play cricket.', '40 − 30 = 10 girls.'],
        answer: '10',
      },
      {
        title: 'Ratio From Grid',
        question: 'Boys playing cricket (40) vs Girls playing cricket (30). Ratio?',
        steps: ['40 : 30.', '= 4 : 3.'],
        answer: '4 : 3',
      },
    ],
  },
};
