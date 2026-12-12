import type { Metadata } from "next";
import { services } from "@/lib/studio-content";
import WebApplicationsPage from "@/components/studio/web-applications-page";

const service = services.find(item => item.slug === "web-applications")!;
export const metadata: Metadata = { title: service.name, description: service.description };
export default function Page() { return <WebApplicationsPage />; }
