import { createFileRoute, notFound, Outlet } from "@tanstack/react-router";
import { isSupportedLocale } from "@/lib/i18n-routing";

export const Route = createFileRoute("/$locale")({
  beforeLoad: ({ params }) => {
    if (!isSupportedLocale(params.locale)) {
      throw notFound();
    }
  },
  component: LocaleLayout,
});

function LocaleLayout() {
  return <Outlet />;
}
