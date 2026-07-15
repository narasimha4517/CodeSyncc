import { useEffect, useState } from "react";
import Editor from "@monaco-editor/react";

import CodeService from "../services/CodeService";
import SocketService from "../services/SocketService";

function CodeEditor({ room }) {

    const [code, setCode] = useState("");

    const [fileId, setFileId] = useState(null);

    useEffect(() => {

        if (!room) return;

        loadCode();

        SocketService.subscribeCode(room.roomCode, (msg) => {

            if (msg.sender !== localStorage.getItem("email")) {

                setCode(msg.code);

            }

        });

    }, [room]);

    const loadCode = async () => {

        try {

            const response = await CodeService.getFiles(room.id);

            if (response.data.length > 0) {

                setCode(response.data[0].code);

                setFileId(response.data[0].id);

            }

        }

        catch (e) {

            console.log(e);

        }

    };

    const changeCode = (value) => {

        setCode(value);

        SocketService.sendCode(room.roomCode, {

            sender: localStorage.getItem("email"),

            roomCode: room.roomCode,

            fileName: "Main.java",

            language: "Java",

            code: value

        });

    };

    const save = async () => {

        try {

            if (fileId == null) {

                const response = await CodeService.saveCode(room.id, {

                    fileName: "Main.java",

                    language: "Java",

                    code: code

                });

                setFileId(response.data.id);

            }

            else {

                await CodeService.updateCode(fileId, {

                    fileName: "Main.java",

                    language: "Java",

                    code: code

                });

            }

            alert("Saved Successfully");

        }

        catch (e) {

            alert("Unable to Save");

        }

    };

    return (

        <div className="card shadow">

            <div className="card-header d-flex justify-content-between align-items-center">

                <div>

                    📄 Main.java

                </div>

                <button

                    className="btn btn-success"

                    onClick={save}

                >

                    Save

                </button>

            </div>

            <Editor

                height="700px"

                language="java"

                value={code}

                onChange={changeCode}

                theme="vs-dark"

                options={{

                    fontSize:16,

                    minimap:{

                        enabled:false

                    },

                    automaticLayout:true

                }}

            />

        </div>

    );

}

export default CodeEditor;