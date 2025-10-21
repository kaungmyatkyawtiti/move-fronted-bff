import {
  AppBar,
  Toolbar,
  Typography,
} from "@mui/material";
import { Navbar } from "./Navbar";
import MobileMenu from "./MobileMenu";

export default function Header() {
  return (
    <AppBar
      position="sticky"
      elevation={1}
      sx={{
        background: "linear-gradient(to right, #3f51b5, #2196f3)",
        px: 1,
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography
          variant="h5"
          sx={{
            fontWeight: 600,
          }}
        >
          MyApp
        </Typography>
        <Navbar />
        <MobileMenu />
      </Toolbar>
    </AppBar >

  )
}
