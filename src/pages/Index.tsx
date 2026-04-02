import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { categories } from "@/data/courses";
import CategoryCard from "@/components/CategoryCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RegisterModal } from "@/components/RegisterModal";
import { CheckCircle2, Clock as ClockIcon } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const homeFreeResources = [
  {
    title: "AI Basics for Beginners",
    description: "Build a strong foundation in AI concepts, practical use cases, and core terminology.",
    duration: "4 Weeks",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Introduction to ChatGPT",
    description: "Learn effective prompting and real-world workflows to use ChatGPT for learning and productivity.",
    duration: "3 Weeks",
    image:
      "https://images.unsplash.com/photo-1686191128892-3f4f923f5f1a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Data Analytics Starter Kit",
    description: "Understand analytics basics, visualization essentials, and how to turn raw data into insights.",
    duration: "5 Weeks",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Machine Learning Foundations",
    description: "Explore ML fundamentals including supervised learning, model evaluation, and practical workflows.",
    duration: "6 Weeks",
    image:
      "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Cyber Security Basics",
    description: "Get started with modern cyber security principles, threat awareness, and defense essentials.",
    duration: "4 Weeks",
    image:
      "https://images.unsplash.com/photo-1563206767-5b18f218e8de?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Business Analytics Introduction",
    description: "Learn to make smarter business decisions using metrics, dashboards, and data storytelling.",
    duration: "4 Weeks",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
  },
];

const aiTools = [
  { name: "ChatGPT", logo: "https://cdn.simpleicons.org/openai/10A37F" },
  { name: "Gemini", logo: "https://cdn.simpleicons.org/googlegemini/4285F4" },
  { name: "Claude", logo: "https://cdn.simpleicons.org/anthropic/191919" },
  { name: "Midjourney", logo: "https://cdn.simpleicons.org/midjourney/111827" },
  { name: "GitHub Copilot", logo: "https://cdn.simpleicons.org/githubcopilot/2563EB" },
  { name: "DALL-E", logo: "https://cdn.simpleicons.org/openai/111827" },
];

const whyAiviioCards = [
  {
    title: "Industry Experts",
    desc: "Learn from professionals working at top tech companies.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Practical Learning",
    desc: "Hands-on projects and real-world case studies.",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "AI-Focused Courses",
    desc: "Curriculum designed around the latest AI trends.",
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Career Support",
    desc: "Resume reviews, interview prep, and job placement help.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
  },
];

const Index = () => {
  const location = useLocation();
  const [registerOpen, setRegisterOpen] = useState(false);

  useEffect(() => {
    if (location.hash === "#about") {
      document.getElementById("about")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [location.hash]);

  return (
    <div>
      {/* Hero */}
      <section className="bg-secondary flex min-h-[calc(100vh-4rem)] items-center">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Learn AI Skills That <span className="text-primary">Matter</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Industry-aligned courses in Generative AI, Machine Learning, Data Science, Cyber Security, and more -
            designed to accelerate your career.
          </p>
          <Button size="lg" className="mt-8" onClick={() => setRegisterOpen(true)}>
            Join the Waitlist
          </Button>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative overflow-hidden bg-background">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-10 top-24 h-52 w-52 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute -right-10 bottom-16 h-64 w-64 rounded-full bg-secondary blur-3xl" />
        </div>
        <div className="container relative mx-auto flex min-h-screen items-center px-4 py-16">
          <div className="grid w-full items-center gap-10 lg:grid-cols-2">
            <div className="order-2 lg:order-1">
              <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
                  alt="Students learning AI skills together"
                  className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[520px]"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl font-bold text-foreground sm:text-4xl">About AIVIIO</h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                AIVIIO is an AI-powered EdTech platform focused on personalized, intelligent learning for students and
                professionals.
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  "Personalized learning journeys",
                  "AI tutors & smart assessments",
                  "Job-ready skills",
                  "Accessible anywhere",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-foreground">
                    <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-primary" />
                    <span className="text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="courses" className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-foreground">Browse Courses</h2>
          <p className="mt-1 text-muted-foreground">Choose a domain to start learning</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </section>

      {/* Why AIVIIO */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-foreground text-center">Why AIVIIO?</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyAiviioCards.map((item) => (
              <article
                key={item.title}
                className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="h-40 overflow-hidden">
                  <img
                    src={item.image}
                    alt={`${item.title} visual`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 text-left">
                  <h3 className="text-base font-semibold text-card-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Free Resources */}
      <section id="free-resources" className="bg-secondary py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-foreground">Free Learning Resources</h2>
          <p className="mt-1 text-muted-foreground">Get started with these free introductory courses</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {homeFreeResources.map((item) => (
              <article
                key={item.title}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-[180px] overflow-hidden">
                  <img
                    src={item.image}
                    alt={`${item.title} resource`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <h3 className="absolute bottom-3 left-4 right-4 text-lg font-semibold text-white">{item.title}</h3>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                  <div className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <ClockIcon size={14} /> {item.duration} - Free
                  </div>
                  <Button variant="outline" size="sm" className="mt-5 w-fit">
                    Start Learning
                  </Button>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild>
              <Link to="/free-resources">View All Free Resources -&gt;</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl font-bold text-foreground text-center">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="mt-8">
            {[
              {
                q: "Who are AIVIIO courses designed for?",
                a: "Our courses are designed for beginners, working professionals, and anyone looking to build AI skills - no prior experience required for beginner-level courses.",
              },
              { q: "Are the courses self-paced?", a: "Yes, all courses are self-paced. You can learn at your own schedule with lifetime access to course materials." },
              { q: "Do I get a certificate?", a: "Yes, upon successful completion of any course, you'll receive an industry-recognized certificate from AIVIIO." },
              { q: "What tools do I need?", a: "A computer with internet access is all you need. We provide access to all required tools and platforms within the course." },
              { q: "How do I contact support?", a: "You can reach our support team at hello@aiviio.com or through the contact section on our website." },
            ].map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`}>
                <AccordionTrigger className="text-left text-sm">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* AI Tools */}
      <section className="bg-secondary py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-foreground">Learn Smarter with AI Tools</h2>
          <p className="mt-1 text-muted-foreground">Master the tools shaping the future</p>
          <div className="ai-tools-marquee mt-8">
            <div className="ai-tools-marquee-track">
              {[0, 1].map((groupIndex) => (
                <div className="ai-tools-marquee-group" key={groupIndex} aria-hidden={groupIndex === 1}>
                  {aiTools.map((tool) => (
                    <article
                      key={`${groupIndex}-${tool.name}`}
                      className="group flex h-28 w-44 shrink-0 flex-col items-center justify-center rounded-xl border border-border bg-card/95 px-4 text-center shadow-sm transition-transform duration-300 hover:scale-[1.03] hover:shadow-md"
                    >
                      <img src={tool.logo} alt={`${tool.name} logo`} className="h-9 w-9 object-contain" loading="lazy" />
                      <span className="mt-3 text-sm font-medium text-card-foreground">{tool.name}</span>
                    </article>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground">Start Your AI Journey Today</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Join 10,000+ learners mastering AI skills with AIVIIO&apos;s industry-aligned courses.
          </p>
          <div className="mx-auto mt-8 flex max-w-md gap-2">
            <Input placeholder="Enter your email" type="email" className="flex-1" />
            <Button>Get Started</Button>
          </div>
        </div>
      </section>

      <RegisterModal open={registerOpen} onClose={() => setRegisterOpen(false)} />
    </div>
  );
};

export default Index;
