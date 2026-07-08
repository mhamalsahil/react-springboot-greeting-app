import { useState } from "react";
import axios from "axios";

function Greeting() {

    const [name, setName] = useState("");
    const [message, setMessage] = useState("");

    const sendName = () => {

        axios
            .get("http://localhost:8080/api/greet", {
                params: {
                    name: name,
                },
            })
            .then((response) => {
                setMessage(response.data);
            })
            .catch((error) => {
                console.error(error);
            });
    };

    return (
        <div>

            <h1>Greeting Application</h1>

            <input
                type="text"
                placeholder="Enter Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <button onClick={sendName}>
                Submit
            </button>

            <h2>{message}</h2>

        </div>
    );
}

export default Greeting;