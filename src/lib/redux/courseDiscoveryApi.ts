import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// ==========================================
// 1. SHARED DATA SCHEMAS & UTILITY INTERFACES
// ==========================================

export interface CourseDocument {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  instructor: {
    name: string;
    avatar?: string;
  };
  category: string;
  price: number;
  rating: number;
  totalStudents: number;
}

export interface DiscoveryQueryParams {
  search?: string;
  category?: string;
  page?: number;
  limit?: number;
}

export interface PaginatedCoursesResponse {
  courses: CourseDocument[];
  currentPage: number;
  totalPages: number;
  totalCourses: number;
}

// ==========================================
// 2. DAY 8 SPECIFIC DETAIL VIEW INTERFACES
// ==========================================

export interface Lecture {
  id: string;
  title: string;
  duration: number; // in seconds
  isVideoPreview: boolean;
  videoUrl?: string;
}

export interface CourseSection {
  id: string;
  title: string;
  lectures: Lecture[];
}

export interface CourseDetail {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  price: number;
  instructor: {
    name: string;
    bio?: string;
    avatarUrl?: string;
  };
  thumbnailUrl: string;
  category: string;
  sections: CourseSection[];
  totalLectures: number;
  totalDuration: number; // in seconds
}

// ==========================================
// 3. CORE API SLICE MODULE INFRASTRUCTURE
// ==========================================

export const courseDiscoveryApi = createApi({
  reducerPath: "courseDiscoveryApi",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1",
  }),
  endpoints: (builder) => ({
    /**
     * Fetch public courses using filters, sorting metrics, and server-side pagination indices.
     * Combines Day 7 strict types with Day 8 clean object payload serialization mapping.
     */
    getPublicCourses: builder.query<PaginatedCoursesResponse, DiscoveryQueryParams>({
      query: (params) => ({
        url: "/courses/discovery",
        method: "GET",
        params, // RTK Query automatically converts this object into "?search=val&category=val"
      }),
    }),

    /**
     * Retrieves unique operational strings representing active system course categories.
     * Restored from Day 7 foundations to keep layout sidebar widgets active.
     */
    getCategories: builder.query<string[], void>({
      query: () => "/courses/categories",
    }),

    /**
     * Fetches detailed syllabus metadata structures for a singular public course.
     * Newly injected module component layer for Day 8 player nodes and accordion hooks.
     */
    getCourseDetails: builder.query<CourseDetail, string>({
      query: (courseId) => `/courses/discovery/${courseId}`,
    }),
  }),
});

// ==========================================
// 4. AUTOMATED REACT HOOK EXPORTS
// ==========================================
export const {
  useGetPublicCoursesQuery,
  useGetCategoriesQuery,
  useGetCourseDetailsQuery,
} = courseDiscoveryApi;