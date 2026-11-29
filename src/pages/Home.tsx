import AboutMe from "@/components/AboutMe.tsx";
import Information from "@/components/Information.tsx";
import { useTranslation } from "react-i18next";

export default function Home() {
  const { t } = useTranslation();

  return (
    <div>
      <AboutMe />
      <Information documents={t("tossmobile", { returnObjects: true })} />
      <Information documents={t("experiences", { returnObjects: true })} />
      <Information documents={t("portfolio", { returnObjects: true })} />
      <div className="grid gap-x-2 md:grid-cols-2">
        <Information documents={t("education", { returnObjects: true })} />
        <Information documents={t("certificates", { returnObjects: true })} />
      </div>
    </div>
  );
}
