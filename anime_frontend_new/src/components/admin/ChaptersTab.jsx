import React from 'react';

const ChaptersTab = ({
    chapters,
    loadingChapters,
    storyId,
    inputId,
    setInputId,
    setStoryId,
    openChapterModal,
    handleDeleteChapter
}) => {
    return (
        <div className="space-y-6">
            <div className="bg-gray-800 p-4 rounded-xl border border-gray-700 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center space-x-2">
                    <span className="text-amber-400 text-sm font-bold">🎯 Bộ lọc:</span>
                    <span className="bg-gray-900 text-white px-3 py-1 rounded-lg text-xs font-mono font-bold">Đang xem Truyện ID: #{storyId}</span>
                </div>
                <div className="flex items-center space-x-2">
                    <form onSubmit={(e) => { e.preventDefault(); setStoryId(parseInt(inputId) || 5); }} className="flex items-center space-x-2">
                        <input
                            type="number"
                            value={inputId}
                            onChange={(e) => setInputId(e.target.value)}
                            className="w-20 bg-gray-900 border border-gray-600 rounded-lg px-2 py-1 text-center text-sm focus:outline-none focus:border-amber-400"
                        />
                        <button type="submit" className="bg-gray-700 hover:bg-gray-600 text-amber-400 text-xs font-bold px-3 py-1.5 rounded-lg transition">Lọc</button>
                    </form>
                    <button
                        onClick={() => openChapterModal()}
                        className="bg-amber-500 hover:bg-amber-600 text-gray-900 text-xs font-bold px-3 py-1.5 rounded-lg transition"
                    >
                        + Thêm Chương Mới
                    </button>
                </div>
            </div>

            <div className="bg-gray-800 rounded-xl shadow-2xl overflow-hidden border border-gray-700">
                {loadingChapters ? (
                    <div className="p-8 text-center text-amber-400 font-bold animate-pulse">Đang tải danh sách chương...</div>
                ) : chapters.length === 0 ? (
                    <div className="p-8 text-center text-gray-400">Truyện ID #{storyId} này chưa có chương nào!</div>
                ) : (
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-700/50 text-amber-400 font-bold text-sm border-b border-gray-700">
                                <th className="p-4 w-20">ID</th>
                                <th className="p-4 w-28 text-center">Số Chương</th>
                                <th className="p-4">Tên Chương Truyện</th>
                                <th className="p-4 text-center w-48">Hành Động</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700/50">
                            {chapters.map((chap) => {
                                const currentChapterNumber = chap.chapterNumber !== undefined ? chap.chapterNumber : 0;
                                const currentChapterId = chap.chapterId || chap.id;
                                return (
                                    <tr key={currentChapterId} className="hover:bg-gray-750/50 transition">
                                        <td className="p-4 font-mono text-gray-400">#{currentChapterId}</td>
                                        <td className="p-4 text-center">
                                            <span className="bg-gray-900 text-amber-400 text-xs px-2.5 py-1 rounded-full font-bold">Chương {currentChapterNumber}</span>
                                        </td>
                                        <td className="p-4 font-medium text-gray-200">{chap.title || chap.chapterTitle || "Chương không tiêu đề"}</td>
                                        <td className="p-4 flex justify-center space-x-2">
                                            <button onClick={() => openChapterModal(chap)} className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-3 py-1.5 rounded transition">Sửa</button>
                                            <button onClick={() => handleDeleteChapter(currentChapterId, currentChapterNumber)} className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-3 py-1.5 rounded transition">Xóa</button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default ChaptersTab;