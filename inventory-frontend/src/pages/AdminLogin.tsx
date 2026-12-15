
import { useState } from "react";
import { loginAdmin } from "../services/api";
import "./AdminLogin.css";

interface AdminLoginProps {
    onLoginSuccess: () => void;
}

function AdminLogin({ onLoginSuccess }: AdminLoginProps) {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            await loginAdmin(email, password);
            onLoginSuccess();
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to login. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            <div className="login-decoration">
                <div className="decoration-circle circle-one"></div>
                <div className="decoration-circle circle-two"></div>

                <div className="login-brand">
                    <h1>Inventory Management</h1>
                    <p>One place to manage your business inventory.</p>
                </div>

                <div className="login-footer">
                    SMART INVENTORY. SIMPLE MANAGEMENT.
                </div>
            </div>

            <div className="login-form-section">

                <div className="login-form-container">

                    <div className="login-heading">
                        <span className="login-tag">ADMINISTRATOR ACCESS</span>
                        <h2>Welcome back</h2>
                        <p>Sign in to access your inventory dashboard.</p>
                    </div>

                    <form onSubmit={handleLogin}>

                        <div className="login-input-group">
                            <label htmlFor="admin-email">Email address</label>
                            <input
                                id="admin-email"
                                type="email"
                                placeholder="Enter your admin email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="login-input-group">
                            <label htmlFor="admin-password">Password</label>
                            <input
                                id="admin-password"
                                type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        {error && (
                            <div className="login-error">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="login-button"
                            disabled={loading}
                        >
                            {loading ? "Signing in..." : "Sign In"}
                            {!loading && <span> →</span>}
                        </button>

                    </form>

                </div>

            </div>

        </div>
    );
}

export default AdminLogin;
