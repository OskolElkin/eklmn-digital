import { createFileRoute } from "@tanstack/react-router";
import { auth, authConfigured } from "@/lib/auth/server";

function handleAuth({ request }: { request: Request }) {
  return authConfigured ? auth.handler(request) : new Response(null, { status: 404 });
}

export const Route = createFileRoute("/api/auth/$")({
  server: {
    handlers: { GET: handleAuth, POST: handleAuth },
  },
});
