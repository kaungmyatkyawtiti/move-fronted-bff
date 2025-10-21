import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Typography,
  CardActions,
  Divider,
} from "@mui/material";
import DeleteMovie from "./DeleteMovie";
import DetailMovie from "./DetailMovie";
import { Movie } from "@/types/movies";

interface MovieCardProps {
  movie: Movie;
  linkToDetail?: () => void;
  onDelete?: () => void;
}

export default function MovieCard({
  movie,
  linkToDetail,
  onDelete,
}: MovieCardProps) {
  return (
    <Box>
      <Card
        sx={{
          width: { xs: "90vw", sm: linkToDetail ? 250 : "100%" },
          transition: "transform 0.2s ease, box-shadow 0.2s ease",
          ...(linkToDetail && {
            "&:hover": {
              transform: "translateY(-4px)",
              boxShadow: 3,
              cursor: "pointer",
            },
          }),
        }}
      >
        <Box>
          <CardMedia
            component="img"
            image="https://www.vintagemovieposters.co.uk/wp-content/uploads/2019/06/IMG_9698.jpeg"
            alt={movie.title}
            sx={{ height: "auto", objectFit: "cover" }}
          />
          <CardContent>
            <Typography
              variant="h6"
              component="div"
              noWrap={!!linkToDetail}
              sx={{ mb: 1 }}>
              {movie.title}
            </Typography>

            <Typography
              variant="subtitle2"
              color="text.primary"
              noWrap={!!linkToDetail}
              sx={{ mb: 0.5 }}>
              Director: {movie.director.name}
            </Typography>

            <Typography
              variant="caption"
              color="text.secondary"
              display="block"
              noWrap={!!linkToDetail}
              sx={{ mb: 1 }}>
              Contact: {movie.director.phoneNo}
            </Typography>

            <Typography variant="body2">
              Year: {movie.year}
            </Typography>
          </CardContent>
        </Box>


        {/* { */}
        {/*   linkToDetail */}
        {/*     ? ( */}
        {/*       <Link */}
        {/*         href={`/movies/${movie._id}`} */}
        {/*         style={{ */}
        {/*           textDecoration: "none", */}
        {/*           color: "inherit" */}
        {/*         }}> */}
        {/*         {cardContent} */}
        {/*       </Link> */}
        {/*     ) */}
        {/*     : ( */}
        {/*       cardContent */}
        {/*     )} */}

        {
          onDelete && linkToDetail && (
            <>
              <Divider />
              <CardActions>
                <DetailMovie onDetail={linkToDetail} />
                <DeleteMovie onDelete={onDelete} />
              </CardActions>
            </>
          )
        }
      </Card>
    </Box>
  );
}
