import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";

import { AuthShell } from "../components/auth/AuthShell";
import { Button } from "../components/ui/Button";
import { InputField } from "../components/ui/InputField";
import { useAuth } from "../hooks/useAuth";
import { getErrorMessage } from "../lib/utils";
import { registerSchema } from "../schemas/authSchema";
import type { RegisterFormValues } from "../types";

export const RegisterPage = () => {
  const navigate = useNavigate();
  const { register: registerUser } = useAuth();
  const [formError, setFormError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: ""
    }
  });

  const onSubmit = async (values: RegisterFormValues) => {
    try {
      setFormError("");
      await registerUser(values);
      navigate("/", { replace: true });
    } catch (error) {
      setFormError(getErrorMessage(error));
    }
  };

  return (
    <AuthShell
      eyebrow="Registration module"
      title="Create a sales account with proper validation from the first touchpoint"
      description="Public registration is intentionally limited to sales users. Admin access is created through the seed path for safer role control."
      footer={
        <p>
          Already have an account?{" "}
          <Link className="font-semibold text-brand hover:text-accent" to="/login">
            Sign in
          </Link>
        </p>
      }
    >
      <div className="rounded-[32px] border border-border bg-cloud p-6 shadow-panel">
        <h2 className="text-2xl font-semibold text-ink">Create your account</h2>
        <p className="mt-2 text-sm text-ink/60">This registration flow creates a sales user and signs them in immediately.</p>
        <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <InputField label="Full name" placeholder="Rahul Verma" error={errors.name?.message} {...register("name")} />
          <InputField label="Email" placeholder="you@example.com" error={errors.email?.message} {...register("email")} />
          <InputField
            label="Password"
            type="password"
            placeholder="Create a strong password"
            error={errors.password?.message}
            hint="Use at least 8 characters with a letter, number, and symbol."
            {...register("password")}
          />
          <InputField
            label="Confirm password"
            type="password"
            placeholder="Re-enter your password"
            error={errors.confirmPassword?.message}
            {...register("confirmPassword")}
          />
          {formError ? <div className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{formError}</div> : null}
          <Button className="w-full" type="submit" loading={isSubmitting}>
            Create account
          </Button>
        </form>
      </div>
    </AuthShell>
  );
};
