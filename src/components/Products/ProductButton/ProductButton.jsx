import "./ProductButton.css";

const ProductButton = ({ text = "Añadir al carrito", color = "blue", onClick }) => {
  return (
    <button className="product-button" style={{ backgroundColor: color }} onClick={onClick}>
      {text}
    </button>
  );
};

export default ProductButton;
