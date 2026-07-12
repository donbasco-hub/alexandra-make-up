export function DemoNotice({ children }: { children: React.ReactNode }) {
  return (
    <p className="border-taupe/40 bg-ivory text-taupe-dark inline-block border px-3 py-1 text-xs tracking-wide">
      {children}
    </p>
  );
}
