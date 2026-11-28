import type { Components } from 'react-markdown'

import MDAnchor from './md-anchor'
import MDCodeBlock from './md-code-block'
import { MDHeading } from './md-heading'
import MDImage from './md-image'

const CHECKBOX_ITEM_CLASS =
  '[&:has(input[type=checkbox]:checked)]:text-gray-500 [&:has(input[type=checkbox]:checked)]:line-through [&:has(input[type=checkbox]:checked)]:dark:text-gray-500 [&>input[type=checkbox]]:mr-2 [&>input[type=checkbox]]:h-4 [&>input[type=checkbox]]:w-4 [&>input[type=checkbox]]:cursor-pointer [&>input[type=checkbox]]:align-middle [&>input[type=checkbox]]:accent-blue-600'

export const markdownComponents: Components = {
  code: ({ className, children, node: _node, ...props }) => (
    <MDCodeBlock className={className} {...props}>
      {children}
    </MDCodeBlock>
  ),
  h2: ({ children, id }) => (
    <MDHeading level={2} id={id}>
      {children}
    </MDHeading>
  ),
  h3: ({ children, id }) => (
    <MDHeading level={3} id={id}>
      {children}
    </MDHeading>
  ),
  h4: ({ children, id }) => (
    <MDHeading level={4} id={id}>
      {children}
    </MDHeading>
  ),
  h5: ({ children, id }) => (
    <MDHeading level={5} id={id}>
      {children}
    </MDHeading>
  ),
  h6: ({ children, id }) => (
    <MDHeading level={6} id={id}>
      {children}
    </MDHeading>
  ),
  img: ({ src, alt }) => <MDImage src={src} alt={alt} />,
  a: ({ children, href, node: _node, ...props }) => (
    <MDAnchor href={href} {...props}>
      {children}
    </MDAnchor>
  ),

  p: ({ children }) => (
    <p className="mb-8 break-words whitespace-pre-wrap text-gray-800 dark:text-gray-200">
      {children}
    </p>
  ),
  strong: ({ children }) => (
    <strong className="font-bold text-gray-900 dark:text-gray-100">{children}</strong>
  ),
  em: ({ children }) => <em className="text-gray-800 italic dark:text-gray-200">{children}</em>,
  del: ({ children }) => (
    <del className="text-gray-600 line-through opacity-75 dark:text-gray-400">{children}</del>
  ),
  hr: () => <hr className="mx-auto my-12 w-4/5 border-gray-300 dark:border-gray-600" />,
  blockquote: ({ children }) => (
    <blockquote className="my-8 rounded-lg bg-gray-200/70 px-6 py-5 **:text-gray-700! dark:bg-gray-800 dark:**:text-gray-300! [&>*:last-child]:mb-0">
      {children}
    </blockquote>
  ),

  ul: ({ children }) => (
    <ul className="mb-7 list-disc space-y-3 pl-7 marker:text-gray-500 [&_li:has(input[type=checkbox])]:list-none [&_ul]:list-disc [&>li>ul]:my-3">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mb-7 list-decimal space-y-3 pl-7 marker:text-gray-600">{children}</ol>
  ),
  li: ({ children }) => (
    <li className={`text-gray-800 dark:text-gray-200 ${CHECKBOX_ITEM_CLASS}`}>{children}</li>
  ),

  table: ({ children }) => (
    <div className="my-6 overflow-x-auto">
      <table className="min-w-full border-collapse">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-gray-100 dark:bg-[#374151]">{children}</thead>,
  tbody: ({ children }) => (
    <tbody className="divide-y divide-gray-300 dark:divide-gray-600">{children}</tbody>
  ),
  tr: ({ children }) => <tr className="border border-gray-300 dark:border-gray-600">{children}</tr>,
  th: ({ children }) => (
    <th className="border border-gray-300 p-3 text-center dark:border-gray-600">{children}</th>
  ),
  td: ({ children }) => (
    <td className="border border-gray-300 p-3 dark:border-gray-600">{children}</td>
  )
}
