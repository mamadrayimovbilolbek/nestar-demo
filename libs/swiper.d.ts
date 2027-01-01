// Swiper 8 omits the root declaration from its package exports.
declare module "swiper" {
  import type { SwiperModule } from "swiper/types";
  export const Navigation: SwiperModule;
  export const Pagination: SwiperModule;
  export const A11y: SwiperModule;
}
