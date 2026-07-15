import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import CodeEditor from "../components/CodeEditor";
import Chat from "../components/Chat";

import RoomService from "../services/RoomService";
import SocketService from "../services/SocketService";

function Room() {

    const { roomCode } = useParams();

    const navigate = useNavigate();

    const [room, setRoom] = useState(null);

    const loadRoom = async () => {

        try {

            const response = await RoomService.joinRoom(roomCode);

            setRoom(response.data);

        }

        catch (e) {

            alert("Room Not Found");

            navigate("/dashboard");

        }

    };

    useEffect(() => {

        loadRoom();

    }, []);

    useEffect(() => {

        if (!room) return;

        SocketService.connect(() => {

            console.log("Connected");

        });

        return () => {

            SocketService.disconnect();

        };

    }, [room]);

    if (!room) {

        return <h2 className="text-center mt-5">Loading...</h2>;

    }

    return (

        <>

            <Navbar />

            <div className="container-fluid mt-3">

                <div className="room-header shadow">

                    <h2>

                        {room.roomName}

                    </h2>

                    <h5>

                        Room Code : {room.roomCode}

                    </h5>

                </div>

                <div className="row">

                    <div className="col-lg-2">

                        <Sidebar room={room} />

                    </div>

                    <div className="col-lg-7">

                        <CodeEditor room={room} />

                    </div>

                    <div className="col-lg-3">

                        <Chat room={room} />

                    </div>

                </div>

            </div>

        </>

    );

}

export default Room;