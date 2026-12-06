import type { ComponentProps } from "react";
import { Link } from "@tanstack/react-router";
import { useStore } from "@/context/store-context";
import { isNonLocalizedPath, toLocalizedRouterTarget } from "@/lib/i18n-routing";

type RouterLinkProps = ComponentProps<typeof Link>;

export interface LocalizedLinkProps extends Omit<RouterLinkProps, "to" | "params" | "search"> {
  to: string;
  params?: Record<string, string>;
  search?: unknown;
}

export function LocalizedLink({ to, params, search, ...rest }: LocalizedLinkProps) {
  const { locale } = useStore();
  const nonLocalized = isNonLocalizedPath(to);
  const targetTo = nonLocalized ? to : toLocalizedRouterTarget(to);
  const mergedParams = nonLocalized ? params : { ...params, locale };

  return (
    <Link
      to={targetTo as never}
      params={mergedParams as never}
      search={search as never}
      {...(rest as Record<string, unknown>)}
    />
  );
}
