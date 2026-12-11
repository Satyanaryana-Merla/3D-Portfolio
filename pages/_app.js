import { Analytics } from "@vercel/analytics/react";
import { ThemeProvider } from "next-themes";
import Head from "next/head";
import { useEffect, useState } from "react";

import "@/styles/globals.css";
import "@/styles/portfolio.css";
import { PreLoader } from "@/components/Loader";

export default function App({ Component, pageProps }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 450);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.body.style.overflowY = loading ? "hidden" : "auto";
    return () => {
      document.body.style.overflowY = "auto";
    };
  }, [loading]);

  const title = "Satyanarayana Merla | Data Engineer";
  const description =
    "Satyanarayana Merla is a Data Engineer focused on Python, SQL, PostgreSQL, AWS, ETL pipelines, financial data workflows, and backend systems.";
  const siteUrl = "https://satyanarayana-merla.vercel.app";
  const previewImage = `${siteUrl}/assets/avatar.png`;

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <meta
          name="keywords"
          content="Data Engineer, Python Developer, SQL, AWS, ETL, PostgreSQL, PySpark, Financial Data Systems"
        />
        <meta name="author" content="Satyanarayana Merla" />
        <meta name="robots" content="index, follow" />
        <meta name="theme-color" content="#090b16" />
        <link rel="canonical" href={siteUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Satyanarayana Merla Portfolio" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:image" content={previewImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={previewImage} />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/assets/icons/favicon/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/assets/icons/favicon/favicon-32x32.png"
        />
        <link rel="manifest" href="/assets/icons/favicon/site.webmanifest" />
      </Head>

      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
        <Component {...pageProps} />
        <Analytics />
        {loading && <PreLoader />}
      </ThemeProvider>
    </>
  );
}
