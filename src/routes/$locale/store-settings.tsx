import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/$locale/store-settings")({
  beforeLoad: () => {
    throw redirect({
      to: "/admin",
      search: { section: "appearance" },
      replace: true,
    });
  },
  component: () => null,
});
