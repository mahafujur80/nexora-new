import * as React from "react";
import { FiChevronDown } from "react-icons/fi";
import { cn } from "@/lib/utils";

const Select = React.forwardRef(({ className, children, ...props }, ref) => (
  <div className="relative inline-flex items-center w-full sm:w-auto">
    <select
      ref={ref}
      className={cn(
        "h-10 w-full appearance-none rounded-lg border border-input bg-background pl-3 pr-9 py-2 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer",
        className,
      )}
      {...props}
    >
      {children}
    </select>
    <FiChevronDown className="pointer-events-none absolute right-3 h-4 w-4 text-muted-foreground" />
  </div>
));
Select.displayName = "Select";

export { Select };
