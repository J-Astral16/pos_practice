import useLocalStorage from "../hooks/useLocalStorage";
import { fmt } from "../utils/format";

export default function HistoryPage() {
    const [sales, setSales] = useLocalStorage("pos-sales", []);
    const revenue = sales.reduce((s, x) => s + x.total, 0);

    return (
        <main style={{ gridTemplateColumns: "1fr" }}>
            <div className="panel">
                <div className="row">
                    <strong>Sales history</strong>
                    <button disabled={!sales.length} onClick={() => setSales([])}>Clear history</button>
                </div>
                <p>
                    Total sales: <strong>{fmt(revenue)}</strong> from {sales.length} orders
                </p>

                {sales.length === 0 ? (
                    <p className="mut">No sales yet.</p>
                ) : (
                    sales.map((s) => (
                        <div className="line" style={{ padding: "8px 0" }} key={s.id}>
                            <div className="row">
                                <strong>{s.id}</strong>
                                <strong>{fmt(s.total)}</strong>
                            </div>
                            <small className="mut">{s.time}</small>
                            <div>{s.items.map((i) => `${i.qty} × ${i.name}`).join(", ")}</div>
                        </div>
                    ))
                )}
            </div>
        </main>
    );
}