import ProductImage from "./ProductImage";
import ProductTitle from "./ProductTitle";
import ProductPrice from "./ProductPrice";
import ProductBadge from "./ProductBadge";
import ProductRating from "./ProductRating";
import AddToCartButton from "./AddToCartButton";
import ProductDescription from "./ProductDescription";

function ProductCard() {
  return (
    <div className="card" style={{ border: "1px solid #ccc", padding: "10px" }}>
      <ProductImage />
      <ProductBadge />
      <ProductTitle />
      <ProductPrice />
      <ProductRating />
      <ProductDescription />
      <AddToCartButton />
    </div>
  );
}
export default ProductCard;