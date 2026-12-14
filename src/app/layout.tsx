// The real root layout (with <html> and <body>) lives in app/[locale]/layout.tsx,
// because lang and dir change per language. This file only passes children through.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
