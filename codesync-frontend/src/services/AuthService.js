import api from "../api/api";

const register = (data) => {
    return api.post("/auth/register", data);
};

const login = (data) => {
    return api.post("/auth/login", data);
};

export default {
    register,
    login,
};