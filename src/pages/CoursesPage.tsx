import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { categories } from "@/data/courses";
import { Clock, BarChart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const categoryImageMap: Record<string, string[]> = {
  "generative-ai": [
    "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1686191128892-3f4f923f5f1a?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1694903110388-8f59fc2f3f66?auto=format&fit=crop&w=1200&q=80",
  ],
  "ai-ml": [
    "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1620336655055-b57986f489e9?auto=format&fit=crop&w=1200&q=80",
  ],
  "data-science-ai": [
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80",
  ],
  "cyber-security-ai": [
    "https://images.unsplash.com/photo-1563206767-5b18f218e8de?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=1200&q=80",
  ],
  "business-analytics-ai": [
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1633419461186-7d40a38105ec?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
  ],
  "data-analytics-ai": [
    "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
  ],
};

const fallbackCourseImage =
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80";

const CoursesPage = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [selectedId, setSelectedId] = useState(categoryId || categories[0].id);
  const selectedCategory = categories.find((c) => c.id === selectedId) || categories[0];
  const categoryImages = categoryImageMap[selectedCategory.id] || [fallbackCourseImage];

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-foreground">All Courses</h1>
      <p className="mt-2 text-muted-foreground">Browse our industry-aligned programs</p>

      <div className="mt-8 flex flex-col gap-8 lg:flex-row">
        {/* Sidebar */}
        <aside className="w-full shrink-0 lg:w-64">
          <nav className="flex flex-row gap-2 overflow-x-auto lg:flex-col lg:gap-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedId(cat.id)}
                className={cn(
                  "whitespace-nowrap rounded-md px-4 py-2.5 text-left text-sm font-medium transition-colors",
                  selectedId === cat.id
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-secondary"
                )}
              >
                {cat.title}
              </button>
            ))}
          </nav>
        </aside>

        {/* Course grid */}
        <div className="flex-1">
          <h2 className="mb-6 text-xl font-semibold text-foreground">{selectedCategory.title}</h2>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {selectedCategory.courses.map((course, index) => (
              <article
                key={course.id}
                className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={categoryImages[index % categoryImages.length]}
                    alt={`${course.title} course cover`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4">
                    <div className="flex items-end justify-between gap-2">
                      <h3 className="line-clamp-2 text-base font-semibold text-white">{course.title}</h3>
                      {course.tag && (
                        <Badge variant="secondary" className="shrink-0 text-xs">
                          {course.tag}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex h-[170px] flex-col p-5">
                  <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">{course.description}</p>
                  <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Clock size={14} />
                      {course.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <BarChart size={14} />
                      {course.level}
                    </span>
                  </div>
                  <Button asChild size="sm" className="mt-auto w-fit">
                    <Link to={`/category/${selectedCategory.id}/course/${course.id}`}>View Program</Link>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoursesPage;
