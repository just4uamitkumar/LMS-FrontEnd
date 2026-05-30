"use client";

import { CourseSection, Lecture } from "@/lib/redux/courseDiscoveryApi";
import React, { useState } from "react";
// import { CourseSection, Lecture } from "@/lib/redux/courseDiscoveryApi";

interface CourseSyllabusProps {
  sections: CourseSection[];
  onPreviewClick?: (lecture: Lecture) => void;
}

export const CourseSyllabus: React.FC<CourseSyllabusProps> = ({ sections, onPreviewClick }) => {
  // Store opened section IDs in local array state for multi-accordion expansion toggle capability
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>(
    sections.reduce((acc, section, index) => ({ ...acc, [section.id]: index === 0 }), {})
  );

  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    return mins > 0 ? `${mins} min` : `${seconds} sec`;
  };

  return (
    <div className="space-y-3">
      <h3 className="text-xl font-bold text-slate-800 tracking-tight mb-4">Course Content</h3>
      {sections.map((section, index) => {
        const isExpanded = !!expandedSections[section.id];
        return (
          <div key={section.id} className="border border-slate-200 rounded-lg overflow-hidden bg-white shadow-sm">
            {/* Accordion Trigger Header Bar */}
            <button
              onClick={() => toggleSection(section.id)}
              className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100/80 transition-colors text-left"
              type="button"
            >
              <div className="flex items-center space-x-3">
                <span className="text-xs font-semibold text-slate-400 bg-slate-200/60 px-2 py-0.5 rounded">
                  Section {index + 1}
                </span>
                <span className="font-medium text-slate-700">{section.title}</span>
              </div>
              <div className="flex items-center space-x-4 text-sm text-slate-500">
                <span>{section.lectures.length} lectures</span>
                <span className="transform transition-transform duration-200">
                  {isExpanded ? "▲" : "▼"}
                </span>
              </div>
            </button>

            {/* Accordion Content Drawer Box */}
            {isExpanded && (
              <div className="divide-y divide-slate-100 bg-white">
                {section.lectures.map((lecture:any) => (
                  <div key={lecture.id} className="flex items-center justify-between p-4 hover:bg-slate-50/50 transition-colors">
                    <div className="flex items-center space-x-3 text-sm">
                      <span className="text-slate-400">🎬</span>
                      <span className="text-slate-600 font-medium">{lecture.title}</span>
                    </div>
                    
                    <div className="flex items-center space-x-3 text-xs">
                      <span className="text-slate-400">{formatDuration(lecture.duration)}</span>
                      {lecture.isVideoPreview && onPreviewClick ? (
                        <button
                          onClick={() => onPreviewClick(lecture)}
                          className="text-blue-600 hover:text-blue-700 font-semibold underline bg-transparent border-0 cursor-pointer"
                          type="button"
                        >
                          Preview
                        </button>
                      ) : (
                        <span className="text-slate-400">🔒 Locked</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};