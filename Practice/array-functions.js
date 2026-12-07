const prices = [450, 20, 45, 30, 65];
const added = prices.map(price => price + 150);
const filtered = added.filter(price => price > 50 && price < 450);
const total = filtered.reduce((sum, price) => sum + price, 0);

console.log("Added Prices:", added);
console.log("Filtered Prices:", filtered);
console.log("Total Price:", total);