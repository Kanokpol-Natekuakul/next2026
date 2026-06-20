import Card from "@/components/Card";

const products = [
  { imgUrl: "/images/card-image.jpg", title: "Wireless Headphones", description: "Noise-canceling, 30hr battery" },
  { imgUrl: "/images/card-image.jpg", title: "Smart Watch", description: "Fitness tracking, AMOLED display" },
  { imgUrl: "/images/card-image.jpg", title: "Laptop Stand", description: "Ergonomic aluminum design" },
];

export default function Products() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-2">Products</h1>
      <p className="text-gray-600 mb-6">Welcome to our products page! Browse through our selection.</p>
      <div className="flex flex-wrap gap-4">
        {products.map((product) => (
          <Card key={product.title} {...product} />
        ))}
      </div>
    </div>
  );
}