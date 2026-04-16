import "./globals.css";
import { AuthContextProvider } from "./contexts/AuthContext";
import Nav from "./components/Nav";

export const metadata = {
  title: "Plant Explorer",
  description:
    "Search and discover plant species with care guides and collection features.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 min-h-screen">
        <AuthContextProvider>
          <Nav />
          <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
        </AuthContextProvider>
      </body>
    </html>
  );
}
