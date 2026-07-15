import api from "../api/api";

const saveCode = (roomId, data) => {
    return api.post(`/code/${roomId}`, data);
};

const getFiles = (roomId) => {
    return api.get(`/code/${roomId}`);
};

const updateCode = (id, data) => {
    return api.put(`/code/${id}`, data);
};

const deleteFile = (id) => {
    return api.delete(`/code/${id}`);
};

export default {
    saveCode,
    getFiles,
    updateCode,
    deleteFile,
};