 
import Navbar from "./components/navbar";
import "./globals.css";

 

export const metadata = {
  title: "Portfolio",
  description: "Created by Thirumalai",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body >
        <Navbar />
        {children}
        </body>
    </html>
  );
}
