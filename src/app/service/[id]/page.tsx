import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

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
        <p className="text-xl text-muted-foreground">Service not found.</p>
        <Link href="/explore" className={cn(buttonVariants({ variant: "link" }), "mt-4")}>
          ← Back to explore
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <Link
        href="/explore"
        className="mb-6 inline-block text-sm text-muted-foreground no-underline hover:text-foreground"
      >
        ← Back to explore
      </Link>

      <Card>
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <CardTitle className="text-2xl">{service.name}</CardTitle>
            <Badge variant="secondary">{service.category}</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-muted-foreground">{service.description}</p>

          {/* Pricing */}
          <div className="grid gap-3 md:grid-cols-2">
            {service.kapyPrice && (
              <Card className="border-[var(--kapy-gold)]/30">
                <CardContent className="pt-4">
                  <p className="mb-1 text-xs text-muted-foreground">KAPY Price</p>
                  <p className="text-lg font-bold text-[var(--kapy-gold)]">
                    {service.kapyPrice.startsWith("$")
                      ? service.kapyPrice
                      : formatAmount(service.kapyPrice, 18)}{" "}
                    KAPY
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Transfer: Permit2
                  </p>
                </CardContent>
              </Card>
            )}
            {service.usdcPrice && (
              <Card className="border-[var(--kapy-blue)]/30">
                <CardContent className="pt-4">
                  <p className="mb-1 text-xs text-muted-foreground">USDC Price</p>
                  <p className="text-lg font-bold text-[var(--kapy-blue)]">
                    {service.usdcPrice.startsWith("$")
                      ? service.usdcPrice
                      : formatAmount(service.usdcPrice, 6)}{" "}
                    USDC
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Transfer: EIP-3009
                  </p>
                </CardContent>
              </Card>
            )}
          </div>

          <Separator />

          {/* Details */}
          <div className="space-y-3 text-sm">
            <div>
              <span className="text-muted-foreground">Endpoint</span>
              <p className="mt-0.5 font-mono text-primary break-all">
                {service.endpoint}
              </p>
            </div>
            <div className="flex gap-6">
              <div>
                <span className="text-muted-foreground">Method</span>
                <p className="font-mono font-bold">{service.method}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Network</span>
                <p className="font-mono font-bold">{service.network}</p>
              </div>
              <div>
                <span className="text-muted-foreground">MIME</span>
                <p className="font-mono font-bold">{service.mimeType}</p>
              </div>
            </div>
            <div>
              <span className="text-muted-foreground">Pay To</span>
              <p className="mt-0.5 font-mono text-xs break-all">{service.payTo}</p>
            </div>
            {service.author && (
              <div>
                <span className="text-muted-foreground">Author</span>
                <p>{service.author}</p>
              </div>
            )}
            {service.homepage && (
              <div>
                <span className="text-muted-foreground">Homepage</span>
                <p>
                  <a
                    href={service.homepage}
                    target="_blank"
                    className="text-primary hover:underline break-all"
                  >
                    {service.homepage}
                  </a>
                </p>
              </div>
            )}
            {service.tags && (
              <div>
                <span className="text-muted-foreground">Tags</span>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {service.tags.split(",").map((tag: string) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag.trim()}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Try it */}
          <Card className="border-primary/30">
            <CardContent className="pt-4">
              <p className="mb-2 text-xs text-muted-foreground">Try it with curl:</p>
              <pre className="overflow-x-auto rounded-lg bg-black p-3 text-xs text-[var(--kapy-green)]">
{`curl -X ${service.method} ${service.endpoint}
# → 402 Payment Required
# → Pay with KAPY or USDC via x402 protocol`}
              </pre>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
}