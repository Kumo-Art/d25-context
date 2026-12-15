"use client"
import { MenuItem } from "@/types/menu"
import { Card } from "./ui/card"
import { Button } from "./ui/button"
import { useBox } from "@/context/BoxContext";



const MenuItemCard = ({item}: {item: MenuItem}) => {

   const {addItem} = useBox();

  return (
    <Card className="flex items-center gap-3">
          <span className="font-medium text-zinc-900">{item.name}</span>
          <span className="text-zinc-500">{item.price}</span>
          <Button className={"ml-auto"} onClick={() => addItem(item)}>Add to box</Button>
    </Card>
  )
}

export default MenuItemCard