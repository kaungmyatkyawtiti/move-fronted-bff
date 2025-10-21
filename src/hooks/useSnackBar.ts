import { useContext } from "react";
import SnackBarContext from "./SnackBarContext";

export default function useSnackBar() {
  return useContext(SnackBarContext);
}
