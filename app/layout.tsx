import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'JobBias Analyzer — Scan Job Posts for Bias & Optimize for Quality Applicants',
  description: 'AI-powered LinkedIn job post analyzer. Detect gender bias, unclear requirements, and get actionable suggestions to attract better candidates.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a34dd048-a1f5-4ebd-a74c-778f7c845ae9"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
