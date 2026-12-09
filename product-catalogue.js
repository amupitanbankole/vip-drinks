const VIP_PRODUCTS = [
  {name:"Jameson Original 70cl",category:"Whisky",carton:"6",price:125000},
  {name:"Jameson Black Barrel 70cl",category:"Whisky",carton:"6",price:220000},
  {name:"Olmeca Blanco 75cl",category:"Tequila",carton:"6",price:160000},
  {name:"Olmeca Gold 75cl",category:"Tequila",carton:"6",price:170000},
  {name:"Olmeca Choco 75cl",category:"Tequila",carton:"6",price:150000},
  {name:"Martell VS 75cl",category:"Cognac & Brandy",carton:"6",price:260000},
  {name:"Martell Blue Swift 75cl",category:"Cognac & Brandy",carton:"12",price:900000},
  {name:"Martell XO",category:"Cognac & Brandy",carton:"12",price:3200000},
  {name:"Absolut 1L",category:"Vodka",carton:"12",price:210000},
  {name:"Campari Bitters 1L",category:"Liqueurs & Aperitifs",carton:"6",price:250000},
  {name:"Campari Bitters 70cl",category:"Liqueurs & Aperitifs",carton:"12",price:210000},
  {name:"Observatory 70cl",category:"Liqueurs & Aperitifs",carton:"6",price:250000},
  {name:"Don Julio 1942",category:"Tequila",carton:"6",price:2300000},
  {name:"Casamigos Reposado 75cl",category:"Tequila",carton:"6",price:730000},
  {name:"Clase Azul Reposado 70cl",category:"Tequila",carton:"6",price:1900,verify:true},
  {name:"Four Cousins Variants (Red, White, Rosé)",category:"Wine",carton:"6",price:45000},
  {name:"Glenfiddich 15 Year Old",category:"Whisky",carton:"12",price:900000},
  {name:"Glenfiddich 12 Year Old",category:"Whisky",carton:"12",price:650000},
  {name:"Glenfiddich 18 Years Old",category:"Whisky",carton:"12",price:1520000},
  {name:"Glenfiddich 21 Years Old",category:"Whisky",carton:"3",price:950000},
  {name:"Sweet Kiss Natural Red, White & Rosé 75cl",category:"Wine",carton:"6",price:40000},
  {name:"Monkey Shoulder 70cl",category:"Whisky",carton:"6",price:240000},
  {name:"Smokey Monkey 70cl",category:"Whisky",carton:"6",price:290000},
  {name:"Rémy Martin VSOP",category:"Cognac & Brandy",carton:"6",price:450000},
  {name:"Luc Belaire Rosé Fantôme 75cl",category:"Wine",carton:"6",price:350000},
  {name:"Luc Belaire Rosé 75cl",category:"Wine",carton:"6",price:320000},
  {name:"Luc Belaire Luxe Rosé 75cl",category:"Wine",carton:"6",price:250000},
  {name:"Hendrick's Gin 70cl",category:"Gin",carton:"6",price:250000},
  {name:"Jägermeister Herbal Liqueur 70cl",category:"Liqueurs & Aperitifs",carton:"6",price:95000},
  {name:"Grant's Triple Wood 12 Years",category:"Whisky",carton:"6",price:150000},
  {name:"Grant's Triple Wood",category:"Whisky",carton:"6",price:130000,sourceNote:"Source description: “x 12 x 12”"},
  {name:"Sierra Tequila Silver",category:"Tequila",carton:"12",price:160000},
  {name:"Camino 75cl",category:"Tequila",carton:"12",price:210000},
  {name:"Barcadi Blanco 75cl",category:"Rum",carton:"12",price:180000},
  {name:"Casamigos Blanco 75cl",category:"Tequila",carton:"6",price:680000},
  {name:"Dom Pérignon Brut 75cl",category:"Champagne",carton:"6",price:2250000},
  {name:"Dom Pérignon Brut Luminous 75cl",category:"Champagne",carton:"6",price:2500000,sourceNote:"Product description says x 3; carton column says by 6."},
  {name:"Louis Roederer Brut",category:"Champagne",carton:"6",price:400000},
  {name:"Louis Roederer Demi Sec",category:"Champagne",carton:"6",price:450000},
  {name:"Moët Ice Imperial 75cl",category:"Champagne",carton:"6",price:600000},
  {name:"Moët Nectar Imperial Rosé 75cl",category:"Champagne",carton:"6",price:650000},
  {name:"Veuve Clicquot Rich 75cl",category:"Champagne",carton:"6",price:710000},
  {name:"Veuve Clicquot Rich Brut 75cl",category:"Champagne",carton:"6",price:570000},
  {name:"Hennessy VS 75cl",category:"Cognac & Brandy",carton:"6",price:285000},
  {name:"Hennessy VSOP 75cl",category:"Cognac & Brandy",carton:"6",price:530000},
  {name:"Hennessy XO 75cl",category:"Cognac & Brandy",carton:"6",price:1850000},
  {name:"Glenmorangie Original 10YO Box 70cl",category:"Whisky",carton:"6",price:280000},
  {name:"Glenmorangie Lasanta 12YO Box 70cl",category:"Whisky",carton:"6",price:280000},
  {name:"Glenmorangie Quinta Ruban 14YO Box 70cl",category:"Whisky",carton:"6",price:400000},
  {name:"Glenmorangie Nectar D'Or Box 70cl",category:"Whisky",carton:"6",price:425000},
  {name:"Glenmorangie 18 Years Old Box 70cl",category:"Whisky",carton:"6",price:830000},
  {name:"Glenmorangie Signet Box 70cl",category:"Whisky",carton:"4",price:1190000},
  {name:"Glenmorangie Signet Naked 70cl",category:"Whisky",carton:"6",price:1600000},
  {name:"Belvedere Pure Naked 1L",category:"Vodka",carton:"6",price:400000},
  {name:"Jack Daniel's No. 7 70cl",category:"Whisky",carton:"12",price:300000},
  {name:"Macallan 12 Years Double Cask 70cl",category:"Whisky",carton:"12",price:1200000},
  {name:"Macallan 15 Year Whisky 70cl",category:"Whisky",carton:"12",price:2150000},
  {name:"Macallan 18 Years Whisky 70cl",category:"Whisky",carton:"12",price:4200000},
  {name:"Macallan Rare Cask Whisky 70cl",category:"Whisky",carton:"3",price:1100000},
  {name:"Louis Roederer Cristal Brut Champagne 75cl",category:"Champagne",carton:"6",price:2800000},
  {name:"William Lawson 75cl",category:"Whisky",carton:"12",price:170000}
];

