import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/shared/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300",
        success: "bg-success-50 dark:bg-success-900/30 text-success-700 dark:text-success-300",
        danger: "bg-danger-50 dark:bg-danger-900/30 text-danger-700 dark:text-danger-300",
        muted: "bg-muted text-muted-foreground",
        transfer: "bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300",
        payment: "bg-orange-50 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300",
        investment: "bg-violet-50 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300",
        purchase: "bg-pink-50 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300",
        salary: "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300",
        pix: "bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300",
        deposit: "bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300",
        refund: "bg-cyan-50 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300",
        withdrawal: "bg-rose-50 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
