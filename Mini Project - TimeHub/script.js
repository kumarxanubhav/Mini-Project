// <!-- Cart -->
const abc = document.querySelectorAll(".addtocart");
let cart01 = document.querySelector(".cart_count");
let cart_count = document.querySelector(".cart_count").textContent;

for (let i = 0; i < abc.length; i++) {
  abc[i].addEventListener("click", () => {
    // console.log("Item Added To Cart");
    //  alert(abc.length)
    cart_count = parseInt(cart_count) + 1;
    alert("Item Added To Cart");
    cart01.textContent = cart_count;
  });
}