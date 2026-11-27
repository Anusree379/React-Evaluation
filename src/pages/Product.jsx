
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const Product = () => {

  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const getProduct = async () => {

      try {
        const response = await fetch(
          `https://dummyjson.com/products/${id}`
        );

        const data = await response.json();

        setProduct(data);

      } catch (error) {
        console.log("Error fetching product", error);
      } finally {
        setLoading(false);
      }

    };

    getProduct();

  }, [id]);

  if (loading) {
    return <h2>Loading product...</h2>;
  }

  if (!product || !product.id) {
    return <h2>Product not found</h2>;
  }

  return (
    <div className="product-details">

      <div className="product-image">
        <img
          src={product.thumbnail}
          alt={product.title}
        />
      </div>

      <div className="product-content">

        <h1>{product.title}</h1>

        <p>{product.description}</p>

        <h2>${product.price}</h2>

        <p>Brand: {product.brand}</p>

        <p>Category: {product.category}</p>

        <p>Rating: {product.rating} </p>

        <p>Stock: {product.stock}</p>

        <button>Add to Cart</button>

      </div>

    </div>
  );
};

export default Product;

















