import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client/dist/sockjs";
let client = null;

const connect = (callback) => {

    if (client && client.connected) {
        callback();
        return;
    }

    client = new Client({

        webSocketFactory: () => new SockJS("http://localhost:8080/ws"),

        reconnectDelay: 5000,

        onConnect: () => {

            console.log("Connected");

            callback();

        }

    });

    client.activate();

};

const disconnect = () => {

    if (client) {

        client.deactivate();

    }

};

const subscribeCode = (roomCode, callback) => {

    if (!client) return;

    client.subscribe(`/topic/code/${roomCode}`, (message) => {

        callback(JSON.parse(message.body));

    });

};

const sendCode = (roomCode, data) => {

    if (!client) return;

    client.publish({

        destination: `/app/code/${roomCode}`,

        body: JSON.stringify(data)

    });

};

const subscribeChat = (roomCode, callback) => {

    if (!client) return;

    client.subscribe(`/topic/chat/${roomCode}`, (message) => {

        callback(JSON.parse(message.body));

    });

};

const sendChat = (roomCode, data) => {

    if (!client) return;

    client.publish({

        destination: `/app/chat/${roomCode}`,

        body: JSON.stringify(data)

    });

};

export default {

    connect,

    disconnect,

    subscribeCode,

    sendCode,

    subscribeChat,

    sendChat

};