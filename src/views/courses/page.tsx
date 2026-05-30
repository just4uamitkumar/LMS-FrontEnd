"use client";

import { useSearchParams } from "next/navigation";
import { useGetPublicCoursesQuery } from "@/lib/redux/courseDiscoveryApi";
import DiscoveryFilters from "@/components/discovery/DiscoveryFilters";
import CourseGrid from "@/components/discovery/CourseGrid";
import Pagination from "@/components/ui/Pagination";

export default function CoursesDiscoveryPage() {
  const searchParams = useSearchParams();

  // Coerce search parameters types cleanly straight from the URL parameters
  const search = searchParams.get("search") || undefined;
  const category = searchParams.get("category") || undefined;
  const page = parseInt(searchParams.get("page") || "1", 10);
  const limit = 6; // Set clean, optimized pagination batch size constraints

  const { data, isLoading, isFetching } = useGetPublicCoursesQuery({
    search: search ?? "",
    category: category ?? "",
    page,
    limit,
  });
  return (
    <main className="min-h-screen bg-slate-50/50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Explore Courses
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Discover production-grade material crafted uniquely for modern
            enterprise engineers.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <DiscoveryFilters />

          <div className="flex-grow w-full">
            <CourseGrid
              courses={data?.courses || []}
              isLoading={isLoading || isFetching}
            />

            <Pagination
              currentPage={data?.currentPage || 1}
              totalPages={data?.totalPages || 1}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
