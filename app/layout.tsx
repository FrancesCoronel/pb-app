import "./globals.css";

export const metadata = {
  title: "CommunityMate | Empower Your Voice in Budgeting",
  description:
    "Become an active participant in the destiny of your community's finances. With CommunityMate, you're not just a member; you're a decision-maker.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <main className="min-h-screen bg-background flex flex-col items-center justify-center">
          {children}
        </main>
      </body>
    </html>
  );
}
