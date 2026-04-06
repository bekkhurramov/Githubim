import React, { useEffect, useState } from "react";
import axious from "../api/Intersepter.js";

export default function Profile() {
    const [user, setUser] = useState(null);
    const [isOpenSort, setIsOpenSort] = useState(false);

    useEffect(() => {
        axious.get("/user").then((res) => setUser(res.data));
    }, []);

    if (!user) return <div className="p-[40px] text-white bg-[#0d1117] min-h-screen">Yuklanmoqda...</div>;

    return (
        <div className="bg-[#0d1117] min-h-screen p-[32px] font-sans text-[#e6edf3]">
            <div className="max-w-[1280px] mx-auto flex gap-[32px]">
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
                            <svg className="w-6 h-6 text-[#9198a1] opacity-50" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 .25a.75.75 0 0 1 .673.418l3.058 6.197 6.839.994a.75.75 0 0 1 .415 1.279l-4.948 4.823 1.168 6.811a.751.751 0 0 1-1.088.791L12 18.347l-6.117 3.216a.75.75 0 0 1-1.088-.79l1.168-6.812-4.948-4.823a.75.75 0 0 1 .416-1.28l6.838-.993L11.328.668A.75.75 0 0 1 12 .25Zm0 2.445L9.44 7.882a.75.75 0 0 1-.565.41l-5.725.832 4.143 4.038a.748.748 0 0 1 .215.664l-.978 5.702 5.121-2.692a.75.75 0 0 1 .698 0l5.12 2.692-.977-5.702a.748.748 0 0 1 .215-.664l4.143-4.038-5.725-.831a.75.75 0 0 1-.565-.41L12 2.694Z"></path>
                            </svg>
                        </div>
                        <h4 className="text-[20px] font-semibold mb-2">Create your first list</h4>
                        <p className="text-[#9198a1] text-sm max-w-[500px]">
                            Lists make it easier to organize and curate repositories that you have starred. <a href="#" className="text-[#4493f8] hover:underline">Create your first list.</a>
                        </p>
                    </div>
                    <h3 className="text-[16px] font-semibold mb-4">Stars</h3>
                    <div className="flex gap-2 mb-4">
                        <div className="flex-1 flex gap-2">
                            <input type="text" placeholder="Search stars" className="bg-[#0d1117] border border-[#30363d] rounded-md px-3 py-1 text-sm w-full focus:border-[#4493f8] outline-none" />
                            <button className="bg-[#21262d] border border-[#30363d] px-4 py-1 rounded-md text-sm font-medium hover:bg-[#30363d]">Search</button>
                        </div>
                        <div className="flex gap-2">
                            <button className="bg-[#21262d] border border-[#30363d] px-3 py-1 rounded-md text-sm font-medium hover:bg-[#30363d]">Type: All <span className="text-[10px] ml-1">▼</span></button>
                            <button className="bg-[#21262d] border border-[#30363d] px-3 py-1 rounded-md text-sm font-medium hover:bg-[#30363d]">Sort by: Recently starred <span className="text-[10px] ml-1">▼</span></button>
                        </div>
                    </div>
                    <div className="flex flex-col items-center p-10 text-center">
                        <div className="text-[#9198a1] mb-4">
                            <svg className="w-6 h-6 text-[#9198a1] opacity-50" viewBox="0 0 24 24" fill="currentColor">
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