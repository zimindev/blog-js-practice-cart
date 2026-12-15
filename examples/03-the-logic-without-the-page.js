const cart = {
  key: 'demo-cart',
  items: new Map(),

  load() {
    try {
      const saved = JSON.parse(localStorage.getItem(this.key)) ?? [];
      // products that are no longer sold are dropped
      this.items = new Map(saved.filter(([id, count]) =>
        catalog.some((p) => p.id === id) && Number.isInteger(count) && count > 0
      ));
    } catch {
      this.items = new Map();
    }
  },

  change(id, step) {
    const count = Math.min(99, (this.items.get(id) ?? 0) + step);
    if (count > 0) this.items.set(id, count);
    else this.items.delete(id);

    try {
      localStorage.setItem(this.key, JSON.stringify([...this.items]));
    } catch {
      // works without saving
    }
  },

  get count() {
    return [...this.items.values()].reduce((a, b) => a + b, 0);
  },

  get total() {
    return [...this.items].reduce((sum, [id, count]) =>
      sum + catalog.find((p) => p.id === id).price * count, 0);
  },
};
