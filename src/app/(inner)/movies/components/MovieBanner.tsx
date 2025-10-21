'use client';

import {
  Box,
  Button,
  IconButton,
  Typography,
  useMediaQuery,
  useTheme
} from "@mui/material";

import {
  Add as AddIcon
} from "@mui/icons-material";

import { useState } from "react"
import MovieFormDialog from "./MovieFormDialog";

const MovieBanner = () => {
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          m: {
            xs: 0,
            sm: 4,
          }
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontSize: {
              sm: '1.8rem',
              md: '2.2rem',
            },
          }}
        >
          🎬 My Movie Collections
        </Typography>

        {
          isSmallScreen
            ? (
              // round icon small screens
              <IconButton
                onClick={handleClickOpen}
                size="medium"
                sx={{
                  bgcolor: 'success.main',
                  '&:hover': {
                    bgcolor: 'success.dark',
                  },
                  color: 'white',
                }}
              >
                <AddIcon />
              </IconButton>
            )
            : (
              // full button for larger screens
              <Button
                variant="contained"
                size="small"
                startIcon={<AddIcon />}
                onClick={handleClickOpen}
                sx={{
                  bgcolor: 'success.main',
                  '&:hover': {
                    bgcolor: 'success.dark',
                  },
                  color: 'white',
                }}
              >
                New Movie
              </Button>
            )
        }
      </Box>
      <MovieFormDialog
        open={open}
        onClose={handleClose}
      />
    </>
  )
}

export default MovieBanner;
