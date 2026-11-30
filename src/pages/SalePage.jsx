import { useState } from "react";
import { PRODUCTS, CATS, INITIAL_STOCK } from "../data/products";
import useCart from "../hooks/useCart";
import useLocalStorage from "../hooks/useLocalStorage";
import ProductCard from "../components/ProductCard";
import Cart from "../components/Cart";
import PaymentModal from "../components/PaymentModal";
import Receipt from "../components/Receipt";

export default function SalePage() {
    const [cat, setCat] = useState("All");
    const [q, setQ] = useState("");
    const [stock, setStock] = useLocalStorage("pos-stock", INITIAL_STOCK);
    const [sales, setSales] = useLocalStorage("pos-sales", []);
    const [paying, setPaying] = useState(false);
    const [receipt, setReceipt] = useState(null);
    const cart = useCart(stock);

    const shown = PRODUCTS.filter(
        (p) =>
            (cat === "All" || p.cat === cat) &&
            p.name.toLowerCase().includes(q.toLowerCase())
    );

    function completeSale(cash, change) {
        const sale = {
            id: "S" + String(sales.length + 1).padStart(4, "0"),
            time: new Date().toLocaleString(),
            items: cart.items.map((i) => ({ name: i.name, qty: i.qty, price: i.price })),
            subtotal: cart.subtotal,
            discountAmount: cart.discountAmount,
            vat: cart.vat,
            total: cart.total,
            cash,
            change,
        };

        setStock((s) => {
            const next = { ...s };
            cart.items.forEach((i) => (next[i.id] -= i.qty));
            return next;
        });
        setSales((s) => [sale, ...s]);
        setReceipt(sale);
        cart.clearCart();
        setPaying(false);
    }

    return (
        <>
            <main>
                <section>
                    <div className="bar">
                        <input
                            placeholder="Search products"
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                        />
                    </div>
                    <div className="bar">
                        {CATS.map((c) => (
                            <button
                                key={c}
                                className={"chip " + (cat === c ? "on" : "")}
                                onClick={() => setCat(c)}
                            >
                                {c}
                            </button>
                        ))}
                    </div>
                    <div className="grid">
                        {shown.map((p) => (
                            <ProductCard
                                key={p.id}
                                product={p}
                                left={stock[p.id] - (cart.cart[p.id] || 0)}
                                onAdd={cart.addItem}
                            />
                        ))}
                    </div>
                </section>

                <Cart cart={cart} stock={stock} onCharge={() => setPaying(true)} />
            </main>

            {paying && (
                <PaymentModal
                    total={cart.total}
                    onCancel={() => setPaying(false)}
                    onConfirm={completeSale}
                />
            )}
            {receipt && <Receipt sale={receipt} onClose={() => setReceipt(null)} />}
        </>
    );
}