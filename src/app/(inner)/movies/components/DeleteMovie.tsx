'use client';

import { IconButton } from "@mui/material";
import {
  DeleteOutline as DeleteOutlineIcon
} from "@mui/icons-material";

interface DeleteMovieProps {
  onDelete: () => void;
}

export default function DeleteMovie({
  onDelete,
}: DeleteMovieProps) {

  return (
    <IconButton
      type="submit"
      size="medium"
      color="error"
      aria-label="delete movie"
      title="Delete movie"
      onClick={onDelete}
    >
      <DeleteOutlineIcon />
    </IconButton>
  )
}
