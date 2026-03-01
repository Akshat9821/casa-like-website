/* ============================================================
   LeatherLux – Store (Product Data + Cart/Wishlist State)
   ============================================================ */

const PRODUCTS = [
  {
    id: 'coaster-tan-6',
    name: 'Tan Leatherite Coaster Set',
    subtitle: 'Set of 6 – with Holder',
    collection: 'Desert Dream',
    category: 'dining',
    price: 899,
    mrp: 1299,
    badge: 'Bestseller',
    images: ['images/coaster_set.png', 'images/placemat_set.png'],
    colours: ['#C19A6B','#3D2B1F','#C2571A','#2D5016'],
    sizes: ['Set of 6', 'Set of 8', 'Set of 12'],
    description: `Protect your furniture in style with this premium tan leatherite coaster set. Crafted from high-grade faux leather with hand-stitched edges, these coasters bring a warm, inviting aesthetic to any table.`,
    features: [
      '6 Premium Coasters + stylish holder',
      'Each Coaster: 4×4 inches',
      'Hand-stitched contrast border',
      'Prevents water rings, stains & heat damage',
      'Easy wipe-clean surface',
      'Compact holder for easy storage',
    ],
    dimensions: 'Each: 4×4 in | Holder: 4.5×4.5×2.5 in',
    material: 'Premium Leatherite (Faux Leather)',
    rating: 4.8,
    reviews: 124,
    inStock: true,
    tags: ['coaster','dining','tan','desert-dream'],
  },
  {
    id: 'placemat-dark-set4',
    name: 'Dark Chocolate Placemat Set',
    subtitle: 'Set of 4 – Dining Table Mats',
    collection: 'Celestial Charm',
    category: 'dining',
    price: 1199,
    mrp: 1699,
    badge: 'Sale',
    images: ['images/placemat_set.png', 'images/coaster_set.png'],
    colours: ['#3D2B1F','#C19A6B','#2D5016'],
    sizes: ['Set of 2', 'Set of 4', 'Set of 6'],
    description: `Transform your dining experience with these luxurious dark chocolate leatherite placemats. Water-resistant, heat-proof and effortlessly elegant — they are a statement in every meal.`,
    features: [
      'Set of 4 matching placemats',
      'Each Mat: 17×11 inches',
      'Water & heat resistant surface',
      'Non-slip backing',
      'Hand-stitched edges',
      'Easy wipe-clean',
    ],
    dimensions: 'Each: 17×11 in',
    material: 'Premium Leatherite (Faux Leather)',
    rating: 4.7,
    reviews: 89,
    inStock: true,
    tags: ['placemat','dining','dark','celestial-charm'],
  },
  {
    id: 'jewelry-box-tan',
    name: 'Tan Leatherite Jewellery Box',
    subtitle: 'Multi-compartment with Gold Trim',
    collection: 'Desert Dream',
    category: 'home-decor',
    price: 1599,
    mrp: 2299,
    badge: 'New',
    images: ['images/jewelry_box.png','images/butler_tray.png'],
    colours: ['#C19A6B','#1C0F05','#8B3A0F'],
    sizes: ['Small', 'Medium', 'Large'],
    description: `An elegant jewellery box that combines beauty with functionality. Wrapped in premium tan leatherite with gold-finish hardware and a plush velvet interior, it keeps your treasures safe and organised.`,
    features: [
      'Multi-compartment lay-flat design',
      'Plush velvet interior lining',
      'Gold-finish hardware & trim',
      'Magnetic closure for security',
      'Strap pockets for necklaces',
      'Ring rolls & earring pad included',
    ],
    dimensions: '10×6×3.5 in',
    material: 'Premium Leatherite exterior, Velvet interior',
    rating: 4.9,
    reviews: 67,
    inStock: true,
    tags: ['jewelry-box','home-decor','tan','desert-dream'],
  },
  {
    id: 'butler-tray-tan',
    name: 'Leatherite Butler Tray Table',
    subtitle: 'Folding X-Stand with Tan Tray',
    collection: 'Desert Dream',
    category: 'storage',
    price: 3499,
    mrp: 4999,
    badge: 'Premium',
    images: ['images/butler_tray.png','images/jewelry_box.png'],
    colours: ['#C19A6B','#3D2B1F'],
    sizes: ['Standard'],
    description: `The perfect companion for breakfast in bed, afternoon tea, or living room serving. This butler tray table combines a tan leatherite tray top with a solid wood folding X-frame for timeless elegance.`,
    features: [
      'Tan leatherite tray with raised edges',
      'Solid wood folding X-stand',
      'Brass-finish fold-lock joints',
      'Folds flat for easy storage',
      'Handles integrated into tray sides',
      'Weight capacity: 5 kg',
    ],
    dimensions: 'Tray: 22×14 in | Height: 24 in',
    material: 'Premium Leatherite + Solid Sheesham Wood',
    rating: 4.9,
    reviews: 42,
    inStock: true,
    tags: ['butler-tray','storage','tan','desert-dream'],
  },
  {
    id: 'cutlery-holder-dark',
    name: 'Dark Leatherite Cutlery Holder',
    subtitle: '4-Compartment Table Organiser',
    collection: 'Celestial Charm',
    category: 'dining',
    price: 699,
    mrp: 999,
    badge: 'Bestseller',
    images: ['images/cutlery_holder.png','images/placemat_set.png'],
    colours: ['#3D2B1F','#C19A6B','#C2571A'],
    sizes: ['3-Slot', '4-Slot'],
    description: `Keep your dining table beautifully organised with this hand-stitched leatherite cutlery holder. Four spacious compartments hold forks, knives, spoons and more — a refined touch for any table setting.`,
    features: [
      '4 spacious compartments',
      'Removable inner dividers',
      'Hand-stitched contrast edges',
      'Anti-slip rubber base',
      'Easy to clean',
      'Holds full cutlery sets for 6',
    ],
    dimensions: '7×4×5 in',
    material: 'Premium Leatherite (Faux Leather)',
    rating: 4.6,
    reviews: 98,
    inStock: true,
    tags: ['cutlery-holder','dining','dark','celestial-charm'],
  },
  {
    id: 'coaster-burnt-orange',
    name: 'Burnt Orange Coaster Set',
    subtitle: 'Set of 6 – Tangerine Twilight',
    collection: 'Tangerine Twilight',
    category: 'dining',
    price: 899,
    mrp: 1299,
    badge: 'Hot',
    images: ['images/coaster_set.png','images/cutlery_holder.png'],
    colours: ['#C2571A','#C19A6B','#2D5016'],
    sizes: ['Set of 6', 'Set of 8'],
    description: `Bring warmth and energy to your tablespace with these vibrant burnt orange leatherite coasters. They make a bold statement while expertly protecting your surfaces from heat and moisture.`,
    features: [
      '6 Premium coasters in burnt orange',
      'Each Coaster: 4×4 inches',
      'Hand-stitched tan contrast border',
      'Superior heat & moisture protection',
      'Easy wipe-clean faux leather surface',
      'Compact matching holder included',
    ],
    dimensions: 'Each: 4×4 in',
    material: 'Premium Leatherite (Faux Leather)',
    rating: 4.8,
    reviews: 73,
    inStock: true,
    tags: ['coaster','dining','orange','tangerine-twilight'],
  },
  {
    id: 'organizer-tray-dark',
    name: 'Leatherite Desk Organiser Tray',
    subtitle: 'Multi-Compartment Desk Accessory',
    collection: 'Celestial Charm',
    category: 'storage',
    price: 1099,
    mrp: 1599,
    badge: 'New',
    images: ['images/cutlery_holder.png','images/jewelry_box.png'],
    colours: ['#3D2B1F','#C19A6B','#8B3A0F'],
    sizes: ['Small', 'Large'],
    description: `Elevate your workspace with this premium dark leatherite desk organiser. Multiple compartments keep your stationery, devices and accessories neatly in place — turning your desk into a luxury workspace.`,
    features: [
      'Multiple compartments of varied sizes',
      'Cable management slot',
      'Phone holder compartment',
      'Anti-slip felt base',
      'Wipe-clean leatherite surface',
      'Seamless stitched edges',
    ],
    dimensions: '12×8×2.5 in',
    material: 'Premium Leatherite (Faux Leather)',
    rating: 4.7,
    reviews: 55,
    inStock: true,
    tags: ['organizer-tray','storage','dark','celestial-charm'],
  },
  {
    id: 'placemat-green-set4',
    name: 'Forest Green Placemat Set',
    subtitle: 'Set of 4 – Emerald Essence',
    collection: 'Emerald Essence',
    category: 'dining',
    price: 1199,
    mrp: 1699,
    badge: null,
    images: ['images/placemat_set.png','images/coaster_set.png'],
    colours: ['#2D5016','#C19A6B','#3D2B1F'],
    sizes: ['Set of 2', 'Set of 4', 'Set of 6'],
    description: `Bring the lush tranquillity of an emerald forest to your dining table with these forest green leatherite placemats. Rich, deep green tones create an atmosphere of sophisticated calm.`,
    features: [
      'Set of 4 matching forest green placemats',
      'Each Mat: 17×11 inches',
      'Water & heat resistant',
      'Non-slip backing',
      'Hand-stitched lighter contrast border',
      'Easy to clean and maintain',
    ],
    dimensions: 'Each: 17×11 in',
    material: 'Premium Leatherite (Faux Leather)',
    rating: 4.5,
    reviews: 34,
    inStock: true,
    tags: ['placemat','dining','green','emerald-essence'],
  },
];

