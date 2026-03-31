import { CardSmall } from "@/components/newCard"
import { useParams } from "react-router-dom"

export default function ProductDetail() {
    const { id } = useParams()

    if (!id) {
        return (
            <div className="flex flex-col items-center justify-center h-screen">
                <h1 className="text-4xl font-bold mb-4">Product Detail</h1>
                <p className="text-lg text-gray-600">Product not found.</p>
            </div>
        )
    }

    const detail = [
        { id: 1, title: "Detail Laptop", content: "Kondisi: Bagus, Bekerja dengan baik, Tampilan Bagus" },
        { id: 2, title: "Detail Mouse", content: "Kondisi: Bagus, Bekerja dengan baik, Tampilan Bagus" },
        { id: 3, title: "Detail Keyboard", content: "Kondisi: Bagus, Bekerja dengan baik, Tampilan Bagus" },
        { id: 4, title: "Detail Monitor", content: "Kondisi: Bagus, Bekerja dengan baik, Tampilan Bagus" },
        { id: 5, title: "Detail Headset", content: "Kondisi: Bagus, Bekerja dengan baik, Tampilan Bagus" },
    ]

    const post = detail.find(p => p.id === parseInt(id || "0"))

  return (
    <div className="flex flex-col items-center justify-center pt-10">
      <CardSmall id={id} title={post?.title || "Detail Produk"} LitleDescription="Detail Produk" description={post?.content || "Deskripsi produk tidak tersedia."} footer={false} />
    </div>
  )
}