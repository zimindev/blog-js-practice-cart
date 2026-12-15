const catalog = [
  { id: 'coffee', name: 'Coffee', price: 1250 },
  { id: 'cake', name: 'Cake', price: 710 },
  { id: 'tea', name: 'Tea', price: 820 },
];

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const format = (cents) => money.format(cents / 100);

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

function button(text, label, id, step) {
  const element = document.createElement('button');
  element.type = 'button';
  element.textContent = text;
  element.setAttribute('aria-label', label);
  Object.assign(element.dataset, { id, step });
  return element;
}

function row(text, ...buttons) {
  const item = document.createElement('li');
  const span = document.createElement('span');
  span.textContent = text;
  item.append(span, ...buttons);
  return item;
}

function render() {
  const rows = [...cart.items].map(([id, count]) => {
    const { name, price } = catalog.find((p) => p.id === id);
    return row(
      `${name} × ${count}: ${format(price * count)}`,
      button('−', 'One less: ' + name, id, -1),
      button('+', 'One more: ' + name, id, 1)
    );
  });

  document.querySelector('#cart').replaceChildren(...rows);
  document.querySelector('#badge').textContent = cart.count;
  document.querySelector('#total').textContent = cart.count
    ? 'Total: ' + format(cart.total)
    : 'The cart is empty. Add something tasty!';
}

document.querySelector('#goods').append(...catalog.map(({ id, name, price }) =>
  row(`${name}, ${format(price)}`, button('Add', 'Add to the cart: ' + name, id, 1))
));

document.querySelector('.shop').addEventListener('click', (event) => {
  const { id, step } = event.target.dataset;
  if (!id) return;

  const inCart = event.target.closest('#cart');
  cart.change(id, Number(step));
  render();
  if (inCart) document.querySelector(`#cart [data-id="${id}"][data-step="${step}"]`)?.focus();
});

cart.load();
render();
