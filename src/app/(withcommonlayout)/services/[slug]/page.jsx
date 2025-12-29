import React from "react";

const servicedetailspage = async ({ params }) => {
  const { slug } = await params;
  console.log(slug);
  return (
    <div>
      <h2>service details page {slug}</h2>
    </div>
  );
};

export default servicedetailspage;
