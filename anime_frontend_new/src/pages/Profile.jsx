import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Profile() {
    const navigate = useNavigate();

    const username = localStorage.getItem("username");
    const email = localStorage.getItem("email");
    const role = localStorage.getItem("role");

    const logout = () => {
        localStorage.clear();

        toast.success("Đăng xuất thành công!");

        setTimeout(() => {
            navigate("/");
        }, 800);
    };

    return (
        <div className="min-h-screen bg-gray-950 flex justify-center items-center p-6">

            <div className="w-full max-w-lg bg-gray-900 rounded-2xl border border-gray-800 p-8">
                <button
                    onClick={() => navigate(-1)}
                    className="absolute top-6 left-6 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-xl transition"
                >
                    ← Quay lại
                </button>
                <div className="flex flex-col items-center">

                    <img
                        src="https://i.pravatar.cc/150?img=12"
                        alt=""
                        className="w-28 h-28 rounded-full border-4 border-amber-500"
                    />

                    <h1 className="text-3xl font-bold text-white mt-5">
                        {username}
                    </h1>

                    <p className="text-gray-400 mt-2">
                        {email}
                    </p>

                    <span className="mt-3 px-4 py-1 rounded-full bg-amber-500 text-black font-bold">
                        {role}
                    </span>

                </div>

                <div className="mt-10 space-y-4">

                    <div className="bg-gray-800 rounded-xl p-4">
                        <p className="text-gray-400 text-sm">Tên tài khoản</p>
                        <p className="text-white">{username}</p>
                    </div>

                    <div className="bg-gray-800 rounded-xl p-4">
                        <p className="text-gray-400 text-sm">Email</p>
                        <p className="text-white">{email}</p>
                    </div>

                    <div className="bg-gray-800 rounded-xl p-4">
                        <p className="text-gray-400 text-sm">Vai trò</p>
                        <p className="text-white">{role}</p>
                    </div>

                </div>

                <button
                    onClick={logout}
                    className="w-full mt-8 bg-red-500 hover:bg-red-600 py-3 rounded-xl text-white font-bold"
                >
                    Đăng xuất
                </button>

            </div>

        </div>
    );
}

export default Profile;