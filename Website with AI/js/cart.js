(function () {
  const STORAGE_KEY = 'restaurant_cart';

  function getCart() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    try {
      return JSON.parse(raw);
    } catch {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }

  window.Cart = {
    getAll: getCart,

    add: function (menuId, name, price) {
      const cart = getCart();
      const existing = cart.find(function (line) { return line.menuId === String(menuId); });
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({
          menuId: String(menuId),
          name: name,
          price: parseFloat(price) || 0,
          qty: 1
        });
      }
      saveCart(cart);
      return cart;
    },

    clear: function () {
      saveCart([]);
      return [];
    },

    getTotal: function () {
      return getCart().reduce(function (sum, line) {
        return sum + line.price * line.qty;
      }, 0);
    }
  };
})();
