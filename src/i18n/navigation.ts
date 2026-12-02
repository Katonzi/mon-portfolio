import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Versions "conscientes de la langue" des outils de navigation de Next.js
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);