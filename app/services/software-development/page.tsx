import type { Metadata } from "next";
import { services } from "@/lib/studio-content";
import SoftwareDevelopmentPage from "@/components/studio/software-development-page";

const service = services.find(item => item.slug === "software-development")!;
export const metadata: Metadata = { title: service.name, description: service.description };
export default function Page() { return <SoftwareDevelopmentPage />; }
