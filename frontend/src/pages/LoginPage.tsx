import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { AuthShell } from "../components/auth/AuthShell";
import { Button } from "../components/ui/Button";
import { InputField } from "../components/ui/InputField";
import { useAuth } from "../hooks/useAuth";
import { getErrorMessage } from "../lib/utils";
import { loginSchema } from "../schemas/authSchema";
import type { LoginFormValues } from "../types";

export const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [formError, setFormError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: ""
    }
  });

  const onSubmit = async (values: LoginFormValues) => {
    try {
      setFormError("");
      await login(values);
      navigate(location.state?.from ?? "/", { replace: true });
    } catch (error) {
      setFormError(getErrorMessage(error));
    }
  };

  return (
    <AuthShell
      eyebrow="Authentication module"
      title="Sign in to review or manage your lead pipeline"
      description="This login flow uses JWT auth on the backend, protected routes on the frontend, and typed validation on both sides."
      footer={
        <p>
          Need an account?{" "}
          <Link className="font-semibold text-brand hover:text-accent" to="/register">
            Create one
          </Link>
        </p>
      }
    >
      <div className="rounded-[32px] border border-border bg-cloud p-6 shadow-panel">
        <h2 className="text-2xl font-semibold text-ink">Welcome back</h2>
        <p className="mt-2 text-sm text-ink/60">Use the seeded admin or sales account, or register a new sales user.</p>
        <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <InputField label="Email" placeholder="you@example.com" error={errors.email?.message} {...register("email")} />
          <InputField
            label="Password"
            type="password"
            placeholder="Enter your password"
            error={errors.password?.message}
            {...register("password")}
          />
          {formError ? <div className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{formError}</div> : null}
          <Button className="w-full" type="submit" loading={isSubmitting}>
            Sign in
          </Button>
        </form>
      </div>
    </AuthShell>
  );
};
