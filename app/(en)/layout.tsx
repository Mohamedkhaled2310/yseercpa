import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { baseMetadata, RootShell } from '@/components/root-shell'
import '../globals.css'

export { viewport } from '@/components/root-shell'

export const metadata: Metadata = baseMetadata('en')

export default function EnglishRootLayout({ children }: { children: ReactNode }) {
  return <RootShell language="en">{children}</RootShell>
}
