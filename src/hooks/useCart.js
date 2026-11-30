import { useState } from "react";
import { PRODUCTS } from "../data/products";

export default function useCart(stock) {
    const [cart, setCart] = useState({}); // { productId: quantity }
    const [discount, setDiscount] = useState(0);

    const addItem = (product) =>
        setCart((c) => {
            const n = (c[product.id] || 0) + 1;
            return n > stock[product.id] ? c : { ...c, [product.id]: n };
        });

    const changeQty = (id, delta) =>
        setCart((c) => {
            const n = (c[id] || 0) + delta;
            const next = { ...c };
            if (n <= 0) delete next[id];
            else if (n <= stock[id]) next[id] = n;
            return next;
        });

    const clearCart = () => {
        setCart({});
        setDiscount(0);
    };

    const items = Object.entries(cart).map(([id, qty]) => ({
        ...PRODUCTS.find((p) => p.id === Number(id)),
        qty,
    }));
    const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
    const discountAmount = subtotal * (Math.min(Math.max(discount, 0), 100) / 100);
    const total = subtotal - discountAmount;
    const vat = (total / 1.12) * 0.12;

    return {
        cart, items, discount, setDiscount,
        addItem, changeQty, clearCart,
        subtotal, discountAmount, total, vat,
    };
}