import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import { Logout } from "@mui/icons-material";
import { Box, Stack } from "@mui/material";
import Link from "next/link";
import MenuItem from "@mui/material/MenuItem";
import Menu from "@mui/material/Menu";

const Top = () => {
  const device = useDeviceDetect();
  const links = [
    ["/", "Home"], ["/property", "Properties"], ["/agent", "Agents"],
    ["/community?articleCategory=FREE", "Community"], ["/cs", "CS"],
  ].map(([href, text]) => <Link key={href} href={href}><div>{text}</div></Link>);

  if (device === "mobile") {
    return <Stack component="nav" aria-label="Main" className="navbar">{links}</Stack>;
  }

  return (
    <Stack className={"navbar"}>
      <Stack className={"navbar-main"}>
        <Stack className={"container"}>
          <Box component={"div"} className={"logo-box"}>
            <Link href={"/"}>
              <img src="/img/logo/logoWhite.svg" alt="" />
            </Link>
          </Box>
          <Box component={"div"} className={"router-box"}>
            {links}
          </Box>
          <Box component={"div"} className={"user-box"}>
            <>
              <div className={"login-user"}>
                <img src={"/img/profile/defaultUser.svg"} alt="" />
              </div>

              <Menu id="basic-menu" sx={{ mt: "5px" }} open={false}>
                <MenuItem>
                  <Logout
                    fontSize="small"
                    style={{ color: "blue", marginRight: "10px" }}
                  />
                  Logout
                </MenuItem>
              </Menu>
            </>
          </Box>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default Top;
