let cart = [];

function toggleCart() {
    document
        .getElementById("cartSidebar")
        .classList
        .toggle("active");
}

function addToCart(name, price) {

    let item = cart.find(
        product => product.name === name
    );

    if(item){

        item.qty++;

    }else{

        cart.push({
            name: name,
            price: price,
            qty: 1
        });

    }

    renderCart();
}

function renderCart(){

    let cartHTML = "";
    let total = 0;
    let itemCount = 0;

    cart.forEach((item,index)=>{

        total += item.price * item.qty;

        itemCount += item.qty;

        cartHTML += `

        <div class="cart-item">

            <h4>${item.name}</h4>

            <p>
                ₹${item.price}
            </p>

            <div class="qty-controls">

                <button
                onclick="changeQty(${index},-1)">
                -
                </button>

                <span>
                ${item.qty}
                </span>

                <button
                onclick="changeQty(${index},1)">
                +
                </button>

            </div>

            <button
            onclick="removeItem(${index})">

            Remove

            </button>

        </div>

        `;
    });

    document
    .getElementById("cartItems")
    .innerHTML = cartHTML;

    document
    .getElementById("total")
    .innerHTML = total;

    document
    .getElementById("cartCount")
    .innerHTML = itemCount;
}

function changeQty(index,value){

    cart[index].qty += value;

    if(cart[index].qty <= 0){

        cart.splice(index,1);

    }

    renderCart();
}

function removeItem(index){

    cart.splice(index,1);

    renderCart();
}

function checkout(){

    if(cart.length === 0){

        alert(
        "Cart is empty!"
        );

        return;
    }

    let message =
    "🍽 Order From The Natu Food %0A%0A";

    let total = 0;

    cart.forEach(item=>{

        let amount =
        item.price * item.qty;

        total += amount;

        message +=

        `${item.name}
        x${item.qty}
        = ₹${amount}%0A`;

    });

    message +=
    `%0ATotal Amount = ₹${total}`;

    window.open(

    `https://wa.me/918184894591?text=${message}`,

    "_blank"

    );
}

window.addEventListener("scroll",()=>{

document
.querySelectorAll(".reveal")
.forEach(el=>{

const top =
el.getBoundingClientRect().top;

if(
top < window.innerHeight - 100
){

el.classList.add(
"active"
);

}

});

});

document
.addEventListener(
"DOMContentLoaded",
()=>{

renderCart();

});