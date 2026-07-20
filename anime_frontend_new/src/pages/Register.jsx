import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import API from "../services/api";

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: "",
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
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
        setSuccess(false);

        if (
            !formData.username ||
            !formData.fullName ||
            !formData.email ||
            !formData.password ||
            !formData.confirmPassword
        ) {
            const message = "Vui lòng điền đầy đủ tất cả thông tin!";
            setError(message);
            toast.warning(message);
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            const message = "Mật khẩu xác nhận không trùng khớp!";
            setError(message);
            toast.warning(message);
            return;
        }

        if (formData.password.length < 6) {
            const message = "Mật khẩu phải có ít nhất 6 ký tự!";
            setError(message);
            toast.warning(message);
            return;
        }

        try {
            setLoading(true);

            const registerData = {
                username: formData.username,
                fullName: formData.fullName,
                email: formData.email,
                password: formData.password,
            };

            await API.post("/auth/register", registerData);

            setSuccess(true);

            toast.success("🎉 Đăng ký thành công!", {
                position: "top-right",
                autoClose: 1800,
            });

            setTimeout(() => {
                navigate("/login");
            }, 1800);

        } catch (err) {
            console.error(err);

            const message =
                typeof err.response?.data === "string"
                    ? err.response.data
                    : err.response?.data?.message || "Đăng ký thất bại!";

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
                        Tạo Tài Khoản
                    </h2>

                    <p className="text-sm text-gray-400 mt-2">
                        Tham gia để trải nghiệm thế giới truyện đầy sắc màu
                    </p>
                </div>

                {error && (
                    <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
                        ⚠️ {error}
                    </div>
                )}

                {success && (
                    <div className="mb-4 p-3 bg-green-500/10 border border-green-500/20 rounded-lg text-green-400 text-sm">
                        🎉 Đăng ký thành công! Đang chuyển sang đăng nhập...
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">

                    <div>
                        <label className="block text-xs font-bold text-gray-400 mb-2">
                            Tên tài khoản
                        </label>

                        <input
                            type="text"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            placeholder="Tên đăng nhập"
                            className="w-full bg-gray-950 border border-gray-800 rounded-xl py-3 px-4 text-gray-200 focus:outline-none focus:border-amber-500"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-400 mb-2">
                            Họ và tên
                        </label>

                        <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="Nguyễn Văn A"
                            className="w-full bg-gray-950 border border-gray-800 rounded-xl py-3 px-4 text-gray-200 focus:outline-none focus:border-amber-500"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-400 mb-2">
                            Email
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="example@gmail.com"
                            className="w-full bg-gray-950 border border-gray-800 rounded-xl py-3 px-4 text-gray-200 focus:outline-none focus:border-amber-500"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-400 mb-2">
                            Mật khẩu
                        </label>

                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="******"
                            className="w-full bg-gray-950 border border-gray-800 rounded-xl py-3 px-4 text-gray-200 focus:outline-none focus:border-amber-500"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-400 mb-2">
                            Xác nhận mật khẩu
                        </label>

                        <input
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder="******"
                            className="w-full bg-gray-950 border border-gray-800 rounded-xl py-3 px-4 text-gray-200 focus:outline-none focus:border-amber-500"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-black font-bold disabled:opacity-50"
                    >
                        {loading ? "Đang đăng ký..." : "Đăng Ký"}
                    </button>

                </form>

                <div className="text-center mt-6 border-t border-gray-800 pt-6 text-gray-400">
                    Đã có tài khoản?{" "}
                    <Link
                        to="/login"
                        className="text-amber-400 hover:underline"
                    >
                        Đăng nhập
                    </Link>
                </div>

            </div>
        </div>
    );
}

export default Register;