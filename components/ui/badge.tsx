import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-deep-space text-white shadow hover:bg-deep-space/80",
        secondary:
          "border-transparent bg-quantum-cyan/20 text-quantum-cyan hover:bg-quantum-cyan/30",
        destructive:
          "border-transparent bg-danger text-white shadow hover:bg-danger/80",
        outline: "text-foreground border-border",
        success:
          "border-transparent bg-success/20 text-success hover:bg-success/30",
        warning:
          "border-transparent bg-warning/20 text-warning hover:bg-warning/30",
        purple:
          "border-transparent bg-nebula-purple/20 text-nebula-purple hover:bg-nebula-purple/30",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
