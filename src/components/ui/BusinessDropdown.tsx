import * as React from "react"
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const services = [
    {
        title: "Audit Services",
        href: "/audit-services",
    },
    {
        title: "Accounting Services",
        href: "/accounting-services",
    },
    {
        title: "Taxation Services",
        href: "/tax-services",
    },
    {
        title: "Legal Services",
        href: "/legal-services",
    },
    {
        title: "Agricultural Business Services",
        href: "/farming",
    },
    {
        title: "Real Estate Business Services",
        href: "/real-estate",
    },
]

export function BusinessDropdown() {
    return (
        <DropdownMenuPrimitive.Root>
            <DropdownMenuPrimitive.Trigger asChild>
                <button className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-gray-900 ml-8">
                    Services
                    <ChevronDown className="h-4 w-4" />
                </button>
            </DropdownMenuPrimitive.Trigger>
            <DropdownMenuPrimitive.Portal>
                <DropdownMenuPrimitive.Content
                    className="z-50 min-w-[8rem] overflow-hidden rounded-md border bg-white p-1 text-gray-700 shadow-md animate-in data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2"
                    sideOffset={5}
                >
                    <div className="flex flex-col">
                        {services.map((service) => (
                            <DropdownMenuPrimitive.Item
                                key={service.href}
                                className="w-full text-left"
                            >
                                <a
                                    href={service.href}
                                    className="block w-full px-2 py-1.5 text-sm hover:bg-gray-100 rounded-sm"
                                >
                                    {service.title}
                                </a>
                            </DropdownMenuPrimitive.Item>
                        ))}
                    </div>
                </DropdownMenuPrimitive.Content>
            </DropdownMenuPrimitive.Portal>
        </DropdownMenuPrimitive.Root>
    )
} 