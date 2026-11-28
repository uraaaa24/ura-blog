import Image from 'next/image'

import PageHeader from '@/components/layouts/page-header'
import Section from '@/components/layouts/section'
import SectionHeader from '@/components/layouts/section-header'
import SocialLinks from '@/components/ui/social-links'
import { SITE } from '@/constants/site'
import { extractImageSrc } from '@/lib/emoji'

const ICON_SIZE = 120

const AboutContent = () => {
  const redCircleSrc = extractImageSrc('🔴')

  return (
    <>
      <PageHeader title="About" />

      <Section>
        <div className="flex flex-col items-center gap-12">
          <Image
            src={SITE.icon}
            alt="Profile picture"
            width={ICON_SIZE}
            height={ICON_SIZE}
            priority
            className="rounded-full"
          />
          <div className="space-y-4 text-gray-800 dark:text-gray-200">
            <p>
              Hey, there. I&apos;m a web engineer based in Japan.
              <br />I mainly build web applications with React, Next.js, and TypeScript.
              <br />
              My main focus is frontend development, but I also work across backend and
              infrastructure.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeader title="Tech Stack" />
        <ul className="list-disc space-y-2 pl-6 text-gray-800 dark:text-gray-200">
          <li>
            <strong className="text-gray-900 dark:text-gray-100">Languages:</strong> TypeScript,
            Python, JavaScript
          </li>
          <li>
            <strong className="text-gray-900 dark:text-gray-100">Frontend:</strong> React, Next.js,
            Material UI
          </li>
          <li>
            <strong className="text-gray-900 dark:text-gray-100">Backend:</strong> FastAPI, Node.js
          </li>
          <li>
            <strong className="text-gray-900 dark:text-gray-100">Infrastructure:</strong> Azure,
            AWS, Terraform, Docker
          </li>
          <li>
            <strong className="text-gray-900 dark:text-gray-100">Testing:</strong> Vitest,
            Playwright, Pytest
          </li>
          <li>
            <strong className="text-gray-900 dark:text-gray-100">Tools:</strong> GitHub Actions,
            Storybook, Git
          </li>
        </ul>
      </Section>

      <Section>
        <SectionHeader title="Blog" />
        <p className="text-gray-800 dark:text-gray-200">
          On this blog, I write about software development, personal projects, English learning,
          books, and daily reflections.
          <br />
          This is a place where I organize what I learn and keep small records of what I think about
          over time.
        </p>
      </Section>

      <Section>
        <SectionHeader title="Interests" />
        <p className="text-gray-800 dark:text-gray-200">
          I like football, coffee, reading, and learning English.
          <br />
          I&apos;m also an Arsenal supporter{' '}
          {redCircleSrc ? (
            <Image
              src={redCircleSrc}
              alt="🔴"
              width={16}
              height={16}
              className="inline-block align-[-0.125em]"
            />
          ) : (
            '🔴'
          )}
        </p>
      </Section>

      <Section>
        <SectionHeader title="Social Links" />
        <SocialLinks />
      </Section>
    </>
  )
}

export default AboutContent
