import { useQuery } from "@tanstack/react-query";
import { fetchBlogs } from "../api/blogs";
import BlogCard from "../components/BlogCard";

export default function BlogList() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["blogs"],
    queryFn: fetchBlogs,
  });

  if (isLoading) return <p className="text-center mt-10">Loading...</p>;
  if (isError) return <p className="text-center text-red-500">Error</p>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center">CA Monk Blog</h1>
      <p className="text-center text-gray-500 mt-2">
        Stay updated with finance & career trends
      </p>

      <div className="grid md:grid-cols-3 gap-6 mt-10">
        {data?.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>
    </div>
  );
}
