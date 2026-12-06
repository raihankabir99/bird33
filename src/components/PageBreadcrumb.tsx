import { Fragment } from "react";
import { ChevronRight } from "lucide-react";
import { LocalizedLink } from "@/components/LocalizedLink";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  to?: string;
  search?: Record<string, unknown>;
}

interface PageBreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function PageBreadcrumb({ items, className }: PageBreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn("mb-6", className)}>
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground sm:text-sm">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <Fragment key={`${item.label}-${idx}`}>
              {idx > 0 && (
                <li aria-hidden="true" className="text-muted-foreground/60">
                  <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </li>
              )}
              <li
                className={cn(
                  isLast &&
                    "max-w-[11.5rem] truncate font-medium text-foreground sm:max-w-[20rem] md:max-w-md",
                )}
              >
                {item.to && !isLast ? (
                  <LocalizedLink
                    to={item.to}
                    search={item.search}
                    className="transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </LocalizedLink>
                ) : (
                  <span aria-current={isLast ? "page" : undefined}>{item.label}</span>
                )}
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
