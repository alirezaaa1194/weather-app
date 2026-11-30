import { Button, TextField } from "@mui/material";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { loginSchema } from "../../../schemas/login.schema";
import type { LoginFormValues } from "../../../types/auth.types";
import { login } from "../../../services/auth.services";
import { use } from "react";
import { UserContext } from "@/contexts/userContext/userContext";
import "./LoginForm.css";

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
    <form className="login-form" onSubmit={handleSubmit(onSubmit)}>
      <TextField placeholder={t("auth.enter_name")} {...register("username")} error={!!errors.username} helperText={errors.username?.message ? t("auth.usernameError") : " "} />
      <Button type="submit" variant="contained" className="form-btn">
        {t("auth.login")}
      </Button>
    </form>
  );
}

export default LoginForm;
