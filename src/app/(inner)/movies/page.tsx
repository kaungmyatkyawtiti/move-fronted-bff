import { Box, Typography } from "@mui/material";
import MovieUI from "./components/MovieUI";
import { log } from "@/utils/logger";
import { getAllMovies } from "@/api/movieApi";
import MovieBanner from "./components/MovieBanner";

export default async function MoviePage() {
  const movies = await getAllMovies();
  log(movies);

  return (
    <Box p={3}>
      <MovieBanner />

      <Box sx={{ mt: 5 }}>
        {
          !movies || movies.length === 0
            ? (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  minHeight: "50vh",
                  px: 2,
                  textAlign: 'center'
                }}
              >
                <Typography variant="h6" color="textSecondary">
                  No movies found.
                </Typography>
              </Box>
            )
            : (
              <MovieUI movies={movies} />
            )
        }
      </Box>
    </Box>
  )
}
