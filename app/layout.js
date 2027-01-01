import "./globals.css";

export const metadata = {
  title: "M-Architect Pvt. Ltd — Solution Providers",
  description:
    "Pakistan-based Design & Build construction company delivering integrated architectural, interior, and construction solutions. Established 2019.",
  keywords: "architecture, interior design, design build, Pakistan, Saudi Arabia, construction",
  icons: {
    icon: [
      { url: "/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    other: [
      { url: "/icons/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  },
  manifest: "/icons/site.webmanifest",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Mobile status bar — clock, signal, battery area */}
        <meta name="theme-color" content="#f5ede0" />
        {/* iOS Safari status bar */}
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </head>
      <body className="bg-cream text-wood-950 font-body antialiased">{children}</body>
    </html>
  );
}
