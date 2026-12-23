import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog',
  robots: { index: false, follow: true }
};

const BlogLayout = ({ children }: { children: React.ReactNode }) => children;

export default BlogLayout;
