import { Metadata } from "next";
import { notFound } from "next/navigation";
import { DESTINATIONS_DATA } from "@/lib/destinations";
import DestinationDetailLayout from "@/components/destinations/DestinationDetailLayout";
import PageTransition from "@/components/animations/PageTransition";
import FinalCTA from "@/components/home/FinalCTA";

export async function generateStaticParams() {
  return Object.keys(DESTINATIONS_DATA).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dest = DESTINATIONS_DATA[slug];

  if (!dest) {
    return {
      title: "Destination Not Found",
    };
  }

  return {
    title: `${dest.name} | Mishkat International`,
    description: dest.overview[0],
  };
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const destination = DESTINATIONS_DATA[slug];

  if (!destination) {
    notFound();
  }

  return (
    <PageTransition>
      <DestinationDetailLayout destination={destination} />
      <FinalCTA
        headline={`DISCUSS YOUR ${destination.name.toUpperCase()} ALLOCATIONS`}
        subheadline="Connect with our Makkah headquarters for live hotel inventory availability, coach slots, and customized agency proposals."
      />
    </PageTransition>
  );
}

