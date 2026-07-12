import Link from "next/link";

import { FigureImage } from "@/components/ui/FigureImage";
import { PriceTag } from "@/components/ui/PriceTag";
import type { ServiceView } from "@/types/content";

export function ServiceCard({ service }: { service: ServiceView }) {
  return (
    <Link href={`/servicii/${service.slug}`} className="group block">
      <FigureImage
        image={service.mainImage}
        aspect="portrait"
        className="transition-transform duration-500 group-hover:scale-[1.02]"
      />
      <div className="mt-5">
        <h3 className="text-espresso font-serif text-xl">{service.name}</h3>
        <p className="text-espresso-soft/80 mt-2 line-clamp-2 text-sm">
          {service.shortDescription}
        </p>
        <div className="mt-4 flex items-center justify-between text-sm">
          <PriceTag
            price={service.price}
            currency={service.currency}
            prefix={service.pricePrefix}
            className="text-espresso"
          />
          <span className="text-taupe-dark">{service.duration}</span>
        </div>
      </div>
    </Link>
  );
}
