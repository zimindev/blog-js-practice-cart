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
