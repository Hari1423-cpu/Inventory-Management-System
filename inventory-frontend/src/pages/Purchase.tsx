
import { useEffect, useState, type FormEvent } from "react";
import {
  getPurchases,
  addPurchase,
  getProducts,
  getSuppliers,
} from "../services/api";

interface Product {
  id: number;
  productName: string;
  purchasePrice: number;
  quantity: number;
}

interface Supplier {
  id: number;
  supplierName: string;
}

interface PurchaseRecord {
  id: number;
  supplierId: number;
  purchaseDate: string;
  totalAmount: number;
}

function Purchase() {
  const [products, setProducts] = useState<Product[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [purchases, setPurchases] = useState<PurchaseRecord[]>([]);

  const [supplierId, setSupplierId] = useState("");
  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [unitPrice, setUnitPrice] = useState("");
  const [purchaseDate, setPurchaseDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadData() {
    try {
      const [productData, supplierData, purchaseData] =
        await Promise.all([
          getProducts(),
          getSuppliers(),
          getPurchases(),
        ]);

      setProducts(productData);
      setSuppliers(supplierData);
      setPurchases(purchaseData);
    } catch {
      setMessage("Unable to load purchase details.");
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  function handleProductChange(id: string) {
    setProductId(id);

    const selectedProduct = products.find(
      (product) => product.id === Number(id)
    );

    if (selectedProduct) {
      setUnitPrice(String(selectedProduct.purchasePrice));
    } else {
      setUnitPrice("");
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!supplierId || !productId || !quantity || !unitPrice) {
      setMessage("Please fill all the fields.");
      return;
    }

    if (
      Number(quantity) <= 0 ||
      Number(unitPrice) < 0 ||
      !Number.isFinite(Number(quantity)) ||
      !Number.isFinite(Number(unitPrice))
    ) {
      setMessage("Please enter valid quantity and price.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      await addPurchase({
        supplierId: Number(supplierId),
        purchaseDate,
        items: [
          {
            productId: Number(productId),
            quantity: Number(quantity),
            unitPrice: Number(unitPrice),
          },
        ],
      });

      setMessage("Purchase added successfully!");

      setSupplierId("");
      setProductId("");
      setQuantity("1");
      setUnitPrice("");
      setPurchaseDate(new Date().toISOString().split("T")[0]);

      await loadData();
    } catch {
      setMessage("Failed to add purchase.");
    } finally {
      setLoading(false);
    }
  }

  const total = Number(quantity || 0) * Number(unitPrice || 0);

  return (
    <div className="purchase-page">

      <div className="purchase-heading">
        <div>
          <span className="purchase-eyebrow">
            INVENTORY MANAGEMENT
          </span>
          <h1>Purchase Management</h1>
          <p>Record and manage product purchases.</p>
        </div>
      </div>

      <section className="purchase-form-card">
        <div className="purchase-card-heading">
          <div>
            <h2>Add New Purchase</h2>
            <p>Enter the details to record a new purchase.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="purchase-form-grid">

            <div className="purchase-form-group">
              <label>Supplier</label>
              <select
                value={supplierId}
                onChange={(e) => setSupplierId(e.target.value)}
              >
                <option value="">Select Supplier</option>
                {suppliers.map((supplier) => (
                  <option key={supplier.id} value={supplier.id}>
                    {supplier.supplierName}
                  </option>
                ))}
              </select>
            </div>

            <div className="purchase-form-group">
              <label>Purchase Date</label>
              <input
                type="date"
                value={purchaseDate}
                onChange={(e) => setPurchaseDate(e.target.value)}
              />
            </div>

            <div className="purchase-form-group">
              <label>Product</label>
              <select
                value={productId}
                onChange={(e) => handleProductChange(e.target.value)}
              >
                <option value="">Select Product</option>
                {products.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.productName}
                  </option>
                ))}
              </select>
            </div>

            <div className="purchase-form-group">
              <label>Quantity</label>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </div>

            <div className="purchase-form-group">
              <label>Unit Purchase Price (₹)</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={unitPrice}
                onChange={(e) => setUnitPrice(e.target.value)}
              />
            </div>

            <div className="purchase-form-group">
              <label>Total Amount (₹)</label>
              <input
                type="text"
                value={`₹ ${total.toFixed(2)}`}
                readOnly
                className="purchase-total-input"
              />
            </div>

          </div>

          <div className="purchase-form-footer">
            <button
              type="submit"
              className="purchase-save-button"
              disabled={loading}
            >
              {loading ? "Saving..." : "+ Save Purchase"}
            </button>
          </div>

          {message && (
            <p className="purchase-message">{message}</p>
          )}
        </form>
      </section>

      <section className="purchase-history-card">
        <div className="purchase-history-heading">
          <div>
            <h2>Purchase History</h2>
            <p>All recorded product purchases.</p>
          </div>

          <span className="purchase-count">
            {purchases.length} Purchases
          </span>
        </div>

        <div className="purchase-table-wrapper">
          <table className="purchase-table">
            <thead>
              <tr>
                <th>Purchase ID</th>
                <th>Supplier ID</th>
                <th>Purchase Date</th>
                <th>Total Amount</th>
              </tr>
            </thead>

            <tbody>
              {purchases.map((purchase) => (
                <tr key={purchase.id}>
                  <td>{purchase.id}</td>
                  <td>{purchase.supplierId}</td>
                  <td>{purchase.purchaseDate}</td>
                  <td className="purchase-amount">
                    ₹{Number(purchase.totalAmount).toFixed(2)}
                  </td>
                </tr>
              ))}

              {purchases.length === 0 && (
                <tr>
                  <td colSpan={4} className="purchase-empty">
                    No purchases found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

    </div>
  );
}

export default Purchase;
