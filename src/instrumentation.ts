import type { Instrumentation } from "next";

/**
 * Logs every server error (pages, layouts, server actions, route handlers, middleware) as one line
 * in Vercel's runtime logs. `digest` is the same code the error screens show, so a visitor's
 * "Error code: …" can be searched for in the logs.
 */
export const onRequestError: Instrumentation.onRequestError = async (err, request, context) => {
  const e = err as Error & { digest?: string };
  console.error(
    "[server-error]",
    JSON.stringify({
      digest: e.digest,
      message: e.message,
      method: request.method,
      path: request.path,
      routerKind: context.routerKind,
      routePath: context.routePath,
      routeType: context.routeType,
      renderSource: context.renderSource,
    }),
  );
};
