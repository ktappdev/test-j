import * as React from "react"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@radix-ui/react-dropdown-menu"
import { ChevronDown } from "lucide-react"

const businesses = [
    { name: "Home", href: "/main" },
    { name: "Agriculture", href: "/farming" },
    { name: "Real Estate", href: "/real-estate" },
    { name: "Auditing & Accounting", href: "/auditing" },
    { name: "Tax", href: "/tax" },
]

interface Props {
    theme?: "dark" | "light"
}

export function BusinessDropdown({ theme = "dark" }: Props) {
    const isLight = theme === "light";

    return (
        <DropdownMenu>
            <DropdownMenuTrigger className={`flex items-center px-5 py-2.5 rounded-lg text-base font-medium transition-all duration-200 ${isLight ? "text-slate-900/90 hover:text-slate-900 hover:bg-slate-900/10" : "text-white/90 hover:text-white hover:bg-white/10"}`}>
                Businesses
                <ChevronDown className="ml-2 h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className={`w-56 rounded-lg shadow-2xl py-2 z-[100] mt-2 ${isLight ? "bg-white border border-slate-200" : "bg-slate-900 border border-white/10"}`}>
                {businesses.map((business) => (
                    <DropdownMenuItem key={business.href} asChild>
                        <a
                            href={business.href}
                            className={`block px-4 py-3 text-base transition-colors ${isLight ? "text-slate-700 hover:bg-slate-100 hover:text-slate-900" : "text-white/80 hover:bg-white/10 hover:text-white"}`}
                        >
                            {business.name}
                        </a>
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
