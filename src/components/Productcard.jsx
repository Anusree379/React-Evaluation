// const Productcard = ({ product }) => {
//   return (
//     <div className="product-card">
//       <img src={product.thumbnail} alt={product.title} />
//       <h3>{product.title}</h3>
//       <p>${product.price}</p>
//     </div>
//   );
// };

// export default Productcard;



import { Link } from "react-router-dom";

const Productcard = ({ product }) => {
  return (
    <Link
      to={`/product/${product.id}`}
      className="product-card"
    >
      <img
        src={product.thumbnail}
        alt={product.title}
      />

      <div className="product-info">
        <h3>{product.title}</h3>
        <h2>${product.price}</h2>
      </div>
    </Link>
  );
};

export default Productcard;
