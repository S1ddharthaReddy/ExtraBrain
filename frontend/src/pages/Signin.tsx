
import axios from "axios";
import { Button } from "../components/Button"
import { Input } from "../components/Input"
import { BACKEND_URL } from "../config";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

export const Signin = () => {

    const usernameRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function signin() {
        const username = usernameRef.current?.value;
        const password = passwordRef.current?.value;

        if (!username || !password) {
            setError("Please enter username and password.");
            return;
        }

        try {
            setLoading(true);
            setError("");

            const response = await axios.post(`${BACKEND_URL}/api/v1/signin`, {
                username,
                password
            });

            const jwt = response.data.token;
            if (!jwt) {
                setError("Signin failed. Please try again.");
                return;
            }

            localStorage.setItem("token", jwt);
            navigate("/dashboard");
        } catch (err: any) {
            const message = err?.response?.data?.message;
            setError(message || "Unable to sign in. Check credentials and try again.");
        } finally {
            setLoading(false);
        }
    }

    return <div className="h-screen w-screen bg-gray-200 flex 
    justify-center items-center">
        <div className="bg-white rounded-xl border min-w-48 p-8">
            <div className="flex justify-center p-5 text-2xl font-bold">
                Sign in
            </div>
            <Input reference={usernameRef} placeholder="Username"></Input>
            <Input reference={passwordRef} placeholder="Password"></Input>
            {error ? <div className="text-red-600 text-sm px-2 pt-1">{error}</div> : null}

            <div className="flex justify-center pt-4" >
                <Button onClick={signin} loading={loading} variant="primary" text="Signin" fullWidth={true} ></Button>
            </div>

            
        </div>

    </div>
}