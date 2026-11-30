import { fmt } from "../utils/format";

export default function ProductCard({ product, left, onAdd }) {
    return (
        <button className="prod" disabled={left <= 0} onClick={() => onAdd(product)}>
            <span className="e">{product.e}</span>
            <strong>{product.name}</strong>
            <span>{fmt(product.price)}</span>
            <small>{left} in stock</small>
        </button>
    );
}