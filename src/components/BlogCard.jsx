import React from "react";

const BlogCard = ({ image, category, title, summary, author, date }) => {
    console.log(image);
  return (
    <div className="w-full">
      <img
        src={image}
        alt={title}
        className="w-full h-64 object-cover rounded-md"
      />
      <div className="mt-4">
        <p className="text-sm text-[#FFA137] font-semibold">{category}</p>
        <h3 className="text-xl font-semibold text-gray-900 mt-1">{title}</h3>
        <p className="text-gray-600 mt-2">{summary}</p>
        <div className="mt-4 text-sm text-gray-800 font-medium">
          {author}
        </div>
        <div className="text-sm text-gray-500">{date}</div>
      </div>
    </div>
  );
};

export default BlogCard;