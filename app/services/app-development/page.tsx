import type { Metadata } from "next";
import { services } from "@/lib/studio-content";
import AppDevelopmentPage from "@/components/studio/app-development-page";

const service = services.find(item => item.slug === "app-development")!;
export const metadata: Metadata = { title: service.name, description: service.description };
export default function Page() { return <AppDevelopmentPage />; }
