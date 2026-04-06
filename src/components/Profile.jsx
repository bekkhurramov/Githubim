import React, { useEffect, useState } from "react";
import axios from "../api/Intersepter.js";

export default function Profile() {
    const [user, setUser] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({ name: "", bio: "" });

    useEffect(() => {
        axios.get("/user")
            .then(res => {
                setUser(res.data);
                setFormData({
                    name: res.data.name || "",
                    bio: res.data.bio || ""
                });
            })
            .catch(err => console.error(err));
    }, []);

    const handleSave = async () => {
        try {
            const res = await axios.patch("/user", {
                name: formData.name,
                bio: formData.bio
            });
            setUser(res.data);
            setIsEditing(false);
        } catch (err) {
            console.error(err);
        }
    };

    if (!user) return null;

    return (
        <div className="w-[296px] text-[#e6edf3] font-sans select-none">
            <div className="relative mb-4 group/avatar">
                <div className="relative">
                    <img
                        src={user.avatar_url}
                        alt="Avatar"
                        className="w-full rounded-full border border-[#30363d] z-0"
                    />

                    <div className="absolute bottom-[12%] right-0 translate-x-[35%] z-10">
                        <div className="group flex items-center bg-[#0d1117] border border-[#30363d] rounded-full p-[7px] cursor-pointer hover:border-[#4493f8] transition-all duration-300 w-[38px] hover:w-max min-w-[38px] shadow-2xl overflow-hidden">
                            <svg className="text-[#9198a1] group-hover:text-[#4493f8] shrink-0" height="18" viewBox="0 0 16 16" width="18" fill="currentColor">
                                <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Zm3.82 1.636a.75.75 0 0 1 1.038.175l.007.009c.103.118.22.222.35.31.264.178.683.37 1.285.37.602 0 1.02-.192 1.285-.371.13-.088.247-.192.35-.31l.007-.008a.75.75 0 0 1 1.222.87l-.022-.015c.02.013.021.015.021.015v.001l-.001.002-.002.003-.005.007-.014.019a2.066 2.066 0 0 1-.184.213c-.16.166-.338.316-.53.445-.63.418-1.37.638-2.127.629-.946 0-1.652-.308-2.126-.63a3.331 3.331 0 0 1-.715-.657l-.014-.02-.005-.006-.002-.003v-.002h-.001l.613-.432-.614.43a.75.75 0 0 1 .183-1.044ZM12 7a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM5 8a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm5.25 2.25.592.416a97.71 97.71 0 0 0-.592-.416Z"></path>
                            </svg>
                            <span className="max-w-0 group-hover:max-w-[100px] group-hover:ml-[8px] text-[12px] font-medium text-[#e6edf3] transition-all duration-300 opacity-0 group-hover:opacity-100 whitespace-nowrap">
                                Set status
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mb-4">
                {!isEditing ? (
                    <>
                        <h1 className="text-[24px] font-semibold leading-tight">{user.name || user.login}</h1>
                        <h2 className="text-[20px] text-[#9198a1] font-light leading-tight">{user.login}</h2>
                    </>
                ) : (
                    <div className="flex flex-col gap-1.5 mb-2">
                        <label className="text-[12px] font-semibold text-[#9198a1]">Name</label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            className="w-full bg-[#0d1117] border border-[#30363d] rounded-[6px] px-3 py-1 outline-none focus:border-[#4493f8] focus:ring-1 focus:ring-[#4493f8] text-[14px]"
                        />
                    </div>
                )}
            </div>

            <div className="mb-4">
                {!isEditing ? (
                    <>
                        <p className="text-[16px] mb-3 text-[#e6edf3] leading-normal">{user.bio || "nma gapgg"}</p>
                        <button
                            onClick={() => setIsEditing(true)}
                            className="w-full bg-[#21262d] border border-[#30363d] py-[5px] rounded-[6px] text-[14px] font-medium hover:bg-[#30363d] transition-colors"
                        >
                            Edit profile
                        </button>
                    </>
                ) : (
                    <div className="flex flex-col gap-2">
                        <label className="text-[12px] font-semibold text-[#9198a1]">Bio</label>
                        <textarea
                            value={formData.bio}
                            onChange={(e) => setFormData({...formData, bio: e.target.value})}
                            className="w-full bg-[#0d1117] border border-[#30363d] rounded-[6px] px-3 py-2 outline-none focus:border-[#4493f8] min-h-[80px] text-[14px] resize-none"
                        />
                        <div className="flex gap-2 mt-1">
                            <button onClick={handleSave} className="bg-[#238636] hover:bg-[#2ea043] text-white px-4 py-1.5 rounded-[6px] font-semibold text-[13px]">Save</button>
                            <button onClick={() => setIsEditing(false)} className="bg-[#21262d] border border-[#30363d] hover:bg-[#30363d] px-4 py-1.5 rounded-[6px] text-[13px]">Cancel</button>
                        </div>
                    </div>
                )}
            </div>

            <div className="flex items-center gap-1 text-[14px] text-[#9198a1] mb-4">
                <svg className="shrink-0" height="16" viewBox="0 0 16 16" width="16" fill="currentColor">
                    <path d="M2 5.5a3.5 3.5 0 1 1 5.898 2.549 5.508 5.508 0 0 1 3.034 4.084.75.75 0 1 1-1.482.235 4.001 4.001 0 0 0-7.9 0 .75.75 0 0 1-1.482-.235 5.508 5.508 0 0 1 3.034-4.084A3.489 3.489 0 0 1 2 5.5ZM5.5 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM12.5 8a.75.75 0 0 1 .75-.75H15a.75.75 0 0 1 0 1.5h-1.75V10h1.5a.75.75 0 0 1 0 1.5h-1.5v1.25a.75.75 0 0 1-1.5 0V8Z"></path>
                </svg>
                <span className="font-semibold text-[#e6edf3] ml-1">{user.followers || 0}</span>
                <span className="hover:text-[#4493f8] cursor-pointer">followers</span>
                <span className="mx-0.5">·</span>
                <span className="font-semibold text-[#e6edf3]">{user.following || 0}</span>
                <span className="hover:text-[#4493f8] cursor-pointer">following</span>
            </div>

            <div className="flex flex-col gap-1.5 text-[14px]">
                {user.location && (
                    <div className="flex items-center gap-2">
                        <svg className="text-[#9198a1] shrink-0" viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
                            <path d="m12.596 11.596-3.535 3.536a1.5 1.5 0 0 1-2.122 0l-3.535-3.536a6.5 6.5 0 1 1 9.192-9.193 6.5 6.5 0 0 1 0 9.193Zm-1.06-8.132v-.001a5 5 0 1 0-7.072 7.072L8 14.07l3.536-3.534a5 5 0 0 0 0-7.072ZM8 9a2 2 0 1 1-.001-3.999A2 2 0 0 1 8 9Z"></path>
                        </svg>
                        <span className="truncate">{user.location}</span>
                    </div>
                )}
                {user.email && (
                    <div className="flex items-center gap-2">
                        <svg className="text-[#9198a1] shrink-0" viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
                            <path d="M1.75 2h12.5c.966 0 1.75.784 1.75 1.75v8.5A1.75 1.75 0 0 1 14.25 14H1.75A1.75 1.75 0 0 1 0 12.25v-8.5C0 2.784.784 2 1.75 2ZM1.5 3.75v.781c0 .341.155.663.422.877l6.078 4.862l6.078-4.862a1.103 1.103 0 0 0 .422-.877v-.781a.25.25 0 0 0-.25-.25H1.75a.25.25 0 0 0-.25.25Zm13 2.181l-5.456 4.365a2.6 2.6 0 0 1-3.088 0L1.5 5.931v6.319c0 .138.112.25.25.25h12.5a.25.25 0 0 0 .25-.25Z"></path>
                        </svg>
                        <a href={`mailto:${user.email}`} className="text-[#e6edf3] hover:text-[#4493f8] hover:underline truncate transition-colors">
                            {user.email}
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
}