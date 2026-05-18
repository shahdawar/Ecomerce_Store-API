import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api.js";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    API.get(`/products/${id}`).then((res) => setProduct(res.data));
  }, [id]);

  if (!product) return <h1>Loading...</h1>;

  return (
    <div className="p-8">
      <img src={product.image} className="h-64" />

      <h1 className="text-2xl font-bold">{product.title}</h1>

      <p>{product.description}</p>

      <h2>${product.price}</h2>
    </div>
  );
}

export default ProductDetails;
