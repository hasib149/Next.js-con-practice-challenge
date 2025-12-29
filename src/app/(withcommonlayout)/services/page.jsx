import React from "react";
import ServiceCard from "./_components/servicecard";
import Container from "@/components/shered/Container";

const getallservice = async () => {
  const res = await fetch(
    "https://car-washing-system-cleanify-server.vercel.app/api/v1/services"
  );
  const data = await res.json();
  return data;
};

const servicepage = async () => {
  const services = await getallservice();
  console.log(services?.data);
  return (
    <Container>
      <div>
        <div className="space-y-2 grid grid-cols-1 gap-2 lg:grid-cols-3 py-8">
          {services?.data?.map((service) => (
            <ServiceCard key={service._id} service={service}></ServiceCard>
          ))}
        </div>
      </div>
    </Container>
  );
};

export default servicepage;
