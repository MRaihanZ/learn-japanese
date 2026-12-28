import type { ButtonHTMLAttributes, ReactNode } from "react";

export interface GroupFilterButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  active?: boolean;
}

export default function GroupFilterButton({
  children,
  active = false,
  type = "button",
  className = "",
  ...props
}: GroupFilterButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex cursor-pointer items-center justify-center rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2b4c7e] focus-visible:ring-offset-1 ${
        active
          ? "border-[#2b4c7e] bg-[#2b4c7e] text-white"
          : "border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-50"
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
