const tg = window.Telegram.WebApp;
tg.ready();
tg.expand();

const app = document.getElementById('app');

CONFIG.PRODUCTS.forEach((p) => {
  const card = document.createElement('div');
  card.className = 'card' + (p.inStock ? '' : ' out');

  card.innerHTML = `
    <img src="${p.image}" alt="${p.name}">
    <div class="info">
      <div class="name">${p.name}</div>
      <div class="price">${p.price} ₽</div>
      <span class="badge ${p.inStock ? 'yes' : 'no'}">
        ${p.inStock ? 'В наличии' : 'Нет в наличии'}
      </span>
      <br>
      <button class="buy" ${p.inStock ? '' : 'disabled'}>
        ${p.inStock ? 'Купить' : 'Недоступно'}
      </button>
    </div>
  `;

  if (p.inStock) {
    card.querySelector('.buy').addEventListener('click', () => {
      tg.sendData(JSON.stringify({ action: 'buy', id: p.id, name: p.name, price: p.price }));
      tg.close();
    });
  }

  app.appendChild(card);
});