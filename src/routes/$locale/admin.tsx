import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/$locale/admin")({
  beforeLoad: () => {
    throw redirect({
      to: "/admin",
      search: { section: "overview" },
      replace: true,
    });
  },
  component: () => null,
});
