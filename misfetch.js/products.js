// API local de Entrega3WEB. Cambiar esta URL si se usa otro entorno.
const API_BASE = 'http://localhost:3001/api';

document.addEventListener('DOMContentLoaded', async () => {
  const list = document.getElementById('product-list');
  const detail = document.getElementById('product-detail');
  const id = new URLSearchParams(window.location.search).get('id');

  function el(tag, content, className) {
    const node = document.createElement(tag);
    if (content != null) node.textContent = String(content);
    if (className) node.className = className;
    return node;
  }

  async function get(path) {
    const response = await fetch(API_BASE + path);
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Error HTTP ' + response.status);
    return data;
  }

  try {
    if (id) {
      const data = await get('/product/' + encodeURIComponent(id));
      const product = data.product;
      if (!product) throw new Error('Producto no encontrado');
      list.classList.add('d-none');
      detail.classList.remove('d-none');
      detail.replaceChildren(
        el('h2', product.name),
        el('p', product.description),
        el('p', 'Precio: $' + product.price),
        el('p', 'Stock disponible: ' + (product.stock ?? 'Sin información'))
      );
      const back = el('a', 'Volver al catálogo', 'btn btn-secondary');
      back.href = 'products.html';
      detail.append(back);
      return;
    }

    const products = await get('/products');
    if (!Array.isArray(products)) throw new Error('Formato de respuesta inesperado');
    list.replaceChildren();
    if (!products.length) list.append(el('p', 'No hay productos disponibles.'));
    for (const product of products) {
      const col = el('div', null, 'col');
      const card = el('div', null, 'product-card');
      const link = el('a', 'Ver más', 'btn btn-primary');
      link.href = 'products.html?id=' + encodeURIComponent(product.id);
      card.append(el('h5', product.name), el('p', product.description),
        el('p', 'Precio: $' + product.price), link);
      col.append(card);
      list.append(col);
    }
  } catch (error) {
    const target = id ? detail : list;
    target.classList.remove('d-none');
    target.replaceChildren(el('p', 'No se pudo cargar: ' + error.message, 'alert alert-danger'));
  }
});
