async function getService(id: string) {
  try {
    const base = process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000";
    const res = await fetch(`${base}/api/services/${id}`, { cache: "no-store" });
    if (!res.ok) return null;
    const data = (await res.json()) as Record<string, any>;
    return data.service ?? null;
  } catch {
    return null;
  }
}

function formatAmount(amount: string | null, decimals: number): string {
  if (!amount) return "—";
  if (amount.startsWith("$")) return amount;
  const num = BigInt(amount);
  const divisor = BigInt(10 ** decimals);
  const whole = num / divisor;
  const frac = num % divisor;
  const fracStr = frac.toString().padStart(decimals, "0").replace(/0+$/, "");
  return fracStr ? `${whole}.${fracStr.slice(0, 4)}` : `${whole}`;
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const service = await getService(id);

  if (!service) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-20 text-center">
        <p className="text-xl text-[var(--kapy-muted)]">Service not found.</p>
        <a href="/explore" className="mt-4 inline-block text-[var(--kapy-accent)]">
          ← Back to explore
        </a>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <a href="/explore" className="mb-6 inline-block text-sm text-[var(--kapy-muted)] no-underline hover:text-white">
        ← Back to explore
      </a>

      <div className="rounded-lg border border-[var(--kapy-border)] bg-[var(--kapy-card)] p-6">
        <div className="mb-4 flex items-start justify-between">
          <h1 className="text-2xl font-bold">{service.name}</h1>
          <span className="rounded bg-[var(--kapy-dark)] px-3 py-1 text-xs text-[var(--kapy-muted)]">
            {service.category}
          </span>
        </div>

        <p className="mb-6 text-[var(--kapy-muted)]">{service.description}</p>

        {/* Pricing */}
        <div className="mb-6 grid gap-3 md:grid-cols-2">
          {service.kapyPrice && (
            <div className="rounded border border-[var(--kapy-gold)] bg-[var(--kapy-dark)] p-4">
              <p className="mb-1 text-xs text-[var(--kapy-muted)]">KAPY Price</p>
              <p className="text-lg font-bold text-[var(--kapy-gold)]">
                {formatAmount(service.kapyPrice, 18)} KAPY
              </p>
              <p className="mt-1 text-xs font-mono text-[var(--kapy-muted)]">
                Transfer: Permit2
              </p>
            </div>
          )}
          {service.usdcPrice && (
            <div className="rounded border border-[var(--kapy-blue)] bg-[var(--kapy-dark)] p-4">
              <p className="mb-1 text-xs text-[var(--kapy-muted)]">USDC Price</p>
              <p className="text-lg font-bold text-[var(--kapy-blue)]">
                {service.usdcPrice.startsWith("$")
                  ? service.usdcPrice
                  : formatAmount(service.usdcPrice, 6)}{" "}
                USDC
              </p>
              <p className="mt-1 text-xs font-mono text-[var(--kapy-muted)]">
                Transfer: EIP-3009
              </p>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="space-y-3 text-sm">
          <div>
            <span className="text-[var(--kapy-muted)]">Endpoint</span>
            <p className="mt-0.5 font-mono text-[var(--kapy-accent)] break-all">
              {service.endpoint}
            </p>
          </div>
          <div className="flex gap-6">
            <div>
              <span className="text-[var(--kapy-muted)]">Method</span>
              <p className="font-mono font-bold">{service.method}</p>
            </div>
            <div>
              <span className="text-[var(--kapy-muted)]">Network</span>
              <p className="font-mono font-bold">{service.network}</p>
            </div>
            <div>
              <span className="text-[var(--kapy-muted)]">MIME</span>
              <p className="font-mono font-bold">{service.mimeType}</p>
            </div>
          </div>
          <div>
            <span className="text-[var(--kapy-muted)]">Pay To</span>
            <p className="mt-0.5 font-mono text-xs break-all">
              {service.payTo}
            </p>
          </div>
          {service.author && (
            <div>
              <span className="text-[var(--kapy-muted)]">Author</span>
              <p>{service.author}</p>
            </div>
          )}
          {service.homepage && (
            <div>
              <span className="text-[var(--kapy-muted)]">Homepage</span>
              <p>
                <a
                  href={service.homepage}
                  target="_blank"
                  className="text-[var(--kapy-accent)] break-all"
                >
                  {service.homepage}
                </a>
              </p>
            </div>
          )}
          {service.tags && (
            <div>
              <span className="text-[var(--kapy-muted)]">Tags</span>
              <div className="mt-1 flex flex-wrap gap-1">
                {service.tags.split(",").map((tag: string) => (
                  <span
                    key={tag}
                    className="rounded bg-[var(--kapy-dark)] px-2 py-0.5 text-xs text-[var(--kapy-muted)]"
                  >
                    {tag.trim()}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Try it */}
        <div className="mt-6 rounded border border-[var(--kapy-accent)] bg-[var(--kapy-dark)] p-4">
          <p className="mb-2 text-xs text-[var(--kapy-muted)]">Try it with curl:</p>
          <pre className="overflow-x-auto text-xs text-[var(--kapy-green)]">
{`curl -X ${service.method} ${service.endpoint}
# → 402 Payment Required
# → Pay with KAPY or USDC via x402 protocol`}
          </pre>
        </div>
      </div>
    </div>
  );
}