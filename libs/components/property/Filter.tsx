import { useState } from "react";
import {
  Stack, Typography, Checkbox, Button, OutlinedInput, TextField, MenuItem, Tooltip, IconButton,
} from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";
import { locations, types, propertySquare, type Listing } from "../../config";

export const defaults = {
  query: "", city: [] as string[], type: [] as string[], options: [] as string[],
  rooms: [] as string[], beds: [] as string[],
  minArea: "0", maxArea: "500", minPrice: "0", maxPrice: "250000",
};
type Filters = typeof defaults;

export function matches(p: Listing, f: Filters) {
  const includes = (values: string[], value: string) => !values.length || values.includes(value);
  const count = (n: number) => n >= 5 ? "5+" : String(n);
  return [p.title, p.address, p.type].join(" ").toLowerCase().includes(f.query.trim().toLowerCase())
    && includes(f.city, p.city) && includes(f.type, p.type)
    && includes(f.rooms, count(p.rooms)) && includes(f.beds, count(p.beds))
    && f.options.every(option => p.options.includes(option))
    && p.area >= +f.minArea && p.area <= +f.maxArea
    && p.price >= +f.minPrice && (!f.maxPrice || p.price <= +f.maxPrice);
}

const counts = ["Any", "1", "2", "3", "4", "5+"];
const groups = [
  ["city", "Location", locations], ["type", "Property Type", types],
  ["rooms", "Rooms", counts], ["beds", "Bedrooms", counts],
  ["options", "Options", ["Barter", "Rent"]],
] as const;

type Props = { value?: Filters; onChange?: (next: Filters) => void };

const Filter = ({ value, onChange }: Props) => {
  const [local, setLocal] = useState(defaults);
  const filters = value ?? local;
  const update = (patch: Partial<Filters>) => (onChange ?? setLocal)({ ...filters, ...patch });

  return (
    <Stack className="filter-main property-filter">
      <Stack className="find-your-home">
        <Typography component="h2" className="title-main">Find Your Home</Typography>
        <Stack direction="row" className="input-box search-row">
          <OutlinedInput className="search-input" placeholder="What are you looking?"
            startAdornment={<img width={18} src="/img/icons/search_icon.png" alt="" />}
            inputProps={{ "aria-label": "Search properties" }} sx={{ gap: 1 }}
            value={filters.query} onChange={e => update({ query: e.target.value })} />
          <Tooltip title="Reset">
            <IconButton aria-label="Reset filters" onClick={() => update(defaults)}><RefreshIcon /></IconButton>
          </Tooltip>
        </Stack>
      </Stack>
      {groups.map(([key, title, items]) => {
        const selected = filters[key];
        const toggle = (item: string) => update({ [key]: item === "Any" ? [] :
          selected.includes(item) ? selected.filter(x => x !== item) : [...selected, item] });
        return (
          <fieldset key={key} className="find-your-home">
            <Typography component="legend" className="title">{title}</Typography>
            {items === counts ? (
              <div className="segments">
                {items.map(item => (
                  <Button key={item} sx={{ minWidth: 0, textTransform: "none" }}
                    aria-pressed={item === "Any" ? !selected.length : selected.includes(item)}
                    onClick={() => toggle(item)}>{item}</Button>
                ))}
              </div>
            ) : items.map(item => (
              <Stack key={item} className="input-box" direction="row" alignItems="center">
                <Checkbox id={item} className="property-checkbox" size="small" color="default"
                  value={key === "options" ? "property" + item : item}
                  checked={selected.includes(item)} onChange={() => toggle(item)} />
                <Typography component="label" htmlFor={item} className="propert-type">{item}</Typography>
              </Stack>
            ))}
          </fieldset>
        );
      })}
      <fieldset className="find-your-home">
        <legend>Square meter</legend>
        <div className="range">
          {(["minArea", "maxArea"] as const).map(key => (
            <TextField select key={key} label={key === "minArea" ? "Min" : "Max"}
              sx={{ flex: 1 }} value={filters[key]} onChange={e => update({ [key]: e.target.value })}>
              {propertySquare.map(n => <MenuItem key={n} value={String(n)}>{n}</MenuItem>)}
            </TextField>
          ))}
        </div>
      </fieldset>
      <fieldset className="find-your-home">
        <legend>Price Range</legend>
        <div className="range">
          {(["minPrice", "maxPrice"] as const).map(key => (
            <input key={key} type="number" min="0" aria-label={key} value={filters[key]}
              onChange={e => update({ [key]: e.target.value })} />
          ))}
        </div>
      </fieldset>
    </Stack>
  );
};

export default Filter;
