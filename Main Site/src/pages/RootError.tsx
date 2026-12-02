import { isRouteErrorResponse, Link, useRouteError } from 'react-router'
import { LogoMark } from '@/components/layout/Logo'
import { buttonClasses } from '@/components/ui/buttonClasses'

/** Last-resort error screen (renders without the site chrome). */
export function RootError() {
  const error = useRouteError()
  const notFound = isRouteErrorResponse(error) && error.status === 404
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 bg-canvas px-6 text-center">
      <LogoMark className="size-12" />
      <h1 className="text-h2">{notFound ? 'Page not found' : 'Something went wrong'}</h1>
      <p className="max-w-md text-ink-soft">
        {notFound
          ? 'The page you are looking for has moved or no longer exists.'
          : 'Please refresh the page. If the problem continues, try again later.'}
      </p>
      {/* Plain <a> forces a full reload, which clears whatever state caused the error */}
      <a href="/" className={buttonClasses('primary')}>
        Back to home
      </a>
      <Link to="/contact" className="text-sm text-brand-700 underline underline-offset-4">
        Contact us
      </Link>
    </main>
  )
}
