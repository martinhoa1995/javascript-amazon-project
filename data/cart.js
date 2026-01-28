export let cart = JSON.parse(localStorage.getItem('cart'));

if (!cart){
  cart = [{
  productID: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
  quantity: 2
  },{
  productID: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
  quantity: 1
  }];
};

function savetoStorage(){
  localStorage.setItem('cart', JSON.stringify(cart));
};


export function removeCartItem(productID){
  const newCart = [];
  
  cart.forEach((item) => {
    if (productID !== item.productID) {
      newCart.push(item);
  };
  });

  cart = newCart;

  savetoStorage()

}

export  function addToCart(productID){
  let matchingItem;
  cart.forEach((item) => {
    if (productID === item.productID) {
        matchingItem = item;
    }
  });

  if(matchingItem) {
    matchingItem.quantity +=1;
  } else {
    cart.push({
    productID,
    quantity : 1
    });
  };

    

  updateCartQuantity();  

  savetoStorage()
};

function updateCartQuantity(){
  let cartQuantity = 0;
  cart.forEach((item) => {
    cartQuantity += item.quantity;
  });

  document.querySelector('.js-cart-quantity')
    .innerHTML = cartQuantity;

};