import { notFound } from "next/navigation";

// Makes unknown URLs render the branded 404 inside the English layout.
export default function CatchAll() {
  notFound();
}
