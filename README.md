# JavaScript Practice: A Shopping Cart from Scratch 🛒

![JavaScript Practice: A Shopping Cart from Scratch](cover.png)

> A working cart in plain JavaScript: add products, change quantities, count the total in cents, save it and show an empty state.

📖 Read on the blog: [blog.zimin.dev/javascript-practice-shopping-cart](https://blog.zimin.dev/javascript-practice-shopping-cart/)

▶️ Live demo: [zimindev.github.io/blog-js-practice-cart](https://zimindev.github.io/blog-js-practice-cart/)

Hi, friends! A cart is a good test of everything you know: data, events, calculations, saving. Let's make one that counts money correctly.

## HTML

```html
<div class="shop">
  <section aria-labelledby="goods-title">
    <h2 id="goods-title">Products</h2>
    <ul id="goods"></ul>
  </section>

  <section aria-labelledby="cart-title">
    <h2 id="cart-title">Cart <span id="badge">0</span></h2>
    <ul id="cart"></ul>
    <p id="total" role="status"></p>
  </section>
</div>
```

## The data

We keep prices **in cents**, because `0.1 + 0.2` in JavaScript is not equal to `0.3`. In the cart we keep only the id and the quantity: the name and the price are always taken from the catalogue.

```javascript
const catalog = [
  { id: 'coffee', name: 'Coffee', price: 1250 },
  { id: 'cake', name: 'Cake', price: 710 },
  { id: 'tea', name: 'Tea', price: 820 },
];

const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const format = (cents) => money.format(cents / 100);
```

## The logic, without the page

```javascript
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
```

This part knows nothing about buttons and lists, so it is easy to test and to move to another project.

## Draw

```javascript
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
```

## Connect

```javascript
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
```

## CSS

```css
.shop {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
}

.shop h2 { margin-top: 0; }
.shop ul { display: grid; gap: 8px; padding: 0; list-style: none; }

.shop li {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  background: #161b22;
  border-radius: 12px;
}

.shop li span { flex: 1; }
.shop button { padding: 6px 14px; }

#badge { padding: 2px 12px; font-size: 1rem; background: #da3633; border-radius: 99px; }
#total { font-size: 1.2rem; font-weight: 700; }
```

## Do not trust the browser

Anyone can open the console and write any price. So send only the ids and quantities to the server, and let it calculate the sum from its own catalogue. Payment is always handled by the server and a payment service.

## Code examples

The demo is in `index.html`, `style.css` and `script.js`. All snippets from the article as separate files:

- [01-html.html](examples/01-html.html)
- [02-the-data.js](examples/02-the-data.js)
- [03-the-logic-without-the-page.js](examples/03-the-logic-without-the-page.js)
- [04-draw.js](examples/04-draw.js)
- [05-connect.js](examples/05-connect.js)
- [06-css.css](examples/06-css.css)

---

Author: [Sasha Zimin](https://zimin.dev) · Blog: [blog.zimin.dev](https://blog.zimin.dev)
