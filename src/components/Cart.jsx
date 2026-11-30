import { fmt } from "../utils/format";

export default function Cart({ cart, stock, onCharge }) {
    const { items, subtotal, discount, setDiscount, vat, total, changeQty, clearCart } = cart;

    return (
        <aside className="panel">
            <strong>Current order</strong>

            {items.length === 0 ? (
                <p className="mut">Tap a product to add it.</p>
            ) : (
                items.map((i) => (
                    <div className="row line" key={i.id}>
                        <div>
                            <div>{i.name}</div>
                            <small className="mut">{fmt(i.price)} each</small>
                        </div>
                        <div className="qty">
                            <button onClick={() => changeQty(i.id, -1)}>−</button>
                            <span>{i.qty}</span>
                            <button onClick={() => changeQty(i.id, 1)} disabled={i.qty >= stock[i.id]}>
                                +
                            </button>
                        </div>
                    </div>
                ))
            )}

            <div className="row">
                <span className="mut">Subtotal</span>
                <span>{fmt(subtotal)}</span>
            </div>
            <div className="row">
                <span className="mut">Discount %</span>
                <input
                    type="number"
                    min="0"
                    max="100"
                    style={{ width: 80 }}
                    value={discount}
                    onChange={(e) => setDiscount(parseFloat(e.target.value) || 0)}
                />
            </div>
            <div className="row">
                <span className="mut">VAT (12% included)</span>
                <span>{fmt(vat)}</span>
            </div>
            <div className="row">
                <span>Total</span>
                <span className="tot">{fmt(total)}</span>
            </div>
            <div className="row">
                <button disabled={!items.length} onClick={clearCart}>Clear</button>
                <button className="pri" disabled={!items.length} onClick={onCharge}>Charge</button>
            </div>
        </aside>
    );
}