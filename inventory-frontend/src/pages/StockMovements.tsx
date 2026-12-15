
import { useEffect, useState } from "react";
import { getStockMovements } from "../services/api";
import type { StockMovement } from "../services/api";

function StockMovements() {
  const [movements, setMovements] = useState<StockMovement[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    loadMovements();
  }, []);

  const loadMovements = async () => {
    try {
      const data = await getStockMovements();
      setMovements(data);
    } catch {
      setError("Unable to load stock movements.");
    }
  };

  return (
    <div className="dashboard">
      <div className="products-heading">
        <div>
          <h1>Stock Movement History</h1>
          <p>View all stock additions and reductions.</p>
        </div>
      </div>

      {error && <p className="message">{error}</p>}

      <div className="card product-table">
        <table>
          <thead>
            <tr>
              <th>Movement ID</th>
              <th>Product ID</th>
              <th>Movement Type</th>
              <th>Quantity</th>
              <th>Reference ID</th>
              <th>Movement Date</th>
              <th>Remarks</th>
            </tr>
          </thead>

          <tbody>
            {movements.length > 0 ? (
              movements.map((movement) => (
                <tr key={movement.id}>
                  <td>{movement.id}</td>
                  <td>{movement.productId}</td>
                  <td>{movement.movementType}</td>
                  <td>{movement.quantity}</td>
                  <td>{movement.referenceId}</td>
                  <td>
                    {movement.movementDate
                      ? new Date(movement.movementDate).toLocaleString()
                      : "-"}
                  </td>
                  <td>{movement.remarks || "-"}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="empty-message">
                  No stock movements found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StockMovements;
