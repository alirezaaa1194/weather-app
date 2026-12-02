import { Button, Stack, TextField } from "@mui/material";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { loginSchema } from "../../../schemas/login.schema";
import type { LoginFormValues } from "../../../types/auth.types";
import { login } from "../../../services/auth.services";
import { use } from "react";
import { UserContext } from "@/contexts/userContext/userContext";

function LoginForm() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { setUser } = use(UserContext);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
    },
  });

  const onSubmit = (data: LoginFormValues) => {
    login(data.username);
    setUser(data);
    navigate("/");
  };

  return (
    <Stack
      component="form"
      spacing={3}
      onSubmit={handleSubmit(onSubmit)}
      sx={{ width: "100%", flexGrow: 1, justifyContent: "space-between" }}
    >
      <TextField placeholder={t("auth.enter_name")} {...register("username")} error={!!errors.username} helperText={errors.username?.message ? t("auth.usernameError") : " "} />
      <Button
        type="submit"
        variant="contained"
        sx={(theme) => ({
          height: 42,
          backgroundColor: theme.vars.palette.app.info,
          color: "#fff",
          fontSize: 15,
          lineHeight: "26px",
          letterSpacing: "0.4px",
          "&:hover": {
            backgroundColor: theme.vars.palette.app.info,
          },
        })}
      >
        {t("auth.login")}
      </Button>
    </Stack>
  );
}

export default LoginForm;
