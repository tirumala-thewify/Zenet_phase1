import Button from '../components/ui/Button'

function NotFound() {
  return (
    <section className="page-section flex items-center">
      <div className="container-shell">
        <div className="glass-panel mx-auto max-w-2xl rounded-[2rem] p-8 text-center sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-slate-950">404</p>
          <h1 className="mt-4 text-4xl font-semibold text-slate-900 sm:text-5xl">Page not found</h1>
          <p className="mt-4 text-slate-950">
            The page you were looking for is unavailable. Let’s get you back to the Zennet homepage experience.
          </p>
          <div className="mt-8 flex justify-center">
            <Button to="/">
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default NotFound
