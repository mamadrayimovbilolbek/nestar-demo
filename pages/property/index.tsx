import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import { useState } from "react";
import type { NextPage } from "next";
import { Box, Button, Menu, MenuItem, Pagination, Stack, Typography } from "@mui/material";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import PropertyCard from "@/libs/components/property/PropertyCard";
import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import Filter, { defaults, matches } from "@/libs/components/property/Filter";
import { listings } from "@/libs/config";

const pageSize = 6;
const sorts = ["New", "Price: Low to High", "Price: High to Low"];
const PropertyList: NextPage = () => {
  const [filters, setFilters] = useState(defaults);
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState(0);
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [favorites, setFavorites] = useState(() => listings.map(p => p.id));
  const device = useDeviceDetect();
  if (device === "mobile") return <Stack>PROPERTY LIST MOBILE</Stack>;

  const properties = listings.filter(p => matches(p, filters));
  if (sort) properties.sort((a, b) => sort === 1 ? a.price - b.price : b.price - a.price);

  return (
    <div id="property-list-page" style={{ position: "relative" }}>
      <Stack className="container">
        <Box className="right">
          <span>Sort by</span>
          <Button endIcon={<KeyboardArrowDownRoundedIcon />} onClick={e => setAnchor(e.currentTarget)}>
            {sorts[sort]}
          </Button>
          <Menu anchorEl={anchor} open={!!anchor} onClose={() => setAnchor(null)}>
            {sorts.map((label, i) => (
              <MenuItem key={label} selected={sort === i} onClick={() => {
                setSort(i);
                setPage(1);
                setAnchor(null);
              }}>{label}</MenuItem>
            ))}
          </Menu>
        </Box>
        <Stack className="property-page">
          <Filter value={filters} onChange={next => { setFilters(next); setPage(1); }} />
          <Stack className="results">
            <Box className="listings">
              {properties.slice((page - 1) * pageSize, page * pageSize).map(p => (
                <PropertyCard key={p.id} property={p} liked={favorites.includes(p.id)}
                  toggle={() => setFavorites(ids => ids.includes(p.id)
                    ? ids.filter(id => id !== p.id) : [...ids, p.id])} />
              ))}
            </Box>
            {properties.length > 0 && (
              <Pagination count={Math.ceil(properties.length / pageSize)} page={page}
                onChange={(_, next) => setPage(next)} />
            )}
            <Typography aria-live="polite">
              {properties.length ? `Total ${properties.length} properties available` : "No matching properties"}
            </Typography>
          </Stack>
        </Stack>
      </Stack>
    </div>
  );
};

export default withLayoutBasic(PropertyList);
