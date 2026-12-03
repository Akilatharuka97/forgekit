// ForgeKit Next.js App Router page template.
// Files to create alongside this page in the same route folder:
//   loading.tsx -> export default function Loading() { return <PageSkeleton /> }
//   error.tsx   -> "use client" error boundary with a retry button
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Page title | Site name",
  description: "One clear sentence describing this page for search results.",
};

async function getData() {
  // Replace with your data source. Throwing here is caught by error.tsx.
  const res = await fetch(`${process.env.API_URL}/items`, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error("Failed to load items");
  return (await res.json()) as { id: string; title: string }[];
}

async function ItemList() {
  const items = await getData();

  if (items.length === 0) {
    return (
      <div className="rounded-lg border border-border p-8 text-center text-text-muted">
        <p>No items yet.</p>
      </div>
    );
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.id} className="rounded-lg bg-surface p-6 shadow-sm">
          {item.title}
        </li>
      ))}
    </ul>
  );
}

export default function Page() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="mb-8 font-display text-3xl font-semibold">Page heading</h1>
      <Suspense fallback={<p className="text-text-muted">Loading items…</p>}>
        <ItemList />
      </Suspense>
    </main>
  );
}
