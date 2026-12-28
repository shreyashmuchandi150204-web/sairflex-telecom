import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: "default" | "narrow" | "wide";
}

export default function Container({
  children,
  className = "",
  size = "default",
}: ContainerProps) {
  const widthClass =
    size === "narrow"
      ? "max-w-4xl"
      : size === "wide"
        ? "max-w-[1440px]"
        : "max-w-7xl";

  return (
    <div className={`${widthClass} mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}
