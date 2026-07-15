import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import RoomCard from "../components/RoomCard";
import RoomService from "../services/RoomService";

function Dashboard() {

    const navigate = useNavigate();

    const [roomName, setRoomName] = useState("");

    const [roomCode, setRoomCode] = useState("");

    const [rooms, setRooms] = useState([]);

    useEffect(() => {

        loadRooms();

    }, []);

    const loadRooms = async () => {

        try {

            const response = await RoomService.getRooms();

            setRooms(response.data);

        }

        catch (error) {

            console.log(error);

        }

    };

    const createRoom = async () => {

        if(roomName===""){

            alert("Enter Room Name");

            return;

        }

        try{

            const response = await RoomService.createRoom({

                roomName,

                createdBy:localStorage.getItem("email")

            });

            navigate("/room/"+response.data.roomCode);

        }

        catch(error){

            console.log(error);

        }

    };

    const joinRoom = () => {

        if(roomCode===""){

            alert("Enter Room Code");

            return;

        }

        navigate("/room/"+roomCode);

    };

    return(

        <>

        <Navbar/>

        <div className="container mt-5">

            <h2 className="dashboard-title">

                Welcome

            </h2>

            <div className="row">

                <div className="col-md-6">

                    <div className="card p-4">

                        <h4>Create Room</h4>

                        <input

                            className="form-control mt-3"

                            placeholder="Room Name"

                            value={roomName}

                            onChange={(e)=>setRoomName(e.target.value)}

                        />

                        <button

                            className="btn btn-primary mt-3"

                            onClick={createRoom}

                        >

                            Create Room

                        </button>

                    </div>

                </div>

                <div className="col-md-6">

                    <div className="card p-4">

                        <h4>Join Room</h4>

                        <input

                            className="form-control mt-3"

                            placeholder="Room Code"

                            value={roomCode}

                            onChange={(e)=>setRoomCode(e.target.value)}

                        />

                        <button

                            className="btn btn-success mt-3"

                            onClick={joinRoom}

                        >

                            Join Room

                        </button>

                    </div>

                </div>

            </div>

            <h3 className="mt-5 mb-4">

                Available Rooms

            </h3>

            <div className="row">

                {

                    rooms.map(room=>(

                        <div className="col-md-4" key={room.id}>

                            <RoomCard room={room}/>

                        </div>

                    ))

                }

            </div>

        </div>

        </>

    );

}

export default Dashboard;