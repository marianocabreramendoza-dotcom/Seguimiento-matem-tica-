// Chart.js helpers for the Year 4 student tracker.
(function () {
  const palette = {
    gold: "#c9a227",
    goldLight: "rgba(201, 162, 39, 0.18)",
    blue: "#315b75",
    blueLight: "rgba(49, 91, 117, 0.18)",
    green: "#216a45",
    red: "#8c2c24"
  };

  let lineChart;
  let barChart;

  function commonOptions() {
    return {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: { labels: { color: "#183247" } }
      },
      scales: {
        x: { ticks: { color: "#183247" }, grid: { color: "rgba(24,50,74,.08)" } },
        y: { ticks: { precision: 0, color: "#183247" }, beginAtZero: true, grid: { color: "rgba(24,50,74,.08)" } }
      }
    };
  }

  function renderLine(canvasId, labels, studentPoints, averagePoints, showAverage) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    if (lineChart) lineChart.destroy();

    const datasets = [{
      label: "Alumno",
      data: studentPoints,
      borderColor: palette.gold,
      backgroundColor: palette.goldLight,
      borderWidth: 3,
      fill: true,
      tension: 0.25
    }];

    if (showAverage) {
      datasets.push({
        label: "Promedio del curso",
        data: averagePoints,
        borderColor: palette.blue,
        borderWidth: 2,
        borderDash: [7, 7],
        pointRadius: 2,
        tension: 0.25
      });
    }

    lineChart = new Chart(canvas, {
      type: "line",
      data: { labels, datasets },
      options: commonOptions()
    });
  }

  function renderBar(canvasId, labels, values) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    if (barChart) barChart.destroy();

    barChart = new Chart(canvas, {
      type: "bar",
      data: {
        labels,
        datasets: [{
          label: "Correcto (1) / Incorrecto (0)",
          data: values,
          backgroundColor: values.map((value) => value === 1 ? palette.green : palette.red),
          borderColor: values.map((value) => value === 1 ? palette.green : palette.red),
          borderWidth: 1
        }]
      },
      options: {
        ...commonOptions(),
        plugins: {
          legend: { labels: { color: "#183247" } },
          tooltip: {
            callbacks: {
              label(context) {
                return context.parsed.y === 1 ? "Correcto" : "Incorrecto";
              }
            }
          }
        },
        scales: {
          ...commonOptions().scales,
          y: {
            ...commonOptions().scales.y,
            min: 0,
            max: 1,
            ticks: { stepSize: 1, callback: (value) => value === 1 ? "1" : "0" }
          }
        }
      }
    });
  }

  window.StudentCharts = { renderLine, renderBar };
})();
