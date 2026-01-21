import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBlog } from "../api/blogs";
import { useNavigate } from "react-router-dom";

export default function CreateBlog() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [form, setForm] = useState({
    title: "",
    category: "",
    description: "",
    content: "",
    coverImage: "",
  });

  const mutation = useMutation({
    mutationFn: createBlog,
    onSuccess: () => {
      queryClient.invalidateQueries(["blogs"]);
      navigate("/blogs");
    },
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    mutation.mutate({
      ...form,
      category: form.category.split(",").map((c) => c.trim().toUpperCase()),
      date: new Date().toISOString(),
    });
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow">

        <h1 className="text-2xl font-bold mb-6">Post a New Blog</h1>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            name="title"
            placeholder="Blog Title"
            value={form.title}
            onChange={handleChange}
            required
            className="w-full border rounded-md px-4 py-2"
          />

          <input
            name="category"
            placeholder="Category (e.g. Finance, Tech)"
            value={form.category}
            onChange={handleChange}
            required
            className="w-full border rounded-md px-4 py-2"
          />

          <input
            name="coverImage"
            placeholder="Cover Image URL"
            value={form.coverImage}
            onChange={handleChange}
            required
            className="w-full border rounded-md px-4 py-2"
          />

          <textarea
            name="description"
            placeholder="Short Description"
            value={form.description}
            onChange={handleChange}
            rows={3}
            required
            className="w-full border rounded-md px-4 py-2"
          />

          <textarea
            name="content"
            placeholder="Full Blog Content"
            value={form.content}
            onChange={handleChange}
            rows={6}
            required
            className="w-full border rounded-md px-4 py-2"
          />

          <button
            type="submit"
            disabled={mutation.isLoading}
            className="bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700"
          >
            {mutation.isLoading ? "Posting..." : "Publish Blog"}
          </button>

        </form>
      </div>
    </div>
  );
}
