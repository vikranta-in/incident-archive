import Link from 'next/link';
export default function NotFound() {
  return (
    <div className="px-5 pb-32 pt-48 text-center">
      <h1 className="display">Not found.</h1>
      <p className="mt-4 text-muted">This entry doesn’t exist or hasn’t been published.</p>
      <Link href="/" className="btn mt-8">Back to archive</Link>
    </div>
  );
}
