
export interface Product {
    id: number;
    name: string;
    category: string;
    price: number;
    image: string;
}

export const products: Product[] = [
    {
        id: 1,
        name: "Classic Leather Tote",
        category: "Tote Bags",
        price: 2499,
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600",
    },
    {
        id: 2,
        name: "Everyday Shoulder Bag",
        category: "Shoulder Bags",
        price: 1899,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
    },
    {
        id: 3,
        name: "Minimalist Handbag",
        category: "Handbags",
        price: 2999,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjv6qnn3PA4dEv5QPhOHmahTbdKz9jqVsPGD0_0dGBp-iebJfr8g_GFj8&s=10",
    },
    {
        id: 4,
        name: "Urban Travel Backpack",
        category: "Backpacks",
        price: 2199,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    },
    {
        id: 5,
        name: "Elegant Mini Tote",
        category: "Tote Bags",
        price: 1599,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600",
    },
    {
        id: 6,
        name: "Daily Crossbody Bag",
        category: "Shoulder Bags",
        price: 1799,
        image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600",
    },
];

