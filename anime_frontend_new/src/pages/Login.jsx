import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import API from "../services/api";

function Login() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: "",
        password: "",
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");

        if (!formData.username || !formData.password) {
            const message = "Vui lòng nhập đầy đủ tài khoản và mật khẩu!";
            setError(message);
            toast.warning(message);
            return;
        }

        try {
            setLoading(true);

            const res = await API.post("/auth/login", formData);

            const data = res.data;

            // Lưu thông tin
            localStorage.setItem("token", data.token);
            if (data.role === "ADMIN") {
                localStorage.setItem("admin_token", data.token);
            }
            localStorage.setItem("refreshToken", data.refreshToken);
            localStorage.setItem("username", data.username);
            localStorage.setItem("email", data.email);
            localStorage.setItem("role", data.role);

            // Thông báo thành công
            toast.success("🎉 Đăng nhập thành công!", {
                position: "top-right",
                autoClose: 1800,
            });

            // Chuyển trang theo Role
            setTimeout(() => {
                if (data.role === "ADMIN") {
                    navigate("/admin");
                } else {
                    navigate("/");
                }
            }, 1800);

        } catch (err) {
            console.error(err);

            const message =
                err.response?.data?.message ||
                "Tài khoản hoặc mật khẩu không chính xác!";

            setError(message);

            toast.error(message, {
                position: "top-right",
                autoClose: 2000,
            });

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full min-h-screen bg-gray-950 flex items-center justify-center p-6">
            <div className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-2xl p-8 shadow-2xl">

                <div className="text-center mb-8">
                    <h2 className="text-3xl font-black text-amber-400">
                        Chào Mừng Trở Lại
                    </h2>

                    <p className="text-sm text-gray-400 mt-2">
                        Đăng nhập để tiếp tục đọc những bộ truyện yêu thích
                    </p>
                </div>

                {error && (
                    <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400">
                        ⚠️ {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase mb-2">
                            Tên tài khoản
                        </label>

                        <input
                            type="text"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            className="w-full bg-gray-950 border border-gray-800 rounded-xl py-3 px-4 text-gray-200 focus:outline-none focus:border-amber-500"
                            placeholder="Nhập tài khoản"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase mb-2">
                            Mật khẩu
                        </label>

                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            className="w-full bg-gray-950 border border-gray-800 rounded-xl py-3 px-4 text-gray-200 focus:outline-none focus:border-amber-500"
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-black font-bold disabled:opacity-50"
                    >
                        {loading ? "Đang đăng nhập..." : "Đăng Nhập"}
                    </button>

                </form>

                <div className="text-center mt-6 pt-6 border-t border-gray-800 text-sm text-gray-400">
                    Chưa có tài khoản?{" "}
                    <Link
                        to="/register"
                        className="text-amber-400 hover:underline"
                    >
                        Đăng ký ngay
                    </Link>
                </div>

            </div>
        </div>
    );
}

export default Login;