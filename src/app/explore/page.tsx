import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";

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

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="mb-8 text-2xl font-bold tracking-tight">Explore Services</h1>

      {/* Filters */}
      <form className="mb-8 flex flex-wrap items-center gap-3" action="/explore">
        <Input
          name="q"
          defaultValue={params.q ?? ""}
          placeholder="Search name, description, tags..."
          className="max-w-xs flex-1 font-mono text-sm"
        />
        <Select name="category" defaultValue={params.category ?? ""}>
          <SelectTrigger className="w-[150px] font-mono text-xs">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((c) => (
              <SelectItem key={c.value} value={c.value || "_all"}>
                {c.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select name="token" defaultValue={params.token ?? ""}>
          <SelectTrigger className="w-[130px] font-mono text-xs">
            <SelectValue placeholder="Token" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="_all">Any</SelectItem>
            <SelectItem value="kapy">KAPY</SelectItem>
            <SelectItem value="usdc">USDC</SelectItem>
          </SelectContent>
        </Select>
        <Button type="submit" className="font-mono text-xs">Search</Button>
      </form>

      {/* Results */}
      {!services.length ? (
        <Card>
          <CardContent className="py-16 text-center">
            <p className="font-mono text-sm text-muted-foreground">
              No services found.{" "}
              <Link href="/list" className="text-[var(--kapy-gold)] hover:underline">
                Be the first to list one →
              </Link>
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s: any) => (
            <Link
              key={s.id}
              href={`/service/${s.id}`}
              className="group no-underline"
            >
              <Card className="h-full transition-colors group-hover:border-[var(--kapy-gold)]/40">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold text-foreground group-hover:text-[var(--kapy-gold)] transition-colors">
                      {s.name}
                    </h3>
                    <Badge variant="secondary" className="shrink-0 font-mono text-[10px]">
                      {s.category}
                    </Badge>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                    {s.description}
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="mb-2 flex flex-wrap gap-1.5">
                    {s.kapyPrice && (
                      <Badge
                        variant="outline"
                        className="border-[var(--kapy-gold)]/40 text-[var(--kapy-gold)] font-mono text-[10px]"
                      >
                        🪙 KAPY
                      </Badge>
                    )}
                    {s.usdcPrice && (
                      <Badge
                        variant="outline"
                        className="border-[var(--kapy-blue)]/40 text-[var(--kapy-blue)] font-mono text-[10px]"
                      >
                        💵 USDC
                      </Badge>
                    )}
                  </div>
                  <p className="font-mono text-[11px] text-muted-foreground">
                    {s.method} {s.endpoint?.slice(0, 36)}
                    {s.endpoint?.length > 36 ? "…" : ""}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}