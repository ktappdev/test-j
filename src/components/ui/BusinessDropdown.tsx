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

export function BusinessDropdown() {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center text-white/90 hover:text-white hover:bg-white/10 px-5 py-2.5 rounded-lg text-base font-medium transition-all duration-200">
                Businesses
                <ChevronDown className="ml-2 h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 bg-slate-900 rounded-lg shadow-2xl py-2 z-[100] border border-white/10 mt-2">
                {businesses.map((business) => (
                    <DropdownMenuItem key={business.href} asChild>
                        <a
                            href={business.href}
                            className="block px-4 py-3 text-base text-white/80 hover:bg-white/10 hover:text-white transition-colors"
                        >
                            {business.name}
                        </a>
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
