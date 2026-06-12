document.getElementById("checkoutForm").addEventListener("submit", function(e){

    e.preventDefault();

    let customer = document.getElementById("customerName").value;
    let address = document.getElementById("address").value;
    let phone = document.getElementById("phone").value;
    let payment = document.getElementById("payment").value;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    orders.push({
        customer,
        address,
        phone,
        payment,
        items: cart,
        date: new Date().toLocaleString()
    });

    localStorage.setItem("orders", JSON.stringify(orders));

    localStorage.removeItem("cart");

    alert("🎉 Order Placed Successfully!");

    window.location.href = "orders.html";

});