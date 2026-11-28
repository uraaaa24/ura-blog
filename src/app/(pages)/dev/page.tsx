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
      <DevProjectList />
    </>
  )
}

export default DevPage
