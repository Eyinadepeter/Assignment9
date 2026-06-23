const role = "editor";
const cartItems = 0;

const access =
  role === "admin"
    ? "Full Access"
    : role === "editor"
    ? "Edit Access"
    : role === "viewer"
    ? "Read Only"
    : "No Access";

console.log(access);


console.log(cartItems && "View Cart");



const showCart = cartItems > 0 && "View Cart";

console.log(showCart);