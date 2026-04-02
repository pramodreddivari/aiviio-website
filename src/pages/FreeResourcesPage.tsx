import { Button } from "@/components/ui/button";
import { Clock } from "lucide-react";

const freeResources = [
  {
    title: "AI Basics for Beginners",
    description: "Build a solid understanding of AI concepts, use cases, and core terminology for your learning journey.",
    duration: "4 Weeks",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Introduction to ChatGPT",
    description: "Learn prompt fundamentals and practical ChatGPT workflows for productivity, research, and creative work.",
    duration: "3 Weeks",
    image:
      "https://images.unsplash.com/photo-1686191128892-3f4f923f5f1a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Data Analytics Starter Kit",
    description: "Explore data analysis basics, simple visualizations, and beginner-friendly methods to find insights quickly.",
    duration: "5 Weeks",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Machine Learning Foundations",
    description: "Understand supervised and unsupervised learning, model evaluation, and common ML workflows step by step.",
    duration: "6 Weeks",
    image:
      "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Cyber Security Basics",
    description: "Start with essential cyber security principles, threat awareness, and practical techniques for safer systems.",
    duration: "4 Weeks",
    image:
      "https://images.unsplash.com/photo-1563206767-5b18f218e8de?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Business Analytics Introduction",
    description: "Learn how to convert business data into decisions using metrics, dashboards, and storytelling fundamentals.",
    duration: "4 Weeks",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
  },
];

const FreeResourcesPage = () => {
  return (
    <section className="bg-secondary/60 py-12 md:py-16">
      <div className="container mx-auto flex min-h-[calc(100vh-4rem)] items-center px-4">
        <div className="w-full">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Free Learning Resources</h1>
            <p className="mt-3 text-base text-muted-foreground sm:text-lg">
              Start learning AI for free with beginner-friendly courses
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:mt-12 sm:grid-cols-2 lg:grid-cols-3">
            {freeResources.map((resource) => (
              <article
                key={resource.title}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-[180px] overflow-hidden">
                  <img
                    src={resource.image}
                    alt={`${resource.title} cover`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <h2 className="absolute bottom-3 left-4 right-4 text-lg font-semibold text-white">{resource.title}</h2>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-sm leading-relaxed text-muted-foreground">{resource.description}</p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock size={14} />
                    <span>{resource.duration}</span>
                    <span aria-hidden="true">•</span>
                    <span>Free</span>
                  </div>
                  <Button variant="outline" size="sm" className="mt-5 w-fit">
                    Start Learning
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FreeResourcesPage;
