"use strict";
/* REVISIONES Y REFUERZOS — para agregar una revisión, copia un bloque,
   usa un "id" nuevo e indica el año en "anio". */
const REVISIONES = [
  {
    "id": "6.1",
    "title": "Revision 6A",
    "date": "2026-12-12",
    "questions": [
      {
        "id": "6.1-1",
        "text": "Question 1"
      },
      {
        "id": "6.1-2",
        "text": "Question 2"
      },
      {
        "id": "6.1-3",
        "text": "Question 3"
      },
      {
        "id": "6.1-4",
        "text": "Question 4"
      },
      {
        "id": "6.1-5",
        "text": "Question 5"
      },
      {
        "id": "6.1-6",
        "text": "Question 6"
      },
      {
        "id": "6.1-7",
        "text": "Question 7"
      },
      {
        "id": "6.1-8",
        "text": "Question 8"
      },
      {
        "id": "6.1-9",
        "text": "Question 9"
      },
      {
        "id": "6.1-10",
        "text": "Question 10"
      },
      {
        "id": "6.1-11",
        "text": "Question 11"
      },
      {
        "id": "6.1-12",
        "text": "Question 12"
      },
      {
        "id": "6.1-13",
        "text": "Question 13"
      },
      {
        "id": "6.1-14",
        "text": "Question 14"
      },
      {
        "id": "6.1-15",
        "text": "Question 15"
      },
      {
        "id": "6.1-16",
        "text": "Question 16"
      },
      {
        "id": "6.1-17",
        "text": "Question 17"
      },
      {
        "id": "6.1-18",
        "text": "Question 18"
      },
      {
        "id": "6.1-19",
        "text": "Question 19"
      },
      {
        "id": "6.1-20",
        "text": "Question 20"
      }
    ],
    "anio": "4"
  },
  {
    "id": "6.2",
    "title": "Revision 6B",
    "date": "2026-12-12",
    "questions": [
      {
        "id": "6.2-1",
        "text": "Question 1"
      },
      {
        "id": "6.2-2",
        "text": "Question 2"
      },
      {
        "id": "6.2-3",
        "text": "Question 3"
      },
      {
        "id": "6.2-4",
        "text": "Question 4"
      },
      {
        "id": "6.2-5",
        "text": "Question 5"
      },
      {
        "id": "6.2-6",
        "text": "Question 6"
      },
      {
        "id": "6.2-7",
        "text": "Question 7"
      },
      {
        "id": "6.2-8",
        "text": "Question 8"
      },
      {
        "id": "6.2-9",
        "text": "Question 9"
      },
      {
        "id": "6.2-10",
        "text": "Question 10"
      },
      {
        "id": "6.2-11",
        "text": "Question 11"
      },
      {
        "id": "6.2-12",
        "text": "Question 12"
      },
      {
        "id": "6.2-13",
        "text": "Question 13"
      },
      {
        "id": "6.2-14",
        "text": "Question 14"
      },
      {
        "id": "6.2-15",
        "text": "Question 15"
      },
      {
        "id": "6.2-16",
        "text": "Question 16"
      },
      {
        "id": "6.2-17",
        "text": "Question 17"
      },
      {
        "id": "6.2-18",
        "text": "Question 18"
      },
      {
        "id": "6.2-19",
        "text": "Question 19"
      },
      {
        "id": "6.2-20",
        "text": "Question 20"
      }
    ],
    "anio": "4"
  },
  {
    "id": "6.3",
    "title": "Revision 6C",
    "date": "2026-12-12",
    "questions": [
      {
        "id": "6.3-1",
        "text": "Question 1"
      },
      {
        "id": "6.3-2",
        "text": "Question 2"
      },
      {
        "id": "6.3-3",
        "text": "Question 3"
      },
      {
        "id": "6.3-4",
        "text": "Question 4"
      },
      {
        "id": "6.3-5",
        "text": "Question 5"
      },
      {
        "id": "6.3-6",
        "text": "Question 6"
      },
      {
        "id": "6.3-7",
        "text": "Question 7"
      },
      {
        "id": "6.3-8",
        "text": "Question 8"
      },
      {
        "id": "6.3-9",
        "text": "Question 9"
      },
      {
        "id": "6.3-10",
        "text": "Question 10"
      },
      {
        "id": "6.3-11",
        "text": "Question 11"
      },
      {
        "id": "6.3-12",
        "text": "Question 12"
      },
      {
        "id": "6.3-13",
        "text": "Question 13"
      },
      {
        "id": "6.3-14",
        "text": "Question 14"
      },
      {
        "id": "6.3-15",
        "text": "Question 15"
      },
      {
        "id": "6.3-16",
        "text": "Question 16"
      },
      {
        "id": "6.3-17",
        "text": "Question 17"
      },
      {
        "id": "6.3-18",
        "text": "Question 18"
      },
      {
        "id": "6.3-19",
        "text": "Question 19"
      },
      {
        "id": "6.3-20",
        "text": "Question 20"
      }
    ],
    "anio": "4"
  },
  {
    "id": "6.4",
    "title": "Revision 6D",
    "date": "2026-12-16",
    "questions": [
      {
        "id": "6.4-1",
        "text": "Integer and prime values within bounds"
      },
      {
        "id": "6.4-2",
        "text": "Solve and graph linear and compound inequalities"
      },
      {
        "id": "6.4-3",
        "text": "Solve pairs of simultaneous equations"
      },
      {
        "id": "6.4-4",
        "text": "Solve quadratic equations"
      },
      {
        "id": "6.4-5",
        "text": "Solve quadratic and fractional equations"
      },
      {
        "id": "6.4-6",
        "text": "Find a quadratic equation parameter and its other root"
      },
      {
        "id": "6.4-7",
        "text": "Find perimeter and area bounds from rounded dimensions"
      },
      {
        "id": "6.4-8",
        "text": "Solve integer and compound inequalities"
      },
      {
        "id": "6.4-9",
        "text": "Find greatest and smallest values from variable bounds"
      },
      {
        "id": "6.4-10",
        "text": "Use a quadratic model for a ball's height"
      },
      {
        "id": "6.4-11",
        "text": "Find extrema of expressions from variable bounds"
      },
      {
        "id": "6.4-12",
        "text": "Use an inequality to find a maximum quiz score count"
      },
      {
        "id": "6.4-13",
        "text": "Use Pythagoras' theorem with rectangle dimensions"
      },
      {
        "id": "6.4-14",
        "text": "Form and solve a quadratic equation from page dimensions"
      },
      {
        "id": "6.4-15",
        "text": "Solve a distance, speed and time problem"
      },
      {
        "id": "6.4-16",
        "text": "Find a two-digit number using simultaneous equations"
      },
      {
        "id": "6.4-17",
        "text": "Form and solve an equation for a train's speeds"
      },
      {
        "id": "6.4-18",
        "text": "Find a fraction after numerator and denominator changes"
      },
      {
        "id": "6.4-19",
        "text": "Form and solve a quadratic equation about apple sales"
      },
      {
        "id": "6.4-20",
        "text": "Form and solve a work-rate equation for two pipes"
      }
    ],
    "anio": "4"
  }
];

