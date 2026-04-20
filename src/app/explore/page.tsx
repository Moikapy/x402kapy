export const revalidate = 30;

async function getServices(searchParams: URLSearchParams) {
  try {
    const base = process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000";
    const res = await fetch(
      `${base}/api/services?${searchParams.toString()}`,
      { cache: "no-store" }
    );
    if (!res.ok) return [];
    const data = (await res.json()) as Record<string, any>;
    return (data.services ?? []) as any[];
  } catch {
    return [];
  }
}

export default async function ExplorePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) {
  const params = await searchParams;
  const sp = new URLSearchParams();
  if (params.q) sp.set("q", params.q);
  if (params.category) sp.set("category", params.category);
  if (params.token) sp.set("token", params.token);

  const services = await getServices(sp);

  const categories = [
    { value: "", label: "All" },
    { value: "api", label: "API" },
    { value: "ai", label: "AI / ML" },
    { value: "data", label: "Data" },
    { value: "storage", label: "Storage" },
    { value: "compute", label: "Compute" },
    { value: "mcp", label: "MCP" },
    { value: "infrastructure", label: "Infra" },
    { value: "other", label: "Other" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="mb-8 text-3xl font-bold">Explore Services</h1>

      {/* Filters */}
      <form className="mb-8 flex flex-wrap gap-3" action="/explore">
        <input
          type="text"
          name="q"
          defaultValue={params.q ?? ""}
          placeholder="Search name, description, tags..."
          className="flex-1 rounded-lg border border-[var(--kapy-border)] bg-[var(--kapy-card)] px-4 py-2 text-sm text-white placeholder:text-[var(--kapy-muted)] focus:border-[var(--kapy-accent)] focus:outline-none"
        />
        <select
          name="category"
          defaultValue={params.category ?? ""}
          className="rounded-lg border border-[var(--kapy-border)] bg-[var(--kapy-card)] px-3 py-2 text-sm text-white"
        >
          {categories.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
        <select
          name="token"
          defaultValue={params.token ?? ""}
          className="rounded-lg border border-[var(--kapy-border)] bg-[var(--kapy-card)] px-3 py-2 text-sm text-white"
        >
          <option value="">Any token</option>
          <option value="kapy">KAPY</option>
          <option value="usdc">USDC</option>
        </select>
        <button
          type="submit"
          className="rounded-lg bg-[var(--kapy-accent)] px-4 py-2 text-sm font-bold text-white"
        >
          Search
        </button>
      </form>

      {/* Results */}
      {!services.length ? (
        <div className="rounded-lg border border-[var(--kapy-border)] bg-[var(--kapy-card)] p-12 text-center">
          <p className="text-[var(--kapy-muted)]">
            No services found.{" "}
            <a href="/list" className="text-[var(--kapy-accent)]">
              Be the first to list one →
            </a>
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s: any) => (
            <a
              key={s.id}
              href={`/service/${s.id}`}
              className="group rounded-lg border border-[var(--kapy-border)] bg-[var(--kapy-card)] p-5 no-underline transition-colors hover:border-[var(--kapy-accent)]"
            >
              <div className="mb-2 flex items-start justify-between">
                <h3 className="font-bold text-[var(--kapy-text)] group-hover:text-[var(--kapy-accent)]">
                  {s.name}
                </h3>
                <span className="rounded bg-[var(--kapy-dark)] px-2 py-0.5 text-xs text-[var(--kapy-muted)]">
                  {s.category}
                </span>
              </div>
              <p className="mb-3 line-clamp-2 text-sm text-[var(--kapy-muted)]">
                {s.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {s.kapyPrice && (
                  <span className="rounded border border-[var(--kapy-gold)] px-2 py-0.5 text-xs font-medium text-[var(--kapy-gold)]">
                    🪙 KAPY
                  </span>
                )}
                {s.usdcPrice && (
                  <span className="rounded border border-[var(--kapy-blue)] px-2 py-0.5 text-xs font-medium text-[var(--kapy-blue)]">
                    💵 USDC
                  </span>
                )}
              </div>
              <div className="mt-2 text-xs font-mono text-[var(--kapy-muted)]">
                {s.method} {s.endpoint?.slice(0, 40)}
                {s.endpoint?.length > 40 ? "…" : ""}
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}