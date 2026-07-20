import React from 'react';

const GenreModal = ({
    isOpen,
    onClose,
    editingGenre,
    genreForm,
    setGenreForm,
    onSave
}) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-gray-800 border border-gray-700 rounded-xl w-full max-w-lg p-6 shadow-2xl">
                <h3 className="text-xl font-bold text-amber-400 mb-4">
                    {editingGenre ? '✏️ Cập nhật danh mục' : '➕ Thêm Thể Loại Mới'}
                </h3>
                <form onSubmit={onSave} className="space-y-4" noValidate>
                    <div>
                        <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Tên thể loại *</label>
                        <input
                            type="text"
                            value={genreForm.name}
                            onChange={(e) => setGenreForm({ ...genreForm, name: e.target.value })}
                            className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-amber-400"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Mô tả ngắn</label>
                        <textarea
                            value={genreForm.description}
                            onChange={(e) => setGenreForm({ ...genreForm, description: e.target.value })}
                            rows="3"
                            className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-amber-400 resize-none"
                        />
                    </div>
                    <div className="flex justify-end space-x-2 pt-2">
                        <button type="button" onClick={onClose} className="bg-gray-700 hover:bg-gray-600 text-white font-bold px-4 py-2 rounded-lg text-sm">Hủy</button>
                        <button type="submit" className="bg-amber-500 hover:bg-amber-600 text-gray-900 font-bold px-4 py-2 rounded-lg text-sm">Lưu cấu hình</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default GenreModal;