import { useState } from "react";
import { Modal } from "./Modal";
import { InputField } from "./InputField";


export const SignUp = ()=>{
    const [isVisible, setVisibility] = useState(false);

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [location, setLocation] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const onSignUpClicked = async () => {
    console.log("Sign Up clicked");

    const response = await fetch("http://172.160.229.66:8080/api/signup", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            email,
            firstName,
            lastName,
            location,
            password,
        }),
    });

    console.log("Response Status:", response.status);

    const body = await response.json();

    localStorage.setItem("token", body.token);
    localStorage.setItem("firstName", firstName);

    setVisibility(false);

    console.log("User signed up successfully");
    };

    if(!isVisible) 
        return <button onClick={() => setVisibility(true)}>Sign Up</button>;


    return (
        <Modal setVisibility={setVisibility}>
            <InputField 
            label="First name:" 
            value={firstName}
            setValue={setFirstName} 
            />
            <InputField label="Last name:" value={lastName} setValue={setLastName} />
            <InputField label="Location:" value={location} setValue={setLocation} />
            <InputField label="Email:" value={email} setValue={setEmail} />
            <InputField 
            label="Password:" 
            value={password}
            setValue={setPassword}
            type="password"
            />

            <button onClick={onSignUpClicked}>Sign Up</button>
        </Modal> 
    );
};