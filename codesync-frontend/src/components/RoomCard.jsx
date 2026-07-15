import { useNavigate } from "react-router-dom";

function RoomCard({ room }) {

    const navigate = useNavigate();

    const joinRoom = () => {

        navigate(`/room/${room.roomCode}`);

    };

    return (

        <div className="card shadow mb-3">

            <div className="card-body">

                <h5 className="card-title">

                    {room.roomName}

                </h5>

                <p>

                    <strong>Room Code:</strong>

                    {room.roomCode}

                </p>

                <p>

                    <strong>Created By:</strong>

                    {room.createdBy}

                </p>

                <button

                    className="btn btn-primary"

                    onClick={joinRoom}

                >

                    Join Room

                </button>

            </div>

        </div>

    );

}

export default RoomCard;