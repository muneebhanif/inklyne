import React, { useEffect, useMemo, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
    PlusCircle,
    Trash2,
    Edit,
    LogOut,
    Loader2,
    XCircle,
    CheckCircle,
    Upload,
    X,
    Eye,
    Calendar,
    User,
    Tag,
    FileText,
    ImageIcon,
    BarChart3,
    BookOpen,
} from "lucide-react";

const API_BASE = "http://localhost/blog-api";

export default function AdminDashboard() {
    const navigate = useNavigate();

    // ---------- State ----------
    const [blogs, setBlogs] = useState([]);
    const [loadingBlogs, setLoadingBlogs] = useState(true);
    const [blogsError, setBlogsError] = useState(null);
    const [stats, setStats] = useState({ total: 0 });
    const [newBlog, setNewBlog] = useState({
        title: "",
        category_id: "",
        content: "",
    });
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [addBlogStatus, setAddBlogStatus] = useState("idle");
    const [addBlogMessage, setAddBlogMessage] = useState("");
    const [showAddForm, setShowAddForm] = useState(false);
    const [authChecked, setAuthChecked] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);

    const addInFlight = useRef(false);

    const categories = useMemo(
        () => [
            { id: 3, name: "AI Writing" },
            { id: 1, name: "Content Strategy" },
            { id: 2, name: "Personal Branding" },
            { id: 4, name: "Psychology" },
        ],
        []
    );

    // ---------- Utilities (MOVED UP BEFORE USAGE) ----------
    const parseResponse = async (res) => {
        const rawText = await res.text();
        try {
            return JSON.parse(rawText);
        } catch (e) {
            console.error("Failed to parse server response:", rawText);
            throw new Error("Server returned an invalid (non-JSON) response.");
        }
    };

    const getImageUrl = (imageData) => {
        if (!imageData) return "/placeholder-image.jpg";
        return `${API_BASE}/uploads/${imageData}`;
    };

    const getCategoryName = (categoryId) => {
        const category = categories.find(
            (cat) => cat.id === parseInt(categoryId, 10)
        );
        return category ? category.name : "Uncategorized";
    };

    const formatDate = (dateString) =>
        new Date(dateString).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
        });

    // ---------- Functions ----------
    const fetchBlogs = async () => {
        setLoadingBlogs(true);
        setBlogsError(null);
        try {
            const res = await fetch(`${API_BASE}/getBlogs.php`, {
                credentials: "include" // Important: include cookies for session
            });
            if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);

            const result = await parseResponse(res);
            if (result.success) {
                const data = Array.isArray(result.data) ? result.data : [];
                setBlogs(data);
                setStats({ total: data.length });
            } else {
                setBlogsError(result.message || "Failed to fetch blogs.");
            }
        } catch (e) {
            setBlogsError(e.message);
        } finally {
            setLoadingBlogs(false);
        }
    };

    // ---------- Effects ----------
    useEffect(() => {
        const verifySession = async () => {
            try {
                console.log("Checking authentication...");
                const res = await fetch(`${API_BASE}/checkAuth.php`, {
                    method: "GET",
                    credentials: "include"
                });

                // Handle 401 as expected "not authenticated" response
                if (res.status === 401) {
                    console.log("Not authenticated (401), redirecting to login");
                    setIsAuthenticated(false);
                    setAuthChecked(true);
                    navigate("/admin", { replace: true });
                    return;
                }

                if (!res.ok) {
                    throw new Error(`HTTP error! Status: ${res.status}`);
                }

                const data = await res.json();
                console.log("Auth check response:", data);
                
                if (data.success && data.authenticated) {
                    console.log("User is authenticated");
                    setIsAuthenticated(true);
                    fetchBlogs();
                } else {
                    console.log("Not authenticated, redirecting to login");
                    setIsAuthenticated(false);
                    navigate("/admin", { replace: true });
                }
            } catch (err) {
                console.error("Auth check failed:", err);
                setIsAuthenticated(false);
                navigate("/admin", { replace: true });
            } finally {
                setAuthChecked(true);
            }
        };

        verifySession();
    }, [navigate]);

    // ---------- Handlers ----------
    const handleLogout = async () => {
        if (loggingOut) return;
        
        setLoggingOut(true);
        try {
            const res = await fetch(`${API_BASE}/logout.php`, {
                method: "POST",
                credentials: "include",
                headers: {
                    'Content-Type': 'application/json',
                }
            });

            const result = await res.json();
            console.log("Logout response:", result);
            
            setIsAuthenticated(false);
            setAuthChecked(false);
            navigate("/admin");
            
        } catch (error) {
            console.error("Logout error:", error);
            setIsAuthenticated(false);
            setAuthChecked(false);
            navigate("/admin");
        } finally {
            setLoggingOut(false);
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

    const handleAddBlog = async () => {
        if (addInFlight.current) return;
        setAddBlogStatus("loading");
        setAddBlogMessage("");
        addInFlight.current = true;

        const formData = new FormData();
        formData.append("title", newBlog.title.trim());
        formData.append("category_id", newBlog.category_id);
        formData.append("description", newBlog.content.trim());
        if (imageFile) formData.append("image", imageFile);

        try {
            const res = await fetch(`${API_BASE}/addBlog.php`, {
                method: "POST",
                body: formData,
                credentials: "include"
            });

            const result = await parseResponse(res);

            if (!res.ok || !result.success) {
                throw new Error(result.message || "An unknown error occurred.");
            }

            setAddBlogStatus("success");
            setAddBlogMessage(result.message || "Blog added successfully!");
            setNewBlog({ title: "", category_id: "", content: "" });
            removeImagePreview();
            setShowAddForm(false);
            fetchBlogs();

            setTimeout(() => setAddBlogMessage(""), 3000);
        } catch (e) {
            setAddBlogStatus("error");
            setAddBlogMessage("Error adding blog: " + e.message);
        } finally {
            addInFlight.current = false;
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this blog post?")) return;

        const originalBlogs = blogs;
        setBlogs(blogs.filter((b) => b.id !== id));

        try {
            const formData = new FormData();
            formData.append("id", id);
            const res = await fetch(`${API_BASE}/deleteBlog.php`, {
                method: "POST",
                body: formData,
                credentials: "include"
            });

            const result = await parseResponse(res);
            if (!res.ok || !result.success) {
                throw new Error(result.message || "Failed to delete on server.");
            }
        } catch (e) {
            alert("Error deleting blog: " + e.message);
            setBlogs(originalBlogs);
        }
    };

    const handleViewBlog = async (id) => {
        try {
            const res = await fetch(`${API_BASE}/getBlog.php?id=${id}`, {
                credentials: "include"
            });
            if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
            const result = await parseResponse(res);
            if (result.success) {
                navigate(`/blog/${id}`, { state: { blog: result.data } });
            } else {
                alert(result.message || "Failed to fetch blog details.");
            }
        } catch (e) {
            alert("Error fetching blog: " + e.message);
        }
    };

    const handleEditBlog = (blog) => {
        navigate(`/edit-blog/${blog.id}`, { state: { blog } });
    };

    // ---------- Early Returns ----------
    if (!authChecked) {
        return (
            <div className="flex h-screen items-center justify-center bg-gray-50">
                <div className="text-center">
                    <Loader2 className="animate-spin h-8 w-8 text-blue-600 mx-auto mb-4" />
                    <p className="text-gray-600">Verifying authentication...</p>
                </div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return (
            <div className="flex h-screen items-center justify-center bg-gray-50">
                <div className="text-center">
                    <Loader2 className="animate-spin h-8 w-8 text-blue-600 mx-auto mb-4" />
                    <p className="text-gray-600">Redirecting to login...</p>
                </div>
            </div>
        );
    }

    // ---------- Main Render ----------
    return (
        <div className="min-h-screen bg-gray-50">
            <div className="fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg">
                <div className="flex items-center justify-center h-16 px-4 bg-gradient-to-r from-blue-600 to-blue-700">
                    <h1 className="text-xl font-bold text-white">Blog Admin</h1>
                </div>
                <nav className="mt-8">
                    <div className="px-4 space-y-2">
                        <div className="flex items-center px-4 py-3 text-blue-600 bg-blue-50 rounded-lg cursor-pointer">
                            <BarChart3 size={20} className="mr-3" /> Dashboard
                        </div>
                    </div>
                </nav>
            </div>

            <div className="ml-64">
                <header className="bg-white shadow-sm border-b">
                    <div className="px-6 py-4 flex justify-between items-center">
                        <h2 className="text-2xl font-semibold text-gray-800">Dashboard Overview</h2>
                        <button
                            onClick={handleLogout}
                            disabled={loggingOut}
                            className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                        >
                            {loggingOut ? (
                                <>
                                    <Loader2 size={18} className="animate-spin" />
                                    Logging out...
                                </>
                            ) : (
                                <>
                                    <LogOut size={18} />
                                    Logout
                                </>
                            )}
                        </button>
                    </div>
                </header>

                {addBlogMessage && (
                    <div className={`fixed top-20 right-6 z-50 px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 ${addBlogStatus === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                        {addBlogStatus === 'success' ? <CheckCircle size={20} /> : <XCircle size={20} />}
                        <span>{addBlogMessage}</span>
                    </div>
                )}

                <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                        <div className="bg-white rounded-xl shadow-sm p-6 border">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600">Total Blogs</p>
                                    <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                                </div>
                                <div className="p-3 bg-blue-100 rounded-full">
                                    <BookOpen className="w-6 h-6 text-blue-600" />
                                </div>
                            </div>
                        </div>
                        <div className="bg-white rounded-xl shadow-sm p-6 border">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-600">Categories</p>
                                    <p className="text-2xl font-bold text-purple-600">{categories.length}</p>
                                </div>
                                <div className="p-3 bg-purple-100 rounded-full">
                                    <Tag className="w-6 h-6 text-purple-600" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm border mb-8">
                        <div className="p-6 border-b">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-semibold">Blog Management</h3>
                                <button onClick={() => setShowAddForm(s => !s)} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                                    <PlusCircle size={20} />
                                    Add Blog
                                </button>
                            </div>
                        </div>

                        {showAddForm && (
                            <div className="p-6 bg-gray-50 border-t">
                                <div className="space-y-6">
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                        <div className="space-y-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2"><FileText size={16} className="inline mr-1" /> Blog Title</label>
                                                <input type="text" className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="Enter blog title..." value={newBlog.title} onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })} required />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2"><Tag size={16} className="inline mr-1" /> Category</label>
                                                <select className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" value={newBlog.category_id} onChange={(e) => setNewBlog({ ...newBlog, category_id: e.target.value })} required>
                                                    <option value="">Select a category</option>
                                                    {categories.map((cat) => (<option key={cat.id} value={cat.id}>{cat.name}</option>))}
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2"><FileText size={16} className="inline mr-1" /> Content</label>
                                                <textarea className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="Enter blog content..." rows="8" value={newBlog.content} onChange={(e) => setNewBlog({ ...newBlog, content: e.target.value })} required />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2"><ImageIcon size={16} className="inline mr-1" /> Featured Image</label>
                                            {!imagePreview ? (
                                                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                                                    <Upload className="mx-auto h-12 w-12 text-gray-400" />
                                                    <div className="mt-4">
                                                        <label className="cursor-pointer"><span className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">Choose Image</span><input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} /></label>
                                                    </div>
                                                    <p className="mt-2 text-sm text-gray-500">PNG, JPG up to 5MB</p>
                                                </div>
                                            ) : (
                                                <div className="relative">
                                                    <img src={imagePreview} alt="Preview" className="w-full h-48 object-cover rounded-lg" />
                                                    <button type="button" onClick={removeImagePreview} className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"><X size={16} /></button>
                                                    <div className="absolute bottom-2 left-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">{imageFile?.name}</div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex justify-end pt-4 border-t">
                                        <button onClick={handleAddBlog} className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors" disabled={addBlogStatus === "loading"}>
                                            {addBlogStatus === "loading" ? (<> <Loader2 size={20} className="animate-spin" /> Adding Blog... </>) : (<> <PlusCircle size={20} /> Add Blog </>)}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="bg-white rounded-xl shadow-sm border">
                        <div className="p-6 border-b"><h3 className="text-lg font-semibold">All Blogs</h3></div>
                        <div className="overflow-x-auto">
                            {loadingBlogs ? (<div className="text-center py-12"><Loader2 className="animate-spin h-8 w-8 text-blue-500 mx-auto" /><p className="mt-4 text-gray-600">Loading blogs...</p></div>
                            ) : blogsError ? (<div className="text-center py-12 text-red-600"><XCircle className="h-8 w-8 mx-auto mb-4" /><p>Error: {blogsError}</p></div>
                            ) : blogs.length === 0 ? (<div className="text-center py-12 text-gray-500"><BookOpen className="h-8 w-8 mx-auto mb-4" /><p>No blogs found. Add your first one!</p></div>
                            ) : (
                                <table className="w-full">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Blog</th>
                                            <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                                            <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created On</th>
                                            <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {blogs.map((blog) => (
                                            <tr key={blog.id} className="hover:bg-gray-50 transition-colors">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center space-x-4">
                                                        <img src={getImageUrl(blog.image)} alt={blog.title} className="w-16 h-16 object-cover rounded-lg shadow-sm" onError={(e) => { e.currentTarget.src = "/placeholder-image.jpg"; }} />
                                                        <div className="flex-1 min-w-0">
                                                            <h4 className="text-sm font-medium text-gray-900 line-clamp-2">{blog.title}</h4>
                                                            <p className="text-sm text-gray-500 mt-1 line-clamp-1">{blog.content}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">{getCategoryName(blog.category_id)}</span>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-900">{formatDate(blog.created_at)}</td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center justify-center space-x-2">
                                                        <button onClick={() => handleViewBlog(blog.id)} className="p-2 text-gray-400 hover:text-blue-600 transition-colors" title="View Blog"><Eye size={16} /></button>
                                                        <button onClick={() => handleEditBlog(blog)} className="p-2 text-gray-400 hover:text-blue-600 transition-colors" title="Edit Blog"><Edit size={16} /></button>
                                                        <button onClick={() => handleDelete(blog.id)} className="p-2 text-gray-400 hover:text-red-600 transition-colors" title="Delete Blog"><Trash2 size={16} /></button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}