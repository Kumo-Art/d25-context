"use client"
import Link from "next/link"
import { Badge } from "./ui/badge"
import { useBox } from "@/context/BoxContext"
import { usePathname } from "next/navigation"
import NavLink from "./NavLink"

const SiteNav = () => {

    const {items} = useBox();
    const pathname = usePathname();

  return (
      <nav className="flex items-center gap-4 border-b border-zinc-200 px-8 py-4">
           <NavLink href="/">Bread Pitt</NavLink>
           <NavLink href="/box">Your Box</NavLink>
           
             <Badge className="ml-auto">{items.length}</Badge>
      </nav>
  )
}

export default SiteNav