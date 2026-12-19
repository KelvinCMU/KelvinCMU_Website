import "katex/dist/katex.min.css";
import "./style.css";
export const metadata = { title: "Kelvin | Quantitative Research" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
