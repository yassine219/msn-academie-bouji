import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getSocialLinks } from "@/lib/api";

export default async function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Fetch social links for footer - Server Component
  let socialLinks: Awaited<ReturnType<typeof getSocialLinks>> = [];
  try {
    socialLinks = await getSocialLinks();
  } catch {
    // Silent fail - footer will work without social links
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer socialLinks={socialLinks} />
    </div>
  );
}

