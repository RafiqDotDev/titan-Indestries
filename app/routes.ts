import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("solutions", "routes/solutions.tsx"),
  route("capabilities", "routes/capabilities.tsx"),
  route("rfid-telemetry", "routes/rfid-telemetry.tsx"),
  route("configurator", "routes/configurator.tsx"),
] satisfies RouteConfig;
