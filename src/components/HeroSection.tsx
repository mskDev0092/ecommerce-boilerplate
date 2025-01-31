"use client";

import Image from "next/image";

const HeroSection = () => {
  return (
    <section className="relative w-full h-[200px] sm:h-[100px] md:h-[100px] lg:h-[200px]">
      {/* Container with max-width and horizontal padding */}
      <div className="mx-auto h-full w-full">
        <div className="relative h-full">
          <Image
            src="https://static.vecteezy.com/system/resources/previews/002/294/859/original/flash-sale-web-banner-design-e-commerce-online-shopping-header-or-footer-banner-free-vector.jpg"
            alt="Hero Banner"
            fill
            className="object-cover" // Added rounded corners for better spacing visualization
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
