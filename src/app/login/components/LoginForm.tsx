'use client';

import {
  Box,
  Button,
  TextField,
  Typography,
  Link,
} from '@mui/material';
import { Resolver, useForm } from "react-hook-form";
import { useActionState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { LoginFormValue, loginSchema } from '@/schema/loginSchema';
import { loginUserAction } from '@/lib/authActions';
import useSnackBar from '@/hooks/useSnackBar';

export default function SignIn() {
  const [state, submitAction, pending] = useActionState(loginUserAction, undefined);

  const {
    register,
    reset,
    handleSubmit,
  } = useForm<LoginFormValue>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const { showSnackbar } = useSnackBar();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        padding: "4rem"
      }}
    >
      <Typography
        variant="h4"
        component="h1"
        gutterBottom
        sx={{
          textAlign: "center",
          fontWeight: 500,
          fontSize: { xs: "1.6rem", sm: "2rem" },
        }}
      >
        Login Your Account
      </Typography>
      <Box
        component="form"
        noValidate
        action={submitAction}
        sx={{
          maxWidth: "500px",
        }}
      >
        <TextField
          {...register("username")}
          label="Username"
          type="text"
          autoComplete="username"
          variant="outlined"

          error={!!state?.errors?.username}
          helperText={state?.errors?.username}
          fullWidth
          margin="normal"
        />

        <TextField
          {...register("password")}
          label="Password"
          type="password"
          autoComplete="current-password"
          variant="outlined"

          error={!!state?.errors?.password}
          helperText={state?.errors?.password}
          fullWidth
          margin="normal"
        />

        {/* <FormControlLabel */}
        {/*   control={<Checkbox value="remember" color="primary" />} */}
        {/*   label="I agree to the terms and conditions" */}
        {/* /> */}

        <Box
          sx={{
            my: 2
          }}
        >
          <Link
            href="/register"
            variant="body2"
            sx={{
              display: "block",
              mb: 1,
            }}
          >
            {/* Already have an account? Sign in */}
            Don’t have an account? Create one
          </Link>

          <Button
            type="submit"
            variant="contained"
            sx={{ my: 1 }}
          >
            Sign in
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
