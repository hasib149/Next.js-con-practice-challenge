// components/ServiceCard.jsx
import Image from "next/image";
import Link from "next/link";

export default function ServiceCard({ service }) {
  const { name, description, price, img, duration, isFeatured } = service || {};

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Image */}
      <div className="relative h-52 w-full overflow-hidden">
        <Image
          src={img}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {isFeatured && (
          <span className="absolute left-4 top-4 rounded-full bg-linear-to-r from-amber-400 to-orange-500 px-3 py-1 text-xs font-semibold text-white shadow">
            Featured
          </span>
        )}
      </div>

      {/* Content */}
      <div className="space-y-3 p-5">
        <h3 className="text-xl font-semibold text-gray-900 line-clamp-1">
          {name}
        </h3>

        {/* Description (HTML safe preview) */}
        <div
          className="text-sm text-gray-600 line-clamp-3"
          dangerouslySetInnerHTML={{ __html: description }}
        />

        {/* Meta */}
        <div className="flex items-center justify-between pt-2">
          <p className="text-lg font-bold text-gray-900">${price}</p>

          <p className="text-sm text-gray-500">⏱ {duration} min</p>
        </div>

        {/* Button */}
        <Link
          href={`/services/${service._id}`}
          className="mt-3 w-full rounded-xl bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-800"
        >
          Book Now
        </Link>
      </div>
    </div>
  );
}
