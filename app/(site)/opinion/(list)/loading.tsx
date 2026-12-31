export default function Loading() {
  return (
    <div role="status" aria-label="Loading opinions" className="bg-white">
      <div className="h-96 rounded-2xl bg-[#021B2C]" />
      <div className="mx-auto grid max-w-[1180px] animate-pulse gap-9 px-5 py-20 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div key={item}>
            <div className="aspect-[16/10] bg-[#e6eaed]" />
            <div className="mt-5 h-7 bg-[#e6eaed]" />
            <div className="mt-3 h-5 w-2/3 bg-[#e6eaed]" />
          </div>
        ))}
      </div>
    </div>
  );
}
