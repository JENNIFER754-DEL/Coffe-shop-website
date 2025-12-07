const sectionMap = {
  coffee: 'coffee-section',
  desserts: 'desserts-section',
  milkshakes: 'milkshakes-section',
  bites: 'bites-section',
  'coffee-beans': 'coffee-beans-section'
};


fetch('./product.json')
.then(res => res.json())
.then(menuData => {

  Object.keys(menuData).forEach(section => {
    const products = menuData[section];
    const wrapperClass = sectionMap[section];
    const sectionWrapper = document.querySelector(`.${wrapperClass}`);

    if(!sectionWrapper) return;

    // container for this section
    const gridContainer = sectionWrapper.querySelector('.product-grid');
    if(!gridContainer) return;

  // #generating html for each product
  products.forEach(product => {
    const price = (product.priceCents / 100).toFixed(2);
    let stars = '';
    for (let i = 0; i < 5; i++) {
      if (i < product.rating.stars) {
        stars += '★';
      } else {
        stars += '☆';
      }
    }
    stars += ` (${product.rating.count})`;
    const html = `
      <div class="offer">
        <div class="offer-image-preview">
          <img src="${product.image}" alt="${product.name}">
        </div>
        <div>
          <div class="offer-product-details">
            <p>${product.name}</p>
          </div>
          <div class="product-rating">
           ${stars}
            </div>
          <div class="price-and-order">
            <p class="price">$${price}</p>
            <button class="order-button js-order-button" data-product-id = "${product.id}">
            Add to Cart</button>
          </div>
        </div>
      </div>
    `;
    gridContainer.insertAdjacentHTML('beforeend', html);
  });

  function updateCartQuantity() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];

    let totalQuantity = 0;
    cart.forEach(item => totalQuantity += item.quantity);

    const cartBubble = document.querySelector('.cart-quantity');
    if(cartBubble){
      cartBubble.textContent = totalQuantity;
    } 
  }

  function addToCart(productId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    const existingItem = cart.find(item => item.id === productId);

    if(existingItem) {
      existingItem.quantity += 1;
    }else {
      cart.push({
        id:productId,
        quantity: 1
      });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
  }


  const cartButtonElement = gridContainer.querySelectorAll('.js-order-button');

  cartButtonElement.forEach(button => {
    button.addEventListener('click', () => {
      const productId = button.dataset.productId;
      addToCart(productId);
      updateCartQuantity()
    });
  })

  })
})



