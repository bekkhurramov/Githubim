import React, { useEffect, useState } from "react";
import axious from "../api/Intersepter.js";
import ReactPaginate from "react-paginate";

export default function Repositories() {
    const [user, setUser] = useState(null);
    const [repos, setRepos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [itemOffset, setItemOffset] = useState(0);
    const itemsPerPage = 6;

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [userRes, reposRes] = await Promise.all([
                    axious.get(""),
                    axious.get("/repos")
                ]);

                setUser(userRes.data);

                if (Array.isArray(reposRes.data)) {
                    setRepos(reposRes.data);
                }
            } catch (err) {
                console.error("Xatolik yuz berdi:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const endOffset = itemOffset + itemsPerPage;
    const currentItems = Array.isArray(repos) ? repos.slice(itemOffset, endOffset) : [];
    const pageCount = Math.ceil((repos?.length || 0) / itemsPerPage);

    const handlePageClick = (event) => {
        const newOffset = (event.selected * itemsPerPage) % (repos?.length || 1);
        setItemOffset(newOffset);
    };

    if (loading) return <div className="p-10 text-white bg-[#0d1117] min-h-screen">Yuklanmoqda...</div>;
    if (!user) return <div className="p-10 text-white bg-[#0d1117] min-h-screen">User topilmadi</div>;

    return (
        <div className="bg-[#0d1117] min-h-screen p-[32px] font-sans text-[#e6edf3]">
            <div className="max-w-[1280px] mx-auto flex gap-[32px]">

                <div className="w-[296px] shrink-0">
                    <img src={user.avatar_url} alt="Avatar" className="w-[296px] h-[296px] rounded-full border border-[#30363d] mb-4"/>
                    <h1 className="text-[24px] font-semibold">{user.name}</h1>
                    <h2 className="text-[20px] text-[#9198a1] font-light mb-4">{user.login}</h2>
                    <p className="text-[16px] mb-4">{user.bio}</p>
                    <button className="w-full bg-[#21262d] border border-[#30363d] py-1.5 rounded-md hover:bg-[#30363d] transition-colors">
                        Edit profile
                    </button>
                </div>

                <div className="flex-1">
                    <div className="flex flex-col">
                        {currentItems.map((repo) => (
                            <div key={repo.id} className="py-[24px] border-b border-[#30363d] flex justify-between items-start">
                                <div>
                                    <a href={repo.html_url} target="_blank" rel="noreferrer" className="text-[#4493f8] text-[20px] font-semibold hover:underline">
                                        {repo.name}
                                    </a>
                                    <div className="flex items-center gap-4 text-[12px] text-[#9198a1] mt-2">
                                        {repo.language && <span>● {repo.language}</span>}
                                        <span>Updated on {repo.updated_at?.slice(0, 10)}</span>
                                    </div>
                                </div>
                                <button className="bg-[#21262d] border border-[#30363d] px-3 py-1 rounded-md text-xs hover:bg-[#30363d]">Star</button>
                            </div>
                        ))}
                    </div>

                    {pageCount > 1 && (
                        <div className="mt-10 flex justify-center pb-10">
                            <ReactPaginate
                                breakLabel="..."
                                nextLabel="Next >"
                                onPageChange={handlePageClick}
                                pageRangeDisplayed={3}
                                pageCount={pageCount}
                                previousLabel="< Previous"
                                className="flex items-center gap-2 text-sm text-[#4493f8]"
                                pageLinkClassName="px-3 py-1 border border-transparent rounded-md hover:border-[#30363d]"
                                activeClassName="bg-[#1f6feb] text-white rounded-md"
                                previousClassName="hover:underline"
                                nextClassName="hover:underline"
                            />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}