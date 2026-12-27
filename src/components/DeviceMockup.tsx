export default function DeviceMockup({
  browser,
  phone,
}: {
  browser: React.ReactNode;
  phone: React.ReactNode;
}) {
  return (
    <div className="relative pb-10 pr-8 sm:pb-12 sm:pr-12">
      <div className="overflow-hidden border border-ink bg-cream-soft">
        <div className="h-[3px] w-full bg-pink-deep" />
        <div className="aspect-[16/10]">{browser}</div>
      </div>

      <div className="absolute bottom-0 right-0 w-[34%] min-w-[92px] overflow-hidden rounded-[1.1rem] border-[3px] border-ink bg-ink">
        <div className="aspect-[9/19]">{phone}</div>
      </div>
    </div>
  );
}
