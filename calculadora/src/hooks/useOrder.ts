import { useState } from "react"
import type { MenuItem, OrderItem } from "../types"

export default function UseOrder() {

    const [order, setOrder] = useState<OrderItem[]>([])
    const [tip, setTip] = useState<number>(0)

    const addItem = (item: MenuItem) => {

        const ItemExist = order.find(orderItem => orderItem.id === item.id)

        if (ItemExist) {
            const updatedOrder = order.map(orderItem => orderItem.id === item.id ? { ...orderItem, quantity: orderItem.quantity + 1 } : orderItem)

            setOrder(updatedOrder)
        } else {
            const newItem = { ...item, quantity: 1 }
            setOrder([...order, newItem])
        }



    }

    const removeItem = (id: MenuItem['id']) => {
        const updatedOrder = order.filter(orderItem => orderItem.id !== id)
        setOrder(updatedOrder)
    }

    const placeOrder = () => {
        // Lógica para procesar el pedido
       setOrder([])
       setTip(0)
    }

    return {
        order,
        tip,
        setTip,
        addItem,
        removeItem,
        placeOrder
    }

}