import { cn } from "@/utils/cn";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "text" | "circular" | "rectangular";
}

export const Skeleton: React.FC<SkeletonProps> = ({ 
  className, 
  variant = "rectangular", 
  ...props 
}) => {
  return (
    <div
      className={cn(
        "animate-pulse bg-gray-200",
        variant === "text" && "h-4 w-full rounded",
        variant === "circular" && "h-12 w-12 rounded-full",
        variant === "rectangular" && "h-32 w-full rounded-md",
        className
      )}
      {...props}
    />
  );
};