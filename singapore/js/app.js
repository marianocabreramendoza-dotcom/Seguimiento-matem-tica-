// Year 4 student tracker. Results are saved in localStorage and can be exported/imported.
(function () {
  const STORAGE_KEY = "year4-student-results";
  const ROSTER_STORAGE_KEY = "seguimiento-matematica-v1"; // lista única de alumnos
  let students = [];
  let exercises = [];
  let results = [];
  let selectedStudentId = null;
  const openRevisionIds = new Set();

  // Support exercises are generated in the selected student's view for every
  // question currently marked incorrect.
  const supportBank = {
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

  async function loadJson(path) {
    const response = await fetch(path);
    if (!response.ok) throw new Error(`Could not load ${path}`);
    return response.json();
  }

  function getSupportPair(questionId, exerciseTitle) {
    if (supportBank[questionId]) return supportBank[questionId];
    const number = questionId.split("-").pop();
    return {
      easy: `Revision ${exerciseTitle} - Question ${number}: resolve a simpler version of the same topic. Use one small example, show each operation and check the result.`,
      challenge: `Revision ${exerciseTitle} - Question ${number}: solve a more challenging variation with larger values or an extra step. Explain the method and verify the final answer.`
    };
  }

  function downloadPersonalizedPdf(student, exercise) {
    if (!window.jspdf?.jsPDF) {
      alert("No se pudo cargar el generador PDF. Verifica tu conexión e inténtalo nuevamente.");
      return;
    }

    const incorrectQuestions = exercise.questions.filter((question) =>
      getResult(student.id, question.id)?.correct === false
    );

    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({ unit: "mm", format: "a4" });
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const left = 18;
    let y = 20;

    pdf.setFillColor(227, 244, 252);
    pdf.rect(0, 0, pageWidth, 32, "F");
    pdf.setTextColor(120, 94, 14);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(17);
    pdf.text(`Ejercitario personalizado - ${exercise.title}`, left, y);
    y += 10;
    pdf.setFontSize(12);
    pdf.setTextColor(24, 50, 71);
    pdf.text(`Alumno: ${student.name}`, left, y);
    y += 8;
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(10);
    pdf.text(`Year 4 - Ejercicios incorrectos: ${incorrectQuestions.length}`, left, y);
    y += 12;

    if (!incorrectQuestions.length) {
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(12);
      pdf.text("No hay ejercicios marcados como incorrectos en esta revisión.", left, y);
    } else {
      incorrectQuestions.forEach((question, index) => {
        const number = question.id.replace(`${exercise.id}-`, "");
        const pair = getSupportPair(question.id, exercise.title);

        if (y > pageHeight - 58) {
          pdf.addPage();
          y = 20;
        }

        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(12);
        pdf.setTextColor(120, 94, 14);
        pdf.text(`Pregunta incorrecta ${number}`, left, y);
        y += 8;

        pdf.setFillColor(255, 248, 220);
        pdf.roundedRect(left, y - 4, pageWidth - left * 2, 22, 3, 3, "F");
        pdf.setTextColor(24, 50, 71);
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(10);
        pdf.text("Nivel facil", left + 4, y + 2);
        pdf.setFont("helvetica", "normal");
        const easyLines = pdf.splitTextToSize(pair.easy, pageWidth - left * 2 - 8);
        pdf.text(easyLines, left + 4, y + 8);
        y += 27;

        pdf.setFillColor(237, 248, 253);
        pdf.roundedRect(left, y - 4, pageWidth - left * 2, 22, 3, 3, "F");
        pdf.setTextColor(24, 50, 71);
        pdf.setFont("helvetica", "bold");
        pdf.text("Nivel dificil", left + 4, y + 2);
        pdf.setFont("helvetica", "normal");
        const challengeLines = pdf.splitTextToSize(pair.challenge, pageWidth - left * 2 - 8);
        pdf.text(challengeLines, left + 4, y + 8);
        y += 30;

        if (index < incorrectQuestions.length - 1) y += 2;
      });
    }

    const safeName = student.name
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-zA-Z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .toLowerCase();
    pdf.save(`ejercitario-${exercise.id}-${safeName}.pdf`);
  }

  function sortStudentsBySurname(items) {
    return [...items].sort((a, b) => {
      const surnameA = a.name.split(",")[0].trim().toLocaleLowerCase("es");
      const surnameB = b.name.split(",")[0].trim().toLocaleLowerCase("es");
      return surnameA.localeCompare(surnameB, "es");
    });
  }

  function getResult(studentId, questionId) {
    return results.find((item) =>
      item.studentId === studentId && item.questionId === questionId
    );
  }

  function getQuestionSkill(questionId) {
    const skills = {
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
    return skills[questionId] || "revision-practice";
  }

  function setResult(studentId, exerciseId, questionId, correct) {
    const existing = getResult(studentId, questionId);
    if (existing) {
      existing.correct = correct;
      existing.estado = correct ? "correcto" : "incorrecto";
      existing.habilidad = getQuestionSkill(questionId);
      existing.intentos = (existing.intentos || 0) + 1;
    } else {
      results.push({
        studentId,
        exerciseId,
        questionId,
        correct,
        estado: correct ? "correcto" : "incorrecto",
        habilidad: getQuestionSkill(questionId),
        intentos: 1
      });
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(results));
    const scrollPosition = window.scrollY;
    renderRevisionTracking();
    window.scrollTo({ top: scrollPosition, left: 0, behavior: "auto" });
  }

  function clearResult(studentId, questionId) {
    results = results.filter((item) =>
      !(item.studentId === studentId && item.questionId === questionId)
    );
    localStorage.setItem(STORAGE_KEY, JSON.stringify(results));
    const scrollPosition = window.scrollY;
    renderRevisionTracking();
    window.scrollTo({ top: scrollPosition, left: 0, behavior: "auto" });
  }

  function resultForExercise(studentId, exercise) {
    return exercise.questions
      .map((question) => getResult(studentId, question.id)?.correct)
      .filter((correct) => correct !== undefined);
  }

  function studentScore(studentId) {
    return results.filter((item) =>
      item.studentId === studentId && item.correct === true
    ).length;
  }

  function studentStats(studentId) {
    const totalQuestions = exercises.reduce((total, exercise) => total + exercise.questions.length, 0);
    const correct = studentScore(studentId);
    const answered = results.filter((item) => item.studentId === studentId).length;
    const incorrect = results.filter((item) =>
      item.studentId === studentId && item.correct === false
    ).length;
    const percentage = totalQuestions ? Math.round((correct / totalQuestions) * 100) : 0;

    let streak = 0;
    for (const exercise of exercises) {
      for (const question of exercise.questions) {
        const result = getResult(studentId, question.id);
        if (!result) break;
        if (result.correct) {
          streak += 1;
        } else {
          streak = 0;
        }
      }
    }

    return { correct, incorrect, answered, percentage, streak };
  }

  function renderTable() {
    const table = document.getElementById("student-table");
    if (!table) return;

    const head = table.querySelector("thead");
    const body = table.querySelector("tbody");
    head.replaceChildren();
    body.replaceChildren();

    const headerRow = document.createElement("tr");
    ["Alumno", ...exercises.map((exercise) => `${exercise.id} · ${exercise.title}`), "Puntos", "% aciertos"]
      .forEach((title) => {
        const th = document.createElement("th");
        th.textContent = title;
        headerRow.appendChild(th);
      });
    head.appendChild(headerRow);

    students.forEach((student) => {
      const row = document.createElement("tr");
      const nameCell = document.createElement("td");
      nameCell.textContent = student.name;
      row.appendChild(nameCell);

      exercises.forEach((exercise) => {
        const cell = document.createElement("td");
        const markers = document.createElement("div");
        markers.className = "question-markers";

        exercise.questions.forEach((question) => {
          const result = getResult(student.id, question.id);
          const group = document.createElement("div");
          group.className = "mark-result";
          group.title = question.text;

          const correctButton = document.createElement("button");
          correctButton.type = "button";
          correctButton.textContent = "✓";
          correctButton.setAttribute("aria-label", `${student.name}: correct, ${question.text}`);
          correctButton.className = `correct ${result?.correct === true ? "active" : ""}`;

          const incorrectButton = document.createElement("button");
          incorrectButton.type = "button";
          incorrectButton.textContent = "✗";
          incorrectButton.setAttribute("aria-label", `${student.name}: incorrect, ${question.text}`);
          incorrectButton.className = `incorrect ${result?.correct === false ? "active" : ""}`;

          correctButton.addEventListener("click", () => {
            setResult(student.id, exercise.id, question.id, true);
          });
          incorrectButton.addEventListener("click", () => {
            setResult(student.id, exercise.id, question.id, false);
          });

          group.append(correctButton, incorrectButton);
          markers.appendChild(group);
        });

        cell.appendChild(markers);
        row.appendChild(cell);
      });

      const stats = studentStats(student.id);
      const pointsCell = document.createElement("td");
      pointsCell.textContent = String(stats.correct);
      row.appendChild(pointsCell);

      const percentageCell = document.createElement("td");
      percentageCell.textContent = `${stats.percentage}%`;
      row.appendChild(percentageCell);
      body.appendChild(row);
    });
  }

  function renderStudentSelector() {
    const select = document.getElementById("student-select");
    if (!select) return;
    select.replaceChildren();
    students.forEach((student) => {
      const option = document.createElement("option");
      option.value = student.id;
      option.textContent = student.name;
      select.appendChild(option);
    });
    if (!selectedStudentId && students.length) selectedStudentId = students[0].id;
    select.value = selectedStudentId;
  }

  function cumulativeScores(studentId) {
    let cumulative = 0;
    return exercises.map((exercise) => {
      const exerciseResults = resultForExercise(studentId, exercise);
      cumulative += exerciseResults.filter((correct) => correct === true).length;
      return cumulative;
    });
  }

  function averageCumulativeScores() {
    if (!students.length) return exercises.map(() => 0);
    return exercises.map((exercise, exerciseIndex) => {
      const coursePoints = students.reduce((sum, student) => {
        const allBeforeAndCurrent = exercises
          .slice(0, exerciseIndex + 1)
          .reduce((exerciseSum, item) =>
            exerciseSum + resultForExercise(student.id, item).filter((correct) => correct === true).length,
          0);
        return sum + allBeforeAndCurrent;
      }, 0);
      return Math.round(coursePoints / students.length);
    });
  }

  function renderSummaryCards(studentId) {
    const container = document.getElementById("student-summary-cards");
    if (!container) return;
    const stats = studentStats(studentId);
    const cards = [
      ["Puntos totales", stats.correct],
      ["Porcentaje", `${stats.percentage}%`],
      ["Correctas", stats.correct],
      ["Incorrectas", stats.incorrect],
      ["Racha actual", stats.streak]
    ];
    container.replaceChildren();
    cards.forEach(([label, value]) => {
      const card = document.createElement("div");
      card.className = "tracker-card";
      card.innerHTML = `<span>${label}</span><strong>${value}</strong>`;
      container.appendChild(card);
    });
  }

  function renderRevisionTracking() {
    const container = document.getElementById("revision-tracking-list");
    if (!container) return;
    container.replaceChildren();

    exercises
      .filter((exercise) => ["6.1", "6.2", "6.3", "6.4"].includes(exercise.id))
      .forEach((exercise) => {
        const details = document.createElement("details");
        details.className = "revision-score";
        details.id = `revision-${exercise.id}`;
        details.open = openRevisionIds.has(details.id);
        details.addEventListener("toggle", () => {
          if (details.open) openRevisionIds.add(details.id);
          else openRevisionIds.delete(details.id);
        });

        const summary = document.createElement("summary");
        summary.textContent = exercise.title;
        details.appendChild(summary);

        const supportPanel = document.createElement("section");
        supportPanel.className = "revision-support-panel";
        const supportTitle = document.createElement("h3");
        supportTitle.textContent = "Ejercicios extras de repaso";
        supportPanel.appendChild(supportTitle);

        let supportCount = 0;
        students.forEach((student) => {
          const incorrectQuestions = exercise.questions.filter((question) =>
            getResult(student.id, question.id)?.correct === false
          );
          if (!incorrectQuestions.length) return;

          supportCount += incorrectQuestions.length;
          const studentSupport = document.createElement("article");
          studentSupport.className = "student-support";

          const studentTitle = document.createElement("h4");
          studentTitle.textContent = student.name;
          studentSupport.appendChild(studentTitle);

          const failedSkills = [...new Set(
            incorrectQuestions.map((question) =>
              getResult(student.id, question.id)?.habilidad || getQuestionSkill(question.id)
            )
          )];

          if (failedSkills.length) {
            const reviewSet = document.createElement("div");
            reviewSet.className = "student-review-set";
            failedSkills.forEach((skill) => {
              const skillPair = getSupportPair(
                `${exercise.id}-${incorrectQuestions.find((question) =>
                  getQuestionSkill(question.id) === skill
                )?.id.split("-").pop()}`,
                exercise.title
              );
              const reviewItem = document.createElement("div");
              reviewItem.className = "practise-now";
              reviewItem.innerHTML =
                `<h5>Refuerzo: ${skill}</h5>` +
                `<ul><li><b>Fácil:</b> ${skillPair.easy}</li>` +
                `<li><b>Difícil:</b> ${skillPair.challenge}</li></ul>`;
              reviewSet.appendChild(reviewItem);
            });
            studentSupport.appendChild(reviewSet);
          }

          incorrectQuestions.forEach((question) => {
            const number = question.id.replace(`${exercise.id}-`, "");
            const pair = getSupportPair(question.id, exercise.title);
            const item = document.createElement("div");
            item.className = "student-support-item";
            item.innerHTML =
              `<strong>Pregunta incorrecta ${number}</strong>` +
              `<div class="support-easy"><b>Fácil:</b> ${pair.easy}</div>` +
              `<div class="support-hard"><b>Difícil:</b> ${pair.challenge}</div>`;
            studentSupport.appendChild(item);
          });
          supportPanel.appendChild(studentSupport);
        });

        if (!supportCount) {
          const empty = document.createElement("p");
          empty.className = "support-empty";
          empty.textContent = "No hay puntos incorrectos en esta revisión.";
          supportPanel.appendChild(empty);
        }
        details.appendChild(supportPanel);

        const wrap = document.createElement("div");
        wrap.className = "revision-score-table-wrap";
        const table = document.createElement("table");
        table.className = "revision-score-table";

        const thead = document.createElement("thead");
        const header = document.createElement("tr");
        ["Alumno", "Preguntas", "Correctas", "Incorrectas", "Puntos a corregir", "Ejercicios de repaso", "Ejercitario PDF"]
          .forEach((title) => {
            const th = document.createElement("th");
            th.textContent = title;
            header.appendChild(th);
          });
        thead.appendChild(header);
        table.appendChild(thead);

        const tbody = document.createElement("tbody");
        students.forEach((student) => {
          let correct = 0;
          let incorrect = 0;
          const incorrectQuestions = [];
          const markers = document.createElement("div");
          markers.className = "revision-question-markers";

          exercise.questions.forEach((question) => {
            const result = getResult(student.id, question.id);
            if (result?.correct === true) correct += 1;
            if (result?.correct === false) {
              incorrect += 1;
              incorrectQuestions.push(question.id.replace(`${exercise.id}-`, ""));
            }

            const group = document.createElement("span");
            group.className = "mark-result";

            const correctButton = document.createElement("button");
            correctButton.type = "button";
            correctButton.textContent = "✓";
            correctButton.className = `correct ${result?.correct === true ? "active" : ""}`;
            correctButton.setAttribute("aria-label", `${student.name}, ${question.text}, correcta`);
            correctButton.addEventListener("click", () => {
              setResult(student.id, exercise.id, question.id, true);
            });

            const incorrectButton = document.createElement("button");
            incorrectButton.type = "button";
            incorrectButton.textContent = "✗";
            incorrectButton.className = `incorrect ${result?.correct === false ? "active" : ""}`;
            incorrectButton.setAttribute("aria-label", `${student.name}, ${question.text}, incorrecta`);
            incorrectButton.addEventListener("click", () => {
              setResult(student.id, exercise.id, question.id, false);
            });

            group.append(correctButton, incorrectButton);
            markers.appendChild(group);

            if (result) {
              const undoButton = document.createElement("button");
              undoButton.type = "button";
              undoButton.className = "mark-undo";
              undoButton.textContent = "↺";
              undoButton.title = "Deshacer marca";
              undoButton.setAttribute("aria-label", `Deshacer marca de ${student.name}, ${question.text}`);
              undoButton.addEventListener("click", () => {
                clearResult(student.id, question.id);
              });
              markers.appendChild(undoButton);
            }
          });

          const row = document.createElement("tr");
          const nameCell = document.createElement("td");
          nameCell.textContent = student.name;
          row.appendChild(nameCell);

          const markerCell = document.createElement("td");
          markerCell.appendChild(markers);
          row.appendChild(markerCell);

          [String(correct), String(incorrect), incorrectQuestions.length ? incorrectQuestions.join(", ") : "—"]
            .forEach((value) => {
              const td = document.createElement("td");
              td.textContent = value;
              row.appendChild(td);
            });

          const supportCell = document.createElement("td");
          const supportBlocks = exercise.questions.filter((question) =>
            getResult(student.id, question.id)?.correct === false
          );

          if (!supportBlocks.length) {
            supportCell.textContent = "Sin puntos a corregir";
          } else {
            const supportList = document.createElement("div");
            supportList.className = "support-list";

            supportBlocks.forEach((question) => {
              const number = question.id.replace(`${exercise.id}-`, "");
              const pair = getSupportPair(question.id, exercise.title);
              const block = document.createElement("div");
              block.className = "support-item";
              block.innerHTML =
                `<strong>Pregunta ${number}</strong>` +
                `<div class="support-easy"><b>Fácil:</b> ${pair.easy}</div>` +
                `<div class="support-hard"><b>Difícil:</b> ${pair.challenge}</div>`;
              supportList.appendChild(block);
            });
            supportCell.appendChild(supportList);
          }
          row.appendChild(supportCell);

          const pdfCell = document.createElement("td");
          const pdfButton = document.createElement("button");
          pdfButton.type = "button";
          pdfButton.className = "pdf-download-button";
          pdfButton.textContent = "Descargar PDF";
          pdfButton.addEventListener("click", () =>
            downloadPersonalizedPdf(student, exercise)
          );
          pdfCell.appendChild(pdfButton);
          row.appendChild(pdfCell);
          tbody.appendChild(row);
        });

        table.appendChild(tbody);
        wrap.appendChild(table);
        details.appendChild(wrap);
        container.appendChild(details);
      });
  }

  function renderSupportExercises(studentId) {
    const container = document.getElementById("support-exercises-list");
    const emptyMessage = document.getElementById("support-empty");
    if (!container || !emptyMessage) return;

    container.replaceChildren();
    const incorrectResults = results
      .filter((item) => item.studentId === studentId && item.correct === false)
      .sort((a, b) => a.questionId.localeCompare(b.questionId, "en", { numeric: true }));

    emptyMessage.hidden = incorrectResults.length > 0;

    incorrectResults.forEach((item) => {
      const exercise = exercises.find((entry) => entry.id === item.exerciseId);
      const question = exercise?.questions.find((entry) => entry.id === item.questionId);
      const support = supportBank[item.questionId] || {
        easy: `Ejercicio fácil de apoyo para ${question?.text || item.questionId}. Repasar el procedimiento básico antes de aplicar la variante principal.`,
        challenge: `Ejercicio desafiante de apoyo para ${question?.text || item.questionId}. Resolver una variante con datos adicionales y justificar cada paso.`
      };

      const block = document.createElement("article");
      block.className = "support-question";
      block.innerHTML = `
        <h4>Ejercicio incorrecto ${item.questionId.replace(`${item.exerciseId}-`, "")} · ${exercise?.title || item.exerciseId}</h4>
        <div class="support-levels">
          <div class="support-level easy"><strong>Nivel fácil</strong><p>${support.easy}</p></div>
          <div class="support-level challenge"><strong>Nivel desafiante</strong><p>${support.challenge}</p></div>
        </div>
      `;
      container.appendChild(block);
    });
  }

  function renderStudentView() {
    if (!selectedStudentId) return;
    renderSummaryCards(selectedStudentId);
    renderRevisionTracking();

    const labels = exercises.map((exercise) => `${exercise.id} · ${exercise.title}`);
    const showAverage = document.getElementById("student-average")?.checked !== false;
    window.StudentCharts?.renderLine(
      "student-line-chart",
      labels,
      cumulativeScores(selectedStudentId),
      averageCumulativeScores(),
      showAverage
    );

    const revisionExercises = exercises
      .filter((exercise) => ["6.1", "6.2", "6.3", "6.4"].includes(exercise.id));
    const revisionLabels = revisionExercises.map((exercise) => exercise.title);
    const revisionValues = revisionExercises.map((exercise) => {
      const answers = exercise.questions.map((question) =>
        getResult(selectedStudentId, question.id)?.correct
      );
      return answers.length === exercise.questions.length &&
        answers.every((correct) => correct === true)
        ? 1
        : 0;
    });
    window.StudentCharts?.renderBar("student-bar-chart", revisionLabels, revisionValues);
  }

  function navigateStudent(direction) {
    if (!students.length) return;
    const index = students.findIndex((student) => student.id === selectedStudentId);
    const nextIndex = (index + direction + students.length) % students.length;
    selectedStudentId = students[nextIndex].id;
    document.getElementById("student-select").value = selectedStudentId;
    renderStudentView();
  }

  function exportResults() {
    const backup = {
      exportedAt: new Date().toISOString(),
      students,
      exercises,
      results
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "year4-results.json";
    link.click();
    URL.revokeObjectURL(url);
  }

  async function importResults(file) {
    if (!file) return;
    try {
      const backup = JSON.parse(await file.text());
      const imported = Array.isArray(backup) ? backup : backup.results;
      if (!Array.isArray(imported)) throw new Error("Invalid results JSON");
      results = imported.filter((item) =>
        item.studentId && item.exerciseId && item.questionId && typeof item.correct === "boolean"
      ).map((item) => ({
        ...item,
        estado: item.estado || (item.correct ? "correcto" : "incorrecto"),
        habilidad: item.habilidad || getQuestionSkill(item.questionId),
        intentos: Number.isFinite(item.intentos) ? item.intentos : 1
      }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(results));
      renderTable();
      renderStudentView();
    } catch (error) {
      alert(`No se pudo importar el archivo: ${error.message}`);
    }
  }

  async function init() {
    try {
      const [exerciseData, fileResults] = await Promise.all([
        loadJson("data/exercises.json"),
        loadJson("data/results.json")
      ]);
      const shared = JSON.parse(localStorage.getItem(ROSTER_STORAGE_KEY) || "{}");
      const yearFour = Array.isArray(shared.anios?.["4"]) ? shared.anios["4"] : [];
      students = sortStudentsBySurname(yearFour.map((s) => ({ id: s.id, name: s.nombre })));
      if (!students.length) {
        const notice = document.createElement("p");
        notice.textContent = "No hay alumnos en 4.º Año. Agrégalos en la página principal de seguimiento.";
        document.querySelector("main")?.prepend(notice);
      }
      exercises = exerciseData;
      const saved = localStorage.getItem(STORAGE_KEY);
      results = saved ? JSON.parse(saved) : fileResults;
      renderTable();
      renderStudentSelector();
      renderStudentView();
      // The standalone tracker page has no student selector; render the
      // revision accordions directly after loading all data.
      renderRevisionTracking();

      document.getElementById("student-select")?.addEventListener("change", (event) => {
        selectedStudentId = event.target.value;
        renderStudentView();
      });
      document.getElementById("student-prev")?.addEventListener("click", () => navigateStudent(-1));
      document.getElementById("student-next")?.addEventListener("click", () => navigateStudent(1));
      document.getElementById("student-average")?.addEventListener("change", renderStudentView);
      document.getElementById("student-export")?.addEventListener("click", exportResults);
      document.getElementById("student-import-button")?.addEventListener("click", () =>
        document.getElementById("student-import").click()
      );
      document.getElementById("student-import")?.addEventListener("change", (event) =>
        importResults(event.target.files[0])
      );

      const revisionDetails = document.getElementById("revision-6a-details");
      if (revisionDetails) {
        revisionDetails.addEventListener("toggle", () => {
          sessionStorage.setItem("revision-6a-open", revisionDetails.open ? "true" : "false");
        });
      }

      const supportDetails = document.getElementById("support-exercises");
      if (supportDetails) {
        supportDetails.open = sessionStorage.getItem("revision-6a-open") === "true";
        supportDetails.addEventListener("toggle", () => {
          if (supportDetails.open) {
            sessionStorage.setItem("revision-6a-open", "true");
          }
        });
      }

      const tracker = document.getElementById("student-tracker");
      const trackerSummary = tracker?.querySelector(".student-tracker-summary");
      const closeButton = document.getElementById("student-tracker-close");

      function openTrackerPage(event) {
        event.preventDefault();
        tracker.open = true;
        tracker.classList.add("full-page");
        document.body.classList.add("student-page-open");
        closeButton?.focus();
        window.dispatchEvent(new Event("resize"));
      }

      function closeTrackerPage() {
        tracker.open = false;
        tracker.classList.remove("full-page");
        document.body.classList.remove("student-page-open");
        trackerSummary?.focus();
      }

      trackerSummary?.addEventListener("click", openTrackerPage);
      closeButton?.addEventListener("click", closeTrackerPage);
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && tracker?.classList.contains("full-page")) {
          closeTrackerPage();
        }
      });
    } catch (error) {
      console.error(error);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
