import * as React from "react"
import { cn } from "@repo/utils"

const Avatar = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full bg-gray-100 items-center justify-center text-sm font-medium",
      className
    )}
    {...props}
  />
))
Avatar.displayName = "Avatar"

export { Avatar }
