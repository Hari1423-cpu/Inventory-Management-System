
import { useEffect, useState } from "react";
import { getProducts } from "../services/api";

interface Product {
  id: number;
  productName: string;
  sku: string;
  categoryName: string;
  quantity: number;
  minimumStock: number;
}

function LowStock() {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    loadLowStockProducts();
  }, []);

  const loadLowStockProducts = async () => {
    try {
      const data = await getProducts();

      const lowStockProducts = data.filter(
        (product: Product) =>
          product.quantity <= product.minimumStock
      );

      setProducts(lowStockProducts);
    } catch {
      setError("Unable to load low stock products.");
    }
  };

  return (
    <div className="dashboard">
      <h1>Low Stock Alerts</h1>
      <p>Products that need restocking.</p>

      {error && <p className="message">{error}</p>}

      <div className="card product-table">
        <table>
          <thead>
            <tr>
              <th>Product ID</th>
              <th>Product Name</th>
              <th>SKU</th>
              <th>Category</th>
              <th>Available Quantity</th>
              <th>Minimum Stock</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {products.length > 0 ? (
              products.map((product) => (
                <tr key={product.id}>
                  <td>{product.id}</td>
                  <td>{product.productName}</td>
                  <td>{product.sku}</td>
                  <td>{product.categoryName}</td>
                  <td>{product.quantity}</td>
                  <td>{product.minimumStock}</td>
                  <td>
                    <span style={{ color: "#d93025", fontWeight: "bold" }}>
                      Low Stock
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="empty-message">
                  No low stock products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default LowStock;
