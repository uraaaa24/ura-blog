import type { Metadata } from 'next'

import { SITE } from '@/constants/site'
import AboutContent from '@/features/about/components/about-content'

export const metadata: Metadata = {
  title: 'About',
  description:
    'React、Next.js、TypeScriptを中心にWeb開発を行うエンジニア、uraについての紹介ページです。',
  alternates: { canonical: '/about' },
  openGraph: {
    title: `About | ${SITE.name}`,
    description:
      'React、Next.js、TypeScriptを中心にWeb開発を行うエンジニア、uraについての紹介ページです。',
    url: '/about',
    images: ['/opengraph-image'],
    type: 'website'
  },
  keywords: [
    'フロントエンド開発',
    'React',
    'Next.js',
    'TypeScript',
    'Web開発',
    'エンジニアブログ',
    'プログラミング'
  ]
}

const AboutPage = () => {
  return <AboutContent />
}

export default AboutPage
