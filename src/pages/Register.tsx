import { ArrowRight, Loader2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import Btn from "../components/ui/Btn";
import Eyebrow from "../components/ui/Eyebrow";
import Field from "../components/ui/Field";
import { registerSchema, type RegisterFormValues } from "../schema/auth";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { registerUser } from "../redux/authSlice";

const bgGradient = `linear-gradient(90deg, var(--hero-overlay-1) 0%, var(--hero-overlay-2) 48%, var(--hero-overlay-3) 100%),
  linear-gradient(0deg, var(--hero-overlay-bottom), transparent 50%),
  url("https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=2000&q=90") center 52% / cover`;

const Register = () => {
  const { t } = useTranslation("register");
  const { t: tCommon } = useTranslation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { error, loading } = useAppSelector((s) => s.auth);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: RegisterFormValues) => {
    const result = await dispatch(
      registerUser({
        name: data.name,
        email: data.email,
        password: data.password,
      }),
    );

    if (registerUser.fulfilled.match(result)) {
      navigate("/");
    }
  };

  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      {/* ЛЕВАЯ КОЛОНКА — фон */}
      <div
        className="flex min-h-[360px] flex-col justify-end gap-6 px-6 py-10 sm:px-12 lg:py-16"
        style={{ background: bgGradient }}
      >
        <Eyebrow>{t("hero.eyebrow")}</Eyebrow>
        <h2 className="max-w-md text-8xl font-semibold text-white">
          {t("hero.titleLine1")}{" "}
          <span className="text-lime">{t("hero.titleLine2")}</span>
        </h2>
        <span className="text-muted-light text-xs">{t("hero.note")}</span>
      </div>

      {/* ПРАВАЯ КОЛОНКА — форма */}
      <div className="flex flex-col items-center justify-center px-6 py-16 sm:px-12 lg:px-16">
        <div className="flex w-full max-w-[420px] flex-col gap-4">
          <Eyebrow>{t("form.eyebrow")}</Eyebrow>

          <h1 className="text-4xl font-semibold text-white sm:text-6xl">
            {t("form.title")}
          </h1>

          <p className="text-muted text-base">{t("form.description")}</p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-4 flex w-full flex-col gap-5"
          >
            <Field
              type="text"
              label={t("form.nameLabel")}
              placeholder={t("form.namePlaceholder")}
              {...register("name")}
              error={errors.name?.message ? t(errors.name.message) : undefined}
            />

            <Field
              type="email"
              label={t("form.emailLabel")}
              placeholder={t("form.emailPlaceholder")}
              {...register("email")}
              error={
                errors.email?.message ? t(errors.email.message) : undefined
              }
            />

            <Field
              type="password"
              label={t("form.passwordLabel")}
              placeholder={t("form.passwordPlaceholder")}
              {...register("password")}
              error={
                errors.password?.message
                  ? t(errors.password.message)
                  : undefined
              }
            />

            <Field
              type="password"
              label={t("form.confirmLabel")}
              placeholder={t("form.confirmPlaceholder")}
              {...register("confirmPassword")}
              error={
                errors.confirmPassword?.message
                  ? t(errors.confirmPassword.message)
                  : undefined
              }
            />

            {error && (
              <p
                role="alert"
                className="text-danger border-danger/40 bg-danger/5 ease-smooth flex items-start gap-2 border px-4 py-3 text-sm transition-colors duration-200"
              >
                <span className="mt-0.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
                <span>
                  {tCommon(error.key, { defaultValue: error.message })}
                </span>
              </p>
            )}

            <Btn
              variant="lime"
              type="submit"
              icon={
                isSubmitting || loading ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  <ArrowRight />
                )
              }
              disabled={isSubmitting || loading}
              className="mt-2 w-full"
            >
              {isSubmitting || loading ? t("form.loading") : t("form.submit")}
            </Btn>
          </form>

          <p className="text-muted flex justify-center gap-2 text-sm">
            {t("form.haveAccount")}
            <Link
              to="/login"
              className="text-lime hover:text-lime-hover ease-smooth transition-colors duration-200"
            >
              {t("form.signIn")}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
