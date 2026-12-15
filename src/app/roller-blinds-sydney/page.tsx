import BlogPostPage, { generateMetadata as generateBlogMetadata } from "../blog/[slug]/page";

const params = () => Promise.resolve({ slug: "roller-blinds-sydney" });

export function generateMetadata() {
  return generateBlogMetadata({ params: params() });
}

export default function RollerBlindsSydneyPage() {
  return BlogPostPage({ params: params() });
}
