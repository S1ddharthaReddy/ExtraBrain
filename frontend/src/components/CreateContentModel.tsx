import { useRef, useState } from "react"
import { CrossIcon } from "../icons/CrossIcon";
import { Button } from "./Button";
import { Input } from "./Input";

enum ContentType {
    Youtube = "youtube",
    Twitter = "twitter"
}

// controlled component
export const CreateContentModel = ({open, onClose}) => {
    const [modalOpen, setModalOpen] = useState(false);

    const titleRef = useRef<HTMLInputElement>();
    const linkRef = useRef<HTMLInputElement>();
    const [type, setType] = useState(ContentType.Youtube);

    function addContent() {
        const title = titleRef.current?.value;
        const link = linkRef.current?.value;
    }

    return <div>
        {open && <div className="w-screen h-screen bg-slate-500 fixed top-0 left-0 opacity-60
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
                        <Button onClick={addContent} variant="primary" text="Submit" />
                    </div>
                    
                </span>
            </div>
        </div>}
    </div>
}

