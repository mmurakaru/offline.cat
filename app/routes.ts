import {
  index,
  layout,
  prefix,
  type RouteConfig,
  route,
} from "@react-router/dev/routes";
import { DEFAULT_LOCALE, LOCALES } from "./lib/locales";

const baseRoutes = [
  index("routes/_index.tsx", { id: "routes/_index" }),
  route("create", "routes/create.tsx", { id: "routes/create" }),
  route("settings", "routes/settings.tsx", { id: "routes/settings" }),
  route("translate/:fileId", "routes/translate.$fileId.tsx", {
    id: "routes/translate.$fileId",
  }),
];
const alternatePrefixes = LOCALES.filter((l) => l !== DEFAULT_LOCALE);

export default [
  layout("routes/lang-layout.tsx", [
    ...baseRoutes,
    ...alternatePrefixes.flatMap((locale) =>
      prefix(
        locale,
        baseRoutes.map((route) => ({ ...route, id: `${locale}-${route.id}` })),
      ),
    ),
  ]),
] satisfies RouteConfig;
