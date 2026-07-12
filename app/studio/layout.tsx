import { siteUrl } from "@/lib/seo/site";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Alexandra Make Up — Studio",
  robots: { index: false, follow: false },
};

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" suppressHydrationWarning>
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
