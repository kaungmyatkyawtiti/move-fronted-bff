"use client";

import { ReactNode, useState } from "react";
import GlobalSnackbar from "./GlobalSnackBar";
import SnackBarContext from "@/hooks/SnackBarContext";

export default function SnackBarProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState<string | null>(null);

  const showSnackbar = (msg: string) => setMessage(msg);

  const hideSnackbar = () => setMessage(null);

  return (
    <SnackBarContext.Provider
      value={{
        message,
        showSnackbar,
        hideSnackbar
      }}
    >
      {children}
      <GlobalSnackbar />
    </SnackBarContext.Provider>
  );
}
