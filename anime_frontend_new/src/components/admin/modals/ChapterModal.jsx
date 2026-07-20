import React from 'react';

const ChapterModal = ({
    isOpen,
    onClose,
    editingChapter,
    chapterForm,
    setChapterForm,
    onSave,
    storyId
}) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-gray-800 border border-gray-700 rounded-xl w-full max-w-lg p-6 shadow-2xl">
                <h3 className="text-xl font-bold text-amber-400 mb-4">
                    {editingChapter ? `📝 Chỉnh Sửa Chương ${editingChapter?.chapterNumber || editingChapter?.chapterNumber}` : `➕ Thêm chương mới cho Truyện #${storyId}`}
                </h3>
                <form onSubmit={onSave} className="space-y-4" noValidate>
                    <div>
                        <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Số chương *</label>
                        <input
                            type="number"
                            value={chapterForm.chapterNumber}
                            onChange={(e) => setChapterForm({ ...chapterForm, chapterNumber: e.target.value })}
                            className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-amber-400"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Tên chương truyện *</label>
                        <input
                            type="text"
                            value={chapterForm.title}
                            onChange={(e) => setChapterForm({ ...chapterForm, title: e.target.value })}
                            className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-amber-400"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Nội dung chi tiết chương</label>
                        <textarea
                            value={chapterForm.content}
                            onChange={(e) => setChapterForm({ ...chapterForm, content: e.target.value })}
                            rows="6"
                            className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-amber-400 resize-none"
                        />
                    </div>
                    <div className="flex justify-end space-x-2 pt-2">
                        <button type="button" onClick={onClose} className="bg-gray-700 hover:bg-gray-600 text-white font-bold px-4 py-2 rounded-lg text-sm">Hủy bỏ</button>
                        <button type="submit" className="bg-amber-500 hover:bg-amber-600 text-gray-900 font-bold px-4 py-2 rounded-lg text-sm">Lưu thay đổi</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ChapterModal;