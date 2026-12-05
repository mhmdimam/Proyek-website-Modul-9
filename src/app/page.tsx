import { KopiLekohHome } from "@/components/HomePage";

const currentYear = new Date().getFullYear();

export default function Home() {
  return <KopiLekohHome currentYear={currentYear} />;
}
