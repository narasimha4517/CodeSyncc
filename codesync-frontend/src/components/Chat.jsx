import { useEffect, useRef, useState } from "react";
import ChatService from "../services/ChatService";
import SocketService from "../services/SocketService";

function Chat({ room }) {

    const [messages, setMessages] = useState([]);
    const [message, setMessage] = useState("");

    const bottomRef = useRef(null);

    useEffect(() => {

        if (!room) return;

        loadMessages();

        SocketService.subscribeChat(room.roomCode, (msg) => {

            setMessages(prev => [...prev, msg]);

        });

    }, [room]);

    useEffect(() => {

        bottomRef.current?.scrollIntoView({

            behavior: "smooth"

        });

    }, [messages]);

    const loadMessages = async () => {

        try {

            const response = await ChatService.getMessages(room.id);

            setMessages(response.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    const sendMessage = async () => {

        if (message.trim() === "") return;

        const chat = {

            sender: localStorage.getItem("email"),

            message: message

        };

        try {

            await ChatService.sendMessage(room.id, chat);

            SocketService.sendChat(room.roomCode, chat);

            setMessage("");

        }

        catch (error) {

            console.log(error);

            alert("Unable to send message");

        }

    };

    return (

        <div className="card chat-card shadow">

            <div className="card-header bg-primary text-white">

                <h5 className="mb-0">

                    💬 Live Chat

                </h5>

            </div>

            <div className="card-body chat-body">

                {

                    messages.length === 0 ?

                        <p className="text-center text-light">

                            No Messages Yet

                        </p>

                        :

                        messages.map((msg, index) => (

                            <div
                                key={index}
                                className="chat-message"
                            >

                                <strong>

                                    {msg.sender}

                                </strong>

                                <br />

                                <span>

                                    {msg.message}

                                </span>

                            </div>

                        ))

                }

                <div ref={bottomRef}></div>

            </div>

            <div className="card-footer">

                <div className="d-flex">

                    <input

                        type="text"

                        className="form-control me-2"

                        placeholder="Type your message..."

                        value={message}

                        onChange={(e) => setMessage(e.target.value)}

                        onKeyDown={(e) => {

                            if (e.key === "Enter") {

                                sendMessage();

                            }

                        }}

                    />

                    <button

                        className="btn btn-success"

                        onClick={sendMessage}

                    >

                        Send

                    </button>

                </div>

            </div>

        </div>

    );

}

export default Chat;