import BlogPostPage, { generateMetadata as generateBlogMetadata } from "../blog/[slug]/page";

import styles from "./page.module.css";

const params = () => Promise.resolve({ slug: "roller-blinds-sydney" });

export function generateMetadata() {
  return generateBlogMetadata({ params: params() });
}

export default async function RollerBlindsSydneyPage() {
  return (
    <div className={styles.page}>
      {await BlogPostPage({ params: params() })}
    </div>
  );
}
