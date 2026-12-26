import { DocsSidebar } from '@/components/docs/sidebar'

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div id="top" className="mx-auto flex max-w-[1440px] px-5 md:px-8">
      <DocsSidebar />
      <main className="min-w-0 flex-1 py-10 lg:pl-12">{children}</main>
    </div>
  )
}
