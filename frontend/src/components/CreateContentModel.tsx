import { useRef, useState } from "react"
import { CrossIcon } from "../icons/CrossIcon";
import { Button } from "./Button";
import { Input } from "./Input";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { useNavigate } from "react-router-dom";

const ContentType = {
    Youtube: "youtube",
    Twitter: "twitter"
} as const;

type ContentTypeValue = (typeof ContentType)[keyof typeof ContentType];
type CreateContentModelProps = {
    open: boolean;
    onClose: () => void;
    onCreated?: () => void;
}

// controlled component
export const CreateContentModel = ({open, onClose, onCreated}: CreateContentModelProps) => {

    const titleRef = useRef<HTMLInputElement>(null);
    const linkRef = useRef<HTMLInputElement>(null);
    const [type, setType] = useState<ContentTypeValue>(ContentType.Youtube);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    async function addContent() {
        const title = titleRef.current?.value;
        const link = linkRef.current?.value;

        try {
            setLoading(true);
            await axios.post(`${BACKEND_URL}/api/v1/content`, {
                link,
                title,
                type
            }, {
                headers: {
                    "Authorization": localStorage.getItem("token")
                }
            });
            onCreated?.();
            onClose();
        } catch (err: any) {
            if (err?.response?.status === 403) {
                navigate("/signin");
                return;
            }
            console.error("Failed to add content:", err);
        } finally {
            setLoading(false);
        }
    }

    return <div>
        {open && <div className="w-screen h-screen bg-slate-400 fixed top-0 left-0 opacity-98
         flex justify-center">
            <div className="flex flex-col justify-center">
                <span className="bg-white opacity-100 p-4 rounded">
                    <div className="flex justify-end">
                        <div onClick={onClose} className="cursor-pointer">
                            <CrossIcon />
                        </div>
                        
                    </div>
                    <div>
                        <Input reference={titleRef} placeholder={"Title"} />
                        <Input reference={linkRef} placeholder={"Link"} />
                    </div>
                    <div>
                        <h1 className="pl-25">Type</h1>
                        <div className="flex gap-2 p-4">
                            <Button text="Youtube" variant={type === ContentType.Youtube ? "primary" : "secondary"} onClick={()=> {
                                setType(ContentType.Youtube)
                            }} ></Button>
                            <Button text="Twitter" variant={type === ContentType.Twitter ? "primary" : "secondary"} onClick={()=> {
                                setType(ContentType.Twitter)
                            }} ></Button>
                        </div>
                        
                    </div>
                    <div className="flex justify-center m-2">
                        <Button onClick={addContent} variant="primary" text="Submit" loading={loading} />
                    </div>
                    
                </span>
            </div>
        </div>}
    </div>
}

