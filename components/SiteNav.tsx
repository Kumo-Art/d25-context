"use client"
import Link from "next/link"
import { Badge } from "./ui/badge"
import { useBox } from "@/context/BoxContext"

const SiteNav = () => {

    const {items} = useBox();

  return (
      <nav className="flex items-center gap-4 border-b border-zinc-200 px-8 py-4">
             <Link href="/" className="text-lg font-bold">Bread Pitt</Link>
             <Link href="/box" className="text-zinc-600">Your box</Link>
             <Badge className="ml-auto">{items.length}</Badge>
      </nav>
  )
}

export default SiteNav