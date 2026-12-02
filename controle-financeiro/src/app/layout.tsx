import { Afacad } from "next/font/google";
import "../styles/globals.scss";
import type { Metadata } from "next";
import Script from "next/script";

const afacad = Afacad({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-afacad",
});

export const metadata: Metadata = {
  title: "Controle Financeiro",
  description: "Sistema de gestão financeira pessoal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={afacad.variable}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window._iub = window._iub || [];
              window._iub.csConfiguration = window._iub.csConfiguration || {};
              window._iub.csConfiguration.lang = "pt";
              window._iub.csConfiguration.banner = Object.assign(
                {},
                window._iub.csConfiguration.banner || {},
                {
                  acceptButtonDisplay: true,
                  customizeButtonDisplay: true,
                  rejectButtonDisplay: true,
                  closeButtonRejects: true,
                  acceptButtonCaption: "Aceitar",
                  customizeButtonCaption: "Personalizar",
                  rejectButtonCaption: "Recusar"
                }
              );
            `,
          }}
        />
        <Script
          src="https://embeds.iubenda.com/widgets/269b2627-3817-4885-b0db-07fb62eda524.js"
          strategy="beforeInteractive"
        />
      </head>
      <body>
        {children}
        <Script
          src="https://cdn.iubenda.com/iubenda.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