const productGrid = document.querySelector("#product-grid");
const productSearch = document.querySelector("#product-search");
const categoryFilter = document.querySelector("#category-filter");
const catalogueCount = document.querySelector("#catalogue-count");
const naira = new Intl.NumberFormat("en-NG", {style:"currency",currency:"NGN",maximumFractionDigits:0});

function renderProducts() {
  if (!productGrid) return;
  const query = (productSearch?.value || "").trim().toLowerCase();
  const category = categoryFilter?.value || "all";
  const matches = VIP_PRODUCTS.filter((product) => {
    const text = `${product.name} ${product.category}`.toLowerCase();
    return text.includes(query) && (category === "all" || product.category === category);
  });
  catalogueCount.textContent = `${matches.length} of ${VIP_PRODUCTS.length} products`;
  if (!matches.length) {
    productGrid.innerHTML = '<p class="catalogue-empty">No products match your search. Try another product name or category.</p>';
    return;
  }
  productGrid.innerHTML = matches.map((product) => {
    const message = encodeURIComponent(`Hello VIP Drinks, please confirm availability and your current price for ${product.name} (carton of ${product.carton}). The Page 1 listed price is ${naira.format(product.price)}.`);
    const note = product.verify ? '<span class="product-warning">Please verify amount in source list</span>' : (product.sourceNote ? `<span class="product-warning">${product.sourceNote}</span>` : "");
    return `<article class="product-card">
      <div class="product-card-top"><span class="product-category">${product.category}</span><span class="product-carton">CARTON OF ${product.carton}</span></div>
      <h3>${product.name}</h3>
      <p class="product-price-label">PAGE 1 LISTED PRICE</p>
      <p class="product-price">${naira.format(product.price)}</p>
      ${note}
      <a class="product-enquire" href="https://wa.me/2347019100197?text=${message}" target="_blank" rel="noopener">Enquire on WhatsApp <span>↗</span></a>
    </article>`;
  }).join("");
}

productSearch?.addEventListener("input", renderProducts);
categoryFilter?.addEventListener("change", renderProducts);
renderProducts();
