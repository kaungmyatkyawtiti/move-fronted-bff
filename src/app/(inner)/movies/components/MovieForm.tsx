import { Resolver, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Button,
  CircularProgress,
  DialogActions,
  Grid,
  TextField,
} from "@mui/material";
import { useActionState, useEffect, useMemo } from "react";
import { log } from "console";
import { MovieFormValue, movieSchema } from "@/schema/movieSchema";
import { saveMovieAction, updateMovieByIdAction } from '@/lib/movieActions';
import useSnackBar from '@/hooks/useSnackBar';
import { Movie } from '@/types/movies';

interface MovieFormProps {
  onClose: () => void;
  movieToEdit?: Movie;
}
export default function MovieForm({
  onClose,
  movieToEdit,
}: MovieFormProps) {

  const defaultValues = useMemo(() => ({
    title: "",
    directorName: {
      name: "",
      phoneNo: ""
    },
    year: undefined,
  }), []);

  const {
    register,
    reset,
  } = useForm<MovieFormValue>({
    resolver: zodResolver(movieSchema),
    defaultValues
  });

  const [state, submitAction, pending] = useActionState(
    movieToEdit ? updateMovieByIdAction : saveMovieAction,
    undefined
  );

  const { showSnackbar } = useSnackBar();

  useEffect(() => {
    reset(movieToEdit ?? defaultValues);
  }, [movieToEdit, defaultValues, reset]);

  useEffect(() => {
    console.log("effect run");
    console.log("state", state, "pending", pending);

    if (!pending && state) {
      if (!state.errors) {
        showSnackbar(
          movieToEdit
            ? "Movie updated successfully!"
            : "Movie saved successfully!"
        );
        onClose();
      } else {
        showSnackbar(
          movieToEdit
            ? "Movie updated failed!"
            : "Movie saved failed!"
        );
      }
    }
  }, [state, pending]);

  const buttonText = pending
    ? (movieToEdit ? "Editing..." : "Saving...")
    : (movieToEdit ? "Edit" : "Save");

  return (
    <form action={submitAction}>
      {
        movieToEdit && (
          <input type="hidden" name="movieId" value={movieToEdit._id} />
        )
      }
      <Grid container spacing={2}>
        <Grid size={12}>
          <TextField
            {...register("title")}
            margin="dense"
            disabled={pending}
            fullWidth
            variant="standard"
            label="Title"
            error={!!state?.errors?.title}
            helperText={state?.errors?.title?.[0]}
          />
        </Grid>
        <Grid size={12}>
          <TextField
            {...register("director.name")}
            margin="dense"
            disabled={pending}
            fullWidth
            variant="standard"
            label="Director name"
            error={!!state?.errors?.director?.name}
            helperText={state?.errors?.director?.name?.[0]}
          />
        </Grid>
        <Grid size={12}>
          <TextField
            {...register("director.phoneNo")}
            margin="dense"
            disabled={pending}
            fullWidth
            variant="standard"
            label="Director phoneNo"
            error={!!state?.errors?.director?.phoneNo}
            helperText={state?.errors?.director?.phoneNo?.[0]}
          />
        </Grid>
        <Grid size={12}>
          <TextField
            {...register("year")}
            type="number"
            margin="dense"
            disabled={pending}
            fullWidth
            variant="standard"
            label="Year"
            error={!!state?.errors?.year}
            helperText={state?.errors?.year?.[0]}
          />
        </Grid>
      </Grid>
      <DialogActions>
        <Button
          onClick={onClose}
          disabled={pending}
          sx={{
            color: "red"
          }}
        >
          Close
        </Button>
        <Button
          type="submit"
          disabled={pending}
          startIcon={pending ? <CircularProgress size={16} /> : null}
        >
          {buttonText}
        </Button>
      </DialogActions>
    </form>
  );
}
