document.addEventListener("DOMContentLoaded", () => {
    const box = document.getElementById("product-detail");
    const id = Number(new URLSearchParams(location.search).get("id"));
    const p = PRODUCTS.find(item => item.id === id);
    if (!p) {
        box.innerHTML = `<p class="no-results">Product not found.</p>`;
        return;
    }
    document.title = p.name;
    box.innerHTML = `
    <div class="detail-media">${productMedia(p)}</div>
    <div class="detail-info">
      <p class="card-cat">${p.category}</p>
      <h1>${p.name}</h1>
      <p class="lead">${p.description || ""}</p>
      <p class="detail-price">${priceHTML(p)}</p>
      <button class="btn" data-add="${p.id}">Add to cart</button>
    </div>`;
});