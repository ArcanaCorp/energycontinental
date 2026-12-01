import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  metadataBase: new URL("https://www.energycontinental.pe"),
  title: {
    default: "Energy Continental | Ingeniería y servicios eléctricos",
    template: "%s | Energy Continental",
  },
  description:
    "Soluciones de ingeniería eléctrica, mantenimiento de equipos, proyectos en baja y media tensión y consultoría HSEQ en Perú.",
  icons: {
    icon: "/logotipo.svg",
    shortcut: "/logotipo.svg",
  },
  openGraph: {
    type: "website",
    locale: "es_PE",
    siteName: "Energy Continental",
    title: "Energy Continental | Ingeniería y servicios eléctricos",
    description:
      "Soluciones de excelencia en ingeniería eléctrica, mantenimiento y ejecución de proyectos.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
