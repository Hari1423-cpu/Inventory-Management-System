
import { useEffect, useState } from "react";
import "./Frontend.css";

import Products from "./pages/Products";
import Categories from "./pages/Categories";
import Suppliers from "./pages/Suppliers";
import Purchase from "./pages/Purchase";
import Sales from "./pages/Sales";
import StockMovements from "./pages/StockMovements";
import LowStock from "./pages/LowStock";
import Reports from "./pages/Reports";
import AdminLogin from "./pages/AdminLogin";

import {
  getProducts,
  getCategories,
  getSuppliers,
  logoutAdmin,
  checkAdminSession,
} from "./services/api";

type Page =
  | "Dashboard"
  | "Products"
  | "Categories"
  | "Suppliers"
  | "Purchase"
  | "Sales"
  | "Stock Movements"
  | "Low Stock"
  | "Reports";

const menuItems: { name: Page; icon: string }[] = [
  { name: "Dashboard", icon: "⌂" },
  { name: "Products", icon: "▣" }, 
  { name: "Categories", icon: "▤" },
  { name: "Suppliers", icon: "♧" },
  { name: "Purchase", icon: "↓" },
  { name: "Sales", icon: "↑" },
  { name: "Stock Movements", icon: "⇄" },
  { name: "Low Stock", icon: "!" },
  { name: "Reports", icon: "▥" },
];

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isCheckingSession, setIsCheckingSession] = useState(true);

  const [activePage, setActivePage] = useState<Page>("Dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const [productCount, setProductCount] = useState(0);
  const [categoryCount, setCategoryCount] = useState(0);
  const [supplierCount, setSupplierCount] = useState(0);
  const [lowStockCount, setLowStockCount] = useState(0);

  // CHECK ADMIN SESSION WHEN APPLICATION LOADS
  useEffect(() => {
    async function verifySession() {
      try {
        const admin = await checkAdminSession();

        setIsAuthenticated(admin !== null);
      } catch (error) {
        console.log("Unable to verify admin session", error);
        setIsAuthenticated(false);
      } finally {
        setIsCheckingSession(false);
      }
    }

    verifySession();
  }, []);

  // LOAD DASHBOARD DATA
  useEffect(() => {
    if (!isAuthenticated) return;

    async function loadDashboard() {
      try {
        const products = await getProducts();
        const categories = await getCategories();
        const suppliers = await getSuppliers();

        setProductCount(products.length);
        setCategoryCount(categories.length);
        setSupplierCount(suppliers.length);

        const lowStock = products.filter(
          (product: { quantity: number; minimumStock: number }) =>
            product.quantity <= product.minimumStock
        );

        setLowStockCount(lowStock.length);
      } catch (error) {
        console.log("Unable to load dashboard data", error);
      }
    }

    loadDashboard();
  }, [isAuthenticated]);

  // ADMIN LOGOUT
  const handleLogout = async () => {
    try {
      await logoutAdmin();
      setIsAuthenticated(false);
      setActivePage("Dashboard");
    } catch (error) {
      console.log("Unable to logout", error);
    }
  };

  const selectPage = (page: Page) => {
    setActivePage(page);
    setMobileSidebarOpen(false);
  };

  // WAIT UNTIL SESSION CHECK IS COMPLETE
  if (isCheckingSession) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#FAF8F1",
          color: "#252235",
          fontSize: "18px",
        }}
      >
        Checking admin session...
      </div>
    );
  }

  // SHOW LOGIN IF ADMIN IS NOT AUTHENTICATED
  if (!isAuthenticated) {
    return (
      <AdminLogin
        onLoginSuccess={() => setIsAuthenticated(true)}
      />
    );
  }

  return (
    <div className="app-layout">

      {mobileSidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      <aside
        className={`sidebar
          ${sidebarCollapsed ? "sidebar-collapsed" : ""}
          ${mobileSidebarOpen ? "sidebar-mobile-open" : ""}`}
      >

        <div className="sidebar-brand">
          {!sidebarCollapsed && (
            <span>Inventory</span>
          )}
        </div>

        <button
          className="sidebar-toggle"
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {sidebarCollapsed ? "»" : "«"}
        </button>

        <div className="sidebar-menu">
          <p className="sidebar-section-title">
            {!sidebarCollapsed && "MAIN MENU"}
          </p>

          {menuItems.map((item) => (
            <button
              key={item.name}
              className={`sidebar-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => selectPage(item.name)}
              title={sidebarCollapsed ? item.name : ""}
            >
              <span className="sidebar-icon">{item.icon}</span>

              {!sidebarCollapsed && (
                <span className="sidebar-label">{item.name}</span>
              )}
            </button>
          ))}
        </div>

        <div className="sidebar-bottom">
          <button
            className="sidebar-item logout-sidebar"
            onClick={handleLogout}
            title={sidebarCollapsed ? "Logout" : ""}
          >
            <span className="sidebar-icon">⇥</span>

            {!sidebarCollapsed && (
              <span className="sidebar-label">Logout</span>
            )}
          </button>
        </div>

      </aside>

      <main className="main-content">

        <div className="mobile-header">
          <button
            className="mobile-menu-button"
            onClick={() => setMobileSidebarOpen(true)}
          >
            ☰
          </button>

          <span>Inventory Management</span>
        </div>

        <header className="content-header">
          <div>
            <h2>Inventory Management System</h2>
            <p>Manage your inventory easily and efficiently.</p>
          </div>
        </header>

        {activePage === "Dashboard" && (
          <section className="dashboard">
            <h1>Dashboard</h1>
            <p>Welcome to your Inventory Management System.</p>

            <div className="summary">

              <div className="card">
                <h3>Total Products</h3>
                <h2>{productCount}</h2>
              </div>

              <div className="card">
                <h3>Total Categories</h3>
                <h2>{categoryCount}</h2>
              </div>

              <div className="card">
                <h3>Low Stock Products</h3>
                <h2>{lowStockCount}</h2>
              </div>

              <div className="card">
                <h3>Total Suppliers</h3>
                <h2>{supplierCount}</h2>
              </div>

            </div>
          </section>
        )}

        {activePage === "Products" && <Products />}
        {activePage === "Categories" && <Categories />}
        {activePage === "Suppliers" && <Suppliers />}
        {activePage === "Purchase" && <Purchase />}
        {activePage === "Sales" && <Sales />}
        {activePage === "Stock Movements" && <StockMovements />}
        {activePage === "Low Stock" && <LowStock />}
        {activePage === "Reports" && <Reports />}

      </main>
    </div>
  );
}

export default App;
