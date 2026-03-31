import { CardSmall } from "@/components/newCard"
import { useState } from "react"

const products = [
  { id: 1, name: 'Laptop', price: 1000 },
  { id: 2, name: 'Mouse', price: 50 },
  { id: 3, name: 'Keyboard', price: 100 },
  { id: 4, name: 'Monitor', price: 200 },
  { id: 5, name: 'Headset', price: 150 },
]

export default function Products() {
    // const [counter, setCounter] = useState<Record<number, number>>({})
    // const [cart, setCart] = useState<{
    // id: number;
    // name: string;
    // price: number;
    // qty: number;
    // }[]>([]);


    // const handleBuy = (id:number) => {
    //     setCounter(prev => ({
    //         ...prev,
    //         [id]: (prev[id] || 0) + 1
    //     }));
    // };

  return (
    <>
        <div className="flex flex-wrap justify-center gap-4 mt-4">
            {/* {products.map(product => (
                <CardSmall key={product.id} title={product.name} LitleDescription={`Harga: $${product.price}`} description="Deskripsi produk" eventOnClick={() => {handleBuy(product.id)}} counter={counter[product.id] || 0}  />
            ))} */}
            {products.map(product => (
                <CardSmall key={product.id} id={product.id.toString()} title={product.name} LitleDescription={`Harga: $${product.price}`} description="Deskripsi produk" footer={true} />
            ))}
        </div>
    </>
  )
}