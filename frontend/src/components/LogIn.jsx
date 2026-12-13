import { useState } from "react";
import { Modal } from "./Modal";
import { InputField } from "./InputField";

export const LogIn = ()=> {
    const [isVisible, setVisibility] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const onLogInClicked = async () => {
    const response = await fetch("http://172.160.229.66:8080/api/sign-in", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            email,
            password,
        }),
    });

    const body = await response.json();

    localStorage.setItem("token", body.token);
    localStorage.setItem("firstName", body.firstName);
    localStorage.setItem("email", email);

    window.location.reload();
};

    if(!isVisible) 
        return <button onClick={() => setVisibility(true)}>Log In</button>;

    return (
        <Modal setVisibility={setVisibility}>
            <InputField label="Email:" setValue={setEmail} value={email} />
            <InputField 
                label="Password:" 
                setValue={setPassword} 
                value={password}
                type="password" 
            />
            <button onClick={onLogInClicked}>Log In</button>
        </Modal>
    );
};
