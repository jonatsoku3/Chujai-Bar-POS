import "./globals.css"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { StoreProvider } from "./contexts/StoreContext"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "ร้านชูใจบาร์",
  description: "โปรแกรมขายหน้าร้านสำหรับร้านชูใจบาร์",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="th">
      <body className={inter.className}>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  )
}

