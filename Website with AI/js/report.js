(function () {
  function formatDate(iso) {
    const d = new Date(iso);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function render() {
    const monthInput = document.getElementById('report-month');
    const tbody = document.getElementById('report-tbody');
    const summaryEl = document.getElementById('report-summary');
    if (!monthInput || !tbody || !summaryEl) return;

    const val = monthInput.value;
    if (!val) {
      tbody.innerHTML = '<tr><td colspan="3">Select a month</td></tr>';
      summaryEl.textContent = '';
      return;
    }

    const [year, month] = val.split('-').map(Number);
    const orders = window.Orders.getByMonth(year, month);

    let totalSales = 0;
    tbody.innerHTML = orders.map(function (o) {
      totalSales += o.total;
      return '<tr><td>' + formatDate(o.date) + '</td><td>' + o.id + '</td><td>' + o.total.toFixed(2) + '</td></tr>';
    }).join('') || '<tr><td colspan="3">No orders this month</td></tr>';

    summaryEl.textContent = 'Total sales this month: ₹ ' + totalSales.toFixed(2) + ' (' + orders.length + ' orders)';
  }

  function init() {
    const monthInput = document.getElementById('report-month');
    const refreshBtn = document.getElementById('report-refresh');
    if (monthInput) {
      const now = new Date();
      monthInput.value = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0');
    }
    if (refreshBtn) refreshBtn.addEventListener('click', render);
    if (monthInput) monthInput.addEventListener('change', render);
    window.renderReport = render;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
