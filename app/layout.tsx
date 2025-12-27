import type { Metadata } from "next"
import { Geist } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

// FIX: This looks for the file in the SAME folder (app)

const geist = Geist({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Udaan - Rural Job Platform",
  description: "Connecting rural India with local jobs",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={geist.className}>
        {children}
        
        {/* GoogleLang removed to avoid duplicate translator on home */}
        
        <Analytics />
      </body>
    </html>
  )
}