/* Ejercicios de refuerzo por pregunta: fácil y desafiante. */
const REFUERZOS = {
    "6.1-1": {
      easy: "Calculate 68.1 / (37 − 4.5) with a calculator. Give the result to 1 decimal place.",
      challenge: "Calculate 68.1 / (37 − 4.592). State the full calculator display and round correctly to 1 decimal place."
    },
    "6.1-2": {
      easy: "A length is 20 cm, correct to the nearest centimetre. Find its least possible value.",
      challenge: "A mass is 121 g and a volume is 14 cm³, both correct to the nearest unit. Find the greatest possible mass per cubic centimetre."
    },
    "6.1-3": {
      easy: "In a right-angled triangle, BC = 10 m and angle C = 45°. Find AB.",
      challenge: "For a right-angled triangle with BC = 20 m and angle C = 79°, calculate AB to a reasonable degree of accuracy."
    },
    "6.1-4": {
      easy: "Find the difference between 19.4 °C and −89.2 °C.",
      challenge: "Find the difference and the midpoint between −89.2 °C and 19.4 °C."
    },
    "6.1-5": {
      easy: "A person spends half their allowance and has $20 left. What was the allowance?",
      challenge: "After spending 2/3 on food and 1/4 of the remainder on transport, $27 remains. Find the original allowance."
    },
    "6.1-6": {
      easy: "Write 72 as a product of prime factors.",
      challenge: "A number has exactly 12 factors and factors include 4 and 15. Determine the number."
    },
    "6.1-7": {
      easy: "Find the prime factors of 525.",
      challenge: "Find two possible values of x between 15 and 100 such that LCM(15, x, 35) = 525."
    },
    "6.1-8": {
      easy: "Find the square root of 2⁴ × 3².",
      challenge: "Using a = 2⁴ × 3⁶, b = 2² × 3 × 5 and c = 2 × 3³ × 5 × 7, find √a, the LCM and the HCF."
    },
    "6.1-9": {
      easy: "Find the next time two alarms ring together if they repeat every 3 and 4 hours.",
      challenge: "Pills repeat every 3, 4 and 6 hours. Starting at 0900, find the next common time."
    },
    "6.1-10": {
      easy: "Round 402 students and $70.35 to 2 significant figures and estimate the total.",
      challenge: "Estimate 402 × $70.35 using 2 significant figures, then calculate 680 × 2.5 MB in gigabytes."
    },
    "6.1-11": {
      easy: "A price is reduced by 20%; a sale price is $80. Find the original price.",
      challenge: "After a 22.5% reduction, the price is $139.50. Find the original price and 7% GST on that price."
    },
    "6.1-12": {
      easy: "Write 985 million in standard form.",
      challenge: "Write $985 billion in standard form, then decrease it by 0.5% and round to 2 significant figures."
    },
    "6.1-13": {
      easy: "Convert 20 picometres to metres using 1 pm = 10⁻¹² m.",
      challenge: "Convert a 50-picometre atomic radius to metres and write the result in standard form."
    },
    "6.1-14": {
      easy: "Given P = 7 × 10³ and Q = 2 × 10², find P − Q.",
      challenge: "Given P = 7.8 × 10⁵ and Q = 3.9 × 10³, find 2P − Q, 0.3(P + 4Q), P/Q and (2PQ)⁻¹/³."
    },
    "6.1-15": {
      easy: "Simplify 11⁴ ÷ 11² and write 1/11³ as a power of 11.",
      challenge: "Express 11⁷ ÷ 11⁻¹, 1/121³ and ⁵√11 as powers of 11."
    },
    "6.1-16": {
      easy: "Simplify 2³ × 2⁴ and write 1 ÷ 2⁻³.",
      challenge: "Solve the three base-and-index problems and simplify 10ⁿ = (10⁵ × 10)/(10²)³."
    },
    "6.1-17": {
      easy: "Convert 1 m³ to cm³.",
      challenge: "Convert 4 200 000 m³ to cm³ in standard form and express 12.8 million m³ as a percentage."
    },
    "6.1-18": {
      easy: "Convert 238 million to standard form.",
      challenge: "Use the country table to compare populations and calculate mobile phones per person in Indonesia."
    },
    "6.1-19": {
      easy: "A length increases by 20% and its width decreases by 20%. Find the change in area.",
      challenge: "Find the percentage decrease in rice consumption needed to offset a 25% price increase."
    },
    "6.1-20": {
      easy: "Calculate 5% of $200 000.",
      challenge: "Compare both agency commissions for a $2.8 million sale and decide which agency to engage."
    },
    "6.4-1": {
      easy: "If −3 ≤ x ≤ 5, find the smallest and largest integer values of x.",
      challenge: "If −20 ≤ n ≤ 50, find the largest prime number that n can be."
    },
    "6.4-2": {
      easy: "Solve 3x − 4 ≤ 8, then show the solution on a number line.",
      challenge: "Solve the compound inequality: 2/5 is less than 3x − 1, which is less than 17/2. Illustrate the solution on a number line."
    },
    "6.4-3": {
      easy: "Solve x + y = 7 and x − y = 1.",
      challenge: "Solve 2a − 3b = 7 and 5a + 4b = 1."
    },
    "6.4-4": {
      easy: "Solve x² + x − 6 = 0 by factorising.",
      challenge: "Solve 5x² − 4x − 3 = 0, giving answers to 3 significant figures."
    },
    "6.4-5": {
      easy: "Solve (x − 2)(x + 5) = 0 and 4/x = 2.",
      challenge: "Solve 3/(x − 2) = 1 + 2/x, stating any excluded values."
    },
    "6.4-6": {
      easy: "One root of x² + kx − 12 = 0 is 3. Find k and the other root.",
      challenge: "One root of 3x² + px − 8 = 0 is −2. Find p and the other root."
    },
    "6.4-7": {
      easy: "A rectangle's sides are 8 cm and 5 cm, each correct to the nearest cm. Find the least possible perimeter.",
      challenge: "A rectangle's sides are 12 cm and 7 cm, each correct to the nearest cm. Find the greatest possible area."
    },
    "6.4-8": {
      easy: "Find the integer values of n for which 2 is less than 11 − 3n, which is less than 10.",
      challenge: "Solve the compound inequality: 1/3 is less than 2x − 1, which is less than (7 + 2x)/5. Show the solution on a number line."
    },
    "6.4-9": {
      easy: "If 1 ≤ x ≤ 4 and 2 ≤ y ≤ 6, find the greatest value of x − y.",
      challenge: "If −2 ≤ x ≤ 5 and −3 ≤ y ≤ 4, find the least value of (x + y)(x − y)."
    },
    "6.4-10": {
      easy: "A ball's height is h = 20 + 4t − t². Find when it is 20 m high.",
      challenge: "A ball's height is h = 45 + 9t − 3t². Find when it reaches the ground and reject any impossible time."
    },
    "6.4-11": {
      easy: "If 2 ≤ x ≤ 5 and 1 ≤ y ≤ 4, find the greatest value of x + y.",
      challenge: "If 1 ≤ x ≤ 6 and −2 ≤ y ≤ 5, find the least value of xy and greatest value of y/x."
    },
    "6.4-12": {
      easy: "A quiz awards 2 points for each correct answer and deducts 1 for each wrong answer. Of 10 answered questions, the score is at most 8. Find the greatest possible number correct.",
      challenge: "A quiz has 30 questions. A correct answer earns 3 points and a wrong answer loses 2. A student answers 24 questions and scores at most 35. Find the greatest possible number correct."
    },
    "6.4-13": {
      easy: "A rectangle is 6 cm long and 8 cm wide. Find its diagonal.",
      challenge: "A rectangle's diagonal is 5 cm longer than its length and 3 cm longer than its width. Find the diagonal."
    },
    "6.4-14": {
      easy: "A rectangle's length is 2 cm more than its width and its area is 48 cm². Find its length.",
      challenge: "A rectangle's length is 4.2 cm more than its width and its area is 150 cm². Find its length to 2 decimal places."
    },
    "6.4-15": {
      easy: "A 600 m route has two sections. A runner covers them at 3 m/s and 4 m/s in 170 seconds. Find each section's length.",
      challenge: "A 3 km route takes 11 minutes. A runner's speeds on its two sections are 5 m/s and 6 m/s. Find both section lengths."
    },
    "6.4-16": {
      easy: "A two-digit number has digit sum 9. Reversing its digits gives a number 27 less. Find the original number.",
      challenge: "A two-digit number has digit sum 12. Reversing its digits gives a number 36 less. Find the original number."
    },
    "6.4-17": {
      easy: "A 120 km journey takes x hours at speed v. Write the time for the return at v + 10 km/h.",
      challenge: "A train travels 180 km each way. Its return speed is 8 km/h faster and the return takes 1 hour less. Form and solve an equation for its outward speed."
    },
    "6.4-18": {
      easy: "The numerator is 2 less than the denominator. Increasing both by 2 gives 3/5. Find the original fraction.",
      challenge: "The numerator is 3 less than the denominator. Increasing both by 4 increases the fraction by 1/6. Find the original fraction."
    },
    "6.4-19": {
      easy: "A seller buys x oranges for $24 and earns $0.10 profit on each. Selling all but 10 earns $26. Form an equation and find x.",
      challenge: "A seller buys x pears for $45 and earns $0.15 profit on each. Selling all but 15 earns $48. Form and solve a quadratic equation."
    },
    "6.4-20": {
      easy: "Two identical pipes fill a tank in 30 minutes. Find how long one pipe takes by itself.",
      challenge: "Pipe A fills a tank in x minutes and Pipe B takes 20 minutes longer. Together they fill it in 30 minutes. Form and solve an equation, rejecting any impossible answer."
    }
  };

