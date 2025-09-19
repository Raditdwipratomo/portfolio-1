import { ThemeProvider } from "../context/ThemeContext";
import "./globals.css";

export const metadata = {
  title: "Alex | Fullstack JavaScript Developer",
  description:
    "Modern portfolio built with Next.js, Framer Motion & Tailwind CSS",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="transition-colors duration-300">
        <ThemeProvider>
          <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
            {children}
            <footer className="py-8 text-center text-sm text-gray-600 dark:text-gray-400">
              &copy; {new Date().getFullYear()} Fullstack JavaScript Developer.
              Built with Next.js
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
