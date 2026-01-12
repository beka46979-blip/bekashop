import ProductCard from "./ProductCard";

function ProductList() {
  return (
    <div style={{ display: "flex", gap: "10px" }}>
      <ProductCard />
      <ProductCard />
      <ProductCard />
    </div>
  );
}
export default ProductList;