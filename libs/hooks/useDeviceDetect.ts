import useMediaQuery from "@mui/material/useMediaQuery";
import type { Device } from "../types/device";

export default function useDeviceDetect(): Device {
  const desktop = useMediaQuery("(min-width: 1025px)", { defaultMatches: true });
  return desktop ? "desktop" : "mobile";
}
