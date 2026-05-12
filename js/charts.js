let barChartInst    = null;
let doughnutInst    = null;
let isDarkTheme     = true;

function colors() {
  return {
    bar:      isDarkTheme ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)',
    barPeak:  isDarkTheme ? 'rgba(255,255,255,0.92)' : 'rgba(0,0,0,0.82)',
    grid:     isDarkTheme ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
    tick:     isDarkTheme ? 'rgba(255,255,255,0.35)' : 'rgba(0,0,0,0.4)',
    donutFg:  isDarkTheme ? 'rgba(255,255,255,0.88)' : 'rgba(0,0,0,0.8)',
    donutBg:  isDarkTheme ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.07)',
    centerTxt:isDarkTheme ? 'rgba(255,255,255,0.95)' : 'rgba(0,0,0,0.9)',
    subTxt:   isDarkTheme ? 'rgba(255,255,255,0.35)' : 'rgba(0,0,0,0.4)',
  };
}

export function updateChartTheme(dark) {
  isDarkTheme = dark;
}

export function renderBarChart(expenses, range = 'week') {
  const ctx = document.getElementById('barChart');
  if (!ctx) return;
  const { labels, data } = getBarData(expenses, range);
  const maxVal = Math.max(...data, 1);
  const c = colors();
  const bgColors     = data.map(v => v === maxVal && v > 0 ? c.barPeak : c.bar);
  const borderColors = data.map(v => v === maxVal && v > 0 ? c.barPeak : c.bar);

  if (barChartInst) barChartInst.destroy();
  barChartInst = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        data,
        backgroundColor: bgColors,
        borderColor: borderColors,
        borderWidth: 0,
        borderRadius: 7,
        borderSkipped: false,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: isDarkTheme ? 'rgba(20,20,20,0.95)' : 'rgba(255,255,255,0.95)',
          titleColor: isDarkTheme ? '#fff' : '#000',
          bodyColor:  isDarkTheme ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.7)',
          borderColor: isDarkTheme ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
          borderWidth: 1,
          padding: 10,
          callbacks: {
            label: ctx => ' ₹' + Number(ctx.raw).toLocaleString('en-IN'),
          }
        }
      },
      scales: {
        x: {
          grid: { color: c.grid, drawBorder: false },
          ticks: { color: c.tick, font: { family: 'Plus Jakarta Sans', weight: '600', size: 11 } }
        },
        y: {
          grid: { color: c.grid, drawBorder: false },
          ticks: {
            color: c.tick,
            font: { family: 'Plus Jakarta Sans', size: 10 },
            callback: v => v >= 1000 ? '₹' + (v / 1000).toFixed(0) + 'k' : '₹' + v
          }
        }
      }
    }
  });
}

export function renderDoughnutChart(spent, budget) {
  const ctx = document.getElementById('doughnutChart');
  if (!ctx) return;
  const remaining = Math.max(budget - spent, 0);
  const pct       = budget > 0 ? Math.min(Math.round((spent / budget) * 100), 100) : 0;
  const c         = colors();

  if (doughnutInst) doughnutInst.destroy();
  doughnutInst = new Chart(ctx, {
    type: 'doughnut',
    data: {
      datasets: [{
        data: budget > 0 ? [spent, remaining] : [1, 0],
        backgroundColor: budget > 0 ? [c.donutFg, c.donutBg] : [c.donutBg, c.donutBg],
        borderWidth: 0,
        hoverOffset: 4,
      }]
    },
    options: {
      cutout: '73%',
      plugins: {
        legend: { display: false },
        tooltip: { enabled: budget > 0 },
      },
    },
    plugins: [{
      id: 'centerText',
      beforeDraw(chart) {
        const { width, height, ctx: c2 } = chart;
        c2.save();
        c2.textAlign = 'center';
        c2.textBaseline = 'middle';
        const cx = width / 2, cy = height / 2;
        c2.font = `900 20px 'Plus Jakarta Sans', sans-serif`;
        c2.fillStyle = c.centerTxt;
        c2.fillText(pct + '%', cx, cy - 8);
        c2.font = `500 9px 'Plus Jakarta Sans', sans-serif`;
        c2.fillStyle = c.subTxt;
        c2.fillText('budget used', cx, cy + 9);
        c2.restore();
      }
    }]
  });
}

// ── data helpers ──
export function getBarData(expenses, range) {
  const now = new Date();
  if (range === 'week') {
    const days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(now); d.setDate(d.getDate() - (6 - i)); return d;
    });
    return {
      labels: days.map(d => d.toLocaleDateString('en-IN', { weekday: 'short' })),
      data:   days.map(d => {
        const key = d.toISOString().slice(0, 10);
        return expenses.filter(e => e.date === key).reduce((s, e) => s + Number(e.amount), 0);
      }),
    };
  }
  if (range === 'month') {
    const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    return {
      labels: Array.from({ length: daysInMonth }, (_, i) => String(i + 1)),
      data:   Array.from({ length: daysInMonth }, (_, i) => {
        const key = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(i+1).padStart(2,'0')}`;
        return expenses.filter(e => e.date === key).reduce((s, e) => s + Number(e.amount), 0);
      }),
    };
  }
  // year
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return {
    labels: months,
    data:   months.map((_, m) =>
      expenses.filter(e => {
        const d = new Date(e.date + 'T00:00:00');
        return d.getFullYear() === now.getFullYear() && d.getMonth() === m;
      }).reduce((s, e) => s + Number(e.amount), 0)
    ),
  };
}
