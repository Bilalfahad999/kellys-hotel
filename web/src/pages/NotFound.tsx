import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found" description="Sorry, we couldn't find that page." path="/404" />
      <section className="container-x flex min-h-[70vh] flex-col items-center justify-center py-32 text-center">
        <p className="font-script text-xs uppercase tracking-[0.2em] text-brass-700">Est. 1917</p>
        <h1 className="mt-3 font-display text-6xl font-semibold text-ink-900">Lost your way?</h1>
        <p className="mt-4 max-w-md text-ink-700">
          We couldn't find that page — but the bar's still open. Let's get you back on track.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to="/" className="btn btn-primary btn-lg">Back to Home</Link>
          <Link to="/menu" className="btn btn-outline btn-lg">View the Menu</Link>
        </div>
      </section>
    </>
  );
}
