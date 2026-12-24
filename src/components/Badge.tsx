import { BadgeColors } from "@/types/BadgeColors";

interface BadgeProps {
  children: string;
  color?: BadgeColors;
  className?: string;
}

export function Badge({
  children,
  color = BadgeColors.Default,
  className = "",
}: BadgeProps) {
  return (
    <span
      key={children}
      className={`${color} px-3 py-1 text-sm font-medium ${className}`}
    >
      {children}
    </span>
  );
}
