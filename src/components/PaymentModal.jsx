import { useState } from "react";
import { fmt } from "../utils/format";

export default function PaymentModal({ total, onCancel, onConfirm }) {
    const [cash, setCash] = useState("");
    const tendered = parseFloat(cash) || 0;
    const change = tendered - total;
    const enough = cash !== "" && change >= 0;

    return (
        <div className="modal">
            <div className="panel">
                <strong>Payment</strong>
                <div className="row">
                    <span>Amount due</span>
                    <span className="tot">{fmt(total)}</span>
                </div>
                <input
                    type="number"
                    placeholder="Cash received"
                    value={cash}
                    onChange={(e) => setCash(e.target.value)}
                    autoFocus
                />
                <div className="quick">
                    <button onClick={() => setCash(String(Math.ceil(total)))}>Exact</button>
                    {[100, 200, 500, 1000].map((n) => (
                        <button key={n} onClick={() => setCash(String(n))}>₱{n}</button>
                    ))}
                </div>
                <div className="row">
                    <span>Change</span>
                    <strong className={enough ? "ok" : "bad"}>
                        {cash ? (enough ? fmt(change) : "Not enough") : "-"}
                    </strong>
                </div>
                <div className="row">
                    <button onClick={onCancel}>Cancel</button>
                    <button className="pri" disabled={!enough} onClick={() => onConfirm(tendered, change)}>
                        Complete sale
                    </button>
                </div>
            </div>
        </div>
    );
}