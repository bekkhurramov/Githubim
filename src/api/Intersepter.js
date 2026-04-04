import axios from "axios";

const axious = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
});

export default axious;