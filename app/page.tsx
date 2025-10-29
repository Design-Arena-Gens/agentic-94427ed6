import Link from "next/link";
import styles from "./page.module.css";

const features = [
  {
    title: "Instant UI",
    description:
      "Styled with a bespoke utility palette for fast iteration without additional frameworks."
  },
  {
    title: "Accessible",
    description:
      "High-contrast palette, semantic layout, and keyboard-friendly interactive elements."
  },
  {
    title: "Deploy Ready",
    description:
      "Built with Next.js 14 App Router, ready for frictionless Vercel deployments."
  }
];

export default function HomePage() {
  const year = new Date().getFullYear();

  return (
    <main className={styles.page}>
      <section className={styles.container}>
        <header className={styles.intro}>
          <p className={styles.eyebrow}>Welcome</p>
          <h1 className={styles.headline}>
            Hi there. You&apos;ve reached an autonomous Next.js app.
          </h1>
          <p className={styles.copy}>
            This minimal experience was spun up automatically. It demonstrates a responsive layout,
            purposeful typography, and delightful motion without external dependencies.
          </p>
        </header>

        <div className={styles.ctaRow}>
          <Link className={styles.primaryCta} href="#features">
            Explore Features
          </Link>
          <a
            className={styles.secondaryCta}
            href="https://nextjs.org"
            target="_blank"
            rel="noreferrer"
          >
            Learn Next.js
          </a>
        </div>

        <section id="features" className={styles.features}>
          {features.map((feature) => (
            <article key={feature.title} className={styles.featureCard}>
              <h2 className={styles.featureTitle}>{feature.title}</h2>
              <p className={styles.featureDescription}>{feature.description}</p>
            </article>
          ))}
        </section>

        <footer className={styles.footer}>Crafted autonomously with Next.js · {year}</footer>
      </section>
    </main>
  );
}
