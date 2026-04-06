import React, { useState, useRef, useEffect } from "react";

export default function Projects() {
    const [isSortOpen, setIsSortOpen] = useState(false);
    const dropdownRef = useRef(null);

    const sortOptions = [
        "Recently updated",
        "Newest",
        "Oldest",
        "Least recently updated",
        "Name"
    ];

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsSortOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className="w-full bg-[#0d1117] min-h-screen p-8 text-[#e6edf3] font-sans">
            <div className="max-w-[1200px] mx-auto">

                <div className="flex items-center gap-2 mb-4">
                    <div className="relative flex-1">
                        <span className="absolute inset-y-0 left-3 flex items-center text-[#9198a1]">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                                <path d="M10.68 11.74a6 6 0 1 1 1.06-1.06l3.91 3.91a.75.75 0 1 1-1.06 1.06l-3.91-3.91ZM11.5 7a4.5 4.5 0 1 0-9 0 4.5 4.5 0 0 0 9 0Z"></path>
                            </svg>
                        </span>
                        <input
                            type="text"
                            defaultValue="is:open sort:title-asc"
                            className="w-full bg-[#010409] border border-[#30363d] rounded-md py-[5px] pl-9 pr-8 text-[14px] text-[#e6edf3] outline-none focus:border-[#4493f8] focus:ring-1 focus:ring-[#4493f8]"
                        />
                        <button className="absolute inset-y-0 right-2 flex items-center text-[#9198a1] hover:text-[#e6edf3]">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                                <path d="M8 16A8 8 0 1 1 8 0a8 8 0 0 1 0 16ZM6.28 5.22a.75.75 0 0 0-1.06 1.06L6.94 8l-1.72 1.72a.75.75 0 1 0 1.06 1.06L8 9.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L9.06 8l1.72-1.72a.75.75 0 1 0-1.06-1.06L8 6.94 6.28 5.22Z"></path>
                            </svg>
                        </button>
                    </div>
                    <button className="bg-[#238636] hover:bg-[#2ea043] text-white px-3 py-[5px] rounded-md text-[14px] font-semibold transition-colors">
                        New project
                    </button>
                </div>

                <div className="border border-[#30363d] rounded-md bg-[#0d1117] overflow-visible">
                    <div className="bg-[#161b22] border-b border-[#30363d] px-4 py-3 flex justify-between items-center rounded-t-md">
                        <div className="flex gap-4 text-[14px]">
                            <button className="flex items-center gap-2 text-[#f0f6fc] font-semibold">
                                <span>Open</span>
                                <span className="bg-[#30363d] px-2 py-0.5 rounded-full text-[12px] text-[#9198a1]">1</span>
                            </button>
                            <button className="flex items-center gap-2 text-[#9198a1] hover:text-[#f0f6fc]">
                                <span>Closed</span>
                                <span className="bg-[#30363d] px-2 py-0.5 rounded-full text-[12px]">1</span>
                            </button>
                        </div>

                        <div className="relative" ref={dropdownRef}>
                            <button
                                onClick={() => setIsSortOpen(!isSortOpen)}
                                className="text-[#e6edf3] hover:text-[#4493f8] text-[14px] flex items-center gap-1 transition-colors font-medium"
                            >
                                Sort
                                <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
                                    <path d="m4.427 7.427 3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z"></path>
                                </svg>
                            </button>

                            {isSortOpen && (
                                <div className="absolute right-0 mt-2 w-[220px] bg-[#0d1117] border border-[#30363d] rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.5)] z-50 py-2">
                                    {sortOptions.map((option) => (
                                        <button
                                            key={option}
                                            onClick={() => setIsSortOpen(false)}
                                            className="w-full text-left px-4 py-2 text-[14px] text-[#e6edf3] hover:bg-[#1f242b] transition-colors"
                                        >
                                            {option}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="p-4 flex items-center justify-between group hover:bg-[#161b22] transition-colors cursor-pointer border-b border-[#30363d] last:border-0">
                        <div className="flex items-start gap-3">
                            <div className="mt-1 text-[#9198a1]">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                                    <path d="M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v12.5A1.75 1.75 0 0 1 14.25 16H1.75A1.75 1.75 0 0 1 0 14.25ZM6.5 6.5v8h7.75a.25.25 0 0 0 .25-.25V6.5Zm8-1.5V1.75a.25.25 0 0 0-.25-.25H6.5V5Zm-13 1.5v7.75c0 .138.112.25.25.25H5v-8ZM5 5V1.5H1.75a.25.25 0 0 0-.25.25V5Z"></path>
                                </svg>
                            </div>
                            <div className="flex flex-col min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                    <h4 className="text-[14px] font-semibold text-[#f0f6fc] hover:text-[#4493f8] truncate">@bekkhurramov's untitled project</h4>
                                    <span className="text-[12px] px-2 py-[1px] rounded-full border border-[#30363d] text-[#9198a1]">Private</span>
                                </div>
                                <span className="text-[12px] text-[#9198a1] mt-0.5">#2 updated 1 minute ago</span>
                            </div>
                        </div>
                        <button className="text-[#9198a1] hover:text-[#4493f8] opacity-0 group-hover:opacity-100 transition-all p-1">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                                <path d="M8 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM1.5 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm13 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}