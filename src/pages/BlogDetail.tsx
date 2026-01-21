import { useQuery } from "@tanstack/react-query";
import { fetchBlogs } from "../api/blogs";
import { useState } from "react";

export default function BlogList() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["blogs"],
    queryFn: fetchBlogs,
  });

  const [selectedBlog, setSelectedBlog] = useState(null);

  if (isLoading)
    return <p className="text-center mt-20">Loading...</p>;

  if (isError || !data)
    return <p className="text-center mt-20">Error loading blogs</p>;

  // Default featured = first blog
  const featured = selectedBlog || data[0];
  const latest = data.filter((b) => b.id !== featured.id);

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-14">
          <h1 className="text-4xl font-bold text-gray-900">
            CA Monk Blog
          </h1>
          <p className="mt-3 text-gray-500">
            Stay updated with the latest trends in finance, accounting, and career growth
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-12 gap-8">

          {/* LEFT — LATEST ARTICLES */}
          <aside className="col-span-4 space-y-4">
            <h2 className="font-semibold text-gray-800 mb-2">
              Latest Articles
            </h2>

            {latest.slice(0, 3).map((blog) => (
              <div
                key={blog.id}
                onClick={() => setSelectedBlog(blog)}
                className={`cursor-pointer bg-white rounded-xl p-4 border transition
                  ${featured.id === blog.id ? "border-indigo-600" : "hover:shadow-md"}
                `}
              >
                <div className="flex justify-between text-xs text-gray-400 mb-1">
                  <span className="uppercase text-indigo-600 font-semibold">
                    {blog.category[0]}
                  </span>
                  <span>{blog.date}</span>
                </div>

                <h3 className="font-semibold text-gray-900">
                  {blog.title}
                </h3>

                <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                  {blog.description}
                </p>
              </div>
            ))}
          </aside>

          {/* RIGHT — FEATURED ARTICLE */}
          <section className="col-span-8">
            <div className="bg-white rounded-2xl overflow-hidden border shadow-sm">
              <img
                src={featured.coverImage}
                alt={featured.title}
                className="w-full h-[360px] object-cover"
              />

              <div className="p-6">
                <div className="flex gap-4 text-sm text-gray-500">
                  <span className="uppercase text-indigo-600 font-semibold">
                    {featured.category[0]}
                  </span>
                  <span>5 min read</span>
                </div>

                <h2 className="mt-3 text-3xl font-bold text-gray-900">
                  {featured.title}
                </h2>

                <p className="mt-3 text-gray-600">
                  {featured.description}
                </p>

                <button className="mt-5 bg-indigo-600 text-white px-4 py-2 rounded-md text-sm hover:bg-indigo-700">
                  Share Article
                </button>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
