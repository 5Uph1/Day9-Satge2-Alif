import { useParams } from "react-router-dom"

export default function PostDetail() {
    const { id } = useParams()

    if (!id) {
        return (
            <div className="flex flex-col items-center justify-center h-screen">
                <h1 className="text-4xl font-bold mb-4">Post Detail</h1>
                <p className="text-lg text-gray-600">Post not found.</p>
            </div>
        )
    }

    const detail = [
        { id: 1, title: "Post 1", content: "This is the content of Post 1" },
        { id: 2, title: "Post 2", content: "This is the content of Post 2" },
        { id: 3, title: "Post 3", content: "This is the content of Post 3" }
    ]

    const post = detail.find(p => p.id === parseInt(id || "0"))

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-4xl font-bold mb-4">Post Detail { post?.id }</h1>
      <p className="text-lg text-gray-600">{ post?.content }</p>
    </div>
  )
}