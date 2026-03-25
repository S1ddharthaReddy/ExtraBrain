import { Logo } from "../icons/Logo"
import { TwitterIcon } from "../icons/TwitterIcon"
import { YoutubeIcon } from "../icons/YoutubeIcon"
import { SidebarItem } from "./SidebarItem"

export const Sidebar = () => {
    return <div className="h-screen bg-white border-r-slate-200 w-76 fixed
     left-0 top-0 pl-6">
        <div className="flex text-2xl pt-6 pl-5 items-center ">
            <div className="pr-2 text-purple-600">
                <Logo />
            </div>
            
            ExtraBrain
        </div>
        <div className="pt-8 pl-6">
            <SidebarItem text="Twitter" icon={<TwitterIcon />} />
            <SidebarItem text="Youtube" icon={<YoutubeIcon />} />
        </div>
    </div>
}