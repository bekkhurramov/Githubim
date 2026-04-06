import { useState, useEffect, useRef } from 'react';
import axious from '../api/Intersepter.js';
import ProfileDropdown from './ProfileDropdown.jsx';

export default function Header({ toggle, sidebarOpen }) {
    const [user, setUser] = useState(null);
    const [repos, setRepos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [openDropdown, setOpenDropdown] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [isSearchActive, setIsSearchActive] = useState(false);

    const dropdownRef = useRef(null);
    const searchRef = useRef(null);

    useEffect(() => {
        const getInfo = async () => {
            try {
                const userRes = await axious.get('/user');
                const reposRes = await axious.get('/user/repos');
                setUser(userRes.data);
                setRepos(reposRes.data);
            } catch (err) {
                console.error("Xato:", err);
            } finally {
                setLoading(false);
            }
        };
        getInfo();
    }, []);


    useEffect(() => {
        function handleClickOutside(e) {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setOpenDropdown(null);
            }
            if (searchRef.current && !searchRef.current.contains(e.target)) {
                setIsSearchActive(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);


    function filterMyRepos() {
        if (searchTerm === "") return [];

        return repos.filter((repo) => {
            const repoName = repo.name.toLowerCase();
            const myInput = searchTerm.toLowerCase();
            return repoName.includes(myInput);
        });
    }

    const filteredList = filterMyRepos();


    const toggleDropdown = (name) => setOpenDropdown(prev => prev === name ? null : name);
    const startSearch = () => setIsSearchActive(true);
    const stopSearch = () => {
        setIsSearchActive(false);
        setSearchTerm("");
    };


    function DropdownMenu({ children }) {
        return (
            <div className="absolute top-[38px] left-0 z-50 bg-black border border-[#30363d] rounded-[12px] shadow-2xl py-[8px] min-w-[200px]">
                {children}
            </div>
        );
    }

    function DropdownItem({ label, divider, icon, bek }) {
        return (
            <>
                {divider && <div className="border-t border-[#30363d] my-[4px]" />}
                <button className="w-full text-left px-[16px] py-[6px] text-[14px] text-[#e6edf3] hover:bg-[#30363d] flex items-center gap-[12px]">
                    {icon && <span className="text-[#9198a1]">{icon}</span>}
                    <span className="flex-1">{label}</span>
                    {bek && <div className="text-end text-[#9198a1] text-[16px] ml-[15px]"> {bek}</div>}
                </button>
            </>
        );
    }

    return (
        <>
            <header className="bg-[#000000] text-white pt-[15px] pl-[15px] pb-[5px] border-b border-[#30363d] relative">
                <div className="flex items-center justify-between w-full px-[16px]" ref={dropdownRef}>


                    <div className="flex items-center gap-[10px] shrink-0">
                        <button onClick={toggle} className="border border-[#3d444d] p-[7px] rounded-[6px] hover:bg-[#30363d]">
                            <svg viewBox="0 0 16 16" width="16" height="16" fill="#9198a1"><path d="M1 2.75A.75.75 0 0 1 1.75 2h12.5a.75.75 0 0 1 0 1.5H1.75A.75.75 0 0 1 1 2.75Zm0 5A.75.75 0 0 1 1.75 7h12.5a.75.75 0 0 1 0 1.5H1.75A.75.75 0 0 1 1 7.75ZM1.75 12h12.5a.75.75 0 0 1 0 1.5H1.75a.75.75 0 0 1 0-1.5Z" /></svg>
                        </button>
                        <svg viewBox="0 0 24 24" width="32" height="32" fill="white"><path d="M10.226 17.284c-2.965-.36-5.054-2.493-5.054-5.256 0-1.123.404-2.336 1.078-3.144-.292-.741-.247-2.314.09-2.965.898-.112 2.111.36 2.83 1.01.853-.269 1.752-.404 2.853-.404 1.1 0 1.999.135 2.807.382.696-.629 1.932-1.1 2.83-.988.315.606.36 2.179.067 2.942.72.854 1.101 2 1.101 3.167 0 2.763-2.089 4.852-5.098 5.234.763.494 1.28 1.572 1.28 2.807v2.336c0 .674.561 1.056 1.235.786 4.066-1.55 7.255-5.615 7.255-10.646C23.5 6.188 18.334 1 11.978 1 5.62 1 .5 6.188.5 12.545c0 4.986 3.167 9.12 7.435 10.669.606.225 1.19-.18 1.19-.786V20.63a2.9 2.9 0 0 1-1.078.224c-1.483 0-2.359-.808-2.987-2.313-.247-.607-.517-.966-1.034-1.033-.27-.023-.359-.135-.359-.27 0-.27.45-.471.898-.471.652 0 1.213.404 1.797 1.235.45.651.921.943 1.483.943.561 0 .92-.202 1.437-.719.382-.381.674-.718.944-.943" /></svg>
                        {loading ? <span className="text-[14px]">Yuklanmoqda...</span> : <button className="text-[14px] font-semibold bg-[#010409] py-[4px] px-[8px] rounded-[6px]">{user?.login}</button>}
                    </div>


                    <div className="relative flex-1 flex justify-end px-2 p-2" ref={searchRef}>
                        {!isSearchActive ? (
                            <div onClick={startSearch} className="flex items-center p-[5px] pr-[13px]  bg-[#010409] border border-[#3d444d] w-[190px] gap-[8px] hover:bg-[#161b22] px-[12px] rounded-[6px] cursor-text">
                                <svg height="16" viewBox="0 0 16 16" width="16" fill="#9198a1"><path d="M10.68 11.74a6 6 0 0 1-7.922-8.982 6 6 0 0 1 8.982 7.922l3.04 3.04a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215ZM11.5 7a4.499 4.499 0 1 0-8.997 0A4.499 4.499 0 0 0 11.5 7Z" /></svg>
                                <span className="text-[14px] text-[#9198a1]">Type <span className="border border-[#3d444d] px-[4px] rounded-[3px] text-[11px]">/</span > to search</span>
                            </div>
                        ) : (
                            <div className="absolute top-[-20px]  right-[16px] mr-[-20px] w-[1030px] bg-[#0d1117] border border-[#1f6feb] rounded-[10px] shadow-2xl z-[1000] flex flex-col ring-1 ring-[#1f6feb]">
                                <div className="flex items-center p-[12px] gap-[12px] border-b border-[#30363d]">
                                    <svg height="16" viewBox="0 0 16 16" width="16" fill="white"><path d="M10.68 11.74a6 6 0 0 1-7.922-8.982 6 6 0 0 1 8.982 7.922l3.04 3.04a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215ZM11.5 7a4.499 4.499 0 1 0-8.997 0A4.499 4.499 0 0 0 11.5 7Z" /></svg>
                                    <div className="flex items-center bg-[#1f6feb26] border border-[#388bfd66] px-[8px] py-[2px] rounded-[6px] shrink-0">
                                        <span className="text-[14px] text-[#e6edf3]">owner:<span className="text-[#4493f8] ml-[4px]">{user?.login}</span></span>
                                    </div>
                                    <input
                                        autoFocus
                                        className="bg-transparent border-none outline-none text-[#e6edf3] text-[14px] flex-1"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                    <button onClick={stopSearch} className="text-[#9198a1] hover:text-white p-[4px]">
                                        <svg height="16" viewBox="0 0 16 16" width="16" fill="currentColor"><path d="M3.72 3.72a.75.75 0 0 1 1.06 0L8 6.94l3.22-3.22a.75.75 0 1 1 1.06 1.06L9.06 8l3.22 3.22a.75.75 0 1 1-1.06 1.06L8 9.06l-3.22 3.22a.75.75 0 0 1-1.06-1.06L6.94 8 3.72 4.78a.75.75 0 0 1 0-1.06Z" /></svg>
                                    </button>
                                </div>
                                <div className="flex flex-col py-[8px] max-h-[480px] overflow-y-auto">
                                    <div className="px-[16px] py-[8px] hover:bg-[#161b22] cursor-pointer flex items-center justify-between">
                                        <div className="flex items-center gap-[12px]">
                                            <svg height="16" viewBox="0 0 16 16" width="16" fill="#9198a1"><path d="M10.68 11.74a6 6 0 0 1-7.922-8.982 6 6 0 0 1 8.982 7.922l3.04 3.04a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215ZM11.5 7a4.499 4.499 0 1 0-8.997 0A4.499 4.499 0 0 0 11.5 7Z" /></svg>
                                            <span className="text-[14px] text-[#e6edf3]">owner:<span className="text-[#4493f8]">{user?.login}</span> <span className="text-[#9198a1]">{searchTerm}</span></span>
                                        </div>
                                        <span className="text-[12px] text-[#9198a1]">Search in this owner</span>
                                    </div>
                                    {filteredList.map(repo => (
                                        <div key={repo.id} className="px-[16px] py-[8px] hover:bg-[#161b22] cursor-pointer flex items-center gap-[12px]">
                                            <svg className="text-[#9198a1]" height="16" viewBox="0 0 16 16" width="16" fill="currentColor"><path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z"></path></svg>
                                            <span className="text-[14px] text-[#e6edf3]">{repo.name}</span>
                                        </div>
                                    ))}
                                    <div className="mt-[8px] pt-[8px] border-t border-[#30363d]">
                                        <p className="px-[16px] text-[12px] text-[#9198a1] font-semibold mb-[4px] uppercase tracking-wide">Copilot</p>
                                        <div className="px-[16px] py-[10px] hover:bg-[#161b22] cursor-pointer flex items-center justify-between">
                                            <div className="flex items-center gap-[12px]">
                                                <svg height="16" viewBox="0 0 16 16" width="16" fill="#9198a1"><path d="M7.998 15.035c-4.562 0-7.873-2.914-7.998-3.749V9.338c.085-.628.677-1.686 1.588-2.065.013-.07.024-.143.036-.218.029-.183.06-.384.126-.612-.201-.508-.254-1.084-.254-1.656 0-.87.128-1.769.693-2.484.579-.733 1.494-1.124 2.724-1.261 1.206-.134 2.262.034 2.944.765.05.053.096.108.139.165.044-.057.094-.112.143-.165.682-.731 1.738-.899 2.944-.765 1.23.137 2.145.528 2.724 1.261.566.715.693 1.614.693 2.484 0 .572-.053 1.148-.254 1.656.066.228.098.429.126.612.012.076.024.148.037.218.924.385 1.522 1.471 1.591 2.095v1.872c0 .766-3.351 3.795-8.002 3.795Zm0-1.485c2.28 0 4.584-1.11 5.002-1.433V7.862l-.023-.116c-.49.21-1.075.291-1.727.291-1.146 0-2.059-.327-2.71-.991A3.222 3.222 0 0 1 8 6.303a3.24 3.24 0 0 1-.544.743c-.65.664-1.563.991-2.71.991-.652 0-1.236-.081-1.727-.291l-.023.116v4.255c.419.323 2.722 1.433 5.002 1.433ZM6.762 2.83c-.193-.206-.637-.413-1.682-.297-1.019.113-1.479.404-1.713.7-.247.312-.369.789-.369 1.554 0 .793.129 1.171.308 1.371.162.181.519.379 1.442.379.853 0 1.339-.235 1.638-.54.315-.322.527-.827.617-1.553.117-.935-.037-1.395-.241-1.614Zm4.155-.297c-1.044-.116-1.488.091-1.681.297-.204.219-.359.679-.242 1.614.091.726.303 1.231.618 1.553.299.305.784.54 1.638.54.922 0 1.28-.198 1.442-.379.179-.2.308-.578.308-1.371 0-.765-.123-1.242-.37-1.554-.233-.296-.693-.587-1.713-.7Z"></path></svg>
                                                <span className="text-[14px] text-[#e6edf3] font-medium">Chat with Copilot</span>
                                            </div>
                                            <span className="text-[12px] text-[#9198a1]">Start a new Copilot thread</span>
                                        </div>
                                    </div>
                                    <div className="mt-auto border-t border-[#30363d] px-[16px] py-[12px] flex items-center justify-between">
                                        <span className="text-[12px] text-[#4493f8] cursor-pointer hover:underline font-medium">Search syntax tips</span>
                                        <span className="text-[12px] text-[#9198a1] cursor-pointer hover:text-white">Give feedback</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="flex items-center gap-[8px] text-[#9198a1] shrink-0">
                        <div className="relative">
                            <div className="flex items-center bg-black border border-[#3d444d] rounded-[6px] hover:bg-[#30363d]">
                                <button className="py-1 px-[8px] border-r border-[#3d444d]">
                                    <svg className="octicon octicon-copilot" viewBox="0 0 16 16" width="18" height="18" fill="gray" style={{ display: "inline-block", verticalAlign: "text-bottom" }}><path d="M7.998 15.035c-4.562 0-7.873-2.914-7.998-3.749V9.338c.085-.628.677-1.686 1.588-2.065.013-.07.024-.143.036-.218.029-.183.06-.384.126-.612-.201-.508-.254-1.084-.254-1.656 0-.87.128-1.769.693-2.484.579-.733 1.494-1.124 2.724-1.261 1.206-.134 2.262.034 2.944.765.05.053.096.108.139.165.044-.057.094-.112.143-.165.682-.731 1.738-.899 2.944-.765 1.23.137 2.145.528 2.724 1.261.566.715.693 1.614.693 2.484 0 .572-.053 1.148-.254 1.656.066.228.098.429.126.612.012.076.024.148.037.218.924.385 1.522 1.471 1.591 2.095v1.872c0 .766-3.351 3.795-8.002 3.795Zm0-1.485c2.28 0 4.584-1.11 5.002-1.433V7.862l-.023-.116c-.49.21-1.075.291-1.727.291-1.146 0-2.059-.327-2.71-.991A3.222 3.222 0 0 1 8 6.303a3.24 3.24 0 0 1-.544.743c-.65.664-1.563.991-2.71.991-.652 0-1.236-.081-1.727-.291l-.023.116v4.255c.419.323 2.722 1.433 5.002 1.433ZM6.762 2.83c-.193-.206-.637-.413-1.682-.297-1.019.113-1.479.404-1.713.7-.247.312-.369.789-.369 1.554 0 .793.129 1.171.308 1.371.162.181.519.379 1.442.379.853 0 1.339-.235 1.638-.54.315-.322.527-.827.617-1.553.117-.935-.037-1.395-.241-1.614Zm4.155-.297c-1.044-.116-1.488.091-1.681.297-.204.219-.359.679-.242 1.614.091.726.303 1.231.618 1.553.299.305.784.54 1.638.54.922 0 1.28-.198 1.442-.379.179-.2.308-.578.308-1.371 0-.765-.123-1.242-.37-1.554-.233-.296-.693-.587-1.713-.7Z"></path><path d="M6.25 9.037a.75.75 0 0 1 .75.75v1.501a.75.75 0 0 1-1.5 0V9.787a.75.75 0 0 1 .75-.75Zm4.25.75v1.501a.75.75 0 0 1-1.5 0V9.787a.75.75 0 0 1 1.5 0Z"></path></svg>
                                </button>
                                <button onClick={() => toggleDropdown('copilot')} className="px-[2px]">
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="m4.427 7.427 3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" /></svg>
                                </button>
                            </div>
                            {openDropdown === 'copilot' && (
                                <DropdownMenu>
                                    <p className="px-[16px] py-[4px] text-[12px] text-[#9198a1] font-semibold">New conversation in</p>
                                    <DropdownItem label="Assistive" icon={<svg viewBox="0 0 16 16" width="18" height="18" fill="gray"><path d="M1 2.75C1 1.784 1.784 1 2.75 1h10.5c.966 0 1.75.784 1.75 1.75v7.5A1.75 1.75 0 0 1 13.25 12H9.06l-2.573 2.573A1.458 1.458 0 0 1 4 13.543V12H2.75A1.75 1.75 0 0 1 1 10.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h2a.75.75 0 0 1 .75.75v2.19l2.72-2.72a.749.749 0 0 1 .53-.22h4.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z"></path></svg>} />
                                    <DropdownItem label="Spaces" icon={<svg width="18" height="18" fill="none" viewBox="0 0 16 16"><path d="M7.41299 14.25H1.75C1.19772 14.25 0.75 13.8023 0.75 13.25V2.75C0.75 2.19772 1.19772 1.75 1.75 1.75H5C5.31476 1.75 5.61115 1.89819 5.8 2.15L6.7 3.35C6.88885 3.60181 7.18524 3.75 7.5 3.75H14.25C14.8023 3.75 15.25 4.19772 15.25 4.75V8.48779" stroke="gray" strokeWidth="1.5" strokeLinecap="round"></path><path d="M12.265 9.15977C12.3446 8.94235 12.6521 8.94235 12.7317 9.15977L12.9693 9.80865C13.3464 10.8387 14.158 11.6503 15.1881 12.0274L15.8369 12.265C16.0544 12.3446 16.0544 12.6521 15.8369 12.7317L15.1881 12.9692C14.158 13.3463 13.3464 14.158 12.9693 15.188L12.7317 15.8369C12.6521 16.0543 12.3446 16.0543 12.265 15.8369L12.0275 15.188C11.6504 14.158 10.8387 13.3463 9.80871 12.9692L9.15983 12.7317C8.94241 12.6521 8.94241 12.3446 9.15983 12.265L9.80871 12.0274C10.8387 11.6503 11.6504 10.8387 12.0275 9.80865L12.265 9.15977Z" fill="gray"></path></svg>} />
                                    <DropdownItem divider label="Download for" icon={<svg viewBox="0 0 16 16" width="18" height="18" fill="gray"><path d="M2.75 14A1.75 1.75 0 0 1 1 12.25v-2.5a.75.75 0 0 1 1.5 0v2.5c0 .138.112.25.25.25h10.5a.25.25 0 0 0 .25-.25v-2.5a.75.75 0 0 1 1.5 0v2.5A1.75 1.75 0 0 1 13.25 14Z"></path><path d="M7.25 7.689V2a.75.75 0 0 1 1.5 0v5.689l1.97-1.969a.749.749 0 1 1 1.06 1.06l-3.25 3.25a.749.749 0 0 1-1.06 0L4.22 6.78a.749.749 0 1 1 1.06-1.06l1.97 1.969Z"></path></svg>} bek=">" />
                                    <DropdownItem label="Settings" icon={<svg
                                        aria-hidden="true"
                                        width="16"
                                        height="16"
                                        viewBox="0 0 16 16"
                                        fill="currentColor"
                                        className="text-[#9198a1]" // GitHub menyusi uchun standart kulrang
                                    >
                                        <path d="M8 0a8.2 8.2 0 0 1 .701.031C9.444.095 9.99.645 10.16 1.29l.288 1.107c.018.066.079.158.212.224.231.114.454.243.668.386.123.082.233.09.299.071l1.103-.303c.644-.176 1.392.021 1.82.63.27.385.506.792.704 1.218.315.675.111 1.422-.364 1.891l-.814.806c-.049.048-.098.147-.088.294.016.257.016.515 0 .772-.01.147.038.246.088.294l.814.806c.475.469.679 1.216.364 1.891a7.977 7.977 0 0 1-.704 1.217c-.428.61-1.176.807-1.82.63l-1.102-.302c-.067-.019-.177-.011-.3.071a5.909 5.909 0 0 1-.668.386c-.133.066-.194.158-.211.224l-.29 1.106c-.168.646-.715 1.196-1.458 1.26a8.006 8.006 0 0 1-1.402 0c-.743-.064-1.289-.614-1.458-1.26l-.289-1.106c-.018-.066-.079-.158-.212-.224a5.738 5.738 0 0 1-.668-.386c-.123-.082-.233-.09-.299-.071l-1.103.303c-.644.176-1.392-.021-1.82-.63a8.12 8.12 0 0 1-.704-1.218c-.315-.675-.111-1.422.363-1.891l.815-.806c.05-.048.098-.147.088-.294a6.214 6.214 0 0 1 0-.772c.01-.147-.038-.246-.088-.294l-.815-.806C.635 6.045.431 5.298.746 4.623a7.92 7.92 0 0 1 .704-1.217c.428-.61 1.176-.807 1.82-.63l1.102.302c.067.019.177.011.3-.071.214-.143.437-.272.668-.386.133-.066.194-.158.211-.224l.29-1.106C6.009.645 6.556.095 7.299.03 7.53.01 7.764 0 8 0Zm-.571 1.525c-.036.003-.108.036-.137.146l-.289 1.105c-.147.561-.549.967-.998 1.189-.173.086-.34.183-.5.29-.417.278-.97.423-1.529.27l-1.103-.303c-.109-.03-.175.016-.195.045-.22.312-.412.644-.573.99-.014.031-.021.11.059.19l.815.806c.411.406.562.957.53 1.456a4.709 4.709 0 0 0 0 .582c.032.499-.119 1.05-.53 1.456l-.815.806c-.081.08-.073.159-.059.19.162.346.353.677.573.989.02.03.085.076.195.046l1.102-.303c.56-.153 1.113-.008 1.53.27.161.107.328.204.501.29.447.222.85.629.997 1.189l.289 1.105c.029.109.101.143.137.146a6.6 6.6 0 0 0 1.142 0c.036-.003.108-.036.137-.146l.289-1.105c.147-.561.549-.967.998-1.189.173-.086.34-.183.5-.29.417-.278.97-.423 1.529-.27l1.103.303c.109.029.175-.016.195-.045.22-.313.411-.644.573-.99.014-.031.021-.11-.059-.19l-.815-.806c-.411-.406-.562-.957-.53-1.456a4.709 4.709 0 0 0 0-.582c-.032-.499.119-1.05.53-1.456l.815-.806c.081-.08.073-.159.059-.19a6.464 6.464 0 0 0-.573-.989c-.02-.03-.085-.076-.195-.046l-1.102.303c-.56.153-1.113.008-1.53-.27a4.44 4.44 0 0 0-.501-.29c-.447-.222-.85-.629-.997-1.189l-.289-1.105c-.029-.11-.101-.143-.137-.146a6.6 6.6 0 0 0-1.142 0ZM11 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM9.5 8a1.5 1.5 0 1 0-3.001.001A1.5 1.5 0 0 0 9.5 8Z"></path>
                                    </svg>} />
                                </DropdownMenu>
                            )}
                        </div>

                        <div className="w-[1px] h-[20px] bg-[#3d444d]" />
                        <div className="relative">
                            <div className="flex items-center border border-[#3d444d] rounded-[6px] hover:bg-[#30363d]">
                                <button className="py-2 px-[8px] border-r border-[#3d444d]">
                                    <svg height="16" viewBox="0 0 16 16" width="16" fill="currentColor"><path d="M7.75 2a.75.75 0 0 1 .75.75V7h4.25a.75.75 0 0 1 0 1.5H8.5v4.25a.75.75 0 0 1-1.5 0V8.5H2.75a.75.75 0 0 1 0-1.5H7V2.75A.75.75 0 0 1 7.75 2Z" /></svg>
                                </button>
                                <button onClick={() => toggleDropdown('plus')} className="px-[2px]">
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="m4.427 7.427 3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" /></svg>
                                </button>
                            </div>
                            {openDropdown === 'plus' && (
                                <DropdownMenu>
                                    <DropdownItem label="New issue" icon={<svg viewBox="0 0 16 16" width="18" height="18" fill="gray"><path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"></path><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Z"></path></svg>} />
                                    <DropdownItem label="New repository" icon={<svg viewBox="0 0 16 16" width="18" height="18" fill="gray"><path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z"></path></svg>} />
                                    <DropdownItem divider label="Import repository" icon={<svg viewBox="0 0 16 16" width="18" height="18" fill="gray"><path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0V1.5h-8a1 1 0 0 0-1 1v6.708A2.493 2.493 0 0 1 4.5 9h2.25a.75.75 0 0 1 0 1.5H4.5a1 1 0 0 0 0 2h4.75a.75.75 0 0 1 0 1.5H4.5A2.5 2.5 0 0 1 2 11.5Zm12.23 7.79h-.001l-1.224-1.224v6.184a.75.75 0 0 1-1.5 0V9.066L10.28 10.29a.75.75 0 0 1-1.06-1.061l2.505-2.504a.75.75 0 0 1 1.06 0L15.29 9.23a.751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018Z"></path></svg>} />
                                    <DropdownItem divider label="New codespace" icon={<svg width="18" height="18" viewBox="0 0 16 16" fill="gray"><path d="M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v12.5A1.75 1.75 0 0 1 14.25 16H1.75A1.75 1.75 0 0 1 0 14.25ZM6.5 6.5v8h7.75a.25.25 0 0 0 .25-.25V6.5Zm8-1.5V1.75a.25.25 0 0 0-.25-.25H6.5V5Zm-13 1.5v7.75c0 .138.112.25.25.25H5v-8ZM5 5V1.5H1.75a.25.25 0 0 0-.25.25V5Z" /></svg>} />
                                    <DropdownItem label="New gist" icon={<svg viewBox="0 0 16 16" width="18" height="18" fill="gray"><path d="m11.28 3.22 4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734L13.94 8l-3.72-3.72a.749.749 0 0 1 .326-1.275.749.749 0 0 1 .734.215Zm-6.56 0a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042L2.06 8l3.72 3.72a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215L.47 8.53a.75.75 0 0 1 0-1.06Z"></path></svg>} />
                                    <DropdownItem divider label="New organization" icon={<svg viewBox="0 0 16 16" width="18" height="18" fill="gray"><path d="M1.75 16A1.75 1.75 0 0 1 0 14.25V1.75C0 .784.784 0 1.75 0h8.5C11.216 0 12 .784 12 1.75v12.5c0 .085-.006.168-.018.25h2.268a.25.25 0 0 0 .25-.25V8.285a.25.25 0 0 0-.111-.208l-1.055-.703a.749.749 0 1 1 .832-1.248l1.055.703c.487.325.779.871.779 1.456v5.965A1.75 1.75 0 0 1 14.25 16h-3.5a.766.766 0 0 1-.197-.026c-.099.017-.2.026-.303.026h-3a.75.75 0 0 1-.75-.75V14h-1v1.25a.75.75 0 0 1-.75.75Zm-.25-1.75c0 .138.112.25.25.25H4v-1.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 .75.75v1.25h2.25a.25.25 0 0 0 .25-.25V1.75a.25.25 0 0 0-.25-.25h-8.5a.25.25 0 0 0-.25.25ZM3.75 6h.5a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 1 0-1.5ZM3 3.75A.75.75 0 0 1 3.75 3h.5a.75.75 0 0 1 0 1.5h-.5A.75.75 0 0 1 3 3.75Zm4 3A.75.75 0 0 1 7.75 6h.5a.75.75 0 0 1 0 1.5h-.5A.75.75 0 0 1 7 6.75ZM7.75 3h.5a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 1 0-1.5ZM3 9.75A.75.75 0 0 1 3.75 9h.5a.75.75 0 0 1 0 1.5h-.5A.75.75 0 0 1 3 9.75ZM7.75 9h.5a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 1 0-1.5Z"></path></svg>} />
                                </DropdownMenu>
                            )}
                        </div>
                        <button className="h-[32px] w-[32px] flex items-center justify-center border border-[#3d444d] rounded-[6px] hover:bg-[#30363d]">
                            <svg height="16" viewBox="0 0 16 16" width="16" fill="currentColor"><path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Z" /></svg>
                        </button>
                        <button className="h-[32px] w-[32px] flex items-center justify-center border border-[#3d444d] rounded-[6px] hover:bg-[#30363d]">
                            <svg height="16" viewBox="0 0 16 16" width="16" fill="currentColor"><path d="M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354ZM3.75 2.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm0 9.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm8.25.75a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Z" /></svg>
                        </button>
                        <button className="h-[32px] w-[32px] flex items-center justify-center border border-[#3d444d] rounded-[6px] hover:bg-[#30363d]">
                            <svg height="16" viewBox="0 0 16 16" width="16" fill="currentColor"><path d="M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v12.5A1.75 1.75 0 0 1 14.25 16H1.75A1.75 1.75 0 0 1 0 14.25ZM6.5 6.5v8h7.75a.25.25 0 0 0 .25-.25V6.5Zm8-1.5V1.75a.25.25 0 0 0-.25-.25H6.5V5Zm-13 1.5v7.75c0 .138.112.25.25.25H5v-8ZM5 5V1.5H1.75a.25.25 0 0 0-.25.25V5Z" /></svg>
                        </button>
                        <button className="h-[32px] w-[32px] flex items-center justify-center border border-[#3d444d] rounded-[6px] hover:bg-[#30363d]">
                            <svg className="text-[#9198a1]" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                                <path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7a.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z"></path>
                            </svg>                        </button>

                        <button className="h-[32px] w-[32px] flex items-center justify-center border border-[#3d444d] rounded-[6px] hover:bg-[#30363d]">
                            <svg height="16" viewBox="0 0 16 16" width="16" fill="currentColor"><path d="M2.8 2.06A1.75 1.75 0 0 1 4.41 1h7.18c.7 0 1.333.417 1.61 1.06l2.74 6.395c.04.093.06.194.06.295v4.5A1.75 1.75 0 0 1 14.25 15H1.75A1.75 1.75 0 0 1 0 13.25v-4.5c0-.101.02-.202.06-.295Zm1.61.44a.25.25 0 0 0-.23.152L1.887 8H4.75a.75.75 0 0 1 .6.3L6.625 10h2.75l1.275-1.2h2.863L11.82 2.652a.25.25 0 0 0-.23-.152Zm10.09 7h-2.875l-1.275 1.7a.75.75 0 0 1-.6.3h-3.5a.75.75 0 0 1-.6-.3L4.375 9.5H1.5v3.75c0 .138.112.25.25.25h12.5a.25.25 0 0 0 .25-.25Z" /></svg>
                        </button>

                        <div className="relative ml-2">
                            {/* Profil tugmasi */}
                            <button
                                onClick={() => toggleDropdown('profile')}
                                className={`h-8 w-8 rounded-full border transition-all duration-200 overflow-hidden flex items-center justify-center
            ${openDropdown === 'profile' ? 'border-[#4493f8] ring-2 ring-[#4493f8]/20' : 'border-[#30363d] hover:border-[#8b949e]'}`}
                            >
                                {user ? (
                                    <img src={user.avatar_url} alt="profile" className="h-full w-full object-cover" />
                                ) : (
                                    <div className="h-full w-full bg-[#161b22] animate-pulse" />
                                )}
                            </button>

                            {/* Dropdown konteyneri */}
                            {openDropdown === 'profile' && (
                                <>
                                    {/* Tashqariga bosganda yopilishi uchun shaffof fon */}
                                    <div
                                        className="fixed inset-0 z-40"
                                        onClick={() => setOpenDropdown(null)}
                                    ></div>

                                    {/* Haqiqiy Dropdown */}
                                    <div className="absolute right-0 mt-2 z-50 origin-top-right">
                                        <ProfileDropdown
                                            user={user}
                                            onClose={() => setOpenDropdown(null)}
                                        />
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </header>




        </>
    );
}