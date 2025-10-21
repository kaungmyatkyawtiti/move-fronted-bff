import { createContext } from 'react'

interface SnackBarState {
  message: string | null;
  showSnackbar: (msg: string) => void;
  hideSnackbar: () => void;
}

const SnackBarContext = createContext({} as SnackBarState);

export default SnackBarContext;
