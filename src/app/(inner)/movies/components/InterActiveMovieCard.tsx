"use client";

import { Grid } from "@mui/material";
import { useState, useTransition } from "react";
import MovieCard from "./MovieCard";
import { useRouter } from "next/navigation";
import { log, logError } from "@/utils/logger";
import { deleteMovieByIdAction } from "@/lib/movieActions";
import { Movie } from "@/types/movies";
import useSnackBar from "@/hooks/useSnackBar";
import ConfirmDialog from "@/components/ConfirmDialog";

interface InteractiveMovieCardProps {
  movie: Movie;
}

export default function InteractiveMovieCard({
  movie,
}: InteractiveMovieCardProps) {
  const [targetId, setTargetId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPending, startTransition] = useTransition();
  const { showSnackbar } = useSnackBar();
  const router = useRouter();

  const handleConfirm = (id: string) => {
    setIsDeleting(true);

    startTransition(async () => {
      try {
        await deleteMovieByIdAction(id);
        log("Deleted movie:", id);
        showSnackbar("Movie deleted successfully!");
      } catch (err) {
        logError("Failed to delete movie:", err);
        showSnackbar("Movie deleted failed!");
      } finally {
        setOpen(false);
        setIsDeleting(false);
      }
    });
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleDecline = () => {
    log("decline");
    handleClose();
  };

  const handleDetailClick = (movie: Movie) => {
    log("click");
    router.push(`/movies/${movie._id}`);
  }

  const handleDelete = (movie: Movie) => {
    setTargetId(movie._id);
    setOpen(true);
  };

  const deleteMsg =
    isDeleting
      ? "Deleting..."
      : `Are you sure to delete ${movie.title}?`

  return (
    <>
      <ConfirmDialog
        open={open}
        keepMounted={true}
        title={movie.title}
        message={deleteMsg}
        onConfirm={() => targetId && handleConfirm(targetId)}
        onCancel={handleDecline}
        loading={isDeleting || isPending}
      />
      <Grid>
        <MovieCard
          movie={movie}
          linkToDetail={() => handleDetailClick(movie)}
          onDelete={() => handleDelete(movie)}
        />
      </Grid>
    </>
  );
}
