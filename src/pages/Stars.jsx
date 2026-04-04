import React, { useEffect, useState } from "react";
import axious from "../api/Intersepter.js";

export default function Profile() {
    const [user, setUser] = useState(null);
    const [isOpenSort, setIsOpenSort] = useState(false);

    useEffect(() => {
        axious.get("").then((res) => setUser(res.data));
    }, []);

    if (!user) return <div className="p-[40px] text-white bg-[#0d1117] min-h-screen">Yuklanmoqda...</div>;

    return (
        <div className="bg-[#0d1117] min-h-screen p-[32px] font-sans text-[#e6edf3]">
            <div className="max-w-[1280px] mx-auto flex gap-[32px]">


                <div className="w-[296px]  h-[183px]">
                    <div className="relative mb-[16px]">
                        <img src={user.avatar_url} alt="Avatar" className="w-full rounded-full border border-[#30363d] shadow-sm"/>
                        <div className="absolute bottom-[16px] right-[8px] bg-[#0d1117] border border-[#30363d] rounded-full p-[6px] shadow-lg cursor-pointer hover:scale-110 transition-transform">
                            <svg height="18" viewBox="0 0 16 16" width="18" className="fill-[#9198a1]">
                                <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Zm7 3c1.35 0 2.22-.61 2.72-1.22l.14-.17a.75.75 0 1 1 1.14.98l-.14.17C11.53 11.89 10.15 13 8 13c-2.15 0-3.53-1.11-4.36-2.24l-.14-.17a.75.75 0 1 1 1.14-.98l.14.17C5.78 10.39 6.65 11 8 11ZM5 5a1 1 0 1 1 0 2 1 1 0 0 1 0-2Zm5 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z"></path>
                            </svg>
                        </div>
                    </div>
                    <h1 className="text-[24px] font-semibold leading-[1.25]">{user.name }</h1>
                    <h2 className="text-[20px] text-[#9198a1] font-light mb-[16px]">{user.login}</h2>
                    <p className="text-[16px] mb-[16px]">{user.bio || "No bio description"}</p>

                    <button className="w-full bg-[#21262d] hover:bg-[#30363d] border border-[#30363d] py-[5px] rounded-[6px] text-[14px] font-medium mb-[16px] transition-colors">
                        Edit profile
                    </button>

                    <div className="space-y-[4px] text-[14px]    pb-[16px] mb-[16px]">
                        {user.location && (
                            <div className="flex items-center gap-[8px]">
                                <svg className="fill-[#9198a1]" viewBox="0 0 16 16" width="16" height="16">
                                    <path d="m12.596 11.596-3.535 3.536a1.5 1.5 0 0 1-2.122 0l-3.535-3.536a6.5 6.5 0 1 1 9.192-9.193 6.5 6.5 0 0 1 0 9.193Zm-1.06-8.132v-.001a5 5 0 1 0-7.072 7.072L8 14.07l3.536-3.534a5 5 0 0 0 0-7.072ZM8 9a2 2 0 1 1-.001-3.999A2 2 0 0 1 8 9Z"></path>
                                </svg>
                                <span>{user.location}</span>
                            </div>
                        )}
                        <div className="flex items-center gap-[8px]">
                            <svg className="fill-[#9198a1]" viewBox="0 0 16 16" width="16" height="16">
                                <path d="M1.75 2h12.5c.966 0 1.75.784 1.75 1.75v8.5A1.75 1.75 0 0 1 14.25 14H1.75A1.75 1.75 0 0 1 0 12.25v-8.5C0 2.784.784 2 1.75 2ZM1.5 3.75v.781c0 .341.155.663.422.877l6.078 4.862l6.078-4.862a1.103 1.103 0 0 0 .422-.877v-.781a.25.25 0 0 0-.25-.25H1.75a.25.25 0 0 0-.25.25Zm13 2.181l-5.456 4.365a2.6 2.6 0 0 1-3.088 0L1.5 5.931v6.319c0 .138.112.25.25.25h12.5a.25.25 0 0 0 .25-.25Z"></path>
                            </svg>
                            <span className="hover:underline cursor-pointer">{user.email }</span>
                        </div>
                    </div>
                </div>
                <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-[16px] font-normal flex items-center gap-2">
                            Lists <span className="bg-[#30363d] px-2 py-0.5 rounded-full text-[12px]">0</span>
                        </h3>
                        <div className="flex gap-2">
                            <button className="bg-[#21262d] hover:bg-[#30363d] border border-[#30363d] px-3 py-1 rounded-md text-sm font-medium transition-colors">
                                Sort <span className="text-[10px] ml-1">▼</span>
                            </button>
                            <button className="bg-[#238636] hover:bg-[#2ea043] text-white px-3 py-1 rounded-md text-sm font-medium transition-colors">
                                Create list
                            </button>
                        </div>
                    </div>
                    <div className="border border-[#30363d] rounded-md p-10 flex flex-col items-center text-center mb-8">
                        <div className="text-[#9198a1] mb-4">
                            <svg
                                className="w-12 h-12 text-[#9198a1] opacity-50"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                            >
                                <path d="M12 .25a.75.75 0 0 1 .673.418l3.058 6.197 6.839.994a.75.75 0 0 1 .415 1.279l-4.948 4.823 1.168 6.811a.751.751 0 0 1-1.088.791L12 18.347l-6.117 3.216a.75.75 0 0 1-1.088-.79l1.168-6.812-4.948-4.823a.75.75 0 0 1 .416-1.28l6.838-.993L11.328.668A.75.75 0 0 1 12 .25Zm0 2.445L9.44 7.882a.75.75 0 0 1-.565.41l-5.725.832 4.143 4.038a.748.748 0 0 1 .215.664l-.978 5.702 5.121-2.692a.75.75 0 0 1 .698 0l5.12 2.692-.977-5.702a.748.748 0 0 1 .215-.664l4.143-4.038-5.725-.831a.75.75 0 0 1-.565-.41L12 2.694Z"></path>
                            </svg>
                        </div>
                        <h4 className="text-[20px] font-semibold mb-2">Create your first list</h4>
                        <p className="text-[#9198a1] text-sm max-w-[450px]">
                            Lists make it easier to organize and curate repositories that you have starred. <a href="#" className="text-[#4493f8] hover:underline">Create your first list.</a>
                        </p>
                    </div>


                    <h3 className="text-[16px] font-semibold mb-4">Stars</h3>
                    <div className="flex gap-2 mb-4">
                        <div className="flex-1 flex gap-2">
                            <input
                                type="text"
                                placeholder="Search stars"
                                className="bg-[#0d1117] border border-[#30363d] rounded-md px-3 py-1 text-sm w-full focus:border-[#4493f8] outline-none"
                            />
                            <button className="bg-[#21262d] border border-[#30363d] px-4 py-1 rounded-md text-sm font-medium hover:bg-[#30363d]">
                                Search
                            </button>
                        </div>
                        <div className="flex gap-2">
                            <button className="bg-[#21262d] border border-[#30363d] px-3 py-1 rounded-md text-sm font-medium hover:bg-[#30363d]">
                                Type: All <span className="text-[10px] ml-1">▼</span>
                            </button>
                            <button className="bg-[#21262d] border border-[#30363d] px-3 py-1 rounded-md text-sm font-medium hover:bg-[#30363d]">
                                Sort by: Recently starred <span className="text-[10px] ml-1">▼</span>
                            </button>
                        </div>
                    </div>
                    <div className="   flex flex-col items-center p-10 text-center">
                        <div className="text-[#9198a1] mb-4">
                            <svg
                                className="w-12 h-12 text-[#9198a1] opacity-50"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                            >
                                <path d="M12 .25a.75.75 0 0 1 .673.418l3.058 6.197 6.839.994a.75.75 0 0 1 .415 1.279l-4.948 4.823 1.168 6.811a.751.751 0 0 1-1.088.791L12 18.347l-6.117 3.216a.75.75 0 0 1-1.088-.79l1.168-6.812-4.948-4.823a.75.75 0 0 1 .416-1.28l6.838-.993L11.328.668A.75.75 0 0 1 12 .25Zm0 2.445L9.44 7.882a.75.75 0 0 1-.565.41l-5.725.832 4.143 4.038a.748.748 0 0 1 .215.664l-.978 5.702 5.121-2.692a.75.75 0 0 1 .698 0l5.12 2.692-.977-5.702a.748.748 0 0 1 .215-.664l4.143-4.038-5.725-.831a.75.75 0 0 1-.565-.41L12 2.694Z"></path>
                            </svg>
                        </div>
                        <h4 className="text-[20px] font-semibold mb-2">You don't have any starred repositories yet.</h4>
                        <p className="text-[#9198a1] text-sm">
                            As you <a href="#" className="text-[#4493f8] hover:underline">explore GitHub</a>, star repositories to save them for later and they'll show up here.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}