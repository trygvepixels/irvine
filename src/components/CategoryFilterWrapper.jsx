"use client";

import { Suspense } from "react";
import CategoryFilter from "./products/CategoryFilter";
 
export default function CategoryFilterWrapper() {
  return (
    <Suspense fallback={<div>Loading filters...</div>}>
      <CategoryFilter />
    </Suspense>
  );
}
