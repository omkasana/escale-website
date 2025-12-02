// components/UIComponent/BlogCard/index.tsx
import React from "react";
import Image from "next/image";

interface BlogCardProps {
  blog: {
    _id: string;
    title: string;
    image?: string;
    coverImage?: string;
    description?: string;
    content?: string;
    createdAt?: string;
    author?: string;
  };
  excerpt?: string;
}

const BlogCard: React.FC<BlogCardProps> = ({ blog, excerpt }) => {
  const coverImage = blog.coverImage || blog.image;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer">
      {/* ✅ Always show image container */}
      <div className="relative h-48 w-full bg-gradient-to-br from-purple-100 to-blue-100">
        {coverImage && (
          <Image
            src={coverImage}
            alt={blog.title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
          {blog.title}
        </h3>

        <p className="text-gray-600 text-sm line-clamp-3 mb-4">
          {excerpt || "Read more..."}
        </p>

        <div className="flex items-center justify-between text-sm text-gray-500">
          {blog.author && <span>{blog.author}</span>}
          {blog.createdAt && (
            <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
