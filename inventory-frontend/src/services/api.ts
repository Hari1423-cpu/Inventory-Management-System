
const BASE_URL = "https://inventory-production-ed571b61.up.railway.app/api";

// Common API function: includes the admin session cookie
async function apiFetch(url: string, options: RequestInit = {}) {
    return fetch(url, {
        ...options,
        credentials: "include",
    });
}

// ADMIN LOGIN
export async function loginAdmin(email: string, password: string) {
    const response = await apiFetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Login failed");
    }

    return data;
}

// CHECK EXISTING ADMIN SESSION
export async function checkAdminSession() {
    const response = await apiFetch(`${BASE_URL}/auth/me`);

    if (response.status === 401) {
        return null;
    }

    if (!response.ok) {
        throw new Error("Unable to verify admin session");
    }

    return response.json();
}


// ADMIN LOGOUT
export async function logoutAdmin() {
    const response = await apiFetch(`${BASE_URL}/auth/logout`, {
        method: "POST",
    });

    if (!response.ok) {
        throw new Error("Unable to logout");
    }

    return response.json();
}

// PRODUCTS
export async function getProducts() {
    const response = await apiFetch(`${BASE_URL}/products`);

    if (!response.ok) {
        throw new Error("Unable to fetch products");
    }

    return response.json();
}

export async function addProduct(product: {
    productName: string;
    sku: string;
    category: { id: number };
    purchasePrice: number;
    sellingPrice: number;
    quantity: number;
    minimumStock: number;
    description: string;
    imageUrl: string;
}) {
    const response = await apiFetch(`${BASE_URL}/products`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(product),
    });

    if (!response.ok) {
        throw new Error("Unable to add product");
    }

    return response.json();
}

export async function updateProduct(
    id: number,
    product: {
        productName: string;
        sku: string;
        category: { id: number };
        purchasePrice: number;
        sellingPrice: number;
        quantity: number;
        minimumStock: number;
        description: string;
        imageUrl: string;
    }
) {
    const response = await apiFetch(`${BASE_URL}/products/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(product),
    });

    if (!response.ok) {
        throw new Error("Unable to update product");
    }

    return response.json();
}

export async function deleteProduct(id: number) {
    const response = await apiFetch(`${BASE_URL}/products/${id}`, {
        method: "DELETE",
    });

    if (!response.ok) {
        throw new Error("Unable to delete product");
    }

    return true;
}

// CATEGORIES
export async function getCategories() {
    const response = await apiFetch(`${BASE_URL}/categories`);

    if (!response.ok) {
        throw new Error("Unable to fetch categories");
    }

    return response.json();
}

export async function addCategory(category: {
    categoryName: string;
    description: string;
}) {
    const response = await apiFetch(`${BASE_URL}/categories`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(category),
    });

    if (!response.ok) {
        throw new Error("Unable to add category");
    }

    return response.json();
}

export async function updateCategory(
    id: number,
    category: {
        categoryName: string;
        description: string;
    }
) {
    const response = await apiFetch(`${BASE_URL}/categories/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(category),
    });

    if (!response.ok) {
        throw new Error("Unable to update category");
    }

    return response.json();
}

export async function deleteCategory(id: number) {
    const response = await apiFetch(`${BASE_URL}/categories/${id}`, {
        method: "DELETE",
    });

    if (!response.ok) {
        throw new Error("Unable to delete category");
    }

    return true;
}

// SUPPLIERS
export async function getSuppliers() {
    const response = await apiFetch(`${BASE_URL}/suppliers`);

    if (!response.ok) {
        throw new Error("Unable to fetch suppliers");
    }

    return response.json();
}

export async function addSupplier(supplier: {
    supplierName: string;
    contactPerson: string;
    email: string;
    phone: string;
    address: string;
}) {
    const response = await apiFetch(`${BASE_URL}/suppliers`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(supplier),
    });

    if (!response.ok) {
        throw new Error("Unable to add supplier");
    }

    return response.json();
}

export async function updateSupplier(
    id: number,
    supplier: {
        supplierName: string;
        contactPerson: string;
        email: string;
        phone: string;
        address: string;
    }
) {
    const response = await apiFetch(`${BASE_URL}/suppliers/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(supplier),
    });

    if (!response.ok) {
        throw new Error("Unable to update supplier");
    }

    return response.json();
}

export async function deleteSupplier(id: number) {
    const response = await apiFetch(`${BASE_URL}/suppliers/${id}`, {
        method: "DELETE",
    });

    if (!response.ok) {
        throw new Error("Unable to delete supplier");
    }

    return true;
}

// PURCHASES
export interface PurchaseItem {
    productId: number;
    quantity: number;
    unitPrice: number;
}

export interface PurchaseRequest {
    supplierId: number;
    purchaseDate: string;
    items: PurchaseItem[];
}

export async function getPurchases() {
    const response = await apiFetch(`${BASE_URL}/purchases`);

    if (!response.ok) {
        throw new Error("Failed to fetch purchases");
    }

    return response.json();
}

export async function addPurchase(purchase: PurchaseRequest) {
    const response = await apiFetch(`${BASE_URL}/purchases`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(purchase),
    });

    if (!response.ok) {
        throw new Error("Failed to add purchase");
    }

    return response.json();
}

// SALES
export interface SaleItem {
    productId: number;
    quantity: number;
}

export interface SaleRequest {
    saleDate: string;
    items: SaleItem[];
}

export async function getSales() {
    const response = await apiFetch(`${BASE_URL}/sales`);

    if (!response.ok) {
        throw new Error("Failed to fetch sales");
    }

    return response.json();
}

export async function addSale(sale: SaleRequest) {
    const response = await apiFetch(`${BASE_URL}/sales`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(sale),
    });

    if (!response.ok) {
        throw new Error("Failed to add sale");
    }

    return response.json();
}

// STOCK MOVEMENTS
export interface StockMovement {
    id: number;
    productId: number;
    userId: number;
    movementType: string;
    quantity: number;
    referenceId: number;
    movementDate: string;
    remarks: string;
}

export const getStockMovements = async (): Promise<StockMovement[]> => {
    const response = await apiFetch(`${BASE_URL}/stock-movements`);

    if (!response.ok) {
        throw new Error("Failed to fetch stock movements");
    }

    return response.json();
};
