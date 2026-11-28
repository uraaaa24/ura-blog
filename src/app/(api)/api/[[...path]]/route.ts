import { problemResponse } from '@/lib/http-errors'

// There is no /api namespace; answer every probe with a structured JSON error instead of the HTML 404 page.
const notFound = (request: Request) =>
  problemResponse({
    status: 404,
    title: 'Not Found',
    code: 'endpoint_not_found',
    detail: `No API endpoint exists at ${new URL(request.url).pathname}.`,
    instance: new URL(request.url).pathname
  })

export const GET = notFound
export const POST = notFound
export const PUT = notFound
export const PATCH = notFound
export const DELETE = notFound
