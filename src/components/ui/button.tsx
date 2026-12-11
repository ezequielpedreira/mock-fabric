import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[13px] text-sm font-extrabold transition-[transform,box-shadow,background-color,border-color,color,opacity] duration-150 focus-visible:outline-none active:translate-y-0.5 disabled:pointer-events-none disabled:cursor-not-allowed disabled:border-border disabled:bg-muted disabled:text-muted-foreground disabled:shadow-none [&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "fabric-action fabric-action-strong",
        destructive:
          "border border-destructive bg-destructive text-destructive-foreground shadow-[0_4px_0_#a52f3e] hover:bg-[#c84951] active:shadow-[0_2px_0_#a52f3e]",
        outline: "fabric-action fabric-action-subtle",
        secondary:
          "border border-border bg-card text-foreground shadow-[0_1px_2px_rgba(29,25,48,0.06)] hover:border-primary/30 hover:bg-muted",
        ghost:
          "border border-transparent text-muted-foreground hover:bg-secondary hover:text-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        hero: "fabric-action fabric-action-strong",
      },
      size: {
        default: "h-12 px-4 py-2",
        sm: "h-10 min-w-10 px-3 text-xs",
        lg: "h-12 px-5",
        xl: "h-12 px-5 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

// buttonVariants is intentionally exported for components that need button styling with asChild.
// eslint-disable-next-line react-refresh/only-export-components
export { Button, buttonVariants };
