(function () {
  function showPage(pageId) {
    document.querySelectorAll('.page').forEach(function (p) {
      p.classList.toggle('active', p.id === 'page-' + pageId);
    });
    document.querySelectorAll('.nav-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-page') === pageId);
    });
    if (pageId === 'report' && window.renderReport) window.renderReport();
    if (pageId === 'manage') renderManageList();
  }

  function renderMenuGrid() {
    const grid = document.getElementById('menu-grid');
    if (!grid) return;
    const menu = window.Menu.getAll();
    grid.innerHTML = menu.map(function (item) {
      const img = (item.imageUrl || '').trim();
      const src = img || 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%23ddd" width="200" height="200"/%3E%3Ctext x="50%25" y="50%25" fill="%23999" text-anchor="middle" dy=".3em"%3ENo image%3C/text%3E%3C/svg%3E';
      return '<button type="button" class="menu-item" data-id="' + item.id + '" data-name="' + escapeHtml(item.name) + '" data-price="' + item.price + '">' +
        '<img src="' + escapeHtml(src) + '" alt="">' +
        '<div class="info"><p class="name">' + escapeHtml(item.name) + '</p><p class="price">₹ ' + item.price + '</p></div></button>';
    }).join('');
    grid.querySelectorAll('.menu-item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-id');
        const name = btn.getAttribute('data-name');
        const price = btn.getAttribute('data-price');
        window.Cart.add(id, name, price);
        renderCart();
      });
    });
  }

  function escapeHtml(s) {
    if (!s) return '';
    const div = document.createElement('div');
    div.textContent = s;
    return div.innerHTML;
  }

  function renderCart() {
    const container = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    if (!container || !totalEl) return;
    const cart = window.Cart.getAll();
    const total = window.Cart.getTotal();
    container.innerHTML = cart.map(function (line) {
      return '<div class="cart-line"><span>' + escapeHtml(line.name) + ' x ' + line.qty + '</span><span>₹ ' + (line.price * line.qty).toFixed(2) + '</span></div>';
    }).join('') || '<p class="cart-empty">Cart is empty</p>';
    totalEl.textContent = 'Total: ₹ ' + total.toFixed(2);
  }

  function renderManageList() {
    const list = document.getElementById('manage-list');
    if (!list) return;
    const menu = window.Menu.getAll();
    list.innerHTML = menu.map(function (item) {
      const img = (item.imageUrl || '').trim();
      const src = img || 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="48" height="48"%3E%3Crect fill="%23ddd" width="48" height="48"/%3E%3C/svg%3E';
      return '<div class="manage-row" data-id="' + item.id + '">' +
        '<img src="' + escapeHtml(src) + '" alt="">' +
        '<div class="details"><p class="name">' + escapeHtml(item.name) + '</p><p class="price">₹ ' + item.price + '</p></div>' +
        '<button type="button" class="edit-btn">Edit</button>' +
        '<button type="button" class="del-btn">Delete</button></div>';
    }).join('');
    list.querySelectorAll('.edit-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const row = btn.closest('.manage-row');
        const id = row.getAttribute('data-id');
        const item = window.Menu.getById(id);
        if (!item) return;
        document.getElementById('manage-id').value = item.id;
        document.getElementById('manage-name').value = item.name;
        document.getElementById('manage-price').value = item.price;
        document.getElementById('manage-image').value = item.imageUrl || '';
      });
    });
    list.querySelectorAll('.del-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const row = btn.closest('.manage-row');
        const id = row.getAttribute('data-id');
        if (confirm('Delete this item?')) {
          window.Menu.remove(id);
          renderManageList();
          renderMenuGrid();
        }
      });
    });
  }

  function payNow() {
    const cart = window.Cart.getAll();
    if (!cart.length) {
      alert('Cart is empty');
      return;
    }
    const total = window.Cart.getTotal();
    window.Orders.add(cart, total);
    window.Cart.clear();
    renderCart();
    updatePrintBillContent([], 0);
    renderMenuGrid();
  }

  function updatePrintBillContent(items, total) {
    const content = document.getElementById('print-bill-content');
    const totalEl = document.getElementById('print-bill-total');
    if (!content || !totalEl) return;
    content.innerHTML = items.map(function (line) {
      return '<p>' + escapeHtml(line.name) + ' x ' + line.qty + ' = ₹ ' + (line.price * line.qty).toFixed(2) + '</p>';
    }).join('');
    totalEl.textContent = 'Total: ₹ ' + total.toFixed(2);
  }

  function printBill() {
    const cart = window.Cart.getAll();
    const total = window.Cart.getTotal();
    if (!cart.length) {
      alert('Cart is empty');
      return;
    }
    updatePrintBillContent(cart, total);
    window.print();
  }

  function init() {
    renderMenuGrid();
    renderCart();

    document.querySelectorAll('.nav-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        showPage(btn.getAttribute('data-page'));
      });
    });

    var clearBtn = document.getElementById('btn-clear-cart');
    if (clearBtn) clearBtn.addEventListener('click', function () {
      window.Cart.clear();
      renderCart();
    });

    var printBtn = document.getElementById('btn-print-bill');
    if (printBtn) printBtn.addEventListener('click', printBill);

    var payBtn = document.getElementById('btn-pay-now');
    if (payBtn) payBtn.addEventListener('click', payNow);

    var saveBtn = document.getElementById('manage-save');
    var cancelBtn = document.getElementById('manage-cancel');
    if (saveBtn) saveBtn.addEventListener('click', function () {
      var id = document.getElementById('manage-id').value;
      var name = document.getElementById('manage-name').value.trim();
      var price = document.getElementById('manage-price').value;
      var imageUrl = document.getElementById('manage-image').value.trim();
      if (!name) { alert('Enter name'); return; }
      if (id) {
        window.Menu.update(id, { name: name, price: price, imageUrl: imageUrl });
      } else {
        window.Menu.add({ name: name, price: price, imageUrl: imageUrl });
      }
      document.getElementById('manage-id').value = '';
      document.getElementById('manage-name').value = '';
      document.getElementById('manage-price').value = '';
      document.getElementById('manage-image').value = '';
      renderManageList();
      renderMenuGrid();
    });
    if (cancelBtn) cancelBtn.addEventListener('click', function () {
      document.getElementById('manage-id').value = '';
      document.getElementById('manage-name').value = '';
      document.getElementById('manage-price').value = '';
      document.getElementById('manage-image').value = '';
    });

    showPage('menu');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
