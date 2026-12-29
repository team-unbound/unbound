/** Remounts on each navigation, so every page gets the same soft entrance. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter flex flex-1 flex-col">{children}</div>;
}
