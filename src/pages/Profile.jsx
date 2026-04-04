import React, { useEffect, useState } from "react";
import axious from "../api/Intersepter.js";

export default function Profile() {
    const [user, setUser] = useState(null);
    const [repos, setRepos] = useState([]);

    useEffect(() => {
        axious.get("").then((res) => setUser(res.data));
        axious.get("/repos").then((res) => {
            setRepos(res.data.slice(0, 6));
        });
    }, []);

    if (!user) return <div className="p-[40px] text-white">Yuklanmoqda...</div>;

    return (
        <div className="bg-[#0d1117] min-h-screen p-[32px] font-sans text-[#e6edf3]">
            <div className="max-w-[1280px] mx-auto flex gap-[32px]">
                <div className="w-[296px] shrink-0">
                    <div className="relative mb-[16px]">
                        <img src={user.avatar_url} alt="Avatar" className="w-full rounded-full border border-[#30363d]"/>
                        <div className="absolute bottom-[16px] right-[8px] bg-[#0d1117] border border-[#30363d] rounded-full p-[6px] shadow-lg">
                            <svg height="18" viewBox="0 0 16 16" width="18" className="fill-[#9198a1]">
                                <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Zm7 3c1.35 0 2.22-.61 2.72-1.22l.14-.17a.75.75 0 1 1 1.14.98l-.14.17C11.53 11.89 10.15 13 8 13c-2.15 0-3.53-1.11-4.36-2.24l-.14-.17a.75.75 0 1 1 1.14-.98l.14.17C5.78 10.39 6.65 11 8 11ZM5 5a1 1 0 1 1 0 2 1 1 0 0 1 0-2Zm5 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z"></path>
                            </svg>
                        </div>
                    </div>
                    <h1 className="text-[24px] font-semibold leading-[1.25]">{user.name}</h1>
                    <h2 className="text-[20px] text-[#9198a1] font-light mb-[16px]">{user.login}</h2>
                    <p className="text-[16px] mb-[16px]">{user.bio}</p>
                    <button className="w-full bg-[#21262d] border border-[#30363d] py-[5px] rounded-[6px] text-[14px] font-medium mb-[16px]">
                        Edit profile
                    </button>
                    <div className="space-y-[4px] text-[14px]  pb-[16px] mb-[16px]">
                        <div className="flex items-center gap-[8px]">
                            <svg className="fill-[#9198a1]" viewBox="0 0 16 16" width="16" height="16">
                                <path d="m12.596 11.596-3.535 3.536a1.5 1.5 0 0 1-2.122 0l-3.535-3.536a6.5 6.5 0 1 1 9.192-9.193 6.5 6.5 0 0 1 0 9.193Zm-1.06-8.132v-.001a5 5 0 1 0-7.072 7.072L8 14.07l3.536-3.534a5 5 0 0 0 0-7.072ZM8 9a2 2 0 1 1-.001-3.999A2 2 0 0 1 8 9Z"></path>
                            </svg>
                            <span>{user.location}</span>
                        </div>
                        <div className="flex items-center gap-[8px]">
                            <svg className="fill-[#9198a1]" viewBox="0 0 16 16" width="16" height="16">
                                <path d="M1.75 2h12.5c.966 0 1.75.784 1.75 1.75v8.5A1.75 1.75 0 0 1 14.25 14H1.75A1.75 1.75 0 0 1 0 12.25v-8.5C0 2.784.784 2 1.75 2ZM1.5 3.75v.781c0 .341.155.663.422.877l6.078 4.862l6.078-4.862a1.103 1.103 0 0 0 .422-.877v-.781a.25.25 0 0 0-.25-.25H1.75a.25.25 0 0 0-.25.25Zm13 2.181l-5.456 4.365a2.6 2.6 0 0 1-3.088 0L1.5 5.931v6.319c0 .138.112.25.25.25h12.5a.25.25 0 0 0 .25-.25Z"></path>
                            </svg>
                           <span>{user.email}</span>
                        </div>
                    </div>


                </div>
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
                                    <div className="flex items-center gap-[6px]">
                                        <span className={`w-[12px] h-[12px] rounded-full ${
                                            repo.language === 'HTML' ? 'bg-[#e34c26]' :
                                                repo.language === 'CSS' ? 'bg-[#563d7c]' :
                                                    repo.language === 'JavaScript' ? 'bg-[#f1e05a]' : 'bg-[#8b949e]'
                                        }`}></span>
                                        {repo.language}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}