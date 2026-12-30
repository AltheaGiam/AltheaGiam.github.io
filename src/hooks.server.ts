import { redirect, type Handle } from "@sveltejs/kit";
import { svelteKitHandler } from "better-auth/svelte-kit";
import { building } from "$app/environment";

export const handle: Handle = async ({ event, resolve }) => {
  const isProtected = event.route.id?.startsWith("/(protected)/");
  if (building && !isProtected) return resolve(event);

  const { auth } = await import("$lib/auth");
  if (isProtected) {
    const session = await auth.api.getSession({
      headers: event.request.headers,
    });

    if (session) {
      event.locals.session = session.session;
      event.locals.user = session.user;

      return svelteKitHandler({ event, resolve, auth, building });
    } else {
      throw redirect(307, "/sign-in");
    }
  } else {
    return svelteKitHandler({ event, resolve, auth, building });
  }
};
