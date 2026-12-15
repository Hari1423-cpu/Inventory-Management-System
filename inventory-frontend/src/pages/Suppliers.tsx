
import {
    useEffect,
    useRef,
    useState,
    type FormEvent,
    type ChangeEvent
} from "react";

import {
    getSuppliers,
    addSupplier,
    updateSupplier,
    deleteSupplier
} from "../services/api";

import "./Suppliers.css";

interface Supplier {
    id: number;
    supplierName: string;
    contactPerson: string;
    email: string;
    phone: string;
    address: string;
}

function Suppliers() {
    const [suppliers, setSuppliers] = useState<Supplier[]>([]);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const [phoneError, setPhoneError] = useState("");

    const formRef = useRef<HTMLFormElement>(null);

    const emptyForm = {
        supplierName: "",
        contactPerson: "",
        email: "",
        phone: "",
        address: ""
    };

    const [form, setForm] = useState(emptyForm);

    // Load suppliers
    async function loadSuppliers() {
        const data = await getSuppliers();
        setSuppliers(data);
    }

    useEffect(() => {
        async function initialize() {
            try {
                await loadSuppliers();
            } catch {
                setMessage("Unable to load suppliers.");
            } finally {
                setLoading(false);
            }
        }

        initialize();
    }, []);

    // Smooth scroll to supplier form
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
        e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) {
        const { name, value } = e.target;

        if (name === "phone") {
            const phoneNumber = value.replace(/\D/g, "").slice(0, 10);

            setForm({
                ...form,
                phone: phoneNumber
            });

            if (phoneNumber.length < 10) {
                setPhoneError("Phone number must contain exactly 10 digits.");
            } else {
                setPhoneError("");
            }

            return;
        }

        setForm({
            ...form,
            [name]: value
        });
    }

    // Open edit form
    function handleEdit(supplier: Supplier) {
        setEditingId(supplier.id);

        setForm({
            supplierName: supplier.supplierName,
            contactPerson: supplier.contactPerson,
            email: supplier.email,
            phone: supplier.phone,
            address: supplier.address
        });

        setPhoneError(
            /^\d{10}$/.test(supplier.phone)
                ? ""
                : "Phone number must contain exactly 10 digits."
        );

        setShowForm(true);
        setMessage("");
    }

    // Add or update supplier
    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!/^\d{10}$/.test(form.phone)) {
            setPhoneError("Please enter a valid 10-digit phone number.");
            return;
        }

        setPhoneError("");

        try {
            const supplierData = {
                supplierName: form.supplierName,
                contactPerson: form.contactPerson,
                email: form.email,
                phone: form.phone,
                address: form.address
            };

            if (editingId !== null) {
                await updateSupplier(editingId, supplierData);
                setMessage("Supplier updated successfully!");
            } else {
                await addSupplier(supplierData);
                setMessage("Supplier added successfully!");
            }

            setShowForm(false);
            setEditingId(null);
            setForm(emptyForm);
            setPhoneError("");

            await loadSuppliers();

        } catch {
            setMessage("Unable to save supplier. Please try again.");
        }
    }

    // Delete supplier
    async function handleDelete(id: number) {
        const confirmed = window.confirm(
            "Are you sure you want to delete this supplier?"
        );

        if (!confirmed) return;

        try {
            await deleteSupplier(id);
            await loadSuppliers();
            setMessage("Supplier deleted successfully!");
        } catch {
            setMessage(
                "Unable to delete supplier. It may be linked to existing purchases."
            );
        }
    }

    // Close form
    function closeForm() {
        setShowForm(false);
        setEditingId(null);
        setForm(emptyForm);
        setPhoneError("");
    }

    return (
        <div className="suppliers-page">

            {/* PAGE HEADING */}

            <div className="suppliers-heading">
                <div>
                    <span className="suppliers-eyebrow">
                        INVENTORY MANAGEMENT
                    </span>

                    <h1>Supplier Management</h1>

                    <p>
                        Manage your suppliers and their contact details.
                    </p>
                </div>

                <button
                    className="supplier-add-button"
                    onClick={() => {
                        if (showForm) {
                            closeForm();
                        } else {
                            setEditingId(null);
                            setForm(emptyForm);
                            setPhoneError("");
                            setShowForm(true);
                            setMessage("");
                        }
                    }}
                >
                    {showForm ? "Close Form" : "+ Add Supplier"}
                </button>
            </div>

            {/* MESSAGE */}

            {message && (
                <div className="supplier-message">
                    {message}
                </div>
            )}

            {/* SUPPLIER FORM */}

            {showForm && (
                <form
                    ref={formRef}
                    className="supplier-form"
                    onSubmit={handleSubmit}
                >
                    <div className="supplier-form-heading">
                        <span>SUPPLIER DETAILS</span>

                        <h2>
                            {editingId !== null
                                ? "Edit Supplier"
                                : "Add New Supplier"}
                        </h2>

                        <p>
                            Enter the supplier's contact information below.
                        </p>
                    </div>

                    <div className="supplier-form-grid">

                        <div className="supplier-form-group">
                            <label>Supplier Name</label>

                            <input
                                type="text"
                                name="supplierName"
                                placeholder="Enter supplier name"
                                value={form.supplierName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="supplier-form-group">
                            <label>Contact Person</label>

                            <input
                                type="text"
                                name="contactPerson"
                                placeholder="Enter contact person"
                                value={form.contactPerson}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="supplier-form-group">
                            <label>Email Address</label>

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter email address"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="supplier-form-group">
                            <label>Phone Number</label>

                            <input
                                type="tel"
                                name="phone"
                                placeholder="Enter 10-digit phone number"
                                value={form.phone}
                                onChange={handleChange}
                                inputMode="numeric"
                                maxLength={10}
                                required
                            />

                            {phoneError && (
                                <p style={{
                                    color: "#d93025",
                                    fontSize: "13px",
                                    marginTop: "6px"
                                }}>
                                    {phoneError}
                                </p>
                            )}
                        </div>

                        <div className="supplier-form-group supplier-full-width">
                            <label>Address</label>

                            <textarea
                                name="address"
                                placeholder="Enter supplier address"
                                value={form.address}
                                onChange={handleChange}
                                rows={3}
                                required
                            />
                        </div>

                    </div>

                    <div className="supplier-form-actions">

                        <button
                            type="submit"
                            className="supplier-add-button"
                        >
                            {editingId !== null
                                ? "Update Supplier"
                                : "Save Supplier"}
                        </button>

                        <button
                            type="button"
                            className="supplier-cancel-button"
                            onClick={closeForm}
                        >
                            Cancel
                        </button>

                    </div>
                </form>
            )}

            {/* SUPPLIER TABLE */}

            <div className="supplier-table-card">

                <div className="supplier-table-heading">
                    <div>
                        <h2>Supplier Directory</h2>

                        <p>
                            All suppliers registered in your inventory.
                        </p>
                    </div>

                    <span className="supplier-count">
                        {suppliers.length} Suppliers
                    </span>
                </div>

                {loading ? (
                    <div className="supplier-empty">
                        Loading suppliers...
                    </div>
                ) : (
                    <div className="supplier-table-wrapper">

                        <table className="suppliers-data-table">

                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Supplier Name</th>
                                    <th>Contact Person</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Address</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {suppliers.map(supplier => (
                                    <tr key={supplier.id}>

                                        <td>{supplier.id}</td>

                                        <td className="supplier-name-cell">
                                            {supplier.supplierName}
                                        </td>

                                        <td>{supplier.contactPerson}</td>

                                        <td>{supplier.email}</td>

                                        <td>{supplier.phone}</td>

                                        <td>{supplier.address}</td>

                                        <td>
                                            <div className="supplier-action-buttons">

                                                <button
                                                    className="supplier-edit-button"
                                                    onClick={() => handleEdit(supplier)}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="supplier-delete-button"
                                                    onClick={() => handleDelete(supplier.id)}
                                                >
                                                    Delete
                                                </button>

                                            </div>
                                        </td>

                                    </tr>
                                ))}

                                {suppliers.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={7}
                                            className="supplier-empty"
                                        >
                                            No suppliers available.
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

export default Suppliers;
