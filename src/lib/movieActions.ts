"use server";

import { deleteMovieById, NewMovie, saveMovie, updateMovieById } from "../api/movieApi";
import { revalidatePath } from "next/cache";
import { movieSchema } from "../schema/movieSchema";
import { log, logError } from "../utils/logger";

interface State {
  errors?: {
    title?: string[];
    director: {
      name?: string[];
      phoneNo?: string[];
    }
    year?: string[];
  };
  values?: {
    title?: string;
    director: {
      name?: string;
      phoneNo?: string;
    }
    year?: string;
  };
  message?: string | null;
}

type Handler = (movie: NewMovie, movieId?: string) => Promise<void>;

export async function handleMovieFormSubmission(
  form: FormData,
  handler: Handler
): Promise<State> {
  const movieId = form.get("movieId")?.toString();
  const isUpdate = !!movieId;

  const values = {
    title: form.get("title")?.toString() || "",
    director: {
      name: form.get("director.name")?.toString() || "",
      phoneNo: form.get("director.phoneNo")?.toString() || "",
    },
    year: form.get("year")?.toString() || "",
  };

  const movie: NewMovie = {
    title: values.title,
    director: {
      name: values.director.name,
      phoneNo: values.director.phoneNo,
    },
    year: Number(values.year) || 0,
  };

  const parsed = movieSchema.safeParse(movie);

  console.log("parsed", parsed);

  if (!parsed.success) {
    const errors: State["errors"] = {
      title: [],
      director: {
        name: [],
        phoneNo: []
      },
      year: [],
    };

    parsed.error.issues.forEach((err: import("zod").ZodIssue) => {
      const path = err.path.join(".");
      switch (path) {
        case "title":
          errors.title?.push(err.message);
          break;
        case "director.name":
          errors.director!.name?.push(err.message);
          break;
        case "director.phoneNo":
          errors.director!.phoneNo?.push(err.message);
          break;
        case "year":
          errors.year?.push(err.message);
          break;
      }
    });

    return { errors, values };
  }

  try {
    log("Submitting movie data", parsed.data);
    await handler(parsed.data, movieId);
    return { message: isUpdate ? "Movie updated successfully!" : "Movie saved successfully!" };
  } catch (err) {
    logError("Form submission failed", err);
    return { message: isUpdate ? "Failed to update movie." : "Failed to save movie." };
  }
}

export async function saveMovieAction(
  _prev: State | undefined,
  form: FormData
): Promise<State> {
  return handleMovieFormSubmission(
    form,
    async (movie) => {
      await saveMovie(movie);
      revalidatePath("/movies");
    }
  );
}

export async function updateMovieByIdAction(
  _prev: State | undefined,
  form: FormData
): Promise<State> {
  return handleMovieFormSubmission(
    form,
    async (movie, id) => {
      if (!id) throw new Error("movieId is required for update");
      await updateMovieById(id, movie);
      revalidatePath(`/movies/${id}`);
    }
  );
}

export async function deleteMovieByIdAction(
  movieId: string
): Promise<void> {
  try {
    await deleteMovieById(movieId);
    revalidatePath("/movies");
  } catch (err) {
    logError("deleteMovieById failed", err);
  }
}
