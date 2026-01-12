import ProductCard from "./ProductCard";

function ProductGrid() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
      <ProductCard />
      <ProductCard />
      <ProductCard />
    </div>
  );
}
export default ProductGrid;