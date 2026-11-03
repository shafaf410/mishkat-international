import { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES_DATA } from "@/lib/services";
import ServiceDetailLayout from "@/components/services/ServiceDetailLayout";
import PageTransition from "@/components/animations/PageTransition";
import FinalCTA from "@/components/home/FinalCTA";

export async function generateStaticParams() {
  return Object.keys(SERVICES_DATA).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES_DATA[slug];

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: `${service.title} | Mishkat International`,
    description: service.shortDesc,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES_DATA[slug];

  if (!service) {
    notFound();
  }

  return (
    <PageTransition>
      <ServiceDetailLayout service={service} />
      <FinalCTA
        headline={`ENQUIRE ABOUT ${service.title.toUpperCase()}`}
        subheadline="Lock your seasonal inventory allocations and receive an itemised B2B proposal from our Makkah operations desk."
      />
    </PageTransition>
  );
}

