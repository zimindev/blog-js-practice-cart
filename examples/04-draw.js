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
