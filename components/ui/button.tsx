import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-xl text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#515A38] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default: "bg-[#515A38] text-white hover:bg-[#3F472B]",
        secondary: "bg-[#F4F0E8] text-[#25251F] border border-[#D8D0C2] hover:bg-[#EAE3D5]",
        outline: "border border-[#D8D0C2] bg-white text-[#25251F] hover:bg-[#F4F0E8]",
        ghost: "hover:bg-[#EAE3D5] text-[#25251F]",
        destructive: "bg-rose-700 text-white hover:bg-rose-800",
      },
      size: {
        default: "px-5 py-2.5 text-sm",
        sm: "min-h-[40px] rounded-lg px-3.5 text-sm",
        lg: "min-h-[48px] rounded-xl px-6 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button ref={ref} className={cn(buttonVariants({ variant, size, className }))} {...props} />
  )
);
Button.displayName = "Button";
