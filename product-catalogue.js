const VIP_PRODUCTS = [
  {name:"Jameson Original 70cl",category:"Whisky",carton:"6",price:125000,image:"https://www.dublinandcorkdutyfree.ie/on/demandware.static/-/Library-Sites-theloop-content-ie/default/dw9791543a/images/clp/alcohol-category/jameson/430x385px-jameson-BB-doublebanner.jpg"},
  {name:"Jameson Black Barrel 70cl",category:"Whisky",carton:"6",price:220000,image:"https://www.dublinandcorkdutyfree.ie/on/demandware.static/-/Library-Sites-theloop-content-ie/default/dw9791543a/images/clp/alcohol-category/jameson/430x385px-jameson-BB-doublebanner.jpg"},
  {name:"Olmeca Blanco 75cl",category:"Tequila",carton:"6",price:160000,image:"https://blog.kakaocdn.net/dna/I29lN/btsFspfdq9V/AAAAAAAAAAAAAAAAAAAAAEXjV48ON9zWbrXTsE76RGxwMZnWdPmBJJKBaAiqFerr/img.webp?allow_ip=&allow_referer=&credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1777561199&signature=dT0bW5dTyGlsM6FnqJM7X85d4kU%3D"},
  {name:"Olmeca Gold 75cl",category:"Tequila",carton:"6",price:170000,image:"https://blog.kakaocdn.net/dna/I29lN/btsFspfdq9V/AAAAAAAAAAAAAAAAAAAAAEXjV48ON9zWbrXTsE76RGxwMZnWdPmBJJKBaAiqFerr/img.webp?allow_ip=&allow_referer=&credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1777561199&signature=dT0bW5dTyGlsM6FnqJM7X85d4kU%3D"},
  {name:"Olmeca Choco 75cl",category:"Tequila",carton:"6",price:150000,image:"https://blog.kakaocdn.net/dna/I29lN/btsFspfdq9V/AAAAAAAAAAAAAAAAAAAAAEXjV48ON9zWbrXTsE76RGxwMZnWdPmBJJKBaAiqFerr/img.webp?allow_ip=&allow_referer=&credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1777561199&signature=dT0bW5dTyGlsM6FnqJM7X85d4kU%3D"},
  {name:"Martell VS 75cl",category:"Cognac & Brandy",carton:"6",price:260000,image:"https://digitalpressroom.martell.com/wp-content/uploads/2017/10/MARTELL_FAMILY-LOOK_KV_OOH_1.25x1_RGB_3Bottles.jpg"},
  {name:"Martell Blue Swift 75cl",category:"Cognac & Brandy",carton:"12",price:900000,image:"https://digitalpressroom.martell.com/wp-content/uploads/2017/10/MARTELL_FAMILY-LOOK_KV_OOH_1.25x1_RGB_3Bottles.jpg"},
  {name:"Martell XO",category:"Cognac & Brandy",carton:"12",price:3200000,image:"https://digitalpressroom.martell.com/wp-content/uploads/2017/10/MARTELL_FAMILY-LOOK_KV_OOH_1.25x1_RGB_3Bottles.jpg"},
  {name:"Absolut 1L",category:"Vodka",carton:"12",price:210000,image:"https://kentstreetcellars.com.au/cdn/shop/products/Absolut-Vodka-1l_1200x1200.png?v=1625012720"},
  {name:"Campari Bitters 1L",category:"Liqueurs & Aperitifs",carton:"6",price:250000,image:"https://desaonline.vtexassets.com/arquivos/ids/156576-2000-2000?aspect=true&height=2000&v=637322504491430000&width=2000"},
  {name:"Campari Bitters 70cl",category:"Liqueurs & Aperitifs",carton:"12",price:210000,image:"https://desaonline.vtexassets.com/arquivos/ids/156576-2000-2000?aspect=true&height=2000&v=637322504491430000&width=2000"},
  {name:"Observatory 70cl",category:"Liqueurs & Aperitifs",carton:"6",price:250000,image:"https://desaonline.vtexassets.com/arquivos/ids/156576-2000-2000?aspect=true&height=2000&v=637322504491430000&width=2000"},
  {name:"Don Julio 1942",category:"Tequila",carton:"6",price:2300000,image:"https://horecanews.it/uploads/images/202410/image_870x_671f8f514df44.jpg"},
  {name:"Casamigos Reposado 75cl",category:"Tequila",carton:"6",price:730000,image:"https://horecanews.it/uploads/images/202410/image_870x_671f8f514df44.jpg"},
  {name:"Clase Azul Reposado 70cl",category:"Tequila",carton:"6",price:1900,verify:true,image:"https://horecanews.it/uploads/images/202410/image_870x_671f8f514df44.jpg"},
  {name:"Four Cousins Variants (Red, White, Rosé)",category:"Wine",carton:"6",price:45000,image:"https://www.supermart.ng/cdn/shop/files/spar10237.jpg?v=1689114521&width=1214"},
  {name:"Glenfiddich 15 Year Old",category:"Whisky",carton:"12",price:900000,image:"https://woodencork.com/cdn/shop/products/Glenfiddich-Scotch-Collection-Bundle.jpg?v=1699066779"},
  {name:"Glenfiddich 12 Year Old",category:"Whisky",carton:"12",price:650000,image:"https://woodencork.com/cdn/shop/products/Glenfiddich-Scotch-Collection-Bundle.jpg?v=1699066779"},
  {name:"Glenfiddich 18 Years Old",category:"Whisky",carton:"12",price:1520000,image:"https://woodencork.com/cdn/shop/products/Glenfiddich-Scotch-Collection-Bundle.jpg?v=1699066779"},
  {name:"Glenfiddich 21 Years Old",category:"Whisky",carton:"3",price:950000,image:"https://woodencork.com/cdn/shop/products/Glenfiddich-Scotch-Collection-Bundle.jpg?v=1699066779"},
  {name:"Sweet Kiss Natural Red, White & Rosé 75cl",category:"Wine",carton:"6",price:40000,image:"https://www.supermart.ng/cdn/shop/files/spar10237.jpg?v=1689114521&width=1214"},
  {name:"Monkey Shoulder 70cl",category:"Whisky",carton:"6",price:240000,image:"https://scotchwhisky.com/images/media/d25f51448e5a33ecd801b3868415e04e.jpg"},
  {name:"Smokey Monkey 70cl",category:"Whisky",carton:"6",price:290000,image:"https://scotchwhisky.com/images/media/d25f51448e5a33ecd801b3868415e04e.jpg"},
  {name:"Rémy Martin VSOP",category:"Cognac & Brandy",carton:"6",price:450000,image:"https://vzboltay.com/uploads-retina/posts/2015-09/1442332402_remy-martin.jpg"},
  {name:"Luc Belaire Rosé Fantôme 75cl",category:"Wine",carton:"6",price:350000,image:"https://booze.ng/wp-content/uploads/2024/10/8244-1-1.jpg"},
  {name:"Luc Belaire Rosé 75cl",category:"Wine",carton:"6",price:320000,image:"https://booze.ng/wp-content/uploads/2024/10/8244-1-1.jpg"},
  {name:"Luc Belaire Luxe Rosé 75cl",category:"Wine",carton:"6",price:250000,image:"https://booze.ng/wp-content/uploads/2024/10/8244-1-1.jpg"},
  {name:"Hendrick's Gin 70cl",category:"Gin",carton:"6",price:250000,image:"https://desaonline.vtexassets.com/arquivos/ids/156576-2000-2000?aspect=true&height=2000&v=637322504491430000&width=2000"},
  {name:"Jägermeister Herbal Liqueur 70cl",category:"Liqueurs & Aperitifs",carton:"6",price:95000,image:"https://desaonline.vtexassets.com/arquivos/ids/156576-2000-2000?aspect=true&height=2000&v=637322504491430000&width=2000"},
  {name:"Grant's Triple Wood 12 Years",category:"Whisky",carton:"6",price:150000,image:"https://woodencork.com/cdn/shop/products/Glenfiddich-Scotch-Collection-Bundle.jpg?v=1699066779"},
  {name:"Grant's Triple Wood",category:"Whisky",carton:"6",price:130000,sourceNote:"Source description: “x 12 x 12”",image:"https://woodencork.com/cdn/shop/products/Glenfiddich-Scotch-Collection-Bundle.jpg?v=1699066779"},
  {name:"Sierra Tequila Silver",category:"Tequila",carton:"12",price:160000,image:"https://horecanews.it/uploads/images/202410/image_870x_671f8f514df44.jpg"},
  {name:"Camino 75cl",category:"Tequila",carton:"12",price:210000,image:"https://horecanews.it/uploads/images/202410/image_870x_671f8f514df44.jpg"},
  {name:"Barcadi Blanco 75cl",category:"Rum",carton:"12",price:180000,image:"https://horecanews.it/uploads/images/202410/image_870x_671f8f514df44.jpg"},
  {name:"Casamigos Blanco 75cl",category:"Tequila",carton:"6",price:680000,image:"https://horecanews.it/uploads/images/202410/image_870x_671f8f514df44.jpg"},
  {name:"Dom Pérignon Brut 75cl",category:"Champagne",carton:"6",price:2250000,image:"https://www.qantas.com/content/dam/qantas/merchandising/loyalty/qantas-wine-use-points-champagne.jpg/jcr%3Acontent/renditions/article.tablet.small.jpg"},
  {name:"Dom Pérignon Brut Luminous 75cl",category:"Champagne",carton:"6",price:2500000,sourceNote:"Product description says x 3; carton column says by 6.",image:"https://www.qantas.com/content/dam/qantas/merchandising/loyalty/qantas-wine-use-points-champagne.jpg/jcr%3Acontent/renditions/article.tablet.small.jpg"},
  {name:"Louis Roederer Brut",category:"Champagne",carton:"6",price:400000,image:"https://www.qantas.com/content/dam/qantas/merchandising/loyalty/qantas-wine-use-points-champagne.jpg/jcr%3Acontent/renditions/article.tablet.small.jpg"},
  {name:"Louis Roederer Demi Sec",category:"Champagne",carton:"6",price:450000,image:"https://www.qantas.com/content/dam/qantas/merchandising/loyalty/qantas-wine-use-points-champagne.jpg/jcr%3Acontent/renditions/article.tablet.small.jpg"},
  {name:"Moët Ice Imperial 75cl",category:"Champagne",carton:"6",price:600000,image:"https://www.qantas.com/content/dam/qantas/merchandising/loyalty/qantas-wine-use-points-champagne.jpg/jcr%3Acontent/renditions/article.tablet.small.jpg"},
  {name:"Moët Nectar Imperial Rosé 75cl",category:"Champagne",carton:"6",price:650000,image:"https://www.qantas.com/content/dam/qantas/merchandising/loyalty/qantas-wine-use-points-champagne.jpg/jcr%3Acontent/renditions/article.tablet.small.jpg"},
  {name:"Veuve Clicquot Rich 75cl",category:"Champagne",carton:"6",price:710000,image:"https://www.qantas.com/content/dam/qantas/merchandising/loyalty/qantas-wine-use-points-champagne.jpg/jcr%3Acontent/renditions/article.tablet.small.jpg"},
  {name:"Veuve Clicquot Rich Brut 75cl",category:"Champagne",carton:"6",price:570000,image:"https://www.qantas.com/content/dam/qantas/merchandising/loyalty/qantas-wine-use-points-champagne.jpg/jcr%3Acontent/renditions/article.tablet.small.jpg"},
  {name:"Hennessy VS 75cl",category:"Cognac & Brandy",carton:"6",price:285000,image:"https://senseoftaste.com.au/cdn/shop/files/HennessyHouseCollection_1024x1024.jpg?v=1764710195"},
  {name:"Hennessy VSOP 75cl",category:"Cognac & Brandy",carton:"6",price:530000,image:"https://senseoftaste.com.au/cdn/shop/files/HennessyHouseCollection_1024x1024.jpg?v=1764710195"},
  {name:"Hennessy XO 75cl",category:"Cognac & Brandy",carton:"6",price:1850000,image:"https://senseoftaste.com.au/cdn/shop/files/HennessyHouseCollection_1024x1024.jpg?v=1764710195"},
  {name:"Glenmorangie Original 10YO Box 70cl",category:"Whisky",carton:"6",price:280000,image:"https://theliquorbros.com/cdn/shop/articles/bottles-3-1200x837.webp?v=1701808264"},
  {name:"Glenmorangie Lasanta 12YO Box 70cl",category:"Whisky",carton:"6",price:280000,image:"https://theliquorbros.com/cdn/shop/articles/bottles-3-1200x837.webp?v=1701808264"},
  {name:"Glenmorangie Quinta Ruban 14YO Box 70cl",category:"Whisky",carton:"6",price:400000,image:"https://theliquorbros.com/cdn/shop/articles/bottles-3-1200x837.webp?v=1701808264"},
  {name:"Glenmorangie Nectar D'Or Box 70cl",category:"Whisky",carton:"6",price:425000,image:"https://theliquorbros.com/cdn/shop/articles/bottles-3-1200x837.webp?v=1701808264"},
  {name:"Glenmorangie 18 Years Old Box 70cl",category:"Whisky",carton:"6",price:830000,image:"https://theliquorbros.com/cdn/shop/articles/bottles-3-1200x837.webp?v=1701808264"},
  {name:"Glenmorangie Signet Box 70cl",category:"Whisky",carton:"4",price:1190000,image:"https://theliquorbros.com/cdn/shop/articles/bottles-3-1200x837.webp?v=1701808264"},
  {name:"Glenmorangie Signet Naked 70cl",category:"Whisky",carton:"6",price:1600000,image:"https://theliquorbros.com/cdn/shop/articles/bottles-3-1200x837.webp?v=1701808264"},
  {name:"Belvedere Pure Naked 1L",category:"Vodka",carton:"6",price:400000,image:"https://attenza.net/media/catalog/products/images/2111_0_AlixRBw.jpg"},
  {name:"Jack Daniel's No. 7 70cl",category:"Whisky",carton:"12",price:300000,image:"https://woodencork.com/cdn/shop/products/Glenfiddich-Scotch-Collection-Bundle.jpg?v=1699066779"},
  {name:"Macallan 12 Years Double Cask 70cl",category:"Whisky",carton:"12",price:1200000,image:"https://theliquidcollection.com/cdn/shop/files/12and15and18.webp?v=1761528596&width=600"},
  {name:"Macallan 15 Year Whisky 70cl",category:"Whisky",carton:"12",price:2150000,image:"https://theliquidcollection.com/cdn/shop/files/12and15and18.webp?v=1761528596&width=600"},
  {name:"Macallan 18 Years Whisky 70cl",category:"Whisky",carton:"12",price:4200000,image:"https://theliquidcollection.com/cdn/shop/files/12and15and18.webp?v=1761528596&width=600"},
  {name:"Macallan Rare Cask Whisky 70cl",category:"Whisky",carton:"3",price:1100000,image:"https://theliquidcollection.com/cdn/shop/files/12and15and18.webp?v=1761528596&width=600"},
  {name:"Louis Roederer Cristal Brut Champagne 75cl",category:"Champagne",carton:"6",price:2800000,image:"https://westgarthwines.com/cdn/shop/files/louis-roederer-cristal-champagne-france-1082542_600x.png?v=1719408168"},
  {name:"William Lawson 75cl",category:"Whisky",carton:"12",price:170000,image:"https://woodencork.com/cdn/shop/products/Glenfiddich-Scotch-Collection-Bundle.jpg?v=1699066779"}
];

