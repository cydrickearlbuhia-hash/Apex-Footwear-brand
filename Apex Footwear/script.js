const buyButtons = document.querySelectorAll('.buy-btn');

buyButtons.forEach((button) => {

  button.addEventListener('click', () => {

    alert('Product added to cart successfully!');

  });

});