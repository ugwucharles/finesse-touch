import { siteConfig } from "@/config/site";
import { BrandBadge } from "@/components/common/BrandBadge";

export default function Home() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center p-8 text-center max-w-2xl mx-auto">
      <BrandBadge label="Phase 1: Project Foundation" />
      <h1 className="mt-6 text-3xl font-bold tracking-tight text-brand-brown sm:text-4xl">
        {siteConfig.name}
      </h1>
      <p className="mt-3 text-lg text-gray-700">
        Premium Nigerian Cuisine &bull; Dallas, Texas
      </p>
      <div className="mt-6 p-4 rounded-lg bg-white border border-gray-200 text-sm text-gray-600 shadow-sm">
        <p className="font-medium text-gray-800">Technical Setup Completed</p>
        <p className="mt-1">
          Next.js App Router, TypeScript (strict mode), Tailwind CSS, and Square server-side configuration architecture are successfully established.
        </p>
        <p className="mt-2 text-xs text-gray-500">
          Website design, menu integration, online ordering, and catering enquiries will be developed in subsequent project phases.
        </p>
      </div>
    </main>
  );
}
