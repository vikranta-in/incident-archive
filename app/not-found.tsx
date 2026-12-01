import Link from 'next/link';
export default function NotFound() {
  return (
    <div className="py-32 text-center">
      <h1 className="gradient-text text-5xl font-extrabold">Not found</h1>
      <p className="mt-3 text-zinc-400">This entry doesn’t exist or hasn’t been published.</p>
      <Link href="/" className="btn-primary mt-6 inline-block">Back to archive</Link>
    </div>
  );
}
