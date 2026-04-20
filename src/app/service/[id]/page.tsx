import Link from "next/link";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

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
        <p className="font-mono text-sm text-muted-foreground">Service not found.</p>
        <Link
          href="/explore"
          className={cn(buttonVariants({ variant: "link" }), "mt-4 font-mono")}
        >
          ← Back to explore
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <Link
        href="/explore"
        className="mb-6 inline-block font-mono text-xs text-muted-foreground no-underline hover:text-foreground"
      >
        ← Back to explore
      </Link>

      <Card>
        <CardContent className="space-y-6 p-6">
          {/* Header */}
          <div>
            <div className="flex items-start justify-between gap-4">
              <h1 className="text-xl font-bold text-foreground">{service.name}</h1>
              <Badge variant="secondary" className="shrink-0 font-mono text-[10px]">
                {service.category}
              </Badge>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{service.description}</p>
          </div>

          <Separator />

          {/* Pricing */}
          <div className="grid gap-3 md:grid-cols-2">
            {service.kapyPrice && (
              <Card className="border-[var(--kapy-gold)]/20">
                <CardContent className="pt-4">
                  <p className="font-mono text-[11px] text-muted-foreground">KAPY Price</p>
                  <p className="mt-1 text-lg font-bold text-[var(--kapy-gold)]">
                    {service.kapyPrice.startsWith("$")
                      ? service.kapyPrice
                      : formatAmount(service.kapyPrice, 18)}{" "}
                    KAPY
                  </p>
                  <p className="mt-1 font-mono text-[10px] text-muted-foreground">
                    Transfer: Permit2
                  </p>
                </CardContent>
              </Card>
            )}
            {service.usdcPrice && (
              <Card className="border-[var(--kapy-blue)]/20">
                <CardContent className="pt-4">
                  <p className="font-mono text-[11px] text-muted-foreground">USDC Price</p>
                  <p className="mt-1 text-lg font-bold text-[var(--kapy-blue)]">
                    {service.usdcPrice.startsWith("$")
                      ? service.usdcPrice
                      : formatAmount(service.usdcPrice, 6)}{" "}
                    USDC
                  </p>
                  <p className="mt-1 font-mono text-[10px] text-muted-foreground">
                    Transfer: EIP-3009
                  </p>
                </CardContent>
              </Card>
            )}
          </div>

          <Separator />

          {/* Details */}
          <div className="space-y-3 font-mono text-xs">
            <div>
              <span className="text-muted-foreground">endpoint</span>
              <p className="mt-0.5 break-all text-primary">{service.endpoint}</p>
            </div>
            <div className="flex gap-6">
              <div>
                <span className="text-muted-foreground">method</span>
                <p className="font-bold text-foreground">{service.method}</p>
              </div>
              <div>
                <span className="text-muted-foreground">network</span>
                <p className="font-bold text-foreground">{service.network}</p>
              </div>
              <div>
                <span className="text-muted-foreground">mime</span>
                <p className="font-bold text-foreground">{service.mimeType}</p>
              </div>
            </div>
            <div>
              <span className="text-muted-foreground">payTo</span>
              <p className="mt-0.5 break-all text-[11px]">{service.payTo}</p>
            </div>
            {service.author && (
              <div>
                <span className="text-muted-foreground">author</span>
                <p className="text-foreground">{service.author}</p>
              </div>
            )}
            {service.homepage && (
              <div>
                <span className="text-muted-foreground">homepage</span>
                <p>
                  <a
                    href={service.homepage}
                    target="_blank"
                    className="text-[var(--kapy-gold)] hover:underline break-all"
                  >
                    {service.homepage}
                  </a>
                </p>
              </div>
            )}
            {service.tags && (
              <div>
                <span className="text-muted-foreground">tags</span>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {service.tags.split(",").map((tag: string) => (
                    <Badge key={tag} variant="outline" className="font-mono text-[10px]">
                      {tag.trim()}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Try it */}
          <Card className="border-primary/20">
            <CardContent className="pt-4">
              <p className="font-mono text-[11px] text-muted-foreground">Try it with curl:</p>
              <pre className="mt-2 overflow-x-auto rounded-lg bg-black/50 p-3 font-mono text-[11px] text-[var(--kapy-green)]">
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