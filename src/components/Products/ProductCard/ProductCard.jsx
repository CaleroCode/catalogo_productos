import "./ProductCard.css";
import ProductButton from "../ProductButton/ProductButton";

const ProductCard = ({ image, name, price }) => {
  return (
    <div className="product-card">
      <img src={image} alt={name} className="product-image" />
      <h3 className="product-name">{name}</h3>
      <p className="product-price">Precio: ${price}</p>
      {price > 10 && <p className="premium-text">Producto premium</p>}
      <div className="product-footer">
        <ProductButton
          color="green"
          onClick={() => console.log(`Añadiste ${name} al carrito`)}
        />
      </div>
    </div>
  );
};

export default ProductCard;

