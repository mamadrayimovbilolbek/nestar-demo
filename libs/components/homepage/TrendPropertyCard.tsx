import { useState } from "react";
import { Box, Divider, IconButton, Stack } from "@mui/material";
import Favorite from "@mui/icons-material/Favorite";
import Visibility from "@mui/icons-material/Visibility";
import Link from "next/link";

export function PropertyCard({ variant }: { variant: "trend" | "popular" | "top" }) {
  const popular = variant === "popular";
  const [liked, setLiked] = useState(popular);
  const title = popular ? "Busan City Hall Apartments" : "Run Will Buildings";

  return (
    <Stack className={variant + "-card-box"}>
      <Link href="/property/detail" aria-label={title}>
        <Box className="card-img" style={{ backgroundImage: "url(/img/banner/types/apartment.webp)" }}>
          {popular && (
            <div className="status">
              <img src="/img/icons/electricity.svg" alt="" />
              <span>TOP</span>
            </div>
          )}
          <div className="price">{popular ? "$520000" : "$420000"}</div>
        </Box>
      </Link>
      <Box className="info">
        <strong className="title">{title}</strong>
        <p className="desc">{popular ? "Good wills" : "Seoul Gangnam Apartments"}</p>
        <div className="options">
          <div><img src="/img/icons/bed.svg" alt="" /><span>3 bed</span></div>
          <div><img src="/img/icons/room.svg" alt="" /><span>7 rooms</span></div>
          <div><img src="/img/icons/expand.svg" alt="" /><span>{popular ? 220 : 250} m2</span></div>
        </div>
        <Divider sx={{ mt: "15px", mb: "17px" }} />
        <div className="bott">
          <p>Rent</p>
          <div className="view-like-box">
            <Visibility color="action" titleAccess="Views" />
            <span className="view-cnt">{popular ? 50 : 120}</span>
            <IconButton aria-label="Favorite" aria-pressed={liked} onClick={() => setLiked(!liked)}>
              <Favorite sx={{ color: liked ? "red" : "action.active" }} />
            </IconButton>
            <span className="view-cnt">{(popular ? 249 : 200) + Number(liked)}</span>
          </div>
        </div>
      </Box>
    </Stack>
  );
}

export default function TrendPropertyCard() {
  return <PropertyCard variant="trend" />;
}
