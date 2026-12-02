const PRODUCTS = [
  { id: 1, name: "Blender", category: "Kitchen", price: 149, hue: 0, featured: true, image: "file:///C:/Users/HP/OneDrive/Desktop/mid/images/blender.jpeg" },

  { id: 2, name: "3 in 1 Combo", category: "Kitchen", price: 22, hue: 0, featured: false, image: "file:///C:/Users/HP/OneDrive/Desktop/mid/images/3%20in%201%20combo.jpeg" },

  { id: 3, name: "Headset", category: "Living", price: 45, hue: 25, featured: true, image: "file:///C:/Users/HP/OneDrive/Desktop/mid/images/headset.jpeg" },

  { id: 4, name: "2 in 1 Electronic Blender", category: "Kitchen", price: 158, hue: 210, featured: false, image: "file:///C:/Users/HP/OneDrive/Desktop/mid/images/2%20in%201%20electronic%20blender.jpeg" },

  { id: 5, name: "Standing Fan", category: "Living", price: 135, hue: 10, featured: true, image: "file:///C:/Users/HP/OneDrive/Desktop/mid/images/fan.jpeg" },

  { id: 5, name: "Super Fast Standing Fan", category: "Living", price: 150, salePrice: 130, hue: 10, featured: true, image: "file:///C:/Users/HP/OneDrive/Desktop/mid/images/standing%20fan.jpeg" },

  { id: 6, name: "S25 Ultra", category: "Living", price: 950, hue: 45, featured: false, image: "file:///C:/Users/HP/OneDrive/Desktop/mid/images/S25%20Ultra.jpeg" },

  { id: 7, name: "smart Phone", category: "Living", price: 800, hue: 38, featured: false, image: "file:///C:/Users/HP/OneDrive/Desktop/mid/images/samsung%20phone.jpeg" },

  { id: 8, name: "Bag and a Pair of shoes", category: "Fashion", price: 120, salePrice: 100, hue: 330, featured: true, image: "file:///C:/Users/HP/OneDrive/Desktop/mid/images/fashion.jpeg" },

  { id: 9, name: "Cotton Bath Towel", category: "Bath", price: 74, hue: 190, featured: false, image: "file:///C:/Users/HP/OneDrive/Desktop/mid/images/Towel.jpeg" },

  { id: 10, name: "Marble Soap Dish", category: "Bath", price: 97, hue: 260, featured: false, image: "file:///C:/Users/HP/OneDrive/Desktop/mid/images/soap%20Dish.jpeg" },

  { id: 11, name: "Deodorant", category: "Bath", price: 20, hue: 90, featured: false, image: "file:///C:/Users/HP/OneDrive/Desktop/mid/images/Deodorant.jpeg" },

  { id: 12, name: "Terracotta Pot", category: "Garden", price: 632, hue: 16, featured: false, image: "file:///C:/Users/HP/OneDrive/Desktop/mid/images/Terracotter%20pot.jpeg" },

  { id: 13, name: "Watering Can", category: "Garden", price: 164, hue: 50, featured: true, image: "file:///C:/Users/HP/OneDrive/Desktop/mid/images/watering%20can.jpeg" },

  { id: 14, name: "Herb Seed Kit", category: "Garden", price: 48, hue: 110, featured: false, image: "file:///C:/Users/HP/OneDrive/Desktop/mid/images/seads%20planter.jpeg" },

  { id: 15, name: "Earpod and Smart watch", category: "Living", price: 100, hue: 25, featured: true, image: "file:///C:/Users/HP/OneDrive/Desktop/mid/images/appliance.jpeg" },

  { id: 16, name: "Men's T-Shirt Gradient Color style", category: "Fashion", price: 45, hue: 25, featured: true, image: "file:///C:/Users/HP/OneDrive/Desktop/mid/images/Mens%20T-shirt.jpeg" },

  { id: 17, name: "Girl's Strappy Dress", category: "Fashion", price: 36, hue: 25, featured: true, image: "file:///C:/Users/HP/OneDrive/Desktop/mid/images/Dress.jpeg" },

  { id: 18, name: "Men's 2 in 1 Short Sleeved T-shirt and Shorts", category: "Fashion", price: 70, hue: 25, featured: true, image: "file:///C:/Users/HP/OneDrive/Desktop/mid/images/Mens%202%20in%201short.jpeg" },
];



const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];
function formatPrice(n) { return "GH₵" + n.toFixed(2); }
function currentPrice(p) { return p.salePrice ?? p.price; }
function priceHTML(p) {
  if (p.salePrice) return `<span class="price">${formatPrice(p.salePrice)} <s class="old-price">${formatPrice(p.price)}</s></span>`;
  return `<span class="price">${formatPrice(p.price)}</span>`;
}
function productMedia(p) {
  if (p.image) return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
  return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}
function productCard(p) {
  return `
<article class="card">
  <a class="card-media" href="product.html?id=${p.id}">${productMedia(p)}</a>
  <div class="card-body">
    <p class="card-cat">${p.category}</p>
    <h3 class="card-title"><a href="product.html?id=${p.id}">${p.name}</a></h3>
    <p class="card-desc">${p.description || ""}</p>
    <div class="card-foot">
      ${priceHTML(p)}
      <button class="btn btn-small" data-add="${p.id}">Add to cart</button>
    </div>
  </div>
</article>`;
}