import { Link, Outlet } from "react-router-dom"

const posts = [
    { id: 1, title: "Post 1" }, 
    { id: 2, title: "Post 2" }, 
    { id: 3, title: "Post 3" }
]

export default function Posts() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-4xl font-bold mb-4">Posts</h1>
      {posts.map(post => (
        <div key={post.id} className="bg-white shadow-md rounded-lg p-4 mb-4 w-full max-w-md">
          <h2 className="text-2xl font-bold mb-2">{post.title}</h2>
          <Link to={post.id.toString()} className="text-blue-500 hover:text-blue-700">
            Read More
          </Link>
        </div>
      ))}

      <Outlet></Outlet>
    </div>
  )
}