
import { ShoppingBag } from "lucide-react";

interface NavbarProps {
    cartCount: number;
}

const Navbar = ({ cartCount }: NavbarProps) => {
    return (
        <nav className="flex items-center justify-between border-b border-stone-200 px-6 py-5 md:px-12">
            <h1 className="text-2xl font-semibold tracking-widest text-stone-800">
                NIBAGÉ
            </h1>

            <div className="flex items-center gap-2">
                <ShoppingBag size={21} strokeWidth={1.5} />
                <span className="text-sm">{cartCount}</span>
            </div>
        </nav>
    );
};

export default Navbar;

