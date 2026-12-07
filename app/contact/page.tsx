import { permanentRedirect } from "next/navigation";

export default function ContactRedirect(): never {
  permanentRedirect("/#request-form");
}
