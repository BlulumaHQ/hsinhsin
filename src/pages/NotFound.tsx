import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Layout from "@/components/Layout";
import { useLanguage } from "@/contexts/LanguageContext";

const NotFound = () => {
  const { t } = useLanguage();
  return (
    <Layout>
      <Helmet><title>{t("Page not found | HSIN HSIN", "找不到這個頁面｜欣欣企業")}</title><meta name="robots" content="noindex" /></Helmet>
      <section className="py-32 md:py-48">
        <div className="section-container text-center">
          <p className="text-accent text-base font-sans font-semibold mb-4">404</p>
          <h1 className="font-display text-4xl md:text-6xl text-foreground mb-6">{t("Page not found", "找不到這個頁面")}</h1>
          <p className="text-muted-foreground text-base mb-10">{t("This page does not exist or has moved.", "這個頁面不存在，或已經搬家了。")}</p>
          <Link to="/" className="btn-primary">{t("Back to home", "回首頁")}</Link>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;