import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import API from '../services/api';

function ChapterRead() {
    const { storyId, chapterId } = useParams();
    const navigate = useNavigate();

    const [chapter, setChapter] = useState(null);
    const [allChapters, setAllChapters] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchChapterData = async () => {
            try {
                setLoading(true);
                const [chapterRes, allChaptersRes] = await Promise.all([
                    API.get(`/chapters/${chapterId}`),
                    API.get(`/stories/${storyId}/chapters`)
                ]);

                setChapter(chapterRes.data);
                const list = Array.isArray(allChaptersRes.data) ? allChaptersRes.data : allChaptersRes.data.chapters || [];
                setAllChapters(list.sort((a, b) => (a.chapterNumber || 0) - (b.chapterNumber || 0)));
            } catch (error) {
                console.error("Lỗi lấy dữ liệu chương:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchChapterData();
    }, [storyId, chapterId]);

    if (loading) {
        return <div className="min-h-screen bg-zinc-950 flex items-center justify-center text-amber-400">Đang tải nội dung...</div>;
    }
    if (!chapter) {
        return <div className="min-h-screen bg-zinc-950 flex items-center justify-center text-gray-400">Không tìm thấy chương!</div>;
    }

    const currentIndex = allChapters.findIndex(c => String(c.chapterId || c.id) === String(chapterId));
    const prevChapter = currentIndex > 0 ? allChapters[currentIndex - 1] : null;
    const nextChapter = currentIndex < allChapters.length - 1 ? allChapters[currentIndex + 1] : null;

    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-300 font-sans">
            {/* TOP NAVIGATION - ĐÃ SỬA */}
            <div className="sticky top-0 bg-zinc-900/90 backdrop-blur border-b border-zinc-800 py-3 px-4 z-40">
                <div className="max-w-3xl mx-auto flex justify-between items-center">

                    <div className="flex items-center gap-3">
                        {/* <button
                            onClick={() => navigate(-1)}
                            className="text-xs font-semibold text-zinc-400 hover:text-amber-400 transition-colors flex items-center gap-1"
                        >
                            ← Quay lại
                        </button> */}

                        <Link
                            to={`/story/${storyId}`}
                            className="text-xs font-semibold text-zinc-400 hover:text-amber-400 transition-colors flex items-center gap-1"
                        >
                            📖 Mục lục
                        </Link>
                    </div>

                    <span className="text-xs text-zinc-500">
                        Chương {chapter.chapterNumber}
                    </span>
                </div>
            </div>

            {/* HEADER */}
            <header className="max-w-3xl mx-auto text-center pt-12 pb-8 px-4">
                <h1 className="text-2xl md:text-3xl font-bold text-zinc-100 tracking-tight">
                    Chương {chapter.chapterNumber}: {chapter.title || chapter.chapterTitle}
                </h1>
                <div className="w-16 h-1 bg-amber-500/50 mx-auto mt-4 rounded" />
            </header>

            {/* NAVIGATION BUTTONS UPPER */}
            <div className="max-w-3xl mx-auto flex justify-between items-center px-4 mb-10">
                <button
                    disabled={!prevChapter}
                    onClick={() => navigate(`/story/${storyId}/chapter/${prevChapter.chapterId || prevChapter.id}`)}
                    className="px-4 py-1.5 bg-zinc-900 border border-zinc-800 rounded text-xs font-medium disabled:opacity-30 disabled:cursor-not-allowed hover:bg-zinc-800 transition-colors"
                >
                    ⏮ Chương trước
                </button>
                <button
                    disabled={!nextChapter}
                    onClick={() => navigate(`/story/${storyId}/chapter/${nextChapter.chapterId || nextChapter.id}`)}
                    className="px-4 py-1.5 bg-zinc-900 border border-zinc-800 rounded text-xs font-medium disabled:opacity-30 disabled:cursor-not-allowed hover:bg-zinc-800 transition-colors"
                >
                    Chương sau ⏭
                </button>
            </div>

            {/* CONTENT */}
            {/* CONTENT - ĐÃ ÉP FONT TIẾNG VIỆT CHUẨN */}
            <article
                className="max-w-2xl mx-auto px-5 text-zinc-300 text-[19px] leading-[1.8] space-y-6 text-justify tracking-wide antialiased selection:bg-amber-500/30 whitespace-pre-line"
                style={{ fontFamily: "'Merriweather', 'Lora', 'Georgia', serif" }}
            >
                {chapter.content}
            </article>

            {/* FOOTER BUTTONS */}
            <footer className="max-w-3xl mx-auto flex justify-between items-center px-4 py-12 mt-12 border-t border-zinc-900">
                <button
                    disabled={!prevChapter}
                    onClick={() => navigate(`/story/${storyId}/chapter/${prevChapter.chapterId || prevChapter.id}`)}
                    className="px-5 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm disabled:opacity-30 hover:bg-zinc-800 transition-colors"
                >
                    ⏮ Chương trước
                </button>
                <Link to={`/story/${storyId}`} className="text-sm bg-zinc-900 border border-zinc-800 px-4 py-2 rounded-lg text-zinc-400">
                    Mục lục
                </Link>
                <button
                    disabled={!nextChapter}
                    onClick={() => navigate(`/story/${storyId}/chapter/${nextChapter.chapterId || nextChapter.id}`)}
                    className="px-5 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm disabled:opacity-30 hover:bg-zinc-800 transition-colors"
                >
                    Chương sau ⏭
                </button>
            </footer>
        </div>
    );
}

export default ChapterRead;