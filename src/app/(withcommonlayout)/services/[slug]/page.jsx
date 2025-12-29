import { Clock, Star } from "lucide-react";
import Image from "next/image";
import React from "react";

const getSingleService = async (id) => {
  const res = await fetch(
    `https://car-washing-system-cleanify-server.vercel.app/api/v1/services/${id}`
  );
  const data = await res.json();
  return data;
};

const ServiceDetailsPage = async ({ params }) => {
  const { slug } =await params;
  const serviceRes = await getSingleService(slug);
  const service = serviceRes?.data;

  const { name, description, price, img, duration, isFeatured } = service;

  return (
    <div className="max-w-6xl mx-auto  px-4 py-10">
      {/* Header Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Image */}
        <div className="relative w-full h-[350px] rounded-2xl overflow-hidden shadow-lg">
          <Image src={img} alt={name} fill className="object-cover" priority />

          {isFeatured && (
            <span className="absolute top-4 left-4 bg-yellow-500 text-black px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
              <Star size={16} />
              Featured
            </span>
          )}
        </div>

        {/* Info */}
        <div className="space-y-5">
          <h1 className="text-3xl font-bold ">{name}</h1>

          <div className="flex items-center gap-6 ">
            <p className="text-2xl font-semibold text-primary">$ {price}</p>

            <div className="flex items-center gap-1">
              <Clock size={18} />
              <span>{duration} minutes</span>
            </div>
          </div>

          <button className="btn btn-primary bg-amber-600 py-1  hover:bg-amber-700 px-8">Book Now</button>
        </div>
      </div>

      {/* Description */}
      <div className="mt-12">
        <h2 className="text-2xl font-semibold mb-4">Service Details</h2>

        <div
          className="prose max-w-none prose-ul:list-disc prose-li:ml-6"
          dangerouslySetInnerHTML={{ __html: description }}
        />
      </div>
    </div>
  );
};

export default ServiceDetailsPage;
