import "./globals.css";
import "boxicons/css/boxicons.min.css";

export const metadata = {
  title: "Abdulrazaq Hameed Abiola | Hay-Honourise",
  description:
    "Portfolio of Abdulrazaq Hameed Abiola — Frontend Developer, Graphic Designer, App Developer and Digital Marketer based in Nigeria.",
  keywords: ["Frontend Developer", "Web Developer", "Graphic Designer", "Nigeria", "Portfolio"],
  authors: [{ name: "Abdulrazaq Hameed Abiola" }],
  openGraph: {
    title: "Abdulrazaq Hameed Abiola | Hay-Honourise",
    description: "Portfolio of Abdulrazaq Hameed Abiola — Frontend Developer & Designer.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
