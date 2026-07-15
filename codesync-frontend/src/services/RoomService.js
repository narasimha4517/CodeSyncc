import api from "../api/api";

const createRoom = (room) => {
    return api.post("/rooms/create", room);
};

const getRooms = () => {
    return api.get("/rooms");
};

const joinRoom = (roomCode) => {
    return api.get(`/rooms/join/${roomCode}`);
};

export default {
    createRoom,
    getRooms,
    joinRoom,
};