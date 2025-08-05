 import React from "react";
 import i1 from "@/assets/home-images/i1.png"
 import i2 from "@/assets/home-images/i2.png"
 import i3 from "@/assets/home-images/i3.png"
 import i4 from "@/assets/home-images/i4.png"
import Image from "next/image";
const BlogSection = () => {
 const posts = [
  {
    image: i3, // replace with actual local image or hosted link
    category: "Our Vision",
    title: "All Your Hospitality Needs, One Global Source",
    summary:
      "A turnkey solution for complex hospitality requirements — from concept to completion with unmatched design, manufacturing, and support.",
    author: "Irvine Hospitality",
    date: "Since 2005",
  },
  {
    image: i1,
    category: "Expertise",
    title: "ADVISE, DESIGN, BUILD, FURNISH, SUSTAIN",
    summary:
      "We create spaces that transform — enhancing guest experience and driving long-term value with integrated FF&E services.",
    author: "Irvine Hospitality",
    date: "400+ Projects",
  },
  {
    image: i2,
    category: "Process",
    title: "A Transparent Approach to FF&E Delivery",
    summary:
      "From proposal development and material sourcing to quality assurance and post-delivery support — we manage every phase with clarity.",
    author: "Irvine Hospitality",
    date: "Global Operations",
  },
  {
    image: i4,
    category: "Client Success",
    title: "Helping Businesses Thrive With Design & Delivery",
    summary:
      "Read how we’ve helped hotel owners and operators succeed with fast execution, global sourcing, and personalized support.",
    author: "Saurabh Dutta, CEO – Green Revolution Co.",
    date: "Client Testimonial",
  },
];
  return (
    <section className="bg-white py-16 px-6 mt-20 lg:px-16">
      <div className="max-w-7xl mx-auto text-center mb-12">
        <p className="text-zinc-50 px-4 py-1 rounded-full inline-block   bg-[#002C52] font-semibold">Blog</p>
        <h2 className="text-4xl font-bold text-[gray-900] mt-2">
          Innovate, Design, Thrive
        </h2>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Welcome to your hub for insights on business, technology, and design.
          Here, we explore the intersections of innovation and creativity.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {posts.map((post, index) => (
          <BlogCard key={index} {...post} />
        ))}
      </div>
    </section>
  );
};

export default BlogSection;



const BlogCard = ({ image, category, title, summary, author, date }) => {
    console.log(image);
  return (
    <div className="w-full border-zinc-200 border rounded-md overflow-hidden">
      <Image
        src={image}
        alt={title}
        className="w-full h-64 object-cover rounded-md"
      />
      <div className="mt-4 px-4 pb-4">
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