import React, { useEffect, useState } from "react";
import axious from "../api/Intersepter.js";

export default function Repositories() {
    const [user, setUser] = useState(null);
    const [repos, setRepos] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [userRes, reposRes] = await Promise.all([
                    axious.get("/user"),
                    axious.get("/user/repos")
                ]);
                setUser(userRes.data);
                setRepos(reposRes.data);
            } catch (err) {
                console.error("Xatolik yuz berdi:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const filteredRepos = repos.filter((repo) =>
        repo.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const langColors = {
        JavaScript: "bg-[#f1e05a]",
        CSS: "bg-[#563d7c]",
        HTML: "bg-[#e34c26]",
        Vue: "bg-[#41b883]",
        TypeScript: "bg-[#3178c6]",
    };

    const formatUpdateDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: date.getFullYear() !== new Date().getFullYear() ? "numeric" : undefined
        });
    };

    if (loading) return <div className="p-10 text-white">Yuklanmoqda...</div>;

    return (
        <div className="w-full animate-fadeIn text-[#e6edf3] pb-[20px]">
            <div className="flex flex-wrap items-center gap-[8px] border-b border-[#30363d] pb-[16px] mb-[8px]">
                <input
                    type="text"
                    placeholder="Find a repository..."
                    className="flex-1 bg-[#0d1117] border border-[#30363d] rounded-[6px] py-[5px] px-[12px] text-[14px] outline-none focus:border-[#4493f8] focus:ring-1 focus:ring-[#4493f8]"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <div className="flex gap-[4px]">
                    {["Type", "Language", "Sort"].map((btn) => (
                        <button key={btn} className="bg-[#21262d] border border-[#30363d] px-[12px] py-[5px] rounded-[6px] text-[14px] font-medium hover:bg-[#30363d] flex items-center gap-1">
                            {btn} <span className="text-[10px] opacity-60">▼</span>
                        </button>
                    ))}
                </div>
                <button className="bg-[#238636] hover:bg-[#2ea043] text-white px-[12px] py-[5px] rounded-[6px] text-[14px] font-semibold flex items-center gap-2 ml-2 transition-colors">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z"></path></svg>
                    New
                </button>
            </div>
            <div className="flex flex-col">
                {filteredRepos.length > 0 ? (
                    filteredRepos.map((repo) => (
                        <div key={repo.id} className="py-[24px] border-b border-[#30363d] flex justify-between items-start group">
                            <div className="flex flex-col gap-1">
                                <div className="flex items-center gap-2">
                                    <a href={repo.html_url} target="_blank" rel="noreferrer" className="text-[#4493f8] text-[20px] font-semibold hover:underline">
                                        {repo.name}
                                    </a>
                                    <span className="text-[12px] px-[7px] py-[0px] border border-[#30363d] rounded-full text-[#9198a1] font-medium">
                                        {repo.visibility.charAt(0).toUpperCase() + repo.visibility.slice(1)}
                                    </span>
                                </div>
                                <div className="flex items-center gap-4 text-[12px] text-[#9198a1] mt-2">
                                    {repo.language && (
                                        <div className="flex items-center gap-1">
                                            <span className={`w-[12px] h-[12px] rounded-full ${langColors[repo.language] || "bg-gray-500"}`}></span>
                                            {repo.language}
                                        </div>
                                    )}
                                    <span>Updated on {formatUpdateDate(repo.updated_at)}</span>
                                </div>
                            </div>
                            <div className="flex items-center h-full pt-1">
                                <div className="flex bg-[#21262d] border border-[#30363d] rounded-[6px] overflow-hidden">
                                    <button className="px-[12px] py-[3px] text-[12px] font-medium hover:bg-[#30363d] border-r border-[#30363d] flex items-center gap-1 transition-colors">
                                        <svg height="16" viewBox="0 0 16 16" width="16" fill="#9198a1"><path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Zm0 2.445L6.615 5.5a.75.75 0 0 1-.564.41l-3.097.45 2.24 2.184a.75.75 0 0 1 .216.664l-.528 3.084 2.769-1.456a.75.75 0 0 1 .698 0l2.77 1.456-.53-3.084a.75.75 0 0 1 .216-.664l2.24-2.183-3.096-.45a.75.75 0 0 1-.564-.41L8 2.694Z"></path></svg>
                                        Star
                                    </button>
                                    <button className="px-[8px] py-[3px] hover:bg-[#30363d] transition-colors">
                                        <span className="text-[10px]">▼</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="py-20 text-center">
                        <h3 className="text-[20px] font-semibold">No results found</h3>
                        <p className="text-[#9198a1]">Try adjusting your search term.</p>
                    </div>
                )}
            </div>
        </div>
    );
}