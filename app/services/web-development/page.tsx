import type { Metadata } from "next";
import { services } from "@/lib/studio-content";
import WebDevelopmentPage from "@/components/studio/web-development-page";

const service = services.find(item => item.slug === "web-development")!;
export const metadata: Metadata = { title: service.name, description: service.description };
export default function Page() { return <WebDevelopmentPage />; }
