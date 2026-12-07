import PageHero from "@/Components/corporate/PageHero";
import CTABand from "@/Components/corporate/CTABand";
import BlogExplorer from "@/Components/blog/BlogExplorer";
import { BLOGS } from "@/lib/blog";

export const metadata = {
  title: "Insights",
  description:
    "Perspectives from Datagenix on applied AI, IoT, smart cities, industry and education — written by engineers who build real-world systems.",
};

const posts = BLOGS.map(({ content, ...meta }) => meta);

export default function BlogsPage() {
  return (
    <>
      <PageHero
        breadcrumb="Insights"
        eyebrow="Insights"
        title="Ideas on Applied AI and Intelligent Systems."
        description="Perspectives on AI, IoT, smart cities and industry — written by the team that engineers real-world solutions."
      />
      <section className="section-light merge-wave-top section-pad">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <BlogExplorer posts={posts} />
        </div>
      </section>
      <CTABand />
    </>
  );
}