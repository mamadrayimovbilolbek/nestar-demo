import { Box, Stack } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import Link from "next/link";
import { Navigation, A11y } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import TopAgentCard from "./TopAgentCard";

export default function TopAgents({ initialInput = [1,2,3,4,5,6,7,8] }: { initialInput?: number[] }) {
  return (
    <Stack className="top-agents">
      <Stack className="container">
        <Stack className="info-box">
          <Box className="left">
            <span>Top Agents</span>
            <p>Our Top Agents always ready to serve you</p>
          </Box>
          <Box className="right">
            <Link className="more-box" href="/agent">
              <span>See All Agents</span>
              <img src="/img/icons/rightup.svg" alt="" />
            </Link>
          </Box>
        </Stack>
        <Stack className="wrapper">
          <Box className="switch-btn swiper-agents-prev"><ArrowBackIosNewIcon /></Box>
          <Box className="card-wrapper">
            <Swiper
              modules={[Navigation, A11y]}
              className="top-agents-swiper"
              slidesPerView="auto"
              spaceBetween={29}
              navigation={{ nextEl: ".swiper-agents-next", prevEl: ".swiper-agents-prev" }}
            >
              {initialInput.map((id) => (
                <SwiperSlide className="top-agents-slide" key={id}>
                  <TopAgentCard />
                </SwiperSlide>
              ))}
            </Swiper>
          </Box>
          <Box className="switch-btn swiper-agents-next"><ArrowBackIosNewIcon /></Box>
        </Stack>
      </Stack>
    </Stack>
  );
}
