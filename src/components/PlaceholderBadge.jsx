// Small visual marker so placeholder sections are obvious in the browser,
// not just in code. Remove usages once real content replaces the data file.
export default function PlaceholderBadge() {
  return (
    <span className="inline-block rounded bg-yellow-200 px-2 py-0.5 text-xs font-semibold text-yellow-900">
      Placeholder content
    </span>
  );
}
