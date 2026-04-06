// import axios from "axios";
//
// const instance = axios.create({
//     baseURL: "https://api.github.com",
// });
//
// instance.interceptors.request.use((config) => {
//     const token = import.meta.env.VITE_GITHUB_TOKEN;
//     if (token) {
//         config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
// });
//
// export default instance;