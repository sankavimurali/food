(function () {
  const STORAGE_KEY = 'restaurant_menu';

  const DEFAULT_MENU = [
    { id: '1', name: 'Idly', price: 30, imageUrl: 'https://picsum.photos/400/400?random=11' },
    { id: '2', name: 'Puttu', price: 40, imageUrl: 'https://picsum.photos/400/400?random=12' },
    { id: '3', name: 'Poori', price: 35, imageUrl: 'https://picsum.photos/400/400?random=13' },
    { id: '4', name: 'Coffee', price: 25, imageUrl: 'https://picsum.photos/400/400?random=14' },
    { id: '5', name: 'Dosai', price: 45, imageUrl: 'https://picsum.photos/400/400?random=15' },
    { id: '6', name: 'Vada', price: 35, imageUrl: 'https://picsum.photos/400/400?random=16' },
    { id: '7', name: 'Pazhampoori', price: 50, imageUrl: 'https://picsum.photos/400/400?random=17' }
  ];

  function getMenu() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_MENU));
      return DEFAULT_MENU;
    }
    try {
      return JSON.parse(raw);
    } catch {
      return DEFAULT_MENU;
    }
  }

  function saveMenu(menu) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(menu));
  }

  function nextId(menu) {
    const ids = menu.map(function (m) { return parseInt(m.id, 10) || 0; });
    return String(Math.max(0, ...ids) + 1);
  }

  window.Menu = {
    getAll: getMenu,

    add: function (item) {
      const menu = getMenu();
      const newItem = {
        id: nextId(menu),
        name: (item.name || '').trim(),
        price: parseFloat(item.price) || 0,
        imageUrl: (item.imageUrl || '').trim() || DEFAULT_MENU[0].imageUrl
      };
      menu.push(newItem);
      saveMenu(menu);
      return newItem;
    },

    update: function (id, item) {
      const menu = getMenu();
      const i = menu.findIndex(function (m) { return m.id === String(id); });
      if (i === -1) return null;
      menu[i] = {
        id: menu[i].id,
        name: (item.name || '').trim() || menu[i].name,
        price: item.price !== undefined ? parseFloat(item.price) : menu[i].price,
        imageUrl: (item.imageUrl !== undefined && item.imageUrl !== '') ? String(item.imageUrl).trim() : menu[i].imageUrl
      };
      saveMenu(menu);
      return menu[i];
    },

    remove: function (id) {
      const menu = getMenu().filter(function (m) { return m.id !== String(id); });
      saveMenu(menu);
      return menu;
    },

    getById: function (id) {
      return getMenu().find(function (m) { return m.id === String(id); });
    }
  };
})();
