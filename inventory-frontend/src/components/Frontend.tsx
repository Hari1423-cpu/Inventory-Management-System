
import './App.css';

function App() {
  return (
    <div className="app">
      <header className="header">
        <h2>Inventory Management System</h2>
        <p>Manage your inventory efficiently</p>
      </header>

      <main className="dashboard">
        <h1>Dashboard</h1>
        <p>Welcome to your Inventory Management System!</p>

        <div className="summary">
          <div className="card">
            <h3>Total Products</h3>
            <h2>8</h2>
          </div>

          <div className="card">
            <h3>Total Categories</h3>
            <h2>5</h2>
          </div>

          <div className="card">
            <h3>Low Stock Products</h3>
            <h2>1</h2>
          </div>

          <div className="card">
            <h3>Total Suppliers</h3>
            <h2>3</h2>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;