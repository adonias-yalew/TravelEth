import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority" 
import { cn } from "@/lib/utils" 

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500/20 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-green-700 text-white hover:bg-green-800 shadow-sm hover:shadow-md",
        destructive: "bg-red-600 text-white hover:bg-red-700",
        outline: "border-2 border-stone-200 bg-white text-stone-700 hover:border-green-600 hover:text-green-700",
        secondary: "bg-stone-100 text-stone-800 hover:bg-stone-200",
        ghost: "hover:bg-stone-100 text-stone-700",
        link: "text-green-700 underline-offset-4 hover:underline",
        gradient: "bg-gradient-to-r from-green-700 to-green-800 text-white hover:from-green-800 hover:to-green-900 shadow-sm hover:shadow-md",
        gold: "bg-gradient-to-r from-yellow-400 to-amber-400 text-green-900 hover:shadow-md font-bold",
      },
      size: {
        default: "h-11 px-6 py-3",
        sm: "h-9 rounded-lg px-4 py-2 text-xs",
        lg: "h-12 rounded-xl px-8 py-4 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
