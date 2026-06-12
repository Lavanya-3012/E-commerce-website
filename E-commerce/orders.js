let orders = JSON.parse(localStorage.getItem("orders")) || [];

let container = document.getElementById("ordersContainer");

if(orders.length === 0){

    container.innerHTML = "<h2>No Orders Found!</h2>";

}
else{

    orders.forEach(function(order){

        let items = "";

        order.items.forEach(function(product){

            items += `
            <li>${product.name} - ₹${product.price}</li>
            `;

        });

        container.innerHTML += `

        <div class="product-card">

        <h3>${order.customer}</h3>

        <p><b>Address:</b> ${order.address}</p>

        <p><b>Phone:</b> ${order.phone}</p>

        <p><b>Payment:</b> ${order.payment}</p>

        <p><b>Date:</b> ${order.date}</p>

        <h4>Products</h4>

        <ul>

        ${items}

        </ul>

        </div>

        `;

    });

}