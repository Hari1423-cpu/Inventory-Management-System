
import { useEffect, useRef, useState, type FormEvent } from "react";

import {
    getCategories,
    addCategory,
    updateCategory,
    deleteCategory
} from "../services/api";

import "./Categories.css";

interface Category {
    id: number;
    categoryName: string;
    description: string;
}

function Categories() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);

    const formRef = useRef<HTMLFormElement>(null);

    const emptyForm = {
        categoryName: "",
        description: ""
    };

    const [form, setForm] = useState(emptyForm);

    // Load categories
    async function loadCategories() {
        const data = await getCategories();
        setCategories(data);
    }

    useEffect(() => {
        async function initialize() {
            try {
                await loadCategories();
            } catch {
                setMessage("Unable to load categories.");
            } finally {
                setLoading(false);
            }
        }

        initialize();
    }, []);

    // Smooth scroll to form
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
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    // Open edit form
    function handleEdit(category: Category) {
        setEditingId(category.id);

        setForm({
            categoryName: category.categoryName,
            description: category.description || ""
        });

        setShowForm(true);
        setMessage("");
    }

    // Add or update category
    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        try {
            const categoryData = {
                categoryName: form.categoryName,
                description: form.description
            };

            if (editingId !== null) {
                await updateCategory(editingId, categoryData);
                setMessage("Category updated successfully!");
            } else {
                await addCategory(categoryData);
                setMessage("Category added successfully!");
            }

            setShowForm(false);
            setEditingId(null);
            setForm(emptyForm);

            await loadCategories();

        } catch {
            setMessage("Unable to save category. Please try again.");
        }
    }

    // Delete category
    async function handleDelete(id: number) {
        const confirmed = window.confirm(
            "Are you sure you want to delete this category?"
        );

        if (!confirmed) return;

        try {
            await deleteCategory(id);
            await loadCategories();
            setMessage("Category deleted successfully!");
        } catch {
            setMessage(
                "Unable to delete category. Products may be linked to it."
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
        <div className="categories-page">

            {/* PAGE HEADING */}

            <div className="categories-heading">
                <div>
                    <span className="categories-eyebrow">
                        INVENTORY MANAGEMENT
                    </span>

                    <h1>Categories</h1>

                    <p>View and manage your product categories.</p>
                </div>

                <button
                    className="category-add-button"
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
                    {showForm ? "Close Form" : "+ Add Category"}
                </button>
            </div>

            {/* MESSAGE */}

            {message && (
                <div className="category-message">
                    {message}
                </div>
            )}

            {/* CATEGORY FORM */}

            {showForm && (
                <form
                    ref={formRef}
                    className="category-form"
                    onSubmit={handleSubmit}
                >
                    <div className="category-form-heading">
                        <span>CATEGORY DETAILS</span>

                        <h2>
                            {editingId !== null
                                ? "Edit Category"
                                : "Add New Category"}
                        </h2>

                        <p>
                            Enter the category information below.
                        </p>
                    </div>

                    <div className="category-form-grid">

                        <div className="category-form-group">
                            <label>Category Name</label>

                            <input
                                type="text"
                                name="categoryName"
                                placeholder="Enter category name"
                                value={form.categoryName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="category-form-group category-full-width">
                            <label>Description</label>

                            <textarea
                                name="description"
                                placeholder="Enter category description"
                                value={form.description}
                                onChange={handleChange}
                                rows={4}
                            />
                        </div>

                    </div>

                    <div className="category-form-actions">
                        <button
                            type="submit"
                            className="category-add-button"
                        >
                            {editingId !== null
                                ? "Update Category"
                                : "Save Category"}
                        </button>

                        <button
                            type="button"
                            className="category-cancel-button"
                            onClick={closeForm}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            )}

            {/* CATEGORY TABLE */}

            <div className="category-table-card">

                <div className="category-table-heading">
                    <div>
                        <h2>Category List</h2>

                        <p>
                            All categories available in your inventory.
                        </p>
                    </div>

                    <span className="category-count">
                        {categories.length} Categories
                    </span>
                </div>

                {loading ? (
                    <div className="category-empty">
                        Loading categories...
                    </div>
                ) : (
                    <div className="category-table-wrapper">

                        <table className="categories-data-table">

                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Category Name</th>
                                    <th>Description</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {categories.map(category => (
                                    <tr key={category.id}>
                                        <td>{category.id}</td>

                                        <td className="category-name-cell">
                                            {category.categoryName}
                                        </td>

                                        <td>
                                            {category.description || "—"}
                                        </td>

                                        <td>
                                            <div className="category-action-buttons">

                                                <button
                                                    className="category-edit-button"
                                                    onClick={() => handleEdit(category)}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="category-delete-button"
                                                    onClick={() => handleDelete(category.id)}
                                                >
                                                    Delete
                                                </button>

                                            </div>
                                        </td>
                                    </tr>
                                ))}

                                {categories.length === 0 && (
                                    <tr>
                                        <td colSpan={4} className="category-empty">
                                            No categories available.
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

export default Categories;
