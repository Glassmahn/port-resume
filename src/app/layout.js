import ThemeProvider from "@/components/ThemeProvider";
import "./globals.css";

export const metadata = {
  title: "GlassMan | Full-Stack & Blockchain Developer",
  description:
    "Full-stack and blockchain developer building thoughtful digital experiences — from elegant interfaces to on-chain protocols.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme")||"light";document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`,
          }}
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
