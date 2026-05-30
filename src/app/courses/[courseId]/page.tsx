"use client";

import { useState, use } from "react";
import { useGetCourseDetailsQuery, Lecture } from "@/lib/redux/courseDiscoveryApi";
import { CourseSyllabus } from "@/views/courses/CourseSyllabus";
import { VideoPlayer } from "@/views/courses/VideoPlayer";

interface PageProps {
  params: Promise<{ courseId: string }>;
}

export default function CourseDetailPage({ params }: PageProps) {
  // Unwrap dynamic routing execution context safely using React.use() hook
  const { courseId } = use(params);
  
  const { data: course, isLoading, error } = useGetCourseDetailsQuery(courseId);
  const [activePreview, setActivePreview] = useState<Lecture | null>(null);

  if (isLoading) {
    return (
      <div className="container mx-auto max-w-7xl px-4 py-12 space-y-8 animate-pulse">
        <div className="h-8 bg-slate-200 rounded w-1/3" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <div className="h-4 bg-slate-200 rounded w-full" />
            <div className="h-4 bg-slate-200 rounded w-5/6" />
            <div className="h-4 bg-slate-200 rounded w-2/3" />
          </div>
          <div className="h-64 bg-slate-200 rounded-xl" />
        </div>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="container mx-auto px-4 py-16 text-center max-w-xl">
        <div className="p-6 bg-red-50 border border-red-200 rounded-xl">
          <h2 className="text-lg font-bold text-red-800">Failed to load course details</h2>
          <p className="text-sm text-red-600 mt-1">The asset route could be malformed or unavailable. Please return to the catalog.</p>
        </div>
      </div>
    );
  }

  // Determine fallback media source when no explicit item is actively clicked
  const defaultPreviewVideo = course.sections
    .flatMap((s:any) => s.lectures)
    .find((l:any) => l.isVideoPreview && l.videoUrl);

  const initialVideoUrl = activePreview?.videoUrl || defaultPreviewVideo?.videoUrl;
  const initialVideoTitle = activePreview?.title || defaultPreviewVideo?.title || "Course Trailer";

  return (
    <main className="min-h-screen bg-slate-50/50 py-10">
      <div className="container mx-auto max-w-7xl px-4">
        
        {/* Course Hero Header Layout */}
        <div className="mb-10 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 px-2.5 py-1 bg-blue-50 border border-blue-200 rounded-full">
            {course.category}
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
            {course.title}
          </h1>
          <p className="text-lg text-slate-600 max-w-4xl font-normal leading-relaxed">
            {course.subtitle}
          </p>
        </div>

        {/* Dynamic Structural Grid Framework */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Left Column Area: Descriptions & Content Outlines */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
              <h2 className="text-xl font-bold text-slate-800 tracking-tight">About this Course</h2>
              <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                {course.description}
              </p>
            </div>

            {/* Injected Interactive Accordion Syllabus */}
            <CourseSyllabus 
              sections={course.sections} 
              onPreviewClick={(lecture:any) => setActivePreview(lecture)} 
            />
          </div>

          {/* Right Column Area: Sticky Media Frame & Order Action Block */}
          <div className="lg:sticky lg:top-6 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-5">
              
              {initialVideoUrl ? (
                <VideoPlayer videoUrl={initialVideoUrl} title={initialVideoTitle} />
              ) : (
                <div className="w-full aspect-video rounded-xl overflow-hidden bg-slate-100 border border-slate-200 flex items-center justify-center">
                  <img src={course.thumbnailUrl} alt={course.title} className="w-full h-full object-cover" />
                </div>
              )}

              <div className="space-y-3">
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-black text-slate-900">${course.price}</span>
                  <span className="text-xs text-slate-400 line-through font-medium">
                    ${(course.price * 1.4).toFixed(0)}
                  </span>
                </div>
                
                <button 
                  className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold rounded-lg transition-colors shadow-sm text-sm"
                  onClick={() => alert("Connecting seamlessly to Day 9 Enrollment Pipeline Hook...")}
                  type="button"
                >
                  Enroll in Course
                </button>
                <p className="text-center text-xs text-slate-400 font-medium">
                  30-Day Money-Back Guarantee • Lifetime Access Includes All Updates
                </p>
              </div>

              <div className="border-t border-slate-100 pt-4 space-y-2.5 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span className="text-slate-400 font-medium">Instructor:</span>
                  <span className="font-semibold text-slate-700">{course.instructor.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-medium">Total Lectures:</span>
                  <span className="font-semibold text-slate-700">{course.totalLectures} modules</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 font-medium">Total Duration:</span>
                  <span className="font-semibold text-slate-700">
                    {Math.round(course.totalDuration / 3600)} total hours
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </main>
  );
}