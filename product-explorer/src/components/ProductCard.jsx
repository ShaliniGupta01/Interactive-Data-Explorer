function ProductCard({ product }) {
  return (
    <div className="border p-4 rounded shadow hover:scale-105 transition">
      <img src={product.image} className="h-40 mx-auto" />
      <h2 className="font-bold mt-2 text-sm">{product.title}</h2>
      <p className="text-green-600 font-semibold">${product.price}</p>
    </div>
  );
}

export default ProductCard;