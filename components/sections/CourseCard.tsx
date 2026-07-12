import Link from "next/link";

import { FigureImage } from "@/components/ui/FigureImage";
import { PriceTag } from "@/components/ui/PriceTag";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { CourseView } from "@/types/content";

export function CourseCard({ course }: { course: CourseView }) {
  return (
    <Link href={`/cursuri/${course.slug}`} className="group block">
      <div className="relative">
        <FigureImage
          image={course.mainImage}
          aspect="landscape"
          className="transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <StatusBadge status={course.status} className="bg-pearl/90 absolute top-4 left-4" />
      </div>
      <div className="mt-5">
        <h3 className="text-espresso font-serif text-xl">{course.title}</h3>
        {course.subtitle ? <p className="text-taupe-dark mt-1 text-sm">{course.subtitle}</p> : null}
        <p className="text-espresso-soft/80 mt-2 line-clamp-2 text-sm">{course.shortDescription}</p>
        <div className="mt-4 flex items-center justify-between text-sm">
          <PriceTag
            price={course.price}
            currency={course.currency}
            promoPrice={course.promoPrice}
            className="text-espresso"
          />
          <span className="text-taupe-dark">{course.duration}</span>
        </div>
      </div>
    </Link>
  );
}
