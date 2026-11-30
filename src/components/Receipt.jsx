import { fmt } from "../utils/format";

export default function Receipt({ sale, onClose }) {
    return (
        <div className="modal">
            <div className="panel">
                <div style={{ textAlign: "center" }}>
                    <strong>Receipt {sale.id}</strong>
                    <br />
                    <small className="mut">{sale.time}</small>
                </div>

                {sale.items.map((i, k) => (
                    <div className="row" key={k}>
                        <span>{i.qty} × {i.name}</span>
                        <span>{fmt(i.qty * i.price)}</span>
                    </div>
                ))}

                <div className="row line"></div>
                <div className="row"><span className="mut">Subtotal</span><span>{fmt(sale.subtotal)}</span></div>
                {sale.discountAmount > 0 && (
                    <div className="row"><span className="mut">Discount</span><span>−{fmt(sale.discountAmount)}</span></div>
                )}
                <div className="row"><span className="mut">VAT included</span><span>{fmt(sale.vat)}</span></div>
                <div className="row"><strong>Total</strong><strong>{fmt(sale.total)}</strong></div>
                <div className="row"><span className="mut">Cash</span><span>{fmt(sale.cash)}</span></div>
                <div className="row"><span className="mut">Change</span><span>{fmt(sale.change)}</span></div>

                <button className="pri" style={{ width: "100%", marginTop: 8 }} onClick={onClose}>
                    New sale
                </button>
            </div>
        </div>
    );
}