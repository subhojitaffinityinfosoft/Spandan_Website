import MainShell from "@/components/MainShell";

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
        <MainShell>{children}</MainShell>
  );
}