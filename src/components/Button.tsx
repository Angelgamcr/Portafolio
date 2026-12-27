import { ButtonColor } from "@/types/ButtonColors"




interface ButtonProps {
    children: React.ReactNode,
    tag?: "button" | "a",
    type?: "button" | "submit" | "reset",
    color?: ButtonColor
    onClick?: () => void,
    href?: string,
    name?: string,
    value?: string,
    className?: string,
}

export function Button({ children, tag = "button", type = "button", onClick, href, color, name, value, className }: ButtonProps) {

    return (
        <>
            {tag === "a" ? (
                <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${color ? color : ButtonColor.BLUE} 
                        px-8 py-4 rounded-lg font-semibold transition shadow-lg hover:shadow-xl flex items-center justify-center gap-2 ${className ?? ""}`}
                >
                    {children}
                </a>
            ) : (
                <button
                    type={type}
                    onClick={onClick}
                    name={name}
                    value={value}
                    className={`${color ? color : ButtonColor.LIGHT} 
                         px-8 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition shadow-lg hover:shadow-xl ${className ?? ""}`}
                >
                    {children}
                </button>
            )}

        </>
    )
}
