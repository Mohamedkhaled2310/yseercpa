import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { baseMetadata, RootShell } from '@/components/root-shell'
import '../globals.css'

export { viewport } from '@/components/root-shell'

export const metadata: Metadata = baseMetadata('ar')

export default function ArabicRootLayout({ children }: { children: ReactNode }) {
  return <RootShell language="ar">{children}</RootShell>
}
