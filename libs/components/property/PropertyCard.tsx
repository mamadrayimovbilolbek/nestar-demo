import { useState } from "react";
import { Stack, Typography, Box, IconButton } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import Link from "next/link";
import { listings, type Listing } from "../../config";

type Props = { property?: Listing; liked?: boolean; toggle?: () => void };

const PropertyCard = ({ property = listings[0], liked, toggle }: Props) => {
  const [localLike, setLocalLike] = useState(true);
  const favorite = liked ?? localLike;
  const href = { pathname: "/property/detail", query: { id: property.id } };
  const features = [
    ["bed", property.beds + " bed"], ["room", property.rooms + " room"], ["expand", property.area + " m2"],
  ];

  return (
    <Stack className="card-config listing-card">
      <Stack className="top photo">
        <Link href={href}>
          <img src={property.image} alt={property.title} style={{ width: "100%", height: 240, objectFit: "cover" }} />
        </Link>
        <Box component="span" className="top-badge">
          <img src="/img/icons/electricity.svg" alt="" />TOP
        </Box>
        <Box component="strong" className="price-box">${property.price}</Box>
      </Stack>
      <Stack className="bottom">
        <Stack className="name-address">
          <Link className="name" href={href}>
            <Typography component="h3">{property.title}</Typography>
          </Link>
          <Typography className="address">{property.address}</Typography>
        </Stack>
        <Stack direction="row" className="options features">
          {features.map(([icon, text]) => (
            <Stack component="span" direction="row" className="option" key={icon}>
              <img src={"/img/icons/" + icon + ".svg"} alt="" />{text}
            </Stack>
          ))}
        </Stack>
        <Stack className="divider" />
        <Stack direction="row" className="type-buttons stats">
          <Typography component="span" className="type" fontSize={13}>{property.options.join("  ")}</Typography>
          <Stack direction="row" className="buttons" alignItems="center" gap={0.5}>
            <RemoveRedEyeIcon color="action" titleAccess="Views" />
            <Typography component="span" className="view-cnt" fontSize={13}>100</Typography>
            <IconButton size="small" aria-label="Favorite" aria-pressed={favorite}
              onClick={toggle ?? (() => setLocalLike(!localLike))}>
              <FavoriteIcon color={favorite ? "primary" : "action"} />
            </IconButton>
            <Typography component="span" className="view-cnt" fontSize={13}>{favorite ? 20 : 19}</Typography>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default PropertyCard;
