export default function Loading() {
  return (
    <div role="status" aria-label="Loading" className="animate-pulse space-y-5">
      <div className="h-8 w-56 rounded bg-[#dfe5ea]" />
      <div className="h-28 rounded-lg bg-[#e6eaed]" />
      <div className="h-72 rounded-lg bg-[#e6eaed]" />
    </div>
  );
}
