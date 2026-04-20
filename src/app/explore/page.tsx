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
  { value: "", label: "All Categories" },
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
      <h1 className="mb-8 text-3xl font-bold">Explore Services</h1>

      {/* Filters */}
      <form className="mb-8 flex flex-wrap items-center gap-3" action="/explore">
        <Input
          name="q"
          defaultValue={params.q ?? ""}
          placeholder="Search name, description, tags..."
          className="max-w-xs flex-1"
        />
        <Select name="category" defaultValue={params.category ?? ""}>
          <SelectTrigger className="w-[160px]">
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
          <SelectTrigger className="w-[140px]">
            <SelectValue placeholder="Token" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="_all">Any token</SelectItem>
            <SelectItem value="kapy">KAPY</SelectItem>
            <SelectItem value="usdc">USDC</SelectItem>
          </SelectContent>
        </Select>
        <Button type="submit">Search</Button>
      </form>

      {/* Results */}
      {!services.length ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">
              No services found.{" "}
              <Link href="/list" className="text-primary hover:underline">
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
              <Card className="h-full transition-colors group-hover:border-primary/50">
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-base group-hover:text-primary">
                      {s.name}
                    </CardTitle>
                    <Badge variant="secondary" className="shrink-0">
                      {s.category}
                    </Badge>
                  </div>
                  <CardDescription className="line-clamp-2">
                    {s.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-2 flex flex-wrap gap-1.5">
                    {s.kapyPrice && (
                      <Badge
                        variant="outline"
                        className="border-[var(--kapy-gold)]/50 text-[var(--kapy-gold)]"
                      >
                        🪙 KAPY
                      </Badge>
                    )}
                    {s.usdcPrice && (
                      <Badge
                        variant="outline"
                        className="border-[var(--kapy-blue)]/50 text-[var(--kapy-blue)]"
                      >
                        💵 USDC
                      </Badge>
                    )}
                  </div>
                  <p className="font-mono text-xs text-muted-foreground">
                    {s.method} {s.endpoint?.slice(0, 40)}
                    {s.endpoint?.length > 40 ? "…" : ""}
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