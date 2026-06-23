
const products = [
  { name: "Laptop", price: 450000, inStock: true },
  { name: "Mouse", price: 8000, inStock: true },
  { name: "Monitor", price: 120000, inStock: false },
  { name: "Keyboard", price: 15000, inStock: true }
];

const productNames = products.map(product => product.name);

console.log(productNames);

// In-stock products
const inStockProducts = products.filter(product => product.inStock);

console.log(inStockProducts);

// Uppercase names of in-stock products
const availableNames = products
  .filter(product => product.inStock)
  .map(product => product.name.toUpperCase());

console.log(availableNames);