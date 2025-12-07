

document.querySelector('.js-menu-button')
.addEventListener('click', () => {
window.location.href = "menu.html";
});

document.querySelectorAll('.js-product-menu-button')
.forEach(button => {
  button.addEventListener('click', () => {
    window.location.href = "menu.html";
})
});

const subscribeButtonElement = document.querySelector('.js-subscribe-button')

subscribeButtonElement.addEventListener('click', () => {
  if(subscribeButtonElement.innerText === 'subscribe') {
    subscribeButtonElement.innerText = 'subscribed';
  }else {
    alert('you unsubscribed')
    subscribeButtonElement.innerText = 'subscribe';
  }

})

