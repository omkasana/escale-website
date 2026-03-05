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
    <div className="group bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

      {/* Image */}
      <div className="relative h-52 w-full bg-gray-100">
        {coverImage && (
          <Image
            src={coverImage}
            alt={blog.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            priority={false}
          />
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col h-full">

        <h2 className="text-lg md:text-xl font-semibold text-primary-800 mb-3 line-clamp-2 group-hover:text-accent transition">
          {blog.title}
        </h2>

        <p className="text-gray-600 text-sm line-clamp-3 mb-6 flex-grow">
          {excerpt || "Read more..."}
        </p>

        <div className="flex items-center justify-between text-xs text-gray-500 mt-auto">
          {blog.author && (
            <span className="font-medium">{blog.author}</span>
          )}

          {blog.createdAt && (
            <time dateTime={blog.createdAt}>
              {new Date(blog.createdAt).toLocaleDateString()}
            </time>
          )}
        </div>

      </div>
    </div>
  );
};

export default BlogCard;