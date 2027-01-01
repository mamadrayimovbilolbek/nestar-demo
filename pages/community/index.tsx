import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import withLayoutBasic from "@/libs/components/layout/LayoutBasic";
import { Stack } from "@mui/material";
import { NextPage } from "next";

const Community: NextPage = () => {
  const device = useDeviceDetect();
  if (device === "mobile") return <Stack>COMMUNITY MOBILE</Stack>;

  return (
    <div style={{ margin: "20px 0" }}>
      <Stack className="container">COMMUNITY</Stack>
    </div>
  );
};

export default withLayoutBasic(Community);
