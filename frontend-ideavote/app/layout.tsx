import "./globals.css";
import { Navbar } from "@/components/Navbar";

export const metadata = {
  title: "IdeaVote — On-Chain Idea Voting",
  description: "Submit ideas, vote, and compete on the leaderboard",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}


