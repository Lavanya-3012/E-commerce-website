let cart = JSON.parse(localStorage.getItem("cart")) || [];

displayCart();

function displayCart(){

let container = document.getElementById("cartItems");

let total = 0;

container.innerHTML = "";

cart.forEach(function(item,index){

total += item.price;

container.innerHTML += `

<div class="product-card">

<h3>${item.name}</h3>

<p>₹${item.price}</p>

<button onclick="removeItem(${index})">

Remove

</button>

</div>

`;

});

document.getElementById("total").innerHTML = total;

}

function removeItem(index){

cart.splice(index,1);

localStorage.setItem("cart",JSON.stringify(cart));

displayCart();

}

function checkout(){

window.location.href="checkout.html";

}