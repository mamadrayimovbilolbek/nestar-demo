import type { ComponentType } from "react";
import { Stack, Box } from "@mui/material";
import WestIcon from "@mui/icons-material/West";
import EastIcon from "@mui/icons-material/East";
import Link from "next/link";
import { A11y, Navigation, Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import TrendPropertyCard from "./TrendPropertyCard";

export type ListProps = { initialInput?: number[] };

type CarouselProps = ListProps & {
  variant: "trend" | "top" | "popular";
  title: string;
  subtitle: string;
  Card: ComponentType;
};

export function PropertyCarousel({
  variant, title, subtitle, Card, initialInput = [1, 2, 3, 4, 5, 6, 7, 8],
}: CarouselProps) {
  const prefix = "swiper-" + variant;
  const popular = variant === "popular";
  const controls = (
    <div className="pagination-box">
      <WestIcon className={prefix + "-prev"} />
      <div className={prefix + "-pagination"} style={{ width: "auto" }} />
      <EastIcon className={prefix + "-next"} />
    </div>
  );

  return (
    <Stack className={variant + "-properties"}>
      <Stack className="container">
        <Stack className="info-box">
          <Box className="left">
            <span>{title}</span>
            <p>{subtitle}</p>
          </Box>
          <Box className="right">
            {popular ? (
              <Link className="more-box" href="/property">
                <span>See All Categories</span>
                <img src="/img/icons/rightup.svg" alt="" />
              </Link>
            ) : controls}
          </Box>
        </Stack>
        <Stack className="card-box">
          <Swiper
            modules={[Navigation, Pagination, A11y]}
            className={variant + "-property-swiper"}
            slidesPerView="auto"
            spaceBetween={popular ? 25 : 15}
            navigation={{ nextEl: "." + prefix + "-next", prevEl: "." + prefix + "-prev" }}
            pagination={{ el: "." + prefix + "-pagination", clickable: true }}
          >
            {initialInput.map((id) => (
              <SwiperSlide className={variant + "-property-slide"} key={id}>
                <Card />
              </SwiperSlide>
            ))}
          </Swiper>
        </Stack>
        {popular && controls}
      </Stack>
    </Stack>
  );
}

export default function TrendProperties(props: ListProps) {
  return (
    <PropertyCarousel
      {...props}
      variant="trend"
      title="Trend Properties"
      subtitle="Check out our Trending Properties"
      Card={TrendPropertyCard}
    />
  );
}
