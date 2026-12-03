# Frontend Patterns

## Choosing where state lives
| State type | Use |
|-----------|-----|
| Server data (lists, records) | Server Components, or TanStack Query / SWR on the client |
| URL state (filters, tabs, pagination) | Search params (`useSearchParams`, `nuqs`) so it is shareable |
| Form state | React Hook Form + Zod, or Server Actions + `useActionState` |
| Local UI state (open/closed) | `useState` in the nearest component |
| Shared client state (cart, theme) | Context for low-frequency updates; Zustand for frequent updates |

## Data fetching (Next.js App Router)
```tsx
// app/products/page.tsx: Server Component
export default async function ProductsPage() {
  const products = await getProducts(); // runs on the server
  return <ProductList products={products} />;
}
```
- Fetch in parallel with `Promise.all` to avoid waterfalls.
- Wrap slow sections in `<Suspense fallback={<Skeleton />}>` to stream.
- Use `revalidatePath` / `revalidateTag` after mutations.

## Forms with validation
```tsx
const schema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "At least 8 characters"),
});
```
- Validate on the client for UX and **again on the server** for security.
- Show errors inline under each field, linked with `aria-describedby`.
- Disable the submit button while pending and show progress.

## Component API design
- Prefer composition: `<Card><Card.Header/><Card.Body/></Card>` over `<Card showHeader headerTitle=... />`.
- Forward `className` and spread remaining props so components stay flexible.
- Use variants (e.g. `cva`) instead of many boolean props.

## Error handling
- `error.tsx` per route segment for unexpected errors.
- `not-found.tsx` for missing resources.
- User-facing messages are friendly; technical details go to logs.
