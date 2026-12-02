import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Intercepte chaque requête : "/" est redirigé vers "/fr", etc.
export default createMiddleware(routing);

export const config = {
  // Ne s'applique pas aux fichiers techniques (api, images, fichiers avec extension...)
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};