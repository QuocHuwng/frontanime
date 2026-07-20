import React from 'react';
import { useNavigate } from 'react-router-dom';

const Sidebar = ({ activeTab, setActiveTab }) => {
    const navigate = useNavigate();

    return (
        <aside className="w-64 bg-gray-900 border-r border-gray-800 flex flex-col justify-between">
            <div className="p-6">
                <div className="flex items-center space-x-3 mb-8">
                    <span className="text-2xl">👑</span>
                    <h2
                        onClick={() => navigate("/")}
                        className="text-lg font-black text-amber-400 tracking-wider uppercase cursor-pointer hover:text-amber-300 transition-colors"
                    >
                        Anime Admin
                    </h2>
                </div>

                <nav className="space-y-2">
                    <button
                        onClick={() => setActiveTab('dashboard')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-bold transition 
              ${activeTab === 'dashboard' ? 'bg-amber-500 text-gray-900' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
                    >
                        <span>📊</span>
                        <span>Tổng Quan Thống Kê</span>
                    </button>

                    <button
                        onClick={() => setActiveTab('stories')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-bold transition 
              ${activeTab === 'stories' ? 'bg-amber-500 text-gray-900' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
                    >
                        <span>📚</span>
                        <span>Quản Lý Truyện</span>
                    </button>

                    <button
                        onClick={() => setActiveTab('chapters')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-bold transition 
              ${activeTab === 'chapters' ? 'bg-amber-500 text-gray-900' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
                    >
                        <span>📖</span>
                        <span>Quản Lý Chương</span>
                    </button>

                    <button
                        onClick={() => setActiveTab('genres')}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-bold transition 
              ${activeTab === 'genres' ? 'bg-amber-500 text-gray-900' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
                    >
                        <span>🏷️</span>
                        <span>Quản Lý Thể Loại</span>
                    </button>
                </nav>
            </div>

            <div className="p-6 border-t border-gray-800 text-xs text-gray-500 text-center">
                PTIT Project © 2026
            </div>
        </aside>
    );
};

export default Sidebar;