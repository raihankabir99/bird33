import { createFileRoute } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { resolveRouteLocale } from "@/lib/i18n-routing";
import { HomeView } from "@/components/views/HomeView";

export const Route = createFileRoute("/$locale/")({
  head: ({ params }) =>
    getSeoHeadData({
      path: "/",
      locale: resolveRouteLocale(params.locale),
      bilingualRoot: true,
    }),
  component: HomeView,
});
