import { useState } from "react";

function Sidebar({ room }) {

    const [language, setLanguage] = useState("java");

    return (

        <div className="card shadow">

            <div className="card-header bg-dark text-white">

                <h5>Workspace</h5>

            </div>

            <div className="card-body">

                <h6 className="mb-3">

                    Room Information

                </h6>

                <p>

                    <strong>Name :</strong> {room.roomName}

                </p>

                <p>

                    <strong>Code :</strong> {room.roomCode}

                </p>

                <hr />

                <h6>

                    Programming Language

                </h6>

                <select
                    className="form-select"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                >

                    <option value="java">Java</option>

                    <option value="cpp">C++</option>

                    <option value="python">Python</option>

                    <option value="javascript">JavaScript</option>

                    <option value="c">C</option>

                </select>

                <hr />

                <button
                    className="btn btn-success w-100 mt-2"
                >

                    Compile

                </button>

                <button
                    className="btn btn-primary w-100 mt-2"
                >

                    Run

                </button>

            </div>

        </div>

    );

}

export default Sidebar;