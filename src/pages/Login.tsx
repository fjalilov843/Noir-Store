import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import Btn from "../components/ui/Btn";
import Eyebrow from "../components/ui/Eyebrow";
import Field from "../components/ui/Field";
import { loginSchema, type LoginFormValues } from "../auth/schema";

const bgGradient = `linear-gradient(90deg, var(--hero-overlay-1) 0%, var(--hero-overlay-2) 48%, var(--hero-overlay-3) 100%),
  linear-gradient(0deg, var(--hero-overlay-bottom), transparent 50%),
  url("https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=2000&q=90") center 52% / cover`;

const LoginHero = () => {
  const { t } = useTranslation("login");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: LoginFormValues) => {
    console.log("login", data);
  };

  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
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

      <div className="flex flex-col items-center justify-center gap-4 px-6 py-16 sm:px-12">
        <div className="flex w-full max-w-[360px] flex-col gap-4">
          <Eyebrow>{t("form.eyebrow")}</Eyebrow>
          <h1 className="text-4xl font-semibold text-white sm:text-6xl">
            {t("form.title")}
          </h1>
          <p className="text-muted text-base">{t("form.description")}</p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-3 flex w-full max-w-[420px] flex-col gap-7"
          >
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
            <Btn
              variant="lime"
              type="submit"
              icon={<ArrowRight />}
              disabled={isSubmitting}
            >
              {t("form.submit")}
            </Btn>
          </form>

          <p className="text-muted flex justify-center gap-2 text-sm">
            {t("form.newHere")}
            <Link to="/register" className="text-lime">
              {t("form.createAccount")}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginHero;
