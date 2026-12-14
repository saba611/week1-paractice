const products = [
    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 30000 },
    { name: "Tablet", price: 20000 }
];

function calculateDiscount(price, discount) {
    return price - (price * discount / 100);
}

const result = products.map(product => {
    return {
        name: product.name,
        finalPrice: calculateDiscount(product.price, 10)
    };
});

console.log(result);