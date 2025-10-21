'use client';

import { Box, Button } from "@mui/material";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import useSnackBar from "@/hooks/useSnackBar";
import { logoutAction } from "@/lib/authActions";
import { log, logError } from "@/utils/logger";
import ConfirmDialog from "@/components/ConfirmDialog";

export default function LogoutPage() {
  const [open, setOpen] = useState(false);
  const [isLogout, setIsLogut] = useState(false);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const { showSnackbar } = useSnackBar();

  const handleClose = () => {
    setOpen(false);
  };

  const handleLogout = () => {
    setOpen(true);
  };

  const handleConfirm = () => {
    setIsLogut(true);

    startTransition(async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 3000)); // delay
        const result = await logoutAction();
        log("logout success");
        if (result.success) {
          showSnackbar("Logout successfully!");
          router.push("/login");
        }
      } catch (err) {
        showSnackbar("Logout failed!");
        logError("Failed to logout", err);
      } finally {
        setOpen(false);
        setIsLogut(false);
      }
    });
  };

  const handleDecline = () => {
    console.log("decline");
    handleClose();
  };

  const logoutMsg =
    isLogout
      ? "Logout..."
      : `Are you sure to logout?`

  return (
    <Box sx={{ m: 4 }}>
      <ConfirmDialog
        open={open}
        keepMounted={true}
        title={"Logout this account"}
        message={logoutMsg}
        onConfirm={handleConfirm}
        onCancel={handleDecline}
        loading={isLogout || isPending}
      />
      <Button
        variant="contained"
        onClick={handleLogout}>
        Logout
      </Button>
    </Box>
  )
}
