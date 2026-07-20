import React from 'react';

const Dashboard = ({ stories, genres, totalViews, topStories }) => {
    return (
        <div className="space-y-8">
            {/* Thống kê cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gray-800 border border-gray-700 p-6 rounded-xl flex items-center justify-between shadow-lg">
                    <div>
                        <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">Tổng Số Truyện</p>
                        <h3 className="text-3xl font-black text-amber-400 mt-2">{stories.length}</h3>
                    </div>
                    <span className="text-4xl bg-gray-900/50 p-3 rounded-xl">📚</span>
                </div>

                <div className="bg-gray-800 border border-gray-700 p-6 rounded-xl flex items-center justify-between shadow-lg">
                    <div>
                        <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">Tổng Số Thể Loại</p>
                        <h3 className="text-3xl font-black text-blue-400 mt-2">{genres.length}</h3>
                    </div>
                    <span className="text-4xl bg-gray-900/50 p-3 rounded-xl">🏷️</span>
                </div>

                <div className="bg-gray-800 border border-gray-700 p-6 rounded-xl flex items-center justify-between shadow-lg">
                    <div>
                        <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">Lượt Đọc Hệ Thống</p>
                        <h3 className="text-3xl font-black text-green-400 mt-2">{totalViews.toLocaleString()}</h3>
                    </div>
                    <span className="text-4xl bg-gray-900/50 p-3 rounded-xl">👁️</span>
                </div>
            </div>

            {/* Top 5 truyện nhiều view */}
            <div className="bg-gray-800 border border-gray-700 p-6 rounded-xl">
                <h3 className="text-lg font-bold text-amber-400 mb-4">🔥 Top 5 Truyện Nhiều Lượt Xem Nhất</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-gray-400 border-b border-gray-700 text-sm">
                                <th className="pb-3 w-16">Hạng</th>
                                <th className="pb-3">Tên truyện</th>
                                <th className="pb-3">Tác giả</th>
                                <th className="pb-3 text-right">Lượt đọc</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700/40 text-sm">
                            {topStories.map((s, idx) => (
                                <tr key={s.id || s.storyId} className="hover:bg-gray-750/30">
                                    <td className="py-3 font-bold text-amber-500">#{idx + 1}</td>
                                    <td className="py-3 font-semibold">{s.title}</td>
                                    <td className="py-3 text-gray-400">{s.author || 'Ẩn danh'}</td>
                                    <td className="py-3 text-right text-green-400 font-mono">
                                        {(s.viewCount || s.view_count || 0).toLocaleString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;