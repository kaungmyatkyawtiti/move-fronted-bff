import useSnackBar from "@/hooks/useSnackBar";
import { Snackbar } from "@mui/material";

export default function GlobalSnackbar() {
  const { message, hideSnackbar } = useSnackBar();

  return (
    <Snackbar
      anchorOrigin={{
        horizontal: "center",
        vertical: "bottom"
      }}
      open={!!message}
      autoHideDuration={3000}
      onClose={hideSnackbar}
      message={message}
    />
  )
}
