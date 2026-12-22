import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        className={cn(
          "flex min-h-[44px] w-full rounded-xl border border-[#D8D0C2] bg-white px-3.5 py-2 text-base text-[#25251F] placeholder:text-[#55554F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#515A38] disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";
