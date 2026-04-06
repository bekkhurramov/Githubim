import React, { useEffect, useState } from "react";
import axious from "../api/Intersepter.js";

export default function Profile() {
    const [user, setUser] = useState(null);
    const [repos, setRepos] = useState([]);

    useEffect(() => {
        axious.get("/user").then((res) => setUser(res.data));
        axious.get("/user/repos").then((res) => {
            setRepos(res.data.slice(0, 6));
        });
    }, []);

    if (!user) return <div className=" text-white">Yuklanmoqda...</div>;

    return (
        <div className="bg-[#0d1117] min-h-screen  font-sans text-[#e6edf3]">
            <div className="max-w-[1280px] mx-auto flex gap-[32px]">
                <div className="flex-1">
                    <div className="flex justify-between items-center mb-[16px]">
                        <h3 className="text-[16px]">Popular repositories</h3>
                        <span className="text-[12px] text-[#4493f8] cursor-pointer hover:underline">Customize your pins</span>
                    </div>
                    <div className="grid grid-cols-2 gap-[16px]">
                        {repos.map((repo) => (
                            <div key={repo.id} className="border border-[#30363d] rounded-[6px] p-[16px] flex flex-col justify-between">
                                <div>
                                    <div className="flex justify-between items-start mb-[8px]">
                                        <a href={repo.html_url} target="_blank" rel="noreferrer" className="text-[#4493f8] font-semibold hover:underline">
                                            {repo.name}
                                        </a>
                                        <span className="text-[12px] px-[8px] py-[2px] border border-[#30363d] rounded-full text-[#9198a1]">
                                            Public
                                        </span>
                                    </div>
                                    <p className="text-[12px] text-[#9198a1] mb-[16px]">
                                        {repo.description}
                                    </p>
                                </div>
                                <div className="flex items-center gap-[16px] text-[12px] text-[#9198a1]">
                                    {repo.language && (
                                        <div className="flex items-center gap-[6px]">
            <span className={`w-[12px] h-[12px] rounded-full ${
                repo.language === 'HTML' ? 'bg-[#e34c26]' :
                    repo.language === 'CSS' ? 'bg-[#563d7c]' :
                        repo.language === 'JavaScript' ? 'bg-[#f1e05a]' : 'bg-[#8b949e]'
            }`}></span>
                                            {repo.language}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}