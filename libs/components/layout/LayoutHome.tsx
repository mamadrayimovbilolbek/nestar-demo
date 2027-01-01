import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import { Stack } from "@mui/material";
import Head from "next/head";
import Top from "../Top";
import Footer from "../Footer";
import HeaderFilter from "../homepage/HeaderFilter";

const withLayoutMain = (Component: any) => {
  return function Layout(props: any) {
    const device = useDeviceDetect();

    return (
      <>
        <Head>
          <title>Nestar</title>
        </Head>

        <Stack id={device === "mobile" ? "mobile-wrap" : "pc-wrap"}>
          <Stack id={"top"}>
            <Top />
          </Stack>

          {device === "desktop" && (
            <Stack className={"header-main"}>
              <Stack className={"container"}>
                <HeaderFilter />
              </Stack>
            </Stack>
          )}

          <Stack id={"main"}>
            <Component {...props} />
          </Stack>

          <Stack id={"footer"}>
            <Footer />
          </Stack>
        </Stack>
      </>
    );
  };
};

export default withLayoutMain;
