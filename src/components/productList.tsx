
import type { Product } from "../services/productService";
import ProductCard from "./productCard";

interface ProductListProps {
    products: Product[];
    onAddToCart: (product: Product) => void;
}

function ProductList({
    products,
    onAddToCart,
}: ProductListProps) {

    return (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
                <ProductCard
                    key={product._id}
                    product={product}
                    onAddToCart={onAddToCart}
                />
            ))}
        </div>
    );
}

export default ProductList;
