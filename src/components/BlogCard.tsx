import type { Blog } from "../types/blog";
import { Link } from "react-router-dom";

interface Props {
  blog: Blog;
}

export default function BlogCard({ blog }: Props) {
  return (
    <Link
      to={`/blog/${blog.id}`}
      className="block bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden"
    >
      <img
        src={blog.coverImage}
        alt={blog.title}
        className="h-48 w-full object-cover"
      />

      <div className="p-4 space-y-2">
        <div className="text-sm text-gray-500">
          {blog.category.join(", ")} • {blog.date}
        </div>

        <h2 className="text-lg font-semibold text-gray-900">
          {blog.title}
        </h2>

       <p className="text-sm text-gray-600 leading-relaxed">

          {blog.description}
        </p>
      </div>
    </Link>
  );
}
