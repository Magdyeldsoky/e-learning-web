import { useState } from "react";
import { RiAddLine } from "@remixicon/react";
import SectionTitle from "./SectionTitle.jsx";
import { faqItems } from "../data.js";

export default function Faq() {
  const [openId, setOpenId] = useState(faqItems[0].id);
  return (
    <section id="pricing" className="section container">
      <div className="rounded-3xl bg-white p-6 shadow-sm md:p-10">
        <SectionTitle
          title="Frequently Asked Questions"
          description="Still you have any questions? Contact our Team via support@skillbridge.com"
          link="See All FAQ’s"
        />
        <div className="grid gap-4 lg:grid-cols-2">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className={`rounded-2xl border p-5 transition-colors ${isOpen ? "border-orange-70 bg-orange-97" : "border-black/5 bg-white-99"}`}>
                <button className="flex w-full items-center justify-between gap-4 text-left" onClick={() => setOpenId(isOpen ? null : item.id)} aria-expanded={isOpen} aria-controls={`faq-${item.id}`}>
                  <span className="font-semibold">{item.title}</span>
                  <span className="rounded-xl bg-orange-75 p-1.5">
                    <RiAddLine className={`transition-transform ${isOpen ? "rotate-45" : ""}`} size={20} />
                  </span>
                </button>
                <div id={`faq-${item.id}`} className={`grid transition-all duration-300 ${isOpen ? "mt-3 grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <p className="overflow-hidden text-sm text-grey-15/70 md:text-base">{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