const productGrid = document.querySelector("#product-grid");
const productSearch = document.querySelector("#product-search");
const categoryFilter = document.querySelector("#category-filter");
const catalogueCount = document.querySelector("#catalogue-count");
const naira = new Intl.NumberFormat("en-NG", {style:"currency",currency:"NGN",maximumFractionDigits:0});


function describeProduct(product) {
  const n = product.name.toLowerCase();
  if (n.includes("jameson")) return n.includes("black barrel")
    ? "A richer Irish whiskey expression, suited to sipping or serving in classic whiskey cocktails."
    : "A well-known Irish whiskey with a smooth, versatile profile for relaxed sipping and mixed serves.";
  if (n.includes("olmeca")) return n.includes("choco")
    ? "A chocolate-flavoured tequila liqueur-style expression for distinctive serves and cocktail menus."
    : n.includes("gold")
      ? "A golden tequila expression for sipping or mixing into classic tequila cocktails."
      : "A blanco tequila with a clear, fresh style for margaritas and other tequila-based cocktails.";
  if (n.includes("martell")) return n.includes("xo")
    ? "A prestige cognac expression presented for considered sipping and premium hospitality."
    : n.includes("blue swift")
      ? "A distinctive Martell cognac expression finished in bourbon casks, for sipping or premium serves."
      : "A classic French cognac from Martell, suitable for neat pours and refined mixed drinks.";
  if (n.includes("absolut")) return "A versatile Swedish vodka for classic cocktails, long drinks and bar service.";
  if (n.includes("campari")) return "A distinctive Italian bitter aperitif, often used in Negroni and spritz-style cocktails.";
  if (n.includes("observatory")) return "A spirits selection from the supplier list. Contact VIP Drinks to confirm the exact style and availability.";
  if (n.includes("don julio")) return "A premium aged tequila presentation, suited to sipping and premium bar selections.";
  if (n.includes("casamigos")) return n.includes("reposado")
    ? "A reposado tequila aged in oak, suited to sipping or elevated tequila cocktails."
    : "A blanco tequila with a clean profile for sipping and classic tequila cocktails.";
  if (n.includes("clase azul")) return "A distinctive reposado tequila recognised for its decorative ceramic bottle and premium presentation.";
  if (n.includes("sierra tequila")) return "A silver tequila option for shots, margaritas and other classic tequila serves.";
  if (n.includes("camino")) return "A tequila selection for bar service and tequila-based cocktails. Confirm the exact expression when ordering.";
  if (n.includes("four cousins")) return "A South African wine range listed in red, white and rosé variants; a versatile option for casual dining and gatherings.";
  if (n.includes("sweet kiss")) return "A fruit-forward natural wine range available in red, white and rosé variants.";
  if (n.includes("glenfiddich")) return "A single malt Scotch whisky from Glenfiddich. The age statement identifies this expression in the range.";
  if (n.includes("monkey shoulder")) return "A blended malt Scotch whisky created for easy sipping and mixing in contemporary whisky cocktails.";
  if (n.includes("smokey monkey")) return "A smoky-style whisky expression for customers who enjoy a more pronounced peated character.";
  if (n.includes("rémy") || n.includes("remy")) return "A French cognac from Rémy Martin, suitable for sipping and premium after-dinner service.";
  if (n.includes("luc belaire")) return n.includes("fantôme")
    ? "A rosé sparkling wine in Belaire's distinctive illuminated-bottle presentation."
    : n.includes("luxe")
      ? "A rosé sparkling wine with an elegant presentation for celebrations and special occasions."
      : "A rosé sparkling wine suited to celebrations, gifting and sparkling-wine service.";
  if (n.includes("hendrick")) return "A Scottish gin known for its cucumber and rose botanical character, ideal for a distinctive gin and tonic.";
  if (n.includes("jägermeister")) return "A German herbal liqueur commonly served chilled or used in contemporary mixed drinks.";
  if (n.includes("grant's")) return n.includes("12 years")
    ? "A 12-year-old blended Scotch whisky for sipping or premium whisky service."
    : "A blended Scotch whisky matured in different cask types, suitable for everyday pours and mixed serves.";
  if (n.includes("barcadi") || n.includes("bacardi")) return "A white rum style suited to mojitos, daiquiris and other classic rum cocktails.";
  if (n.includes("dom pérignon")) return n.includes("luminous")
    ? "A prestige vintage Champagne in a luminous-label presentation, suited to celebrations and premium gifting."
    : "A prestige vintage Champagne for milestone celebrations, gifting and premium hospitality.";
  if (n.includes("louis roederer cristal")) return "A prestige cuvée Champagne recognised for its refined presentation and celebratory appeal.";
  if (n.includes("louis roederer")) return n.includes("demi sec")
    ? "A Champagne with a softer, sweeter style, suitable for dessert pairings and celebratory service."
    : "A classic brut Champagne from Louis Roederer for aperitif service and celebrations.";
  if (n.includes("moët")) return n.includes("nectar")
    ? "A rosé Champagne with a richer, fruit-led style for celebrations and special occasions."
    : "A lively Champagne expression designed for chilled, celebratory serving.";
  if (n.includes("veuve clicquot")) return n.includes("rich brut")
    ? "A Champagne expression from Veuve Clicquot with a brut style for chilled service and celebrations."
    : "A versatile Champagne from Veuve Clicquot, suitable for celebrations and cocktail-inspired serves.";
  if (n.includes("hennessy")) return n.includes("xo")
    ? "A prestigious extra-old cognac expression for slow sipping and premium gifting."
    : n.includes("vsop")
      ? "A balanced, aged cognac expression suited to sipping and premium cocktail service."
      : "A classic Hennessy cognac expression for neat pours, on ice or in mixed drinks.";
  if (n.includes("glenmorangie")) return n.includes("signet")
    ? "A distinctive Glenmorangie single malt presented as one of the range's premium expressions."
    : n.includes("lasanta")
      ? "A Highland single malt finished in sherry casks, offering a richer style."
      : n.includes("quinta ruban")
        ? "A Highland single malt finished in port casks, known for its deeper, fruit-led character."
        : n.includes("nectar")
          ? "A Glenmorangie single malt with a dessert-inspired cask influence and rich style."
          : n.includes("18 years")
            ? "An 18-year-old Highland single malt for considered sipping and premium whisky collections."
            : "A Highland single malt Scotch whisky with a smooth, approachable house style.";
  if (n.includes("belvedere")) return "A Polish rye vodka suited to premium cocktails, martinis and chilled service.";
  if (n.includes("jack daniel")) return "The familiar Tennessee whiskey No. 7, suitable for sipping, highballs and classic bar serves.";
  if (n.includes("macallan")) return n.includes("rare cask")
    ? "A premium single malt Scotch whisky expression selected for its distinctive cask-led character."
    : "A Speyside single malt Scotch whisky. Its age statement and cask description distinguish this expression.";
  if (n.includes("william lawson")) return "A blended Scotch whisky suited to relaxed serves, highballs and everyday bar menus.";
  if (product.category === "Champagne") return "A sparkling wine selection for celebrations, gifting and premium hospitality.";
  if (product.category === "Wine") return "A wine selection suited to dining, entertaining and retail shelves.";
  if (product.category === "Tequila") return "A tequila selection for sipping and classic tequila-based cocktails.";
  if (product.category === "Whisky") return "A whisky selection for sipping, gifting and bar service.";
  if (product.category === "Cognac & Brandy") return "A cognac and brandy selection for neat pours and premium hospitality.";
  if (product.category === "Vodka") return "A versatile vodka for cocktails, long drinks and bar service.";
  if (product.category === "Gin") return "A gin selection suited to gin and tonics and classic cocktails.";
  if (product.category === "Rum") return "A rum selection for classic cocktails and mixed drinks.";
  return "A distinctive spirits selection. Contact VIP Drinks for product details and availability.";
}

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
    const message = encodeURIComponent(`Hello VIP Drinks, please confirm availability and your current price for ${product.name} (carton of ${product.carton}). The Page 1 listed per-bottle price is ${naira.format(product.price)}. Carton packaging: ${product.carton} bottles.`);
    const note = product.verify ? '<span class="product-warning">Please verify amount in source list</span>' : (product.sourceNote ? `<span class="product-warning">${product.sourceNote}</span>` : "");
    return `<article class="product-card">
      <div class="product-image-wrap"><img class="product-image" src="${product.image}" alt="${product.name} bottle image" loading="lazy" referrerpolicy="no-referrer"><span class="product-carton">CARTON OF ${product.carton}</span></div>
      <div class="product-card-details"><span class="product-category">${product.category}</span><h3>${product.name}</h3><p class="product-description">${describeProduct(product)}</p><p class="product-price-label">PRICE PER BOTTLE</p><p class="product-price">${naira.format(product.price)} <small>/ bottle</small></p></div>
      ${note}
      <a class="product-enquire" href="https://wa.me/2347019100197?text=${message}" target="_blank" rel="noopener">Enquire on WhatsApp <span>↗</span></a>
    </article>`;
  }).join("");
}

productSearch?.addEventListener("input", renderProducts);
categoryFilter?.addEventListener("change", renderProducts);
renderProducts();
