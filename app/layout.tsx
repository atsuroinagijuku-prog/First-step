import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '稲義塾 | 完全個別指導の家庭教師',
  description:
    '稲義塾は、生徒一人ひとりに合わせた完全個別指導を提供する家庭教師サービスです。確かな実績と丁寧なサポートで、志望校合格・学力向上をしっかり支えます。',
  keywords: ['家庭教師', '個別指導', '稲義塾', '塾', '受験', '学習サポート'],
  openGraph: {
    title: '稲義塾 | 完全個別指導の家庭教師',
    description: '生徒一人ひとりに合わせた完全個別指導。確かな実績で志望校合格をサポート。',
    locale: 'ja_JP',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}
