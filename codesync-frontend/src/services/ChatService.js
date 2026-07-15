import api from "../api/api";

const sendMessage = (roomId, message) => {
    return api.post(`/chat/${roomId}`, message);
};

const getMessages = (roomId) => {
    return api.get(`/chat/${roomId}`);
};

export default {
    sendMessage,
    getMessages,
};