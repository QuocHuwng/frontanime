import React from 'react';

const StoriesTab = ({
    stories,
    loadingStories,
    filteredStories,
    searchStoryQuery,
    setSearchStoryQuery,
    openStoryModal,
    handleDeleteStory
}) => {
    return (
        <div className="bg-gray-800 rounded-xl shadow-2xl border border-gray-700 p-6">
            <div className="flex flex-col md:flex-row justify-between gap-4 items-center mb-6">
                <div className="w-full md:w-72 relative">
                    <input
                        type="text"
                        placeholder="🔍 Tìm tên truyện, tác giả..."
                        value={searchStoryQuery}
                        onChange={(e) => setSearchStoryQuery(e.target.value)}
                        className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-400"
                    />
                </div>
                <button
                    onClick={() => openStoryModal()}
                    className="w-full md:w-auto bg-amber-500 hover:bg-amber-600 text-gray-900 text-xs font-bold px-4 py-2.5 rounded-lg transition shadow-md"
                >
                    + Thêm Truyện Mới
                </button>
            </div>

            {loadingStories ? (
                <div className="p-12 text-center text-amber-400 font-bold animate-pulse">Đang tải danh sách truyện...</div>
            ) : filteredStories.length === 0 ? (
                <div className="p-12 text-center text-gray-400">Không tìm thấy truyện phù hợp!</div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-700/50 text-amber-400 font-bold text-sm border-b border-gray-700">
                                <th className="p-4 w-20">Ảnh bìa</th>
                                <th className="p-4 w-16">ID</th>
                                <th className="p-4">Tên Truyện</th>
                                <th className="p-4">Tác Giả</th>
                                <th className="p-4">Tóm tắt / Nội dung chính</th>
                                <th className="p-4 text-center">Lượt Xem</th>
                                <th className="p-4 text-center">Trạng Thái</th>
                                <th className="p-4 text-center w-36">Hành Động</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700/50">
                            {filteredStories.map(s => {
                                const currentStoryId = s.id || s.storyId;
                                const viewCount = s.viewCount !== undefined ? s.viewCount : (s.view_count || 0);
                                const status = s.status || "ONGOING";
                                const imgUrl = s.coverImage || "https://placehold.co/150x200/111827/FBBF24?text=No+Cover";
                                const desc = s.summary || "Chưa có tóm tắt";

                                return (
                                    <tr key={currentStoryId} className="hover:bg-gray-750/50 transition">
                                        <td className="p-4">
                                            <img
                                                src={imgUrl}
                                                alt="Cover"
                                                className="w-12 h-16 object-cover rounded border border-gray-700 shadow"
                                                onError={(e) => { e.target.src = "https://placehold.co/150x200/111827/FBBF24?text=Error"; }}
                                            />
                                        </td>
                                        <td className="p-4 font-mono text-gray-400">#{currentStoryId}</td>
                                        <td className="p-4 font-bold text-gray-200">{s.title || "Chưa đặt tên"}</td>
                                        <td className="p-4 text-gray-400 text-sm">{s.author || "Ẩn danh"}</td>
                                        <td className="p-4 text-gray-400 text-xs max-w-xs truncate" title={desc}>{desc}</td>
                                        <td className="p-4 text-center font-mono text-sm text-amber-500">{viewCount.toLocaleString()}</td>
                                        <td className="p-4 text-center">
                                            <span className={`text-xs px-2.5 py-1 rounded-full font-bold uppercase 
                        ${status === 'ONGOING' ? 'bg-green-950/80 text-green-400 border border-green-900' : 'bg-blue-950/80 text-blue-400 border border-blue-900'}`}>
                                                {status}
                                            </span>
                                        </td>
                                        <td className="p-4 text-center">
                                            <button onClick={() => openStoryModal(s)} className="text-blue-400 hover:underline mr-4 text-xs font-bold">Sửa</button>
                                            <button onClick={() => handleDeleteStory(currentStoryId, s.title)} className="text-red-400 hover:underline text-xs font-bold">Xóa</button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default StoriesTab;