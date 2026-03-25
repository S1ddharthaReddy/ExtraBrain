import type { ReactElement } from "react"

interface ButtonProps {
    variant: 'primary' | 'secondary',
    text: string,
    startIcon?: ReactElement,
    onClick?: () => void;
    fullWidth?: boolean,
    loading?: boolean
}

// ReactElement -> means a react component

const variantClasses = {
    "primary": "bg-purple-600 text-white cursor-pointer",
    "secondary": "bg-purple-200 text-purple-600 cursor-pointer"
}

const defaultStyles = 'px-4 py-2 rounded-md font-light flex items-center'

export const Button = ({variant, text, startIcon, onClick, fullWidth, loading}: ButtonProps) => {

    return <button onClick={onClick} className={`${variantClasses[variant]} ${defaultStyles} 
    ${fullWidth ? " w-full flex justify-center items-center": ""} ${loading ? "opacity-45" : ""} `} disabled={loading}>
        <div className="pr-2">
            {startIcon}
        </div>
        
        {text}
    </button>
}