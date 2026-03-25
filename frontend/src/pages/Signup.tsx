import { Button } from "../components/Button"
import { Input } from "../components/Input"

export const Signup = () => {
    return <div className="h-screen w-screen bg-gray-200 flex 
    justify-center items-center">
        <div className="bg-white rounded-xl border min-w-48 p-8">
            <div className="flex justify-center p-5 text-2xl font-bold">
                Sign Up
            </div>
            <Input placeholder="Username"></Input>
            <Input placeholder="Password"></Input>

            <div className="flex justify-center pt-4" >
                <Button loading={true} variant="primary" text="Submit" fullWidth={true} ></Button>
            </div>

            
        </div>

    </div>
}