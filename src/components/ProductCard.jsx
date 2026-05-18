import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`}>
      <div className="border rounded-xl p-4 shadow">
        <img src={product.image} alt={product.title} className="h-40 mx-auto" />

        <h2 className="font-bold mt-3">{product.title}</h2>

        <p>${product.price}</p>
      </div>
    </Link>
  );
}

export default ProductCard;
