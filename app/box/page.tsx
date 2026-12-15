"use client";
import { useBox } from "@/context/BoxContext"

export default function BoxPage() {
    const { items } = useBox();
    return (
        <main className="mx-auto max-w-2xl p-8">
            <h1 className="mb-6 text-3xl font-bold">Your box</h1>

              {/*ternary operator basically an if else statement */}
            {items.length === 0 ? (
                <p className="text-zinc-500">Nothing in the box yet.</p>
            ) : (
                <ul className="space-y-2">
                    {items.map((item, index) => (
                        <li key={index} className="text-zinc-900">{item.name}</li>
                    ))}
                </ul>
            )}
        </main>
    )
}