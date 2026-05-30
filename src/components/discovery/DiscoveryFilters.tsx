
import { useGetCategoriesQuery } from "@/lib/redux/courseDiscoveryApi";
import { usePathname, useSearchParams } from "next/navigation";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function DiscoveryFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const [searchTerm, setSearchTerm] = useState(searchParams.get("search") || "");
  const activeCategory = searchParams.get("category") || "all";

  const { data: categories = [], isLoading } = useGetCategoriesQuery();

  // Debounce manual search input strings to avoid excessive network hammering
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      const current = new URLSearchParams(Array.from(searchParams.entries()));
      if (searchTerm) {
        current.set("search", searchTerm);
      } else {
        current.delete("search");
      }
      current.set("page", "1"); // Reset index safely to page 1 on search mutations
      router.push(`${pathname}?${current.toString()}`);
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, pathname, router, searchParams]);

  const handleCategorySelect = (category: string) => {
    const current = new URLSearchParams(Array.from(searchParams.entries()));
    if (category === "all") {
      current.delete("category");
    } else {
      current.set("category", category);
    }
    current.set("page", "1"); // Reset index safely to page 1 on category mutations
    router.push(`${pathname}?${current.toString()}`);
  };

  return (
    <div className="w-full lg:w-64 flex flex-col gap-6 p-4 bg-white border border-slate-200 rounded-xl shadow-sm">
      <div>
        <label className="text-sm font-semibold text-slate-700 block mb-2">Search Catalog</label>
        <input
          type="text"
          placeholder="What do you want to learn?..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
        />
      </div>

      <div>
        <label className="text-sm font-semibold text-slate-700 block mb-3">Browse Categories</label>
        {isLoading ? (
          <div className="flex flex-col gap-2 animate-pulse">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-8 bg-slate-100 rounded-md w-full" />
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap lg:flex-col gap-2">
            <button
              onClick={() => handleCategorySelect("all")}
              className={`px-3 py-1.5 rounded-lg text-left text-sm font-medium transition-all w-auto lg:w-full ${
                activeCategory === "all"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-slate-50 hover:bg-slate-100 text-slate-600"
              }`}
            >
              All Sub-Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategorySelect(cat)}
                className={`px-3 py-1.5 rounded-lg text-left text-sm font-medium capitalize transition-all w-auto lg:w-full ${
                  activeCategory === cat
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-slate-50 hover:bg-slate-100 text-slate-600"
                }`}
              >
                {cat.toLowerCase().replace(/_/g, " ")}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}