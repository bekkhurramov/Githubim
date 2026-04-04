import {useState, useEffect} from 'react';
import axious from '../api/Intersepter.js';

export default function Header() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    async function getData() {
        setLoading(true); // Yuklashni boshlash
        try {
            const res = await axious.get('');
            if (res && res.data) {
                setUser(res.data);
            }
        } catch (error) {
            console.error("Ma'lumot olishda xato:", error);
        } finally {
            setLoading(false); // Har qanday holatda yuklashni tugatish
        }
    }

    useEffect(() => {
        getData();
    }, []);
    return (
        <header className="bg-[#000000] text-white p-[10px]  ">
            <div className="flex items-center gap-[8px] w-full justify-between">

                <div className="flex items-center gap-[8px]">
                    <div className="cursor-pointer">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16"
                             fill="#9198a1">
                            <path
                                d="M1 2.75A.75.75 0 0 1 1.75 2h12.5a.75.75 0 0 1 0 1.5H1.75A.75.75 0 0 1 1 2.75Zm0 5A.75.75 0 0 1 1.75 7h12.5a.75.75 0 0 1 0 1.5H1.75A.75.75 0 0 1 1 7.75ZM1.75 12h12.5a.75.75 0 0 1 0 1.5H1.75a.75.75 0 0 1 0-1.5Z"></path>
                        </svg>
                    </div>
                    <div>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="32" height="32" fill="white">
                            <path
                                d="M10.226 17.284c-2.965-.36-5.054-2.493-5.054-5.256 0-1.123.404-2.336 1.078-3.144-.292-.741-.247-2.314.09-2.965.898-.112 2.111.36 2.83 1.01.853-.269 1.752-.404 2.853-.404 1.1 0 1.999.135 2.807.382.696-.629 1.932-1.1 2.83-.988.315.606.36 2.179.067 2.942.72.854 1.101 2 1.101 3.167 0 2.763-2.089 4.852-5.098 5.234.763.494 1.28 1.572 1.28 2.807v2.336c0 .674.561 1.056 1.235.786 4.066-1.55 7.255-5.615 7.255-10.646C23.5 6.188 18.334 1 11.978 1 5.62 1 .5 6.188.5 12.545c0 4.986 3.167 9.12 7.435 10.669.606.225 1.19-.18 1.19-.786V20.63a2.9 2.9 0 0 1-1.078.224c-1.483 0-2.359-.808-2.987-2.313-.247-.607-.517-.966-1.034-1.033-.27-.023-.359-.135-.359-.27 0-.27.45-.471.898-.471.652 0 1.213.404 1.797 1.235.45.651.921.943 1.483.943.561 0 .92-.202 1.437-.719.382-.381.674-.718.944-.943"></path>
                        </svg>
                    </div>
                    <div className="flex items-center ">
                        {loading ? (
                            <span className="text-[#9198a1] text-[14px] italic">Yuklanmoqda...</span>
                        ) : (
                            <>

                                <button
                                    className="text-[14px] py-[6px] px-[4px]  hover:bg-gray-900  rounded-[8px] font-semibold">{user?.login}</button>


                            </>

                        )}
                    </div>
                </div>
                <div className="flex items-center ">
                    <div
                        className="flex items-center  bg-[#010409] border border-[#3d444d]  gap-2 hover:bg-[#161b22]  px-[10px] rounded-[6px]  ">

                        <svg
                            aria-hidden="true"
                            height="16"
                            viewBox="0 0 16 16"
                            width="16"
                            fill="#9198a1"
                        >
                            <path
                                d="M10.68 11.74a6 6 0 0 1-7.922-8.982 6 6 0 0 1 8.982 7.922l3.04 3.04a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215ZM11.5 7a4.499 4.499 0 1 0-8.997 0A4.499 4.499 0 0 0 11.5 7Z"></path>
                        </svg>


                        <div className="flex items-center gap-2 text-[#9198a1] text-[14px]">
                            <span>Type</span>


                            <span
                                className="flex items-center justify-center border border-[#3d444d] rounded-[8px] w-5 h-5 text-[12px] bg-[#0d1117]/50 font-mono">

  /   </span>

                            <input type="text" placeholder="to search"
                                   className="w-[80px] py-1  text-white text-[12px]  font-mono"/>
                        </div>

                    </div>
                    <div className="flex items-center gap-2  ml-2 text-[#9198a1] bg-[#010409]">


                        <div className="flex items-center border border-[#3d444d] rounded-[8px]  hover:bg-[#30363d] ">
                            <div className="px-2 py-1 border-r border-[#3d444d]">

                                <svg aria-hidden="true" height="16" viewBox="0 0 16 16" width="16" fill="currentColor">
                                    <path
                                        d="M7.998 15.035c-4.562 0-7.873-2.914-7.998-3.749V9.338c.085-.628.677-1.686 1.588-2.065.013-.07.024-.143.036-.218.029-.183.06-.384.126-.612-.201-.508-.254-1.084-.254-1.656 0-.87.128-1.769.693-2.484.579-.733 1.494-1.124 2.724-1.261 1.206-.134 2.262.034 2.944.765.05.053.096.108.139.165.044-.057.094-.112.143-.165.682-.731 1.738-.899 2.944-.765 1.23.137 2.145.528 2.724 1.261.566.715.693 1.614.693 2.484 0 .572-.053 1.148-.254 1.656.066.228.098.429.126.612.012.076.024.148.037.218.924.385 1.522 1.471 1.591 2.095v1.872c0 .766-3.351 3.795-8.002 3.795Zm0-1.485c2.28 0 4.584-1.11 5.002-1.433V7.862l-.023-.116c-.49.21-1.075.291-1.727.291-1.146 0-2.059-.327-2.71-.991A3.222 3.222 0 0 1 8 6.303a3.24 3.24 0 0 1-.544.743c-.65.664-1.563.991-2.71.991-.652 0-1.236-.081-1.727-.291l-.023.116v4.255c.419.323 2.722 1.433 5.002 1.433ZM6.762 2.83c-.193-.206-.637-.413-1.682-.297-1.019.113-1.479.404-1.713.7-.247.312-.369.789-.369 1.554 0 .793.129 1.171.308 1.371.162.181.519.379 1.442.379.853 0 1.339-.235 1.638-.54.315-.322.527-.827.617-1.553.117-.935-.037-1.395-.241-1.614Zm4.155-.297c-1.044-.116-1.488.091-1.681.297-.204.219-.359.679-.242 1.614.091.726.303 1.231.618 1.553.299.305.784.54 1.638.54.922 0 1.28-.198 1.442-.379.179-.2.308-.578.308-1.371 0-.765-.123-1.242-.37-1.554-.233-.296-.693-.587-1.713-.7Z"/>
                                </svg>
                            </div>
                            <div className="px-2 py-2 flex items-center justify-center">
                                <svg height="16" viewBox="0 0 16 16" width="16" fill="currentColor">
                                    <path
                                        d="M4.427 7.427l3.396 3.396 3.396-3.396a.25.25 0 01.354 0 .25.25 0 010 .354l-3.573 3.574a.25.25 0 01-.354 0L4.073 7.781a.25.25 0 010-.354.25.25 0 01.354 0z"/>
                                </svg>
                            </div>
                        </div>


                        <div className="w-[1px] h-5 bg-[#3d444d] ml-[10px]"/>

                        <div
                            className="flex items-center border border-[#3d444d] rounded-md overflow-hidden hover:bg-[#30363d] ">
                            <div className="px-2 py-1.5 border-r border-[#3d444d]">
                                <svg height="16" viewBox="0 0 16 16" width="16" fill="currentColor">
                                    <path
                                        d="M7.75 2a.75.75 0 0 1 .75.75V7h4.25a.75.75 0 0 1 0 1.5H8.5v4.25a.75.75 0 0 1-1.5 0V8.5H2.75a.75.75 0 0 1 0-1.5H7V2.75A.75.75 0 0 1 7.75 2Z"/>
                                </svg>
                            </div>
                            <div className="px-1.5 py-1.5">
                                <svg height="16" viewBox="0 0 16 16" width="16" fill="currentColor">
                                    <path
                                        d="M4.427 7.427l3.396 3.396 3.396-3.396a.25.25 0 01.354 0 .25.25 0 010 .354l-3.573 3.574a.25.25 0 01-.354 0L4.073 7.781a.25.25 0 010-.354.25.25 0 01.354 0z"/>
                                </svg>
                            </div>
                        </div>


                        <div
                            className="h-8 w-8 flex items-center justify-center border border-[#3d444d] rounded-md hover:bg-[#30363d] ">
                            <svg height="16" viewBox="0 0 16 16" width="16" fill="currentColor">
                                <path
                                    d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Z"/>
                            </svg>
                        </div>
                        <div
                            className="h-8 w-8 flex items-center justify-center border border-[#3d444d] rounded-md hover:bg-[#30363d] ">
                            <svg height="16" viewBox="0 0 16 16" width="16" fill="currentColor">
                                <path
                                    d="M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354ZM3.75 2.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm0 9.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm8.25.75a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Z"/>
                            </svg>
                        </div>
                        <div
                            className="h-8 w-8 flex items-center justify-center border border-[#3d444d] rounded-md hover:bg-[#30363d] ">
                            <svg height="16" viewBox="0 0 16 16" width="16" fill="currentColor">
                                <path
                                    d="M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v12.5A1.75 1.75 0 0 1 14.25 16H1.75A1.75 1.75 0 0 1 0 14.25ZM6.5 6.5v8h7.75a.25.25 0 0 0 .25-.25V6.5Zm8-1.5V1.75a.25.25 0 0 0-.25-.25H6.5V5Zm-13 1.5v7.75c0 .138.112.25.25.25H5v-8ZM5 5V1.5H1.75a.25.25 0 0 0-.25.25V5Z"/>
                            </svg>
                        </div>
                        <div
                            className="h-8 w-8 flex items-center justify-center border border-[#3d444d] rounded-md hover:bg-[#30363d] ">
                            <svg height="16" viewBox="0 0 16 16" width="16" fill="currentColor">
                                <path
                                    d="M2.8 2.06A1.75 1.75 0 0 1 4.41 1h7.18c.7 0 1.333.417 1.61 1.06l2.74 6.395c.04.093.06.194.06.295v4.5A1.75 1.75 0 0 1 14.25 15H1.75A1.75 1.75 0 0 1 0 13.25v-4.5c0-.101.02-.202.06-.295Zm1.61.44a.25.25 0 0 0-.23.152L1.887 8H4.75a.75.75 0 0 1 .6.3L6.625 10h2.75l1.275-1.2h2.863L11.82 2.652a.25.25 0 0 0-.23-.152Zm10.09 7h-2.875l-1.275 1.7a.75.75 0 0 1-.6.3h-3.5a.75.75 0 0 1-.6-.3L4.375 9.5H1.5v3.75c0 .138.112.25.25.25h12.5a.25.25 0 0 0 .25-.25Z"/>
                            </svg>
                        </div>
                        <div className="h-8 w-8 rounded-full border border-[#3d444d] overflow-hidden  ml-1">
                            {user ? (
                                <img
                                    src={user.avatar_url}
                                    alt="profile"
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <div className="h-full w-full bg-gray-800 animate-pulse" />
                            )}
                        </div>

                    </div>

                </div>
            </div>
        </header>
    );
}
