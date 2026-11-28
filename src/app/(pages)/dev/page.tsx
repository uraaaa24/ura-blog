import type { Metadata } from 'next'

import PageHeader from '@/components/layouts/page-header'
import DevProjectList from '@/features/dev/components/dev-project-list'

export const metadata: Metadata = {
  title: 'Dev Projects',
  description: 'Experimental projects and demos',
  alternates: { canonical: '/dev' },
  openGraph: { url: '/dev', images: ['/opengraph-image'] }
}

const DevPage = () => {
  return (
    <>
      <PageHeader title="Dev" />
      <p className="mb-6 text-base leading-relaxed text-gray-600 dark:text-gray-400">
        Small experiments and demos I build to try out new ideas and libraries. Each project runs
        directly in the browser, so you can open it and play right away. The games here are made
        with three.js and React Three Fiber.
      </p>
      <DevProjectList />
    </>
  )
}

export default DevPage
