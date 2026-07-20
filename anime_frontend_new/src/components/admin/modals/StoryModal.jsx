import React from 'react';

const StoryModal = ({
    isOpen,
    onClose,
    editingStory,
    storyForm,
    setStoryForm,
    onSave,
    genres,
    uploading,
    onFileUpload
}) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-gray-800 border border-gray-700 rounded-xl w-full max-w-lg p-6 shadow-2xl overflow-y-auto max-h-[90vh]">
                <h3 className="text-xl font-bold text-amber-400 mb-4">
                    {editingStory ? `✏️ Chỉnh sửa truyện #${editingStory.id || editingStory.storyId}` : '➕ Thêm truyện mới'}
                </h3>

                <form onSubmit={onSave} className="space-y-5" noValidate>
                    <div>
                        <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Tên truyện *</label>
                        <input
                            type="text"
                            value={storyForm.title}
                            onChange={(e) => setStoryForm({ ...storyForm, title: e.target.value })}
                            className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-amber-400"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Tác giả</label>
                        <input
                            type="text"
                            value={storyForm.author}
                            onChange={(e) => setStoryForm({ ...storyForm, author: e.target.value })}
                            className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-amber-400"
                        />
                    </div>

                    {/* Upload ảnh */}
                    <div>
                        <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Ảnh bìa truyện</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={onFileUpload}
                            disabled={uploading}
                            className="block w-full text-sm text-gray-400 
                         file:mr-4 file:py-2 file:px-4 file:rounded-lg 
                         file:border-0 file:text-sm file:font-bold 
                         file:bg-amber-500 file:text-gray-900 
                         hover:file:bg-amber-600 cursor-pointer"
                        />
                        {uploading && <p className="text-amber-400 text-sm mt-1">Đang upload ảnh lên Cloudinary...</p>}

                        {storyForm.coverImage && (
                            <div className="mt-3">
                                <img
                                    src={storyForm.coverImage}
                                    alt="Preview"
                                    className="w-32 h-40 object-cover rounded border border-gray-600 shadow"
                                />
                            </div>
                        )}
                    </div>

                    <div>
                        <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Tóm tắt truyện *</label>
                        <textarea
                            value={storyForm.summary}
                            onChange={(e) => setStoryForm({ ...storyForm, summary: e.target.value })}
                            rows="4"
                            placeholder="Nhập tóm tắt nội dung cốt truyện..."
                            className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-amber-400 resize-none"
                        />
                    </div>

                    {/* Thể loại */}
                    <div>
                        <label className="block text-xs font-bold uppercase text-gray-400 mb-2">Thể loại</label>
                        <div className="bg-gray-900 border border-gray-600 rounded-lg p-3 max-h-48 overflow-y-auto grid grid-cols-2 gap-2">
                            {genres.length === 0 ? (
                                <p className="text-gray-500 col-span-2 text-center py-4">Chưa có thể loại. Hãy tạo ở tab "Quản Lý Thể Loại" trước.</p>
                            ) : (
                                genres.map(genre => {
                                    const gId = genre.id || genre.genreId;
                                    return (
                                        <label key={gId} className="flex items-center gap-2 cursor-pointer hover:bg-gray-800 p-1 rounded">
                                            <input
                                                type="checkbox"
                                                checked={storyForm.genreIds.includes(gId)}
                                                onChange={(e) => {
                                                    if (e.target.checked) {
                                                        setStoryForm(prev => ({ ...prev, genreIds: [...prev.genreIds, gId] }));
                                                    } else {
                                                        setStoryForm(prev => ({ ...prev, genreIds: prev.genreIds.filter(id => id !== gId) }));
                                                    }
                                                }}
                                                className="accent-amber-500"
                                            />
                                            <span className="text-sm">{genre.name}</span>
                                        </label>
                                    );
                                })
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Trạng thái</label>
                            <select
                                value={storyForm.status}
                                onChange={(e) => setStoryForm({ ...storyForm, status: e.target.value })}
                                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-amber-400"
                            >
                                <option value="ONGOING">ONGOING</option>
                                <option value="COMPLETED">COMPLETED</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Lượt xem ban đầu</label>
                            <input
                                type="number"
                                value={storyForm.viewCount || 0}
                                onChange={(e) => setStoryForm({ ...storyForm, viewCount: parseInt(e.target.value) || 0 })}
                                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-amber-400"
                            />
                        </div>
                    </div>

                    <div className="flex justify-end space-x-3 pt-4">
                        <button type="button" onClick={onClose} className="bg-gray-700 hover:bg-gray-600 px-5 py-2 rounded-lg text-sm font-bold">Hủy</button>
                        <button type="submit" className="bg-amber-500 hover:bg-amber-600 text-gray-900 px-5 py-2 rounded-lg text-sm font-bold">
                            {editingStory ? "Cập nhật" : "Thêm truyện"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default StoryModal;