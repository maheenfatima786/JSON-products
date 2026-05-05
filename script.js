const colorMap = {
  "White": "#ffffff",
  "Beige": "#f5f0e0",
  "Brown": "#7b4a2d",
  "Black": "#222222",
  "Emerald": "#4a7c3f",
  "Maroon": "#800000"
};

const grid = document.getElementById("product-grid");

fetch("products.json")
  .then(res => res.json())
  .then(products => {

    products.forEach(product => {

      const card = document.createElement("div");
      const currencySymbol = "R";
      card.className = "card";

      // DEFAULT VARIANT (first one)
      let currentVariant = product.variants[0];

      card.innerHTML = `
        <div class="card-img">
          <img src="${currentVariant.image}" alt="${product.name}">
        </div>

        <div class="card-body">
          <div class="card-brand">${product.brand}</div>
          <div class="card-name">${product.name}</div>

          <div class="card-price">
            ${currencySymbol} ${product.price.toLocaleString()} ${product.currency}
          </div>

          ${
            product.instock
              ? '<span class="card-stock in-stock">In Stock</span>'
              : '<span class="card-stock out-of-stock">Out of Stock</span>'
          }

          <div class="card-desc">${product.description}</div>

          <!-- SIZE WILL CHANGE HERE -->
          <div class="card-size">
            Size: <span class="size-text">${currentVariant.size}</span>
          </div>

          <div class="card-colors"></div>
        </div>
      `;

      const img = card.querySelector("img");
      const colorBox = card.querySelector(".card-colors");
      const sizeText = card.querySelector(".size-text");

      // COLOR VARIANTS
      product.variants.forEach(variant => {

        const dot = document.createElement("span");
        dot.className = "color-dot";

        dot.style.backgroundColor = colorMap[variant.color] || "#ccc";
        dot.title = variant.color;
        dot.style.cursor = "pointer";

        // CLICK → CHANGE IMAGE + SIZE
        dot.addEventListener("click", () => {

          img.src = variant.image;
          sizeText.textContent = variant.size;

        });

        colorBox.appendChild(dot);
      });

      grid.appendChild(card);
    });

  })
  .catch(err => {
    console.error("Error loading JSON:", err);
  });