import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from "react-toastify";
import API from '../services/api';

function ClientHome() {
    const [stories, setStories] = useState([]);
    const [genres, setGenres] = useState([]);
    const [selectedGenre, setSelectedGenre] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [loading, setLoading] = useState(true);

    // State mới cho truyện yêu thích
    const [favoriteStories, setFavoriteStories] = useState([]);

    // === Phần Auth ===
    const navigate = useNavigate();
    const [showMenu, setShowMenu] = useState(false);
    const menuRef = useRef(null);
    const username = localStorage.getItem("username");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [storiesRes, genresRes] = await Promise.all([
                    API.get('/stories'),
                    API.get('/genres')
                ]);
                setStories(Array.isArray(storiesRes.data) ? storiesRes.data : storiesRes.data.stories || []);
                setGenres(Array.isArray(genresRes.data) ? genresRes.data : genresRes.data.genres || []);

                // Lấy danh sách truyện yêu thích nếu đã đăng nhập
                if (localStorage.getItem("token")) {
                    try {
                        const favoriteRes = await API.get("/user/favorites");
                        setFavoriteStories(favoriteRes.data);
                    } catch (err) {
                        console.log("Không lấy được danh sách yêu thích");
                    }
                }
            } catch (error) {
                console.error("Lỗi lấy dữ liệu trang chủ:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    // UseEffect đóng menu khi click ra ngoài
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setShowMenu(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("username");
        localStorage.removeItem("email");
        localStorage.removeItem("role");

        setShowMenu(false);
        toast.success("Đăng xuất thành công!");

        setTimeout(() => {
            navigate("/");
            window.location.reload();
        }, 800);
    };

    // Xử lý dữ liệu hiển thị
    const featuredStory = stories[0];

    const topStories = [...stories]
        .sort((a, b) => (b.viewCount || b.view_count || 0) - (a.viewCount || a.view_count || 0))
        .slice(0, 5);

    const filteredStories = stories.filter(story => {
        const matchesGenre = selectedGenre
            ? story.genres?.some(g => (g.id || g.genreId) === selectedGenre)
            : true;

        const matchesSearch = searchQuery
            ? story.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            story.author?.toLowerCase().includes(searchQuery.toLowerCase())
            : true;

        return matchesGenre && matchesSearch;
    });

    if (loading) {
        return <div className="min-h-screen bg-gray-950 flex items-center justify-center text-amber-400">Đang tải truyện...</div>;
    }

    return (
        <div className="min-h-screen bg-gray-950 text-gray-100 p-6 md:p-12">

            {/* HEADER BAR */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-800 pb-6 mb-8">
                {/* Thanh tìm kiếm */}
                <div className="relative w-full md:w-96">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-500">
                        🔍
                    </span>
                    <input
                        type="text"
                        placeholder="Tìm tên truyện, tác giả..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-gray-900 border border-gray-800 rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                    {searchQuery && (
                        <button
                            onClick={() => setSearchQuery("")}
                            className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-300 text-xs"
                        >
                            Xóa
                        </button>
                    )}
                </div>

                {/* Auth Menu */}
                <div className="flex items-center justify-end">
                    {!username ? (
                        <div className="flex items-center gap-3">
                            <Link to="/login" className="px-4 py-2 rounded-xl text-sm font-medium text-gray-300 hover:bg-gray-900">
                                Đăng nhập
                            </Link>
                            <Link to="/register" className="px-4 py-2 rounded-xl text-sm font-bold bg-amber-500 hover:bg-amber-600 text-black">
                                Đăng ký
                            </Link>
                        </div>
                    ) : (
                        <div className="relative" ref={menuRef}>
                            <button
                                onClick={() => setShowMenu(!showMenu)}
                                className="w-11 h-11 rounded-full bg-amber-500 flex items-center justify-center text-xl hover:scale-105 transition"
                            >
                                👤
                            </button>

                            {showMenu && (
                                <div className="absolute right-0 mt-3 w-56 bg-gray-900 border border-gray-700 rounded-xl shadow-2xl overflow-hidden z-50">
                                    <div className="px-4 py-3 border-b border-gray-700">
                                        <p className="font-bold text-white">{username}</p>
                                        <p className="text-xs text-gray-400">{localStorage.getItem("email")}</p>
                                    </div>
                                    <button onClick={() => navigate("/profile")} className="w-full text-left px-4 py-3 hover:bg-gray-800">
                                        👤 Thông tin người dùng
                                    </button>
                                    <button onClick={handleLogout} className="w-full text-left px-4 py-3 hover:bg-red-600">
                                        🚪 Đăng xuất
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* BANNER TRUYỆN NỔI BẬT */}
            {featuredStory && !searchQuery && !selectedGenre && (
                <div className="relative rounded-2xl overflow-hidden mb-12 bg-gray-950 border border-gray-800 shadow-2xl flex flex-col md:flex-row items-center p-6 md:p-8 gap-8 md:gap-10">
                    <div className="absolute inset-0 bg-cover bg-center opacity-10 blur-2xl pointer-events-none"
                        style={{ backgroundImage: `url(${featuredStory.coverImage})` }} />

                    <div className="relative z-20 w-48 h-72 md:w-56 md:h-80 flex-shrink-0 rounded-xl overflow-hidden border border-gray-700 shadow-xl">
                        <img src={featuredStory.coverImage || 'https://via.placeholder.com/300x450'} alt={featuredStory.title} className="w-full h-full object-cover" />
                    </div>

                    <div className="relative z-20 flex-1 text-center md:text-left space-y-4">
                        <span className="inline-block bg-amber-500 text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Nổi bật</span>
                        <h2 className="text-2xl md:text-4xl font-black text-amber-400 leading-tight">{featuredStory.title}</h2>
                        <p className="text-gray-400 text-sm">Tác giả: <span className="text-gray-200 font-medium">{featuredStory.author}</span></p>
                        <p className="text-gray-300 line-clamp-4 text-sm leading-relaxed max-w-2xl">{featuredStory.summary}</p>
                        <Link to={`/story/${featuredStory.id || featuredStory.storyId}`} className="inline-block bg-amber-500 hover:bg-amber-600 text-gray-950 font-bold px-6 py-2.5 rounded-lg transition-all transform hover:scale-105">
                            Đọc Ngay
                        </Link>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* BÊN TRÁI: THỂ LOẠI & TRUYỆN */}
                <div className="lg:col-span-3 space-y-8">
                    {/* DANH MỤC THỂ LOẠI */}
                    <div>
                        <h3 className="text-xl font-bold text-gray-200 mb-4 border-l-4 border-amber-500 pl-3">Khám Phá Theo Thể Loại</h3>
                        <div className="flex flex-wrap gap-2">
                            <button onClick={() => setSelectedGenre(null)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${!selectedGenre ? 'bg-amber-500 text-gray-950 font-bold' : 'bg-gray-900 text-gray-400 hover:bg-gray-800'}`}>Tất cả</button>
                            {genres.map(genre => (
                                <button key={genre.id || genre.genreId} onClick={() => setSelectedGenre(genre.id || genre.genreId)}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${selectedGenre === (genre.id || genre.genreId) ? 'bg-amber-500 text-gray-950 font-bold' : 'bg-gray-900 text-gray-400 hover:bg-gray-800'}`}>
                                    {genre.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* DANH SÁCH TRUYỆN */}
                    <div>
                        <h3 className="text-xl font-bold text-gray-200 mb-6 border-l-4 border-amber-500 pl-3">
                            {searchQuery ? `Kết quả tìm kiếm cho "${searchQuery}"` : selectedGenre ? "Kết Quả Lọc Truyện" : "Truyện Mới Cập Nhật"}
                        </h3>

                        {filteredStories.length === 0 ? (
                            <p className="text-gray-500 italic">Không tìm thấy truyện nào phù hợp với yêu cầu.</p>
                        ) : (
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
                                {filteredStories.map(story => {
                                    const id = story.id || story.storyId;
                                    return (
                                        <Link to={`/story/${id}`} key={id} className="group bg-gray-900 border border-gray-800 rounded-xl overflow-hidden hover:border-amber-500/50 transition-all flex flex-col">
                                            <div className="relative overflow-hidden aspect-[2/3]">
                                                <img src={story.coverImage || 'https://via.placeholder.com/200x300'} alt={story.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                                            </div>
                                            <div className="p-3 flex-1 flex flex-col justify-between">
                                                <h4 className="font-bold text-gray-200 text-sm line-clamp-2 group-hover:text-amber-400 transition-colors">{story.title}</h4>
                                                <p className="text-xs text-gray-500 mt-1 truncate">{story.author}</p>
                                            </div>
                                        </Link>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>

                {/* BÊN PHẢI: TOP + YÊU THÍCH */}
                <div className="space-y-6">
                    {/* TOP TRUYỆN HOT */}
                    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 h-fit">
                        <h3 className="text-lg font-bold text-amber-400 mb-4 pb-2 border-b border-gray-800 flex items-center gap-2">
                            🔥 Top Lượt Xem
                        </h3>
                        <div className="space-y-4">
                            {topStories.map((story, index) => {
                                const id = story.id || story.storyId;
                                return (
                                    <Link to={`/story/${id}`} key={id} className="flex gap-3 items-center group">
                                        <span className={`text-xl font-black w-6 text-center ${index === 0 ? 'text-red-500' : index === 1 ? 'text-orange-400' : index === 2 ? 'text-yellow-400' : 'text-gray-500'}`}>
                                            {index + 1}
                                        </span>
                                        <img src={story.coverImage || 'https://via.placeholder.com/50x75'} alt={story.title} className="w-10 h-14 object-cover rounded bg-gray-800 flex-shrink-0" />
                                        <div className="overflow-hidden">
                                            <h4 className="text-xs font-bold text-gray-300 truncate group-hover:text-amber-400 transition-colors">{story.title}</h4>
                                            <span className="text-[11px] text-gray-500 block mt-0.5">👁 {story.viewCount || story.view_count || 0}</span>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>

                    {/* ❤️ TRUYỆN YÊU THÍCH - MỚI THÊM */}
                    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                        <h3 className="text-lg font-bold text-red-400 mb-4 border-b border-gray-700 pb-2 flex items-center gap-2">
                            ❤️ Truyện yêu thích
                        </h3>

                        {favoriteStories.length === 0 ? (
                            <p className="text-gray-500 text-sm py-4">Chưa có truyện yêu thích.</p>
                        ) : (
                            <div className="space-y-4">
                                {favoriteStories.slice(0, 5).map((story) => (
                                    <Link
                                        key={story.id || story.storyId}
                                        to={`/story/${story.id || story.storyId}`}
                                        className="flex gap-3 group"
                                    >
                                        <img
                                            src={story.coverImage || "https://via.placeholder.com/50x70"}
                                            alt={story.title}
                                            className="w-12 h-16 rounded object-cover flex-shrink-0"
                                        />
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-semibold text-white group-hover:text-red-400 line-clamp-2 transition-colors">
                                                {story.title}
                                            </p>
                                            <p className="text-xs text-gray-500 truncate">{story.author}</p>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        )}

                        {favoriteStories.length > 5 && (
                            <Link
                                to="/profile"
                                className="block mt-4 text-center text-red-400 hover:text-red-300 text-sm font-medium"
                            >
                                Xem tất cả →
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ClientHome;