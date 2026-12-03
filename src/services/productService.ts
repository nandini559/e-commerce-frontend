
export interface Product {
    _id: string;
    name: string;
    category: string;
    price: number;
    image: string;
}

const API_URL = 'http://localhost:3000';

export const getProducts = async (): Promise<Product[]> => {
    const response = await fetch(`${API_URL}/products`);

    if (!response.ok) {
        throw new Error('Failed to fetch products');
    }

    return response.json();
};

export const addProduct = async (
    product: Omit<Product, '_id'>
): Promise<Product> => {
    const response = await fetch(`${API_URL}/products`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(product),
    });

    if (!response.ok) {
        throw new Error('Failed to add product');
    }

    return response.json();
};
