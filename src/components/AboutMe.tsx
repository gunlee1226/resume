import { useTranslation } from "react-i18next";
import avatar from "@/assets/img/gunlee.jpeg";

const AboutMe = () => {
  const { t } = useTranslation();

  const stack = t("profile.stack", { returnObjects: true }) as Record<string, string>;

  return (
    <div className="rounded py-2 shadow">
      <figure className="rounded-xl bg-slate-100 p-8 md:flex md:p-0 dark:bg-slate-800">
        <img
          className="mx-auto h-24 w-24 rounded-full md:h-auto md:w-48 md:rounded-none"
          src={avatar}
          alt=""
          width="384"
          height="512"
        />
        <div className="space-y-4 pt-6 text-center md:p-8 md:text-left">
          <blockquote>
            <p className="text-lg font-medium text-slate-900 dark:text-slate-100">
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
      <section className="px-5 py-4">
        <h2 className="mb-2 font-semibold">{t("profile.stackTitle")}</h2>
        <dl className="grid gap-x-6 gap-y-2 text-sm md:grid-cols-2">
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
