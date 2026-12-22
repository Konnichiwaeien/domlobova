import Swiper from "swiper";
import { Navigation, Pagination } from "swiper/modules";

export function createCarousel(node: HTMLElement, section: HTMLElement, kind: "stories" | "campaigns") {
  const stories = kind === "stories";
  return new Swiper(node, {
    modules: stories ? [Navigation] : [Navigation, Pagination],
    navigation: {
      prevEl: section.querySelector<HTMLElement>(stories ? ".stories-prev" : ".swiper-prev"),
      nextEl: section.querySelector<HTMLElement>(stories ? ".stories-next" : ".swiper-next"),
    },
    pagination: stories ? false : {
      el: section.querySelector<HTMLElement>(".swiper-pagination-custom"),
      clickable: true,
      bulletClass: "donation-bullet",
      bulletActiveClass: "donation-bullet-active",
    },
    grabCursor: true,
    spaceBetween: stories ? 24 : 16,
    slidesPerView: stories ? 1.05 : 1,
    breakpoints: stories ? {
      640: { slidesPerView: 1.3 },
      768: { slidesPerView: 1.8 },
      1024: { slidesPerView: 2.2 },
      1280: { slidesPerView: 2.5 },
    } : {
      768: { slidesPerView: 2.2, spaceBetween: 20 },
      1280: { slidesPerView: 3, spaceBetween: 24 },
    },
  });
}
