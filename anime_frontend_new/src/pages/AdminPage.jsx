import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import Sidebar from '../components/admin/Sidebar';
import Dashboard from '../components/admin/Dashboard';
import StoriesTab from '../components/admin/StoriesTab';
import ChaptersTab from '../components/admin/ChaptersTab';
import GenresTab from '../components/admin/GenresTab';

import StoryModal from '../components/admin/modals/StoryModal';
import ChapterModal from '../components/admin/modals/ChapterModal';
import GenreModal from '../components/admin/modals/GenreModal';
import ConfirmModal from '../components/admin/modals/ConfirmModal';
import NotificationModal from '../components/admin/modals/NotificationModal';

import API from "../services/adminAPI";
import { storyService } from '../services/storyService';

function AdminPage() {
    const [activeTab, setActiveTab] = useState('dashboard');

    // === Phần mới được thêm ===
    const navigate = useNavigate();
    const [showMenu, setShowMenu] = useState(false);
    const menuRef = useRef(null);
    const username = localStorage.getItem("username");
    const email = localStorage.getItem("email");
    

    // Data states
    const [stories, setStories] = useState([]);
    const [genres, setGenres] = useState([]);
    const [chapters, setChapters] = useState([]);
    const [loadingStories, setLoadingStories] = useState(false);
    const [loadingGenres, setLoadingGenres] = useState(false);
    const [loadingChapters, setLoadingChapters] = useState(true);

    // Modal states
    const [isStoryModalOpen, setIsStoryModalOpen] = useState(false);
    const [isChapterModalOpen, setIsChapterModalOpen] = useState(false);
    const [isGenreModalOpen, setIsGenreModalOpen] = useState(false);

    const [editingStory, setEditingStory] = useState(null);
    const [editingChapter, setEditingChapter] = useState(null);
    const [editingGenre, setEditingGenre] = useState(null);

    const [storyForm, setStoryForm] = useState({
        title: "", author: "", status: "ONGOING", summary: "", coverImage: "", genreIds: []
    });
    const [chapterForm, setChapterForm] = useState({ chapterNumber: '', title: '', content: '' });
    const [genreForm, setGenreForm] = useState({ name: '', description: '' });

    const [searchStoryQuery, setSearchStoryQuery] = useState('');
    const [storyId, setStoryId] = useState(null);
    const [inputId, setInputId] = useState("null");
    const [uploading, setUploading] = useState(false);

    // Notification & Confirm
    const [isNotificationOpen, setIsNotificationOpen] = useState(false);
    const [notificationMessage, setNotificationMessage] = useState('');
    const [notificationType, setNotificationType] = useState('success');

    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [confirmMessage, setConfirmMessage] = useState('');
    const [confirmAction, setConfirmAction] = useState(null);

    const showNotification = (message, type = 'success') => {
        setNotificationMessage(message);
        setNotificationType(type);
        setIsNotificationOpen(true);
        setTimeout(() => setIsNotificationOpen(false), 3500);
    };

    const showConfirm = (message, onConfirm) => {
        setConfirmMessage(message);
        setConfirmAction(() => onConfirm);
        setIsConfirmOpen(true);
    };

    // ==================== FETCH FUNCTIONS ====================
    const fetchStories = async () => {
        try {
            setLoadingStories(true);
            const response = await API.get("/stories");
            if (Array.isArray(response.data)) {
                setStories(response.data);
            } else if (response.data && Array.isArray(response.data.stories)) {
                setStories(response.data.stories);
            } else {
                setStories([]);
            }
        } catch (error) {
            console.error("Lỗi load danh sách truyện:", error);
            setStories([]);
        } finally {
            setLoadingStories(false);
        }
    };

    const fetchGenres = async () => {
        try {
            setLoadingGenres(true);
            const response = await API.get("/genres");
            if (Array.isArray(response.data)) {
                setGenres(response.data);
            } else if (response.data && Array.isArray(response.data.genres)) {
                setGenres(response.data.genres);
            } else {
                setGenres([]);
            }
        } catch (error) {
            console.error("Lỗi load thể loại:", error);
            setGenres([]);
        } finally {
            setLoadingGenres(false);
        }
    };

    const fetchChapters = async () => {
        try {
            setLoadingChapters(true);
            const response = await API.get(`/stories/${storyId}/chapters`);
            if (Array.isArray(response.data)) {
                setChapters(response.data);
            } else if (response.data && Array.isArray(response.data.chapters)) {
                setChapters(response.data.chapters);
            } else {
                setChapters([]);
            }
        } catch (error) {
            console.error("Lỗi load danh sách chương:", error);
            setChapters([]);
        } finally {
            setLoadingChapters(false);
        }
    };

    useEffect(() => {
        if (activeTab === 'stories' || activeTab === 'dashboard') fetchStories();
        if (activeTab === 'genres' || activeTab === 'dashboard') fetchGenres();
    }, [activeTab]);

    useEffect(() => {
        if (storyId && activeTab === 'chapters') fetchChapters();
    }, [storyId, activeTab]);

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
        localStorage.clear();
        toast.success("Đăng xuất thành công!");
        navigate("/");
    };

    // ==================== HANDLER FUNCTIONS ====================
    const openStoryModal = (story = null) => {
        if (story) {
            setEditingStory(story);
            setStoryForm({
                title: story.title || "",
                author: story.author || "",
                status: story.status || "ONGOING",
                summary: story.summary || "",
                coverImage: story.coverImage || "",
                genreIds: story.genres ? story.genres.map(g => g.id) : []
            });
        } else {
            setEditingStory(null);
            setStoryForm({
                title: "", author: "", status: "ONGOING", summary: "", coverImage: "", genreIds: []
            });
        }
        setIsStoryModalOpen(true);
    };

    const handleSaveStory = async (e) => {
        e.preventDefault();

        if (!storyForm.title.trim()) {
            return showNotification("Tên truyện không được để trống!", 'error');
        }

        if (!storyForm.summary.trim()) {
            return showNotification("Tóm tắt truyện không được để trống!", 'error');
        }

        try {
            if (editingStory) {
                const id = editingStory.id || editingStory.storyId;
                await storyService.updateStory(id, storyForm);
                showNotification("Cập nhật truyện thành công!");
            } else {
                await storyService.createStory(storyForm);
                showNotification("Thêm truyện mới thành công!");
            }

            setIsStoryModalOpen(false);
            fetchStories();
        } catch (error) {
            showNotification("Thao tác thất bại! Vui lòng thử lại.", 'error');
        }
    };

    const handleDeleteStory = (id, title) => {
        showConfirm(`Ông có chắc chắn muốn XÓA truyện: "${title}" không?`, async () => {
            try {
                await storyService.deleteStory(id);
                setStories(stories.filter(s => (s.id || s.storyId) !== id));
                showNotification("Đã xóa truyện thành công!");
            } catch (error) {
                showNotification("Xóa truyện thất bại!", 'error');
            }
        });
    };

    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (file.size > 5 * 1024 * 1024) {
            return showNotification("Ảnh không được lớn hơn 5MB!", 'error');
        }

        setUploading(true);
        const formData = new FormData();
        formData.append("coverImage", file);

        try {
            const response = await API.post("/stories/upload-cover", formData, {
                headers: { "Content-Type": "multipart/form-data" }
            });

            if (response.data.success) {
                setStoryForm({ ...storyForm, coverImage: response.data.coverImage });
                showNotification("Upload ảnh thành công!");
            }
        } catch (error) {
            console.error("❌ Lỗi upload:", error);
            showNotification("Upload ảnh thất bại! Xem console (F12)", 'error');
        } finally {
            setUploading(false);
        }
    };

    const openChapterModal = (chapter = null) => {
        if (chapter) {
            setEditingChapter(chapter);
            setChapterForm({
                chapterNumber: chapter.chapterNumber !== undefined ? chapter.chapterNumber : '',
                title: chapter.title || chapter.chapterTitle || '',
                content: chapter.content || ''
            });
        } else {
            setEditingChapter(null);
            const nextNum = chapters.length > 0 ? Math.max(...chapters.map(c => c.chapterNumber || 0)) + 1 : 1;
            setChapterForm({ chapterNumber: nextNum, title: '', content: '' });
        }
        setIsChapterModalOpen(true);
    };

    const handleSaveChapter = async (e) => {
        e.preventDefault();

        if (!String(chapterForm.chapterNumber).trim()) {
            return showNotification("Vui lòng nhập số chương!", "error");
        }

        if (!chapterForm.title.trim()) {
            return showNotification("Vui lòng nhập tiêu đề chương!", "error");
        }

        if (!chapterForm.content || !chapterForm.content.trim()) {
            return showNotification("Vui lòng nhập nội dung chương!", "error");
        }

        try {
            if (editingChapter) {
                const currentChapterId = editingChapter.chapterId || editingChapter.id;
                await storyService.updateChapter(currentChapterId, chapterForm);
                showNotification("Cập nhật chương thành công!");
            } else {
                await API.post(`/stories/${storyId}/chapters`, chapterForm);
                showNotification("Thêm chương mới thành công!");
            }

            setIsChapterModalOpen(false);
            fetchChapters();
        } catch (error) {
            showNotification("Thao tác thất bại!", "error");
        }
    };

    const handleDeleteChapter = (chapterId, chapterNum) => {
        showConfirm(`Ông có chắc chắn muốn XÓA Chương ${chapterNum}?`, async () => {
            try {
                await storyService.deleteChapter(chapterId);
                setChapters(chapters.filter(chap => (chap.chapterId || chap.id) !== chapterId));
                showNotification(`Đã xóa Chương ${chapterNum}!`);
            } catch (error) {
                showNotification("Xóa thất bại!", 'error');
            }
        });
    };

    const openGenreModal = (genre = null) => {
        if (genre) {
            setEditingGenre(genre);
            setGenreForm({ name: genre.name || '', description: genre.description || '' });
        } else {
            setEditingGenre(null);
            setGenreForm({ name: '', description: '' });
        }
        setIsGenreModalOpen(true);
    };

    const handleSaveGenre = async (e) => {
        e.preventDefault();
        if (!genreForm.name.trim()) return showNotification("Tên thể loại không được trống!", 'error');
        try {
            if (editingGenre) {
                const id = editingGenre.id || editingGenre.genreId;
                await API.put(`/genres/${id}`, genreForm);
                showNotification("Cập nhật thể loại thành công!");
            } else {
                await API.post(`/genres`, genreForm);
                showNotification("Thêm thể loại thành công!");
            }
            setIsGenreModalOpen(false);
            fetchGenres();
        } catch (error) {
            showNotification("Thao tác thất bại!", 'error');
        }
    };

    const handleDeleteGenre = (id, name) => {
        showConfirm(`Xóa danh mục thể loại: "${name}"?`, async () => {
            try {
                await API.delete(`/genres/${id}`);
                setGenres(genres.filter(g => (g.id || g.genreId) !== id));
                showNotification("Xóa thành công!");
            } catch (error) {
                showNotification("Xóa thất bại!", 'error');
            }
        });
    };

    // Computed values
    const filteredStories = stories.filter(s =>
        (s.title || '').toLowerCase().includes(searchStoryQuery.toLowerCase()) ||
        (s.author || '').toLowerCase().includes(searchStoryQuery.toLowerCase())
    );

    const totalViews = stories.reduce((acc, curr) => acc + (curr.viewCount || curr.view_count || 0), 0);
    const topStories = [...stories]
        .sort((a, b) => (b.viewCount || b.view_count || 0) - (a.viewCount || a.view_count || 0))
        .slice(0, 5);

    return (
        <div className="min-h-screen bg-gray-950 text-white flex">
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

            <main className="flex-1 p-8 overflow-y-auto">
                {/* === Header mới đã thay thế === */}
                <div className="flex justify-between items-center mb-8 border-b border-gray-800 pb-4">
                    <div>
                        <h1 className="text-3xl font-black text-amber-400 tracking-wide uppercase">
                            {activeTab === "dashboard" && "Bảng Điều Khiển Tổng Quan"}
                            {activeTab === "stories" && "Quản Lý Danh Sách Truyện"}
                            {activeTab === "chapters" && "Quản Lý Chương Truyện"}
                            {activeTab === "genres" && "Quản Lý Danh Mục Thể Loại"}
                        </h1>
                        <p className="text-gray-400 text-sm mt-1">
                            Hệ thống quản trị nội dung website đọc truyện
                        </p>
                    </div>

                    <div className="relative" ref={menuRef}>
                        <button
                            onClick={() => setShowMenu(!showMenu)}
                            className="w-11 h-11 rounded-full bg-amber-500 text-black font-bold flex items-center justify-center hover:scale-105 transition"
                        >
                            👤
                        </button>

                        {showMenu && (
                            <div className="absolute right-0 mt-3 w-60 bg-gray-900 border border-gray-700 rounded-xl shadow-xl overflow-hidden z-50">
                                <div className="px-4 py-3 border-b border-gray-700">
                                    <p className="font-bold text-white">
                                        {username}
                                    </p>
                                    <p className="text-xs text-gray-400">
                                        {email}
                                    </p>
                                </div>
                                <button
                                    onClick={() => navigate("/profile")}
                                    className="w-full text-left px-4 py-3 hover:bg-gray-800 transition"
                                >
                                    👤 Thông tin người dùng
                                </button>
                                <button
                                    onClick={handleLogout}
                                    className="w-full text-left px-4 py-3 hover:bg-red-600 transition"
                                >
                                    🚪 Đăng xuất
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {activeTab === 'dashboard' && <Dashboard stories={stories} genres={genres} totalViews={totalViews} topStories={topStories} />}
                {activeTab === 'stories' && <StoriesTab
                    stories={stories}
                    loadingStories={loadingStories}
                    filteredStories={filteredStories}
                    searchStoryQuery={searchStoryQuery}
                    setSearchStoryQuery={setSearchStoryQuery}
                    openStoryModal={openStoryModal}
                    handleDeleteStory={handleDeleteStory}
                />}
                {activeTab === 'chapters' && <ChaptersTab
                    chapters={chapters}
                    loadingChapters={loadingChapters}
                    storyId={storyId}
                    inputId={inputId}
                    setInputId={setInputId}
                    setStoryId={setStoryId}
                    openChapterModal={openChapterModal}
                    handleDeleteChapter={handleDeleteChapter}
                />}
                {activeTab === 'genres' && <GenresTab
                    genres={genres}
                    loadingGenres={loadingGenres}
                    openGenreModal={openGenreModal}
                    handleDeleteGenre={handleDeleteGenre}
                />}
            </main>

            {/* Các Modal giữ nguyên */}
            <StoryModal
                isOpen={isStoryModalOpen}
                onClose={() => setIsStoryModalOpen(false)}
                editingStory={editingStory}
                storyForm={storyForm}
                setStoryForm={setStoryForm}
                onSave={handleSaveStory}
                genres={genres}
                uploading={uploading}
                onFileUpload={handleFileUpload}
            />

            <ChapterModal
                isOpen={isChapterModalOpen}
                onClose={() => setIsChapterModalOpen(false)}
                editingChapter={editingChapter}
                chapterForm={chapterForm}
                setChapterForm={setChapterForm}
                onSave={handleSaveChapter}
                storyId={storyId}
            />

            <GenreModal
                isOpen={isGenreModalOpen}
                onClose={() => setIsGenreModalOpen(false)}
                editingGenre={editingGenre}
                genreForm={genreForm}
                setGenreForm={setGenreForm}
                onSave={handleSaveGenre}
            />

            <ConfirmModal
                isOpen={isConfirmOpen}
                message={confirmMessage}
                onConfirm={() => { confirmAction?.(); setIsConfirmOpen(false); }}
                onCancel={() => setIsConfirmOpen(false)}
            />

            <NotificationModal
                isOpen={isNotificationOpen}
                message={notificationMessage}
                type={notificationType}
                onClose={() => setIsNotificationOpen(false)}
            />
        </div>
    );
}

export default AdminPage;