import React, { useEffect, useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
    PlusCircle,
    Loader2,
    XCircle,
    CheckCircle,
    Upload,
    X,
    FileText,
    Tag,
    ImageIcon,
    ArrowLeft,
} from "lucide-react";

const API_BASE = "http://localhost/blog-api";

export default function EditBlog() {
    const navigate = useNavigate();
    const location = useLocation();
    const { blog } = location.state || {};

    // ---------- State ----------
    const [formData, setFormData] = useState({
        id: blog?.id || "",
        title: blog?.title || "",
        category_id: blog?.category_id?.toString() || "", // Ensure string for select
        content: blog?.content || "",
    });
    const [categories, setCategories] = useState([]);
    const [loadingCategories, setLoadingCategories] = useState(true);
    const [categoriesError, setCategoriesError] = useState(null);
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(blog?.image ? `${API_BASE}/uploads/${blog.image}` : null);
    const [editStatus, setEditStatus] = useState("idle");
    const [editMessage, setEditMessage] = useState("");
    const editInFlight = useRef(false);

    // ---------- Effects ----------
    useEffect(() => {
        const isLoggedIn = localStorage.getItem("isLoggedIn");
        if (!isLoggedIn || !blog) {
            navigate("/login");
            return;
        }
        fetchCategories();
    }, [blog, navigate]);

    // ---------- Utilities ----------
    const parseResponse = async (res) => {
        const rawText = await res.text();
        try {
            return JSON.parse(rawText);
        } catch (e) {
            console.error("Failed to parse server response:", rawText);
            throw new Error("Server returned an invalid (non-JSON) response.");
        }
    };

    const fetchCategories = async () => {
        setLoadingCategories(true);
        setCategoriesError(null);
        try {
            const res = await fetch(`${API_BASE}/getCategories.php`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
            });
            if (!res.ok) {
                throw new Error(`HTTP error! Status: ${res.status}`);
            }

            const result = await parseResponse(res);
            if (result.success) {
                setCategories(result.data || []);
            } else {
                throw new Error(result.message || "Failed to fetch categories.");
            }
        } catch (e) {
            console.error("Fetch categories error:", e);
            setCategoriesError(`Failed to load categories: ${e.message}`);
        } finally {
            setLoadingCategories(false);
        }
    };

    const handleImageUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (file.size > 5 * 1024 * 1024) {
            alert("File size must be under 5MB.");
            return;
        }
        setImageFile(file);
        const reader = new FileReader();
        reader.onloadend = () => setImagePreview(reader.result);
        reader.readAsDataURL(file);
    };

    const removeImagePreview = () => {
        setImageFile(null);
        setImagePreview(null);
    };

    const handleEditBlog = async () => {
        if (editInFlight.current) return;
        setEditStatus("loading");
        setEditMessage("");
        editInFlight.current = true;

        const formDataToSend = new FormData();
        formDataToSend.append("id", formData.id);
        formDataToSend.append("title", formData.title.trim());
        formDataToSend.append("category_id", formData.category_id);
        formDataToSend.append("description", formData.content.trim());
        if (imageFile) formDataToSend.append("image", imageFile);

        try {
            const res = await fetch(`${API_BASE}/editBlog.php`, {
                method: "POST",
                body: formDataToSend,
            });

            const result = await parseResponse(res);

            if (!res.ok || !result.success) {
                throw new Error(result.message || "An unknown error occurred.");
            }

            setEditStatus("success");
            setEditMessage(result.message || "Blog updated successfully!");
            setTimeout(() => {
                navigate("/admin-dashboard");
            }, 2000);
        } catch (e) {
            setEditStatus("error");
            setEditMessage(`Error updating blog: ${e.message}`);
        } finally {
            editInFlight.current = false;
        }
    };

    // ---------- Render ----------
    return (
        <div className="min-h-screen bg-gray-50">
            <div className="fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg">
                <div className="flex items-center justify-center h-16 px-4 bg-gradient-to-r from-blue-600 to-blue-700">
                    <h1 className="text-xl font-bold text-white">Blog Admin</h1>
                </div>
                <nav className="mt-8">
                    <div className="px-4 space-y-2">
                        <button
                            onClick={() => navigate("/admin-dashboard")}
                            className="flex items-center px-4 py-3 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg cursor-pointer"
                        >
                            <ArrowLeft size={20} className="mr-3" /> Back to Dashboard
                        </button>
                    </div>
                </nav>
            </div>

            <div className="ml-64">
                <header className="bg-white shadow-sm border-b">
                    <div className="px-6 py-4">
                        <h2 className="text-2xl font-semibold text-gray-800">Edit Blog Post</h2>
                    </div>
                </header>

                {editMessage && (
                    <div
                        className={`fixed top-20 right-6 z-50 px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 ${
                            editStatus === "success" ? "bg-green-500 text-white" : "bg-red-500 text-white"
                        }`}
                    >
                        {editStatus === "success" ? <CheckCircle size={20} /> : <XCircle size={20} />}
                        <span>{editMessage}</span>
                    </div>
                )}

                <div className="p-6">
                    <div className="bg-white rounded-xl shadow-sm border">
                        <div className="p-6">
                            <div className="space-y-6">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                <FileText size={16} className="inline mr-1" /> Blog Title
                                            </label>
                                            <input
                                                type="text"
                                                className="w-full px-4 py-3 border rounded-lg"
                                                placeholder="Enter blog title..."
                                                value={formData.title}
                                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                <Tag size={16} className="inline mr-1" /> Category
                                            </label>
                                            {loadingCategories ? (
                                                <p className="text-gray-500">Loading categories...</p>
                                            ) : categoriesError ? (
                                                <p className="text-red-600">{categoriesError}</p>
                                            ) : categories.length === 0 ? (
                                                <p className="text-red-600">No categories available</p>
                                            ) : (
                                                <select
                                                    className="w-full px-4 py-3 border rounded-lg"
                                                    value={formData.category_id}
                                                    onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                                                    required
                                                >
                                                    <option value="">Select a category</option>
                                                    {categories.map((cat) => (
                                                        <option key={cat.id} value={cat.id}>
                                                            {cat.name}
                                                        </option>
                                                    ))}
                                                </select>
                                            )}
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                <FileText size={16} className="inline mr-1" /> Content
                                            </label>
                                            <textarea
                                                className="w-full px-4 py-3 border rounded-lg"
                                                placeholder="Enter blog content..."
                                                rows="8"
                                                value={formData.content}
                                                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            <ImageIcon size={16} className="inline mr-1" /> Featured Image
                                        </label>
                                        {!imagePreview ? (
                                            <div className="border-2 border-dashed rounded-lg p-6 text-center">
                                                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                                                <div className="mt-4">
                                                    <label className="cursor-pointer">
                                                        <span className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                                                            Choose Image
                                                        </span>
                                                        <input
                                                            type="file"
                                                            className="hidden"
                                                            accept="image/*"
                                                            onChange={handleImageUpload}
                                                        />
                                                    </label>
                                                </div>
                                                <p className="mt-2 text-sm text-gray-500">PNG, JPG up to 5MB</p>
                                            </div>
                                        ) : (
                                            <div className="relative">
                                                <img
                                                    src={imagePreview}
                                                    alt="Preview"
                                                    className="w-full h-48 object-cover rounded-lg"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={removeImagePreview}
                                                    className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
                                                >
                                                    <X size={16} />
                                                </button>
                                                {imageFile && (
                                                    <div className="absolute bottom-2 left-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">
                                                        {imageFile.name}
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className="flex justify-end pt-4 border-t">
                                    <button
                                        onClick={handleEditBlog}
                                        className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50"
                                        disabled={editStatus === "loading" || loadingCategories || categoriesError}
                                    >
                                        {editStatus === "loading" ? (
                                            <>
                                                <Loader2 size={20} className="animate-spin" /> Updating Blog...
                                            </>
                                        ) : (
                                            <>
                                                <PlusCircle size={20} /> Update Blog
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}