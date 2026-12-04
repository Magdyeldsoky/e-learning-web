import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { RiArrowLeftLine, RiArrowRightLine } from "@remixicon/react";
import "swiper/css";
import SectionTitle from "./SectionTitle.jsx";
import { testimonialsItems } from "../data.js";

export default function Testimonials() {
  return (
    <section id="testimonials" className="section container">
      <SectionTitle
        title="Our Testimonials"
        description="Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in."
        link="View All"
      />
      <Swiper
        modules={[Autoplay, Navigation]}
        spaceBetween={24}
        loop
        autoplay={{ delay: 5000, disableOnInteraction: true }}
        navigation={{ prevEl: ".prev-bn", nextEl: ".next-bn" }}
        breakpoints={{ 0: { slidesPerView: 1 }, 768: { slidesPerView: 1.5 }, 1024: { slidesPerView: 2.5 } }}
        className="!pb-3"
      >
        {testimonialsItems.map((item) => (
          <SwiperSlide key={item.id} className="!flex !h-auto">
            <figure className="flex w-full flex-col justify-between gap-6 rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
              <blockquote className="text-grey-15/80">{item.text}</blockquote>
              <figcaption className="flex flex-wrap items-center justify-between gap-3">
                <span className="flex items-center gap-3">
                  <img className="h-12 w-12 rounded-full object-cover" src={item.img} alt="" width={48} height={48} />
                  <span className="font-semibold">{item.author}</span>
                </span>
                <a href="#" className="second-bn !px-4 !py-2 text-base">Read Full Story</a>
              </figcaption>
            </figure>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="mt-6 flex items-center justify-center gap-3">
        <button className="prev-bn rounded-xl bg-orange-75 p-2 transition-colors hover:bg-orange-90" aria-label="Previous testimonial"><RiArrowLeftLine size={20} /></button>
        <button className="next-bn rounded-xl bg-orange-75 p-2 transition-colors hover:bg-orange-90" aria-label="Next testimonial"><RiArrowRightLine size={20} /></button>
      </div>
    </section>
  );
}
