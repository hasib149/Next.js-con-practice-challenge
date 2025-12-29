import React from "react";
import ServiceCard from "./_components/servicecard";
import Container from "@/components/shered/Container";

const loading = () => {
  return (
    <div>
      <Container>
        {" "}
        <div className="space-y-2 grid grid-cols-1 gap-2 lg:grid-cols-3 py-8">
          {[...Array(10)]?.map((_, ind) => (
            <div
              key={ind}
              className="animate-pulse overflow-hidden rounded-2xl bg-sky-400 shadow-md"
            >
              {/* Image Skeleton */}
              <div className="h-52 w-full bg-gray-200" />

              {/* Content Skeleton */}
              <div className="space-y-4 p-5">
                <div className="h-5 w-3/4 rounded bg-gray-200" />
                <div className="h-4 w-full rounded bg-gray-200" />
                <div className="h-4 w-5/6 rounded bg-gray-200" />

                <div className="flex items-center justify-between pt-2">
                  <div className="h-5 w-20 rounded bg-gray-200" />
                  <div className="h-4 w-16 rounded bg-gray-200" />
                </div>

                <div className="h-10 w-full rounded-xl bg-gray-300" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default loading;
