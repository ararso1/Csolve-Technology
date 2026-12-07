"use client";

import Link from "next/link";

export default function PrintToolbar({
  fullProfileHref,
  shortProfileHref,
}) {
  return (
    <div className="print-toolbar">
      <Link href="/">Back to site</Link>
      {fullProfileHref && (
        <Link href={fullProfileHref}>Full profile</Link>
      )}
      {shortProfileHref && (
        <Link href={shortProfileHref}>Short overview</Link>
      )}
      <button type="button" onClick={() => window.print()}>
        Export to PDF
      </button>
    </div>
  );
}
