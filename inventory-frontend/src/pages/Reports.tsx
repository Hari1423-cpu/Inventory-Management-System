
import { useEffect, useState } from "react";
import { getProducts, getPurchases, getSales } from "../services/api";

function Reports() {
  const [productCount, setProductCount] = useState(0);
  const [purchaseCount, setPurchaseCount] = useState(0);
  const [salesCount, setSalesCount] = useState(0);
  const [purchaseAmount, setPurchaseAmount] = useState(0);
  const [salesAmount, setSalesAmount] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    try {
      const products = await getProducts();
      const purchases = await getPurchases();
      const sales = await getSales();

      setProductCount(products.length);
      setPurchaseCount(purchases.length);
      setSalesCount(sales.length);

      const totalPurchases = purchases.reduce(
        (total: number, purchase: { totalAmount: number }) =>
          total + Number(purchase.totalAmount),
        0
      );

      const totalSales = sales.reduce(
        (total: number, sale: { totalAmount: number }) =>
          total + Number(sale.totalAmount),
        0
      );

      setPurchaseAmount(totalPurchases);
      setSalesAmount(totalSales);
    } catch {
      setError("Unable to load reports.");
    }
  };

  return (
    <div className="dashboard">
      <h1>Reports</h1>
      <p>Summary of your inventory business activities.</p>

      {error && <p className="message">{error}</p>}

      <div className="summary">
        <div className="card">
          <h3>Total Products</h3>
          <h2>{productCount}</h2>
        </div>

        <div className="card">
          <h3>Total Purchases</h3>
          <h2>{purchaseCount}</h2>
        </div>

        <div className="card">
          <h3>Total Sales</h3>
          <h2>{salesCount}</h2>
        </div>

        <div className="card">
          <h3>Total Purchase Amount</h3>
          <h2>₹{purchaseAmount.toFixed(2)}</h2>
        </div>

        <div className="card">
          <h3>Total Sales Amount</h3>
          <h2>₹{salesAmount.toFixed(2)}</h2>
        </div>
      </div>
    </div>
  );
}

export default Reports;
