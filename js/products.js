//Product Catalogue
/*const PRODUCTS = [
    {id:1, name: "", category: "", price: , hue: , featured: true, description: ""},

];
*/

const PRODUCTS = [

    // DARK CHOCOLATE
    {
        id: 1,
        name: "Niche Dark Chocolate 56%",
        category: "Chocolate Bars",
        price: 50,
        hue: 30,
        featured: true,
        image: "images/products/dark-chocolate.jpeg",
        description: "A sweet dark chocolate made with 100% Ghana cocoa, with a rich and distinctly chocolatey flavour. 56% cocoa content. 100g."
    },
    {
        id: 2,
        name: "Niche Extra Dark Chocolate 72%",
        category: "Chocolate Bars",
        price: 50,
        hue: 20,
        featured: true,
        image: "images/products/extradark.jpeg",
        description: "An intense, bitter-sweet dark chocolate made with 100% Ghana cocoa. 72% cocoa content. 100g."
    },

    // MILK CHOCOLATE
    {
        id: 3,
        name: "Niche Milk Chocolate 38%",
        category: "Chocolate Bars",
        price: 35,
        hue: 225,
        featured: true,
        image: "images/products/milk-choco.jpeg",
        description: "Creamy milk chocolate with rich caramel notes and a strong cocoa flavour. Made with 100% Ghana cocoa. 38% cocoa content. 100g."
    },
    {
        id: 4,
        name: "Niche Coconut Milk Chocolate",
        category: "Chocolate Bars",
        price: 40,
        hue: 190,
        featured: false,
        image: "images/products/coconutmilk.jpeg",
        description: "Creamy 38% milk chocolate with coconut flavour. Made with 100% Ghana cocoa. 100g."
    },
    {
        id: 5,
        name: "Niche Orange Milk Chocolate",
        category: "Chocolate Bars",
        price: 40,
        hue: 18,
        featured: false,
        image: "images/products/orangemilkchoc.jpeg",
        description: "Creamy 38% milk chocolate with orange flavour. Made with 100% Ghana cocoa. 100g."
    },
    {
        id: 6,
        name: "Niche Ginger Milk Chocolate",
        category: "Chocolate Bars",
        price: 40,
        hue: 125,
        featured: false,
        image: "images/products/gingermilk.jpeg",
        description: "Creamy 38% milk chocolate with ginger flavour. Made with 100% Ghana cocoa. 100g."
    },
    {
        id: 7,
        name: "Niche Banana Milk Chocolate",
        category: "Chocolate Bars",
        price: 40,
        hue: 55,
        featured: false,
        image: "images/products/bananamilk.jpeg",
        description: "Creamy 38% milk chocolate with banana flavour. Made with 100% Ghana cocoa. 100g."
    },
    {
        id: 8,
        name: "Niche Coffee Milk Chocolate",
        category: "Chocolate Bars",
        price: 55,
        hue: 28,
        featured: false,
        image: "images/products/coffee.jpeg",
        description: "Creamy 38% milk chocolate with coffee flavour. Made with 100% Ghana cocoa. 100g."
    },
    {
        id: 9,
        name: "Niche Honey Milk Chocolate",
        category: "Chocolate Bars",
        price: 45,
        hue: 43,
        featured: false,
        image: "images/products/honey.jpeg",
        description: "Creamy 38% milk chocolate with honey flavour. Made with 100% Ghana cocoa. 100g."
    },
    {
        id: 10,
        name: "Niche Lime Milk Chocolate",
        category: "Chocolate Bars",
        price: 40,
        hue: 90,
        featured: false,
        image: "images/products/lime.jpeg",
        description: "Creamy 38% milk chocolate with lime flavour. Made with 100% Ghana cocoa. 100g."
    },
    {
        id: 11,
        name: "Niche Strawberry Milk Chocolate",
        category: "Chocolate Bars",
        price: 50,
        hue: 0,
        featured: false,
        image: "images/products/strawberry.jpeg",
        description: "Creamy 38% milk chocolate with strawberry flavour. Made with 100% Ghana cocoa. 100g."
    },
    {
        id: 12,
        name: "Niche Mango Milk Chocolate",
        category: "Chocolate Bars",
        price: 45,
        hue: 38,
        featured: false,
        image: "images/products/mango.jpeg",
        description: "Creamy 38% milk chocolate with mango flavour. Made with 100% Ghana cocoa. 100g."
    },

    // CHOCOLATE BITES
    {
        id: 13,
        name: "Niche Dark Chocolate Bites",
        category: "Chocolate Bites",
        price: 0,
        hue: 30,
        featured: false,
        image: "images/products/redbites.jpeg",
        description: "Bite-sized pieces of Niche 56% dark chocolate. Available in packs of 5 bites and pouches of 24 bites."
    },
    {
        id: 14,
        name: "Niche Extra Dark Chocolate Bites",
        category: "Chocolate Bites",
        price: 0,
        hue: 20,
        featured: false,
        image: "images/products/extradarkbites.jpeg",
        description: "Bite-sized pieces of Niche 72% extra dark chocolate. Available in packs of 5 bites and pouches of 24 bites."
    },
    {
        id: 15,
        name: "Niche Milk Chocolate Bites",
        category: "Chocolate Bites",
        price: 0,
        hue: 225,
        featured: false,
        image: "images/products/redbites.jpeg",
        description: "Bite-sized pieces of creamy Niche 38% milk chocolate. Available in packs of 5 bites."
    },
    {
        id: 16,
        name: "Niche Milk Chocolate Variety Pouch",
        category: "Chocolate Bites",
        price: 67,
        hue: 43,
        featured: true,
        image: "images/products/varietypouch.jpeg",
        description: "An assortment of 10 milk chocolate flavours in one variety pouch. Contains 24 bites."
    },

    // COCOA POWDER
    {
        id: 17,
        name: "Niche Natural Cocoa Powder",
        category: "Cocoa Powder",
        price: 0,
        hue: 25,
        featured: true,
        image: "images/products/cocpowds.jpeg",
        description: "100% Ghana cocoa powder with an intense roasted cocoa flavour. Available in a 250g PET jar."
    },

    // CHOCOLATE DRINKS
    {
        id: 18,
        name: "Niche Instant Chocolate Drink",
        category: "Chocolate Drinks",
        price: 0,
        hue: 225,
        featured: true,
        image: "images/products/instantchoco.jpeg",
        description: "A rich chocolate drink with creamy milk smoothness, made with Ghana cocoa and a vitamin complex. 20g sachet."
    },
    {
        id: 19,
        name: "Niche Ready-to-Drink Chocolate",
        category: "Chocolate Drinks",
        price: 0,
        hue: 225,
        featured: false,
        image: "images/products/Chocodrink.jpeg",
        description: "A ready-to-drink chocolate beverage with a rich chocolate flavour and creamy milk smoothness. 250ml bottle."
    },
    {
        id: 20,
        name: "Niche Chocolate Drink Tetra Pak",
        category: "Chocolate Drinks",
        price: 0,
        hue: 225,
        featured: false,
        description: "A 250ml ready-to-drink chocolate beverage in a Tetra Pak carton with a drinking straw."
    },

    // CHOCOLATE SPREADS
    {
        id: 21,
        name: "Niche Chocolate Spread",
        category: "Chocolate Spreads",
        price: 0,
        hue: 345,
        featured: true,
        image: "images/products/cocoa-butter.png",
        description: "A smooth blend of roasted nuts and rich chocolate flavour. Available in a 250g tub."
    },
    {
        id: 22,
        name: "Niche Chocolate Spread Sachet",
        category: "Chocolate Spreads",
        price: 0,
        hue: 345,
        featured: false,
        image: "images/products/spreadsachet.jpeg",
        description: "A convenient single-serve chocolate spread sachet. 25g."
    }

];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
    return "$" + n.toFixed(2);
}

//image area builder
function productMedia(p) {
    if (p.image) {
        return ` <img src="${p.image}" alt="${p.name}" loading="lazy">`
    }
    return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}

function productCard(p) {
  return `
    <article class="card">
      <div class="card-media">${productMedia(p)}</div>
      <div class="card-body">
        <p class="card-cat">${p.category}</p>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn btn-small" data-add="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>`;
}

