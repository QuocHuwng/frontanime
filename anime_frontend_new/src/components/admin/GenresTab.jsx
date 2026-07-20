import React from 'react';

const GenresTab = ({ genres, loadingGenres, openGenreModal, handleDeleteGenre }) => {
    return (
        <div className="bg-gray-800 rounded-xl shadow-2xl border border-gray-700 p-6">
            <div className="flex justify-between items-center mb-4">
                <div>
                    <h3 className="text-lg font-bold text-amber-400">Danh mục thể loại</h3>
                </div>
                <button
                    onClick={() => openGenreModal()}
                    className="bg-amber-500 hover:bg-amber-600 text-gray-900 text-xs font-bold px-4 py-2.5 rounded-lg transition shadow-md"
                >
                    + Thêm Thể Loại
                </button>
            </div>

            {loadingGenres ? (
                <div className="p-12 text-center text-amber-400 font-bold animate-pulse">Đang đồng bộ thể loại...</div>
            ) : genres.length === 0 ? (
                <div className="p-12 text-center text-gray-400">Chưa cấu hình thể loại nào!</div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-700/50 text-amber-400 font-bold text-sm border-b border-gray-700">
                                <th className="p-4 w-20">ID</th>
                                <th className="p-4 w-52">Tên Thể Loại</th>
                                <th className="p-4">Mô Tả Chi Tiết</th>
                                <th className="p-4 text-center w-40">Hành Động</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700/50">
                            {genres.map(g => {
                                const currentGenreId = g.id || g.genreId;
                                return (
                                    <tr key={currentGenreId} className="hover:bg-gray-750/50 transition">
                                        <td className="p-4 font-mono text-gray-400">#{currentGenreId}</td>
                                        <td className="p-4 font-bold text-amber-300 tracking-wide">{g.name}</td>
                                        <td className="p-4 text-gray-300 text-sm">{g.description || "Chưa có mô tả"}</td>
                                        <td className="p-4 text-center">
                                            <button onClick={() => openGenreModal(g)} className="text-blue-400 hover:underline mr-4 text-xs font-bold">Sửa</button>
                                            <button onClick={() => handleDeleteGenre(currentGenreId, g.name)} className="text-red-400 hover:underline text-xs font-bold">Xóa</button>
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

export default GenresTab;