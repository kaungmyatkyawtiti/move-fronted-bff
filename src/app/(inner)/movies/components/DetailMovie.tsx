'use client';

import { IconButton } from "@mui/material";
import {
  InfoOutline as InfoOutlineIcon,
} from "@mui/icons-material";

interface DetailMovieProps {
  onDetail: () => void;
}

export default function DetailMovie({
  onDetail,
}: DetailMovieProps) {
  return (
    <IconButton
      type="submit"
      size="medium"
      color="info"
      aria-label="click for detail info"
      title="detail info"
      onClick={onDetail}
    >
      <InfoOutlineIcon />
    </IconButton>
  )
}
