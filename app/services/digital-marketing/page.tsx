import type { Metadata } from "next";
import { services } from "@/lib/studio-content";
import MarketingPage from "@/components/studio/marketing-page";

const service = services.find(item => item.slug === "digital-marketing")!;
export const metadata: Metadata = { title: service.name, description: service.description };
export default function Page() { return <MarketingPage />; }
