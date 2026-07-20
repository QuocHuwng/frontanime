import React from 'react';

const NotificationModal = ({ isOpen, message, type, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[9999]">
            <div className="bg-gray-800 border border-gray-700 rounded-2xl w-full max-w-md p-8 shadow-2xl text-center">
                <div className="text-5xl mb-6">
                    {type === 'success' ? '🎉' : '⚠️'}
                </div>
                <h3 className={`text-2xl font-bold mb-3 ${type === 'success' ? 'text-green-400' : 'text-red-400'}`}>
                    {type === 'success' ? 'Thành công!' : 'Có lỗi xảy ra'}
                </h3>
                <p className="text-gray-300 text-lg mb-8">{message}</p>
                <button
                    onClick={onClose}
                    className="bg-gray-700 hover:bg-gray-600 text-white px-10 py-3 rounded-xl font-semibold w-full"
                >
                    Đóng
                </button>
            </div>
        </div>
    );
};

export default NotificationModal;