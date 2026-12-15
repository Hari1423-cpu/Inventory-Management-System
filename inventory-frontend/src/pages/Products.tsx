
import {
    useEffect,
    useRef,
    useState,
    type ChangeEvent,
    type FormEvent
} from "react";

import {
    getProducts,
    getCategories,
    addProduct,
    updateProduct,
    deleteProduct
} from "../services/api";

import "./Products.css";

interface Product {
    id: number;
    productName: string;
    sku: string;
    categoryId: number;
    categoryName: string;
    purchasePrice: number;
    sellingPrice: number;
    quantity: number;
    minimumStock: number;
    description: string;
    imageUrl: string;
}

interface Category {
    id: number;
    categoryName: string;
}

function Products() {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);

    // Reference for automatic scrolling
    const formRef = useRef<HTMLFormElement>(null);

    const emptyForm = {
        productName: "",
        sku: "",
        categoryId: "",
        purchasePrice: "",
        sellingPrice: "",
        quantity: "",
        minimumStock: "",
        description: "",
        imageUrl: ""
    };

    const [form, setForm] = useState(emptyForm);

    // Load products and categories
    async function loadData() {
        const productData = await getProducts();
        const categoryData = await getCategories();

        setProducts(productData);
        setCategories(categoryData);
    }

    useEffect(() => {
        async function initialize() {
            try {
                await loadData();
            } catch {
                setMessage("Unable to load products.");
            } finally {
                setLoading(false);
            }
        }

        initialize();
    }, []);

    // Automatically scroll to the form when it opens
    useEffect(() => {
        if (showForm) {
            setTimeout(() => {
                formRef.current?.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }, 100);
        }
    }, [showForm]);

    // Handle input changes
    function handleChange(
        e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    // Edit product
    function handleEdit(product: Product) {
        setEditingId(product.id);

        setForm({
            productName: product.productName,
            sku: product.sku,
            categoryId: String(product.categoryId),
            purchasePrice: String(product.purchasePrice),
            sellingPrice: String(product.sellingPrice),
            quantity: String(product.quantity),
            minimumStock: String(product.minimumStock),
            description: product.description || "",
            imageUrl: product.imageUrl || ""
        });

        setShowForm(true);
        setMessage("");
    }

    // Delete product
    async function handleDelete(id: number) {
        const confirmed = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmed) return;

        try {
            await deleteProduct(id);
            await loadData();
            setMessage("Product deleted successfully!");
        } catch {
            setMessage("Unable to delete product.");
        }
    }

    // Add or update product
    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const productData = {
            productName: form.productName,
            sku: form.sku,
            category: {
                id: Number(form.categoryId)
            },
            purchasePrice: Number(form.purchasePrice),
            sellingPrice: Number(form.sellingPrice),
            quantity: Number(form.quantity),
            minimumStock: Number(form.minimumStock),
            description: form.description,
            imageUrl: form.imageUrl
        };

        try {
            if (editingId !== null) {
                await updateProduct(editingId, productData);
            } else {
                await addProduct(productData);
            }

            setMessage(
                editingId !== null
                    ? "Product updated successfully!"
                    : "Product added successfully!"
            );

            setShowForm(false);
            setEditingId(null);
            setForm(emptyForm);

            await loadData();

        } catch {
            setMessage(
                "Unable to save product. Check the details and SKU."
            );
        }
    }

    // Close form
    function closeForm() {
        setShowForm(false);
        setEditingId(null);
        setForm(emptyForm);
    }

    return (
        <div className="products-page">

            {/* PAGE HEADING */}

            <div className="products-heading">
                <div>
                    <span className="products-eyebrow">
                        INVENTORY MANAGEMENT
                    </span>

                    <h1>Products</h1>

                    <p>View and manage your products.</p>
                </div>

                <button
                    className="product-add-button"
                    onClick={() => {
                        if (showForm) {
                            closeForm();
                        } else {
                            setEditingId(null);
                            setForm(emptyForm);
                            setShowForm(true);
                            setMessage("");
                        }
                    }}
                >
                    {showForm ? "Close Form" : "+ Add Product"}
                </button>
            </div>

            {/* MESSAGE */}

            {message && (
                <div className="product-message">
                    {message}
                </div>
            )}

            {/* PRODUCT FORM */}

            {showForm && (
                <form
                    ref={formRef}
                    className="product-form"
                    onSubmit={handleSubmit}
                >
                    <div className="product-form-heading">
                        <div>
                            <span>PRODUCT DETAILS</span>

                            <h2>
                                {editingId !== null
                                    ? "Edit Product"
                                    : "Add New Product"}
                            </h2>
                        </div>
                    </div>

                    <div className="product-form-grid">

                        <div className="product-form-group">
                            <label>Product Name</label>
                            <input
                                name="productName"
                                placeholder="Enter product name"
                                value={form.productName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="product-form-group">
                            <label>SKU</label>
                            <input
                                name="sku"
                                placeholder="Enter SKU"
                                value={form.sku}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="product-form-group">
                            <label>Category</label>
                            <select
                                name="categoryId"
                                value={form.categoryId}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select Category</option>

                                {categories.map(category => (
                                    <option
                                        key={category.id}
                                        value={category.id}
                                    >
                                        {category.categoryName}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="product-form-group">
                            <label>Purchase Price (₹)</label>
                            <input
                                type="number"
                                step="0.01"
                                min="0"
                                name="purchasePrice"
                                placeholder="0.00"
                                value={form.purchasePrice}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="product-form-group">
                            <label>Selling Price (₹)</label>
                            <input
                                type="number"
                                step="0.01"
                                min="0"
                                name="sellingPrice"
                                placeholder="0.00"
                                value={form.sellingPrice}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="product-form-group">
                            <label>Quantity</label>
                            <input
                                type="number"
                                min="0"
                                name="quantity"
                                placeholder="Enter quantity"
                                value={form.quantity}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="product-form-group">
                            <label>Minimum Stock</label>
                            <input
                                type="number"
                                min="0"
                                name="minimumStock"
                                placeholder="Enter minimum stock"
                                value={form.minimumStock}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="product-form-group product-full-width">
                            <label>Description</label>
                            <textarea
                                name="description"
                                placeholder="Enter product description"
                                value={form.description}
                                onChange={handleChange}
                                rows={4}
                            />
                        </div>

                    </div>

                    <div className="product-form-actions">
                        <button
                            type="submit"
                            className="product-add-button"
                        >
                            {editingId !== null
                                ? "Update Product"
                                : "Save Product"}
                        </button>

                        <button
                            type="button"
                            className="product-cancel-button"
                            onClick={closeForm}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            )}

            {/* PRODUCT TABLE */}

            <div className="product-table-card">

                <div className="product-table-heading">
                    <div>
                        <h2>Product Inventory</h2>
                        <p>
                            All products currently available in your inventory.
                        </p>
                    </div>

                    <span className="product-count">
                        {products.length} Products
                    </span>
                </div>

                {loading ? (
                    <div className="product-empty">
                        Loading products...
                    </div>
                ) : (
                    <div className="product-table-wrapper">
                        <table className="products-data-table">

                            <thead>
                                <tr>
                                    <th>Id</th>
                                    <th>Product Name</th>
                                    <th>SKU</th>
                                    <th>Category</th>
                                    <th>Purchase Price</th>
                                    <th>Selling Price</th>
                                    <th>Quantity</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {products.map((product, index) => (
                                    <tr key={product.id}>
                                        <td>{index + 1}</td>

                                        <td className="product-name-cell">
                                            {product.productName}
                                        </td>

                                        <td>
                                            <span className="product-sku">
                                                {product.sku}
                                            </span>
                                        </td>

                                        <td>{product.categoryName}</td>

                                        <td>
                                            ₹{Number(product.purchasePrice).toFixed(2)}
                                        </td>

                                        <td className="product-selling-price">
                                            ₹{Number(product.sellingPrice).toFixed(2)}
                                        </td>

                                        <td>
                                            <span className={
                                                product.quantity <= product.minimumStock
                                                    ? "quantity-low"
                                                    : "quantity-normal"
                                            }>
                                                {product.quantity}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="product-action-buttons">

                                                <button
                                                    className="product-edit-button"
                                                    onClick={() => handleEdit(product)}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="product-delete-button"
                                                    onClick={() => handleDelete(product.id)}
                                                >
                                                    Delete
                                                </button>

                                            </div>
                                        </td>
                                    </tr>
                                ))}

                                {products.length === 0 && (
                                    <tr>
                                        <td colSpan={8} className="product-empty">
                                            No products available.
                                        </td>
                                    </tr>
                                )}
                            </tbody>

                        </table>
                    </div>
                )}
            </div>

        </div>
    );
}

export default Products;
