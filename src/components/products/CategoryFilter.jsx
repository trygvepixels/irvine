"use client";
import { useSearchParams, useRouter } from "next/navigation";

const categories = [
  "Seating",
  "Lighting",
  "Casegoods",
  "Window Treatment",
  "Art",
  "Mirrors",
  "Bed Sets",
  "Equipment",
];

export default function CategoryFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selected = searchParams.get("category");

  const handleClick = (cat) => {
    const params = new URLSearchParams(searchParams);
    if (cat === selected) {
      params.delete("category");
    } else {
      params.set("category", cat);
    }
    router.push(`?${params.toString()}`);
  };

  return (
    <div className="flex flex-col gap-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => handleClick(cat)}
          className={`px-3 py-1 text-sm rounded-full border ${
            selected === cat ? "bg-blue-600 text-white" : "bg-white"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
