
import { useEffect, useState } from "react";
import {
  getSales,
  addSale,
  getProducts,
} from "../services/api";

interface Product {
  id: number;
  productName: string;
  sellingPrice: number;
  quantity: number;
}

interface Sale {
  id: number;
  userId: number;
  saleDate: string;
  totalAmount: number;
}

function Sales() {
  const [products, setProducts] = useState<Product[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);

  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [saleDate, setSaleDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [message, setMessage] = useState("");
  const [showForm, setShowForm] = useState(true);

  async function loadData() {
    try {
      const productData = await getProducts();
      const saleData = await getSales();

      setProducts(productData);
      setSales(saleData);
    } catch {
      setMessage("Unable to load sales details.");
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const selectedProduct = products.find(
    (product) => product.id === Number(productId)
  );

  const availableStock = selectedProduct
    ? selectedProduct.quantity
    : 0;

  const sellingPrice = selectedProduct
    ? Number(selectedProduct.sellingPrice)
    : 0;

  const totalAmount =
    sellingPrice * Number(quantity || 0);

  function resetForm() {
    setProductId("");
    setQuantity("1");
    setSaleDate(new Date().toISOString().split("T")[0]);
    setMessage("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");

    if (!productId || !quantity || !saleDate) {
      setMessage("Please fill all the fields.");
      return;
    }

    const saleQuantity = Number(quantity);

    if (saleQuantity <= 0) {
      setMessage("Quantity must be greater than zero.");
      return;
    }

    if (saleQuantity > availableStock) {
      setMessage("Insufficient stock available.");
      return;
    }

    try {
      await addSale({
        saleDate,
        items: [
          {
            productId: Number(productId),
            quantity: saleQuantity,
          },
        ],
      });

      setMessage("Sale added successfully!");
      resetForm();
      await loadData();
    } catch {
      setMessage(
        "Failed to add sale. Please check stock availability."
      );
    }
  }

  return (
    <div className="dashboard sales-page">

      <div className="products-heading">
        <div>
          <span className="page-label">
            INVENTORY MANAGEMENT
          </span>
          <h1>Sales Management</h1>
          <p>Record and manage product sales</p>
        </div>

        <button
          className="add-button"
          type="button"
          onClick={() => {
            resetForm();
            setShowForm(!showForm);
          }}
        >
          {showForm ? "Close Form" : "+ Add Sale"}
        </button>
      </div>

      {showForm && (
        <form className="product-form" onSubmit={handleSubmit}>
          <div className="form-heading">
            <div>
              <h2>Add New Sale</h2>
              <p>
                Enter the product and quantity to record a sale.
              </p>
            </div>
          </div>

          <div className="form-grid">

            <div className="form-group">
              <label>Product</label>
              <select
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
              >
                <option value="">Select Product</option>

                {products.map((product) => (
                  <option
                    key={product.id}
                    value={product.id}
                    disabled={product.quantity <= 0}
                  >
                    {product.productName}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Sale Date</label>
              <input
                type="date"
                value={saleDate}
                onChange={(e) => setSaleDate(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Available Stock</label>
              <input
                type="text"
                value={availableStock}
                readOnly
              />
            </div>

            <div className="form-group">
              <label>Quantity to Sell</label>
              <input
                type="number"
                min="1"
                max={availableStock}
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Selling Price (₹)</label>
              <input
                type="text"
                value={sellingPrice.toFixed(2)}
                readOnly
              />
            </div>

            <div className="form-group">
              <label>Total Amount (₹)</label>
              <input
                type="text"
                value={totalAmount.toFixed(2)}
                readOnly
              />
            </div>

          </div>

          <div className="form-actions">
            <button type="submit" className="add-button">
              Save Sale
            </button>

            <button
              type="button"
              className="cancel-button"
              onClick={resetForm}
            >
              Cancel
            </button>
          </div>

          {message && (
            <p className="message">{message}</p>
          )}
        </form>
      )}

      <div className="card product-table">
        <div className="table-card-heading">
          <div>
            <h2>Sales History</h2>
            <p>All recorded product sales.</p>
          </div>

          <span className="count-badge">
            {sales.length} Sales
          </span>
        </div>

        <table>
          <thead>
            <tr>
              <th>Sale ID</th>
              <th>Sale Date</th>
              <th>Total Amount</th>
            </tr>
          </thead>

          <tbody>
            {sales.map((sale) => (
              <tr key={sale.id}>
                <td>{sale.id}</td>
                <td>{sale.saleDate}</td>
                <td className="price-cell">
                  ₹{Number(sale.totalAmount).toFixed(2)}
                </td>
              </tr>
            ))}

            {sales.length === 0 && (
              <tr>
                <td colSpan={3} className="empty-message">
                  No sales found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default Sales;
