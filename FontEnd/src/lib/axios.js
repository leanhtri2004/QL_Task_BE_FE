import axios from "axios";

const api = axios.create({
    // baseURL:"http://localhost:5001/api"
    baseURL: "https://ql-task-be-fe.onrender.com/api"
})

export default api;