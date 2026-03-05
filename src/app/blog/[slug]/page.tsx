import { notFound } from "next/navigation";
import React from "react";
import Image from "next/image";
import parse from 'html-react-parser'; 
import { getRequest } from "@/utils/ApiFunction/ApiGenericFunction";
import { BLOG } from "@/utils/constant/route";
import BlogContactForm from "@/components/UIComponent/BlogContactForm";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

// function to change the rich text editor text to normal 
const decodeHtml = (html: string): string => {
  return html
    .replace(/\\u003C/g, '<')
    .replace(/\\u003E/g, '>')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');
};

// SERVER COMPONENT
export default async function BlogDetail({ params }: PageProps) {
  const { slug } = await params;

  let blogData: any = null;

  try {
    const response = await getRequest(`${BLOG.GET_BY_SLUG}/${slug}`);
    console.log("slug url blog by slug ", BLOG.GET_BY_SLUG);
    if (response.status === "success") {
      blogData = response.data;
    }
  } catch (err) {
    console.error("Error fetching blog:", err);
  }

  // not 404 found
  if (!blogData) {
    notFound();
  }

  // function for scroll for Table of Contents
  const TableOfContentsClient = ({ items }: { items: any[] }) => {
    return (
      <nav className="text-sm">
        <ul className="space-y-3">
          {items.map((item: any) => (
            <li key={item._id || item.id}>
              <a
                className="text-gray-600 hover:text-red-500 transition-colors block leading-snug"
                href={`#${item._id || item.id}`}
              >
                {item.sectionTitle || item.title || item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    );
  };

  return (
    <>
      {/* Banner */}
      <div
        className="pt-16 sm:pt-20 min-h-[120px] sm:min-h-[160px] md:min-h-[200px] w-full flex items-center"
        style={{
          background:
            "linear-gradient(to right, rgb(201, 96, 66), rgb(206, 106, 156), rgb(85, 128, 206))",
        }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl text-white py-3 sm:py-5 md:py-7">
          <h1 className="text-[10px] sm:text-base md:text-lg lg:text-xl xl:text-2xl font-bold mb-2 sm:mb-3 leading-tight">
            {blogData.title}
          </h1>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {blogData.date && (
              <span className="border border-white px-1.5 sm:px-2 py-0.5 sm:py-1 rounded text-[9px] sm:text-xs">
                {new Date(blogData.date).toLocaleDateString()}
              </span>
            )}
            {blogData.category && (
              <span className="border border-white px-1.5 sm:px-2 py-0.5 sm:py-1 rounded text-[9px] sm:text-xs">
                {blogData.category}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 md:py-8 max-w-[1400px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8">
          {/* LEFT SIDEBAR */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="lg:sticky lg:top-24">
              {/* Author Section */}
              {blogData.author && (
                <div className="mb-6 pb-5 border-b border-gray-200">
                  <h6 className="text-xs font-semibold mb-3 text-gray-500 uppercase tracking-wide">
                    Written by
                  </h6>
                  <div className="flex items-center gap-3">
                    {blogData.authorImage && (
                      <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-gray-200">
                        <Image
                          src={blogData.authorImage}
                          alt={blogData.author}
                          width={48}
                          height={48}
                          className="object-cover w-full h-full"
                        />
                      </div>
                    )}
                    <h6 className="text-sm font-medium text-gray-800 leading-tight">
                      {blogData.author}
                    </h6>
                  </div>
                </div>
              )}

              {/* Table of Contents  */}
              {blogData.blogContent && blogData.blogContent.length > 0 && (
                <div>
                  <h6 className="text-xs font-semibold text-gray-500 mb-4 uppercase tracking-wide">
                    Table of Contents
                  </h6>
                  <TableOfContentsClient items={blogData.blogContent} />
                </div>
              )}
            </div>
          </aside>

          {/* MIDDLE - Blog Content */}
          <main className="lg:col-span-6">
            <article className="prose prose-gray max-w-none">
              {/* Description/Introduction */}
              {blogData.description && (
                <div className="text-gray-700 text-xs sm:text-sm md:text-base lg:text-base leading-relaxed mb-3 sm:mb-4 md:mb-5">
                  {parse(decodeHtml(blogData.description))}
                </div>
              )}

              {/* Featured Image */}
              {blogData.image && (
                <div className="my-4 sm:my-6 md:my-8">
                  <Image
                    src={blogData.image}
                    alt={blogData.title}
                    width={1200}
                    height={600}
                    className="rounded-lg w-full h-auto object-cover shadow-sm"
                  />
                </div>
              )}

              {/* Dynamic Sections */}
              {blogData.blogContent &&
                blogData.blogContent.map((section: any, idx: number) => (
                  <div key={section._id || idx}>
                    <h2
                      id={section._id || `section-${idx}`}
                      className="text-sm sm:text-base md:text-lg lg:text-xl font-bold text-gray-900 mt-5 sm:mt-7 md:mt-9 mb-2 sm:mb-3 md:mb-4 scroll-mt-24"
                    >
                      {section.sectionTitle}
                    </h2>
                    <div className="text-gray-700 text-xs sm:text-sm md:text-base lg:text-base leading-relaxed mb-3 sm:mb-4 md:mb-5">
                      {parse(decodeHtml(section.sectionDescription || ''))}
                    </div>
                  </div>
                ))}

              {/* If no sections, show full content -*/}
              {(!blogData.blogContent || blogData.blogContent.length === 0) &&
                blogData.content && (
                  <div className="text-gray-700 text-xs sm:text-sm md:text-base lg:text-base leading-relaxed">
                    {parse(decodeHtml(blogData.content))}
                  </div>
                )}
            </article>

            {/* Mobile Author Section */}
            {blogData.author && (
              <div className="lg:hidden mt-8 mb-6 pt-6 border-t-2 border-gray-200">
                <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                  {blogData.authorImage && (
                    <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-gray-300">
                      <Image
                        src={blogData.authorImage}
                        alt={blogData.author}
                        width={48}
                        height={48}
                        className="object-cover w-full h-full"
                      />
                    </div>
                  )}
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-wide mb-0.5">
                      Written by
                    </p>
                    <h6 className="text-sm font-semibold text-gray-800">
                      {blogData.author}
                    </h6>
                  </div>
                </div>
              </div>
            )}

            {/* Mobile Contact */}
            <div className="lg:hidden mt-6 p-4 bg-gradient-to-br from-blue-50 to-gray-50 rounded-xl border border-gray-200">
              <h3 className="text-sm font-bold text-gray-900 mb-1.5">
                Have a Project in Mind?
              </h3>
              <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                Let's discuss how we can help you succeed.
              </p>
              <a
                href="/contact"
                className="inline-block bg-red-500 text-white px-5 py-2.5 rounded-lg font-medium text-xs hover:bg-red-600 transition shadow-sm"
              >
                Get in Touch
              </a>
            </div>
          </main>



          {/* RIGHT SIDEBAR - Contact Form */}
          {/* ✅ RIGHT SIDEBAR - Contact Form */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="lg:sticky lg:top-24">
              <BlogContactForm />
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
