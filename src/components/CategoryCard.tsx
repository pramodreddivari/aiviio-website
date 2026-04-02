import { Link } from "react-router-dom";
import type { Category } from "@/data/courses";

const categoryImageMap: Record<string, string> = {
  "generative-ai":
    "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
  "ai-ml":
    "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80",
  "data-science-ai":
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
  "cyber-security-ai":
    "https://images.unsplash.com/photo-1563206767-5b18f218e8de?auto=format&fit=crop&w=1200&q=80",
  "business-analytics-ai":
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
  "data-analytics-ai":
    "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80",
};

const fallbackCategoryImage =
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80";

const CategoryCard = ({ category }: { category: Category }) => {
  const image = categoryImageMap[category.id] || fallbackCategoryImage;

  return (
    <Link
      to={`/courses/${category.id}`}
      className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={image}
          alt={`${category.title} category`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
        <h3 className="absolute bottom-3 left-4 right-4 text-lg font-semibold text-white">{category.title}</h3>
      </div>

      <div className="p-5">
        <p className="text-sm leading-relaxed text-muted-foreground">{category.description}</p>
        <span className="mt-4 inline-block text-sm font-medium text-primary">Explore courses -&gt;</span>
      </div>
    </Link>
  );
};

export default CategoryCard;
