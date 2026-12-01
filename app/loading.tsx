export default function Loading() {
  return (
    <div className="mx-auto grid max-w-[1500px] gap-x-5 gap-y-10 px-5 pt-40 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {Array.from({ length: 8 }).map((_, k) => (
        <div key={k}>
          <div className="skeleton aspect-video rounded-2xl" />
          <div className="mt-3 flex gap-3">
            <div className="skeleton h-9 w-9 rounded-full" />
            <div className="flex-1 space-y-2">
              <div className="skeleton h-4 w-11/12 rounded" />
              <div className="skeleton h-3 w-1/2 rounded" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
