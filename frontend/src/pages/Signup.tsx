import { useRef } from "react";
import { Button } from "../components/Button"
import { Input } from "../components/Input"
import { BACKEND_URL } from "../config";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export const Signup = () => {

    const usernameRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate();

    async function signup() {
        const username = usernameRef.current?.value;
        const password = passwordRef.current?.value;
        

        await axios.post(`${BACKEND_URL}/api/v1/signup`, {
                username,
                password
        })
        
        alert("You have signed up!");
        navigate("/signin");
    }


    return <div className="h-screen w-screen bg-gray-200 flex 
    justify-center items-center">
        <div className="bg-white rounded-xl border min-w-48 p-8">
            <div className="flex justify-center p-5 text-2xl font-bold">
                Sign Up
            </div>
            <Input reference={usernameRef} placeholder="Username"></Input>
            <Input reference={passwordRef} placeholder="Password"></Input>

            <div className="flex justify-center pt-4" >
                <Button onClick={signup} loading={false} variant="primary" text="Signup" fullWidth={true} ></Button>
            </div>

            
        </div>

    </div>
}