const HABILIDADES = {
      "6.1-1": "calculator-display",
      "6.1-2": "bounds-and-rounding",
      "6.1-3": "trigonometry-right-triangle",
      "6.1-4": "temperature-difference",
      "6.1-5": "fractions-of-remainders",
      "6.1-6": "prime-factors",
      "6.1-7": "lcm-and-perfect-square",
      "6.1-8": "prime-factor-index-laws",
      "6.1-9": "least-common-multiple",
      "6.1-10": "estimation-and-units",
      "6.1-11": "percentage-reduction-and-gst",
      "6.1-12": "standard-form",
      "6.1-13": "unit-conversion",
      "6.1-14": "standard-form-calculations",
      "6.1-15": "index-laws",
      "6.1-16": "exponential-equations",
      "6.1-17": "capacity-and-percentage",
      "6.1-18": "table-and-average",
      "6.1-19": "percentage-change",
      "6.1-20": "commission-comparison",
      "6.4-1": "integer-and-prime-bounds",
      "6.4-2": "linear-inequalities",
      "6.4-3": "simultaneous-equations",
      "6.4-4": "quadratic-equations",
      "6.4-5": "quadratic-and-fractional-equations",
      "6.4-6": "quadratic-roots-and-coefficients",
      "6.4-7": "bounds-and-measurement",
      "6.4-8": "compound-inequalities",
      "6.4-9": "extrema-from-bounds",
      "6.4-10": "quadratic-motion-models",
      "6.4-11": "extrema-of-expressions",
      "6.4-12": "inequalities-in-context",
      "6.4-13": "pythagoras-and-quadratics",
      "6.4-14": "quadratic-area-problems",
      "6.4-15": "distance-speed-time",
      "6.4-16": "simultaneous-equations-in-context",
      "6.4-17": "relative-speed",
      "6.4-18": "fractional-equations-in-context",
      "6.4-19": "quadratic-profit-problems",
      "6.4-20": "work-rate-problems"
    };
