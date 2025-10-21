import { Grid } from "@mui/material";
import InteractiveMovieCard from "./InterActiveMovieCard";
import { Movie } from "@/types/movies";

interface MovieUIProps {
  movies: Movie[];
}

export default async function MovieUI({
  movies
}: MovieUIProps) {

  return (
    <Grid
      container
      direction="row"
      sx={{
        justifyContent: "center",
        alignItems: "center",
      }}
      spacing={{ xs: 2, md: 3 }}
    >
      {
        movies.map(movie =>
          <InteractiveMovieCard
            key={movie._id}
            movie={movie}
          />
        )
      }
    </Grid>
  )
}
