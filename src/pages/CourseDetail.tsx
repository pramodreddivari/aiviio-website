import { useParams, Link } from "react-router-dom";
import { getCategoryById, getCourseById } from "@/data/courses";
import { ArrowLeft, Clock, BarChart, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const CourseDetail = () => {
  const { categoryId, courseId } = useParams<{ categoryId: string; courseId: string }>();
  const category = getCategoryById(categoryId || "");
  const course = getCourseById(categoryId || "", courseId || "");

  if (!category || !course) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-foreground">Course not found</h1>
        <Link to="/" className="mt-4 inline-block text-primary hover:underline">← Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <Link
        to={`/category/${category.id}`}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary mb-6"
      >
        <ArrowLeft size={16} /> Back to {category.title}
      </Link>

      <div className="grid gap-10 lg:grid-cols-3">
        {/* Main content */}
        <div className="lg:col-span-2">
          <h1 className="text-3xl font-bold text-foreground">{course.title}</h1>
          <p className="mt-3 text-muted-foreground leading-relaxed">{course.description}</p>

          <div className="mt-6 flex flex-wrap gap-4">
            <div className="flex items-center gap-2 rounded-md bg-secondary px-3 py-2 text-sm text-secondary-foreground">
              <Clock size={16} /> {course.duration}
            </div>
            <div className="flex items-center gap-2 rounded-md bg-secondary px-3 py-2 text-sm text-secondary-foreground">
              <BarChart size={16} /> {course.level}
            </div>
          </div>

          {/* Syllabus */}
          <div className="mt-10">
            <h2 className="text-xl font-semibold text-foreground">Week-wise Syllabus</h2>
            <div className="mt-4 space-y-3">
              {course.syllabus.map((topic, i) => (
                <div key={i} className="flex gap-3 rounded-md border border-border p-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                    {i + 1}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Week {i + 1}</p>
                    <p className="text-sm text-muted-foreground">{topic}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-lg border border-border bg-card p-6">
            <h3 className="text-lg font-semibold text-card-foreground">Course Highlights</h3>
            <ul className="mt-4 space-y-2.5">
              {[
                `${course.syllabus.length} weeks of structured learning`,
                `${course.level} level`,
                "Hands-on projects",
                "Certificate of completion",
                "Lifetime access",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
            <Button className="mt-6 w-full" size="lg">
              Enroll Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
