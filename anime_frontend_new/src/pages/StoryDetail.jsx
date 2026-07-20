import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { toast } from "react-toastify";
import CommentSection from '../components/CommentSection';
import API from '../services/api';

function StoryDetail() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [story, setStory] = useState(null);
    const [chapters, setChapters] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isFavorite, setIsFavorite] = useState(false);   // ← State mới

    useEffect(() => {
        const fetchStoryAndChapters = async () => {
            try {

                const [storyRes, chaptersRes] = await Promise.all([
                    API.get(`/stories/${id}`),
                    API.get(`/stories/${id}/chapters`)
                ]);

                setStory(storyRes.data);
                setChapters(
                    Array.isArray(chaptersRes.data)
                        ? chaptersRes.data
                        : chaptersRes.data.chapters || []
                );

                // Kiểm tra truyện đã được lưu chưa
                if (localStorage.getItem("token")) {

                    const favRes = await API.get("/user/favorites");

                    const isSaved = favRes.data.some(
                        story => story.id === Number(id)
                    );

                    setIsFavorite(isSaved);
                }

            } catch (error) {
                console.error("Lỗi lấy thông tin truyện:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchStoryAndChapters();

    }, [id]);

    // Hàm xử lý yêu thích
    const handleToggleFavorite = async () => {
        if (!localStorage.getItem("token")) {
            toast.error("Vui lòng đăng nhập!");
            return;
        }

        try {

            const res = await API.post(`/user/stories/${id}/favorite`);

            if (res.data.message.includes("Đã thêm")) {
                setIsFavorite(true);
            } else {
                setIsFavorite(false);
            }

            toast.success(res.data.message);

        } catch (err) {

            console.error(err);

            toast.error("Có lỗi xảy ra!");

        }
    };

    if (loading) {
        return <div className="min-h-screen bg-gray-950 flex items-center justify-center text-amber-400">Đang tải...</div>;
    }
    if (!story) {
        return <div className="min-h-screen bg-gray-950 flex items-center justify-center text-gray-400">Không tìm thấy truyện này!</div>;
    }

    const sortedChapters = [...chapters].sort((a, b) => (a.chapterNumber || 0) - (b.chapterNumber || 0));

    return (
        <div className="w-full min-h-screen bg-gray-950 text-gray-200">
            <div className="max-w-6xl mx-auto p-6 md:p-12">

                {/* Nút Quay lại */}
                <div className="mb-6">
                    <button
                        onClick={() => navigate("/")}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gray-900 border border-gray-700 hover:border-amber-500 hover:text-amber-400 transition-all"
                    
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-5 h-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 19l-7-7 7-7"
                            />
                        </svg>
                        <span className="font-medium">Quay lại</span>
                    </button>
                </div>

                {/* THÔNG TIN TRUYỆN */}
                <div className="flex flex-col md:flex-row gap-8 items-start border-b border-gray-800 pb-8 mb-8">
                    <img
                        src={story.coverImage || 'https://via.placeholder.com/300x450'}
                        alt={story.title}
                        className="w-56 h-80 object-cover rounded-xl shadow-xl border border-gray-800 mx-auto md:mx-0"
                    />
                    <div className="flex-1 space-y-4 text-center md:text-left">
                        <h1 className="text-3xl md:text-4xl font-black text-amber-400 leading-tight">{story.title}</h1>
                        <div className="text-sm text-gray-400 space-y-1">
                            <p>Tác giả: <span className="text-gray-200 font-medium">{story.author || 'Đang cập nhật'}</span></p>
                            <p>Trạng thái: <span className={`font-semibold ${story.status === 'COMPLETED' ? 'text-green-400' : 'text-amber-400'}`}>{story.status === 'COMPLETED' ? 'Hoàn thành' : 'Đang tiến hành'}</span></p>
                            <p>Lượt xem: <span className="text-gray-200 font-medium">👁 {story.viewCount || story.view_count || 0}</span></p>
                        </div>

                        <div className="flex flex-wrap justify-center md:justify-start gap-2 pt-2">
                            {story.genres?.map(genre => (
                                <span key={genre.id || genre.genreId} className="bg-gray-900 border border-gray-700 px-3 py-1 rounded text-xs text-gray-300">
                                    {genre.name}
                                </span>
                            ))}
                        </div>

                        {/* Nút Đọc + Yêu thích */}
                        {sortedChapters.length > 0 && (
                            <div className="flex gap-3 pt-4">
                                <Link
                                    to={`/story/${id}/chapter/${sortedChapters[0].chapterId || sortedChapters[0].id}`}
                                    className="inline-block bg-amber-500 hover:bg-amber-600 text-gray-950 font-bold px-6 py-2.5 rounded-lg transition-colors"
                                >
                                    Đọc Chương Đầu
                                </Link>

                                <button
                                    onClick={handleToggleFavorite}
                                    className={`px-6 py-2.5 rounded-lg font-bold transition ${isFavorite
                                            ? "bg-red-600 text-white"
                                            : "bg-gray-800 text-white hover:bg-gray-700"
                                        }`}
                                >
                                    {isFavorite ? "❤️ Đã lưu" : "🤍 Yêu thích"}
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* TÓM TẮT */}
                <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 mb-8">
                    <h3 className="text-lg font-bold text-gray-100 mb-3 border-l-4 border-amber-500 pl-3">Tóm Tắt Nội Dung</h3>
                    <p className="text-gray-400 text-sm leading-relaxed whitespace-pre-line">{story.summary || 'Chưa có tóm tắt.'}</p>
                </div>

                {/* DANH SÁCH CHƯƠNG */}
                <div className="border-b border-gray-800 pb-8 mb-8">
                    <h3 className="text-lg font-bold text-gray-100 mb-4 border-l-4 border-amber-500 pl-3">Danh Sách Chương ({sortedChapters.length})</h3>
                    {sortedChapters.length === 0 ? (
                        <p className="text-gray-500 italic">Truyện chưa có chương.</p>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {sortedChapters.map(chap => {
                                const chapId = chap.chapterId || chap.id;
                                return (
                                    <Link
                                        key={chapId}
                                        to={`/story/${id}/chapter/${chapId}`}
                                        className="p-3 bg-gray-900 hover:bg-gray-850 border border-gray-800 rounded-lg flex justify-between items-center transition-colors group"
                                    >
                                        <span className="text-sm font-medium text-gray-300 group-hover:text-amber-400 transition-colors">
                                            Chương {chap.chapterNumber}: {chap.title || chap.chapterTitle}
                                        </span>
                                        <span className="text-xs text-gray-500">Đọc</span>
                                    </Link>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* BÌNH LUẬN */}
                <CommentSection storyId={id} />

            </div>
        </div>
    );
}

export default StoryDetail;