/* ─── Cart & Wishlist State ──────────────────────────── */
const Store = {
  cart: JSON.parse(localStorage.getItem('ll_cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('ll_wishlist') || '[]'),

  saveCart() { localStorage.setItem('ll_cart', JSON.stringify(this.cart)); },
  saveWishlist() { localStorage.setItem('ll_wishlist', JSON.stringify(this.wishlist)); },

  addToCart(productId, qty = 1, colour = null, size = null) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return false;
    const key = `${productId}-${colour || 'default'}-${size || 'default'}`;
    const existing = this.cart.find(i => i.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      this.cart.push({
        key, productId, qty,
        colour: colour || product.colours[0],
        size: size || product.sizes[0],
        name: product.name,
        price: product.price,
        image: product.images[0],
      });
    }
    this.saveCart();
    this.notifyCartUpdate();
    return true;
  },

  removeFromCart(key) {
    this.cart = this.cart.filter(i => i.key !== key);
    this.saveCart();
    this.notifyCartUpdate();
  },

  updateQty(key, delta) {
    const item = this.cart.find(i => i.key === key);
    if (!item) return;
    item.qty = Math.max(1, item.qty + delta);
    this.saveCart();
    this.notifyCartUpdate();
  },

  cartTotal() {
    return this.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  },

  cartCount() {
    return this.cart.reduce((sum, i) => sum + i.qty, 0);
  },

  toggleWishlist(productId) {
    const idx = this.wishlist.indexOf(productId);
    if (idx === -1) { this.wishlist.push(productId); }
    else            { this.wishlist.splice(idx, 1); }
    this.saveWishlist();
    this.notifyWishlistUpdate();
    return idx === -1; // returns true if now wishlisted
  },

  isWishlisted(productId) {
    return this.wishlist.includes(productId);
  },

  wishlistCount() { return this.wishlist.length; },

  notifyCartUpdate()     { document.dispatchEvent(new CustomEvent('cartUpdated')); },
  notifyWishlistUpdate() { document.dispatchEvent(new CustomEvent('wishlistUpdated')); },

  getProduct(id) { return PRODUCTS.find(p => p.id === id); },

  getRelated(id, limit = 4) {
    const p = this.getProduct(id);
    if (!p) return [];
    return PRODUCTS.filter(q => q.id !== id && (q.category === p.category || q.collection === p.collection)).slice(0, limit);
  },

  filterProducts({ category, collection, tag, search } = {}) {
    return PRODUCTS.filter(p => {
      if (category   && p.category   !== category)                       return false;
      if (collection && p.collection.toLowerCase().replace(/ /g,'-') !== collection) return false;
      if (tag        && !p.tags.includes(tag))                           return false;
      if (search     && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  },
};

window.Store    = Store;
window.PRODUCTS = PRODUCTS;
