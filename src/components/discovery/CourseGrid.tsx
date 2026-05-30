import Image from "next/image";
import { CourseDocument } from "@/lib/redux/courseDiscoveryApi";

interface CourseGridProps {
  courses: CourseDocument[];
  isLoading: boolean;
}

export default function CourseGrid({ courses, isLoading }: CourseGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
        {[1, 2, 3, 4, 5, 6].map((idx) => (
          <div key={idx} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm animate-pulse">
            <div className="bg-slate-200 h-44 w-full" />
            <div className="p-4 flex flex-col gap-3">
              <div className="h-4 bg-slate-200 rounded w-1/4" />
              <div className="h-6 bg-slate-200 rounded w-full" />
              <div className="h-4 bg-slate-200 rounded w-2/3" />
              <div className="h-8 bg-slate-200 rounded mt-2 w-full" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (courses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 bg-white border border-slate-200 rounded-xl text-center shadow-sm w-full">
        <h3 className="text-lg font-bold text-slate-800 mb-1">No courses found</h3>
        <p className="text-sm text-slate-500 max-w-sm">
          {`We couldn't find any results matching your search queries. Try adjusting your vocabulary or filtering parameters!`}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
      {courses.map((course) => (
        <div
          key={course.id}
          className="group bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col h-full"
        >
          <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
            <Image
              src={course.thumbnail || "/placeholder-course.png"}
              alt={course.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>

          <div className="p-4 flex flex-col flex-grow gap-2">
            <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md self-start uppercase tracking-wider">
              {course.category.replace(/_/g, " ")}
            </span>
            <h3 className="text-base font-bold text-slate-800 line-clamp-2 group-hover:text-blue-600 transition-colors">
              {course.title}
            </h3>
            <p className="text-xs text-slate-500 line-clamp-2 mb-2">{course.description}</p>

            <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <div className="h-6 w-6 rounded-full bg-slate-200 relative overflow-hidden text-[10px] flex items-center justify-center font-bold text-slate-600">
                  {course.instructor.avatar ? (
                    <Image src={course.instructor.avatar} alt={course.instructor.name} fill />
                  ) : (
                    course.instructor.name.charAt(0)
                  )}
                </div>
                <span className="text-xs font-medium text-slate-600 truncate max-w-[100px]">
                  {course.instructor.name}
                </span>
              </div>
              <span className="text-base font-black text-slate-900">
                {course.price === 0 ? "Free" : `$${course.price.toFixed(2)}`}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}