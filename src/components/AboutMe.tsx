import { useTranslation } from "react-i18next";
import avatar from "@/assets/img/gunlee.jpeg";

const AboutMe = () => {
  const { t } = useTranslation();

  const stack = t("profile.stack", { returnObjects: true }) as Record<string, string>;

  return (
    <div className="grid gap-3 py-2 md:grid-cols-2">
      <figure className="flex min-w-0 flex-col items-center justify-center gap-4 rounded-xl border bg-card p-5 text-card-foreground shadow-sm xl:flex-row">
        <img
          className="h-24 w-24 shrink-0 rounded-full object-cover"
          src={avatar}
          alt=""
          width="384"
          height="512"
        />
        <div className="min-w-0 space-y-3 text-center xl:text-left">
          <blockquote>
            <p className="break-keep text-lg font-medium text-slate-900 dark:text-slate-100">
              {t("profile.description")}
            </p>
          </blockquote>
          <figcaption className="font-medium">
            <div className="text-sky-500 dark:text-sky-400">
              {t("profile.name")}
            </div>
            <div className="text-slate-800 dark:text-slate-300">
              {t("profile.email")}
            </div>
            <div className="text-slate-700 dark:text-slate-500">
              {t("profile.position")}
            </div>
          </figcaption>
        </div>
      </figure>
      <section className="min-w-0 rounded-xl border bg-card p-5 text-card-foreground shadow-sm">
        <h2 className="mb-2 font-semibold">{t("profile.stackTitle")}</h2>
        <dl className="grid gap-x-6 gap-y-2 text-sm lg:grid-cols-2">
          {Object.entries(stack).map(([category, tools]) => (
            <div key={category}>
              <dt className="font-medium">{category}</dt>
              <dd>{tools}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
};
export default AboutMe;
