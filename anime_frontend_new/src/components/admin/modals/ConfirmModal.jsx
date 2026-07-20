import React from 'react';

const ConfirmModal = ({ isOpen, message, onConfirm, onCancel }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[10000]">
            <div className="bg-gray-800 border border-gray-700 rounded-2xl w-full max-w-md p-8 shadow-2xl">
                <h3 className="text-xl font-bold text-amber-400 mb-6">Xác nhận hành động</h3>
                <p className="text-gray-300 text-lg mb-8">{message}</p>

                <div className="flex gap-4">
                    <button
                        onClick={onCancel}
                        className="flex-1 bg-gray-700 hover:bg-gray-600 py-3 rounded-xl font-semibold"
                    >
                        Hủy
                    </button>
                    <button
                        onClick={onConfirm}
                        className="flex-1 bg-red-600 hover:bg-red-700 py-3 rounded-xl font-semibold"
                    >
                        Xác nhận Xóa
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmModal;