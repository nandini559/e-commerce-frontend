
import { ShoppingBag } from "lucide-react";
import type { Product } from "../services/productService";
interface ProductCardProps {
    product: Product;
    onAddToCart: (product: Product) => void;
}

const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
    return (
        <div className="group">
            <div className="relative overflow-hidden bg-stone-100">
                <img
                    src={product.image}
                    alt={product.name}
                    className="h-[280px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <button
                    onClick={() => onAddToCart(product)}
                    className="absolute bottom-4 left-4 right-4 flex items-center justify-center gap-2 bg-white py-3 text-sm font-medium text-stone-900 opacity-0 transition-opacity group-hover:opacity-100"
                >
                    <ShoppingBag size={16} />
                    Add to Cart
                </button>
            </div>

            <div className="mt-4 flex items-start justify-between gap-2">
                <div>
                    <h3 className="text-sm font-medium text-stone-900">
                        {product.name}
                    </h3>
                    <p className="mt-1 text-xs text-stone-500">
                        {product.category}
                    </p>
                </div>

                <p className="text-sm font-semibold text-stone-900">
                    ₹{product.price.toLocaleString("en-IN")}
                </p>
            </div>

            <button
                onClick={() => onAddToCart(product)}
                className="mt-3 w-full border border-stone-300 py-2 text-xs font-medium transition hover:bg-stone-900 hover:text-white md:hidden"
            >
                Add to Cart
            </button>
        </div>
    );
};

export default ProductCard;
