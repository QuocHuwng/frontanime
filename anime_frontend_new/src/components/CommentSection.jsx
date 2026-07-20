import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';

function CommentSection({ storyId, chapterId = null }) {
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState("");
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedCommentId, setSelectedCommentId] = useState(null);

    // === State mới thêm ===
    const [successMessage, setSuccessMessage] = useState("");

    // Lấy thông tin user hiện tại từ Token
    const token = localStorage.getItem('token');
    let currentUser = null;
    if (token) {
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            currentUser = payload;
        } catch (e) {
            console.error("Lỗi giải mã token:", e);
        }
    }

    // Tải danh sách bình luận
    const fetchComments = async () => {
        try {
            setLoading(true);
            const response = await API.get(`/user/stories/${storyId}/comments`);
            setComments(Array.isArray(response.data) ? response.data : response.data.comments || []);
        } catch (err) {
            console.error("Lỗi tải bình luận:", err);
            setError("Không thể tải bình luận vào lúc này.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (storyId) {
            fetchComments();
        }
    }, [storyId, chapterId]);

    // Gửi bình luận mới
    const handleSubmitComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;
        setError("");

        try {
            setSubmitting(true);

            const response = await API.post(
                `/user/stories/${storyId}/comment`,
                {
                    content: newComment.trim()
                }
            );

            if (response.data) {
                setComments([response.data, ...comments]);
            } else {
                await fetchComments();
            }

            setNewComment("");
        } catch (err) {
            console.error("Lỗi gửi bình luận:", err);
            setError(err.response?.data?.message || "Gửi bình luận thất bại. Vui lòng thử lại!");
        } finally {
            setSubmitting(false);
        }
    };

    // Mở modal xóa
    const openDeleteModal = (commentId) => {
        setSelectedCommentId(commentId);
        setShowDeleteModal(true);
    };

    // Xóa bình luận (đã sửa)
    const handleDeleteComment = async () => {
        try {
            await API.delete(`/user/comments/${selectedCommentId}`);

            setComments(prev =>
                prev.filter(c => (c.id || c.commentId) !== selectedCommentId)
            );

            setShowDeleteModal(false);
            setSelectedCommentId(null);

            // Hiển thị thông báo thành công
            setSuccessMessage("✅ Đã xóa bình luận thành công!");

            setTimeout(() => {
                setSuccessMessage("");
            }, 2500);

        } catch (err) {
            console.error(err);
            alert("Không thể xóa bình luận!");
        }
    };

    return (
        <>
            {/* Thông báo thành công */}
            {successMessage && (
                <div className="fixed top-5 right-5 z-[9999] bg-green-500 text-white px-5 py-3 rounded-xl shadow-xl animate-bounce">
                    {successMessage}
                </div>
            )}

            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mt-8">
                <h3 className="text-xl font-bold text-amber-400 mb-6 border-l-4 border-amber-500 pl-3">
                    Bình luận ({comments.length})
                </h3>

                {/* Ô nhập bình luận */}
                {token ? (
                    <form onSubmit={handleSubmitComment} className="mb-8">
                        <div className="flex flex-col gap-3">
                            <textarea
                                rows="3"
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                placeholder="Chia sẻ cảm nghĩ của bạn về bộ truyện này..."
                                className="w-full bg-gray-950 border border-gray-800 rounded-xl py-3 px-4 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-amber-500 transition-colors resize-none"
                            />
                            {error && <span className="text-red-400 text-xs">⚠️ {error}</span>}
                            <div className="flex justify-end">
                                <button
                                    type="submit"
                                    disabled={submitting || !newComment.trim()}
                                    className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-gray-950 text-sm font-bold transition-colors shadow-lg shadow-amber-500/10 disabled:opacity-50"
                                >
                                    {submitting ? 'Đang gửi...' : 'Gửi bình luận'}
                                </button>
                            </div>
                        </div>
                    </form>
                ) : (
                    <div className="bg-gray-950/50 border border-gray-850 rounded-xl p-4 text-center text-sm text-gray-400 mb-8">
                        Bạn phải{' '}
                        <Link to="/login" className="text-amber-400 hover:underline font-bold">
                            Đăng nhập
                        </Link>{' '}
                        để tham gia bình luận.
                    </div>
                )}

                {/* Danh sách bình luận */}
                {loading ? (
                    <div className="text-center py-4 text-gray-500 text-sm">Đang tải bình luận...</div>
                ) : comments.length === 0 ? (
                    <p className="text-center py-6 text-gray-500 italic text-sm">Chưa có bình luận nào. Hãy là người đầu tiên chia sẻ cảm nghĩ!</p>
                ) : (
                    <div className="space-y-5 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                        {comments.map((comment) => {
                            const commentId = comment.id || comment.commentId;
                            const isAuthor = currentUser && (
                                currentUser.sub === comment.user?.username ||
                                currentUser.username === comment.user?.username ||
                                currentUser.id === comment.user?.id
                            );

                            return (
                                <div key={commentId} className="flex gap-4 p-4 rounded-xl bg-gray-950/40 border border-gray-850 hover:border-gray-800 transition-all">
                                    <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-sm shrink-0">
                                        {comment.user?.username?.charAt(0).toUpperCase() || 'U'}
                                    </div>

                                    <div className="flex-1">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <span className="font-bold text-sm text-gray-200">
                                                    {comment.user?.username}
                                                </span>
                                                {comment.user?.role === 'ADMIN' && (
                                                    <span className="bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] px-1.5 py-0.5 rounded font-bold uppercase">
                                                        Admin
                                                    </span>
                                                )}
                                            </div>

                                            <div className="flex items-center gap-3">
                                                <span className="text-xxs text-gray-500">
                                                    {comment.createdAt ? new Date(comment.createdAt).toLocaleString('vi-VN', {
                                                        hour: '2-digit',
                                                        minute: '2-digit',
                                                        day: '2-digit',
                                                        month: '2-digit'
                                                    }) : "Vừa xong"}
                                                </span>

                                                {(isAuthor || currentUser?.role === 'ADMIN') && (
                                                    <button
                                                        onClick={() => openDeleteModal(commentId)}
                                                        className="text-gray-600 hover:text-red-400 text-xs transition-colors"
                                                        title="Xóa bình luận"
                                                    >
                                                        🗑️
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                        <p className="text-gray-350 text-sm mt-2 whitespace-pre-line leading-relaxed">
                                            {comment.content}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* Modal xác nhận xóa */}
                {showDeleteModal && (
                    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
                        <div className="bg-gray-900 border border-gray-700 rounded-2xl w-[400px] p-6">
                            <h2 className="text-xl font-bold text-red-400 mb-3">
                                Xóa bình luận
                            </h2>
                            <p className="text-gray-300 mb-6">
                                Bạn có chắc chắn muốn xóa bình luận này không?
                            </p>
                            <div className="flex justify-end gap-3">
                                <button
                                    onClick={() => setShowDeleteModal(false)}
                                    className="px-5 py-2 rounded-lg bg-gray-700 hover:bg-gray-600"
                                >
                                    Hủy
                                </button>
                                <button
                                    onClick={handleDeleteComment}
                                    className="px-5 py-2 rounded-lg bg-red-500 hover:bg-red-600 font-bold"
                                >
                                    Xóa
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}

export default CommentSection;