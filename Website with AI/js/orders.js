(function () {
  const STORAGE_KEY = 'restaurant_orders';

  function getOrders() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    try {
      return JSON.parse(raw);
    } catch {
      return [];
    }
  }

  function saveOrders(orders) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  }

  window.Orders = {
    getAll: getOrders,

    add: function (items, total) {
      const orders = getOrders();
      const id = orders.length ? String(Math.max.apply(null, orders.map(function (o) { return parseInt(o.id, 10) || 0; })) + 1) : '1';
      const order = {
        id: id,
        items: items.map(function (line) {
          return {
            menuId: line.menuId,
            name: line.name,
            price: line.price,
            qty: line.qty
          };
        }),
        total: total,
        date: new Date().toISOString()
      };
      orders.push(order);
      saveOrders(orders);
      return order;
    },

    getByMonth: function (year, month) {
      const y = parseInt(year, 10);
      const m = parseInt(month, 10);
      return getOrders().filter(function (o) {
        const d = new Date(o.date);
        return d.getFullYear() === y && d.getMonth() + 1 === m;
      });
    }
  };
})();
