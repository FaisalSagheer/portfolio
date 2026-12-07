import "server-only";
import { revalidatePath } from "next/cache";

/** After any content change: refresh the public page and the admin views. */
export function revalidateContent() {
  revalidatePath("/", "layout");
}
