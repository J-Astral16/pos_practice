export const PRODUCTS = [
    { id: 1, name: "Brewed Coffee", cat: "Drinks", price: 60, stock: 50, e: "☕" },
    { id: 2, name: "Iced Tea", cat: "Drinks", price: 45, stock: 40, e: "🧋" },
    { id: 3, name: "Bottled Water", cat: "Drinks", price: 20, stock: 80, e: "💧" },
    { id: 4, name: "Cola", cat: "Drinks", price: 35, stock: 60, e: "🥤" },
    { id: 5, name: "Chicken Sandwich", cat: "Food", price: 95, stock: 25, e: "🥪" },
    { id: 6, name: "Burger", cat: "Food", price: 120, stock: 20, e: "🍔" },
    { id: 7, name: "Fries", cat: "Food", price: 65, stock: 30, e: "🍟" },
    { id: 8, name: "Fried Rice", cat: "Food", price: 85, stock: 25, e: "🍚" },
    { id: 9, name: "Chocolate Cake", cat: "Dessert", price: 110, stock: 12, e: "🍰" },
    { id: 10, name: "Ice Cream", cat: "Dessert", price: 55, stock: 30, e: "🍨" },
    { id: 11, name: "Donut", cat: "Dessert", price: 40, stock: 35, e: "🍩" },
    { id: 12, name: "Potato Chips", cat: "Snacks", price: 30, stock: 45, e: "🥔" },
    { id: 13, name: "Peanuts", cat: "Snacks", price: 25, stock: 40, e: "🥜" },
    { id: 14, name: "Cookies", cat: "Snacks", price: 35, stock: 40, e: "🍪" },
];

export const CATS = ["All", ...new Set(PRODUCTS.map((p) => p.cat))];

export const INITIAL_STOCK = Object.fromEntries(
    PRODUCTS.map((p) => [p.id, p.stock])
);