import type { Metadata } from "next";
import { NotFoundMessage } from "@/components/NotFoundMessage";

export const metadata: Metadata = {
  title: "Página no encontrada | Lucas Sebastián Ramos",
};

export default function NotFound() {
  return <NotFoundMessage />;
}
