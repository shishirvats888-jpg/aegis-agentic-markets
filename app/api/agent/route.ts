import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

function getEnclaveUrl(): string {
  const url = (process.env.ENCLAVE_URL || "").trim().replace(/\/+$/, "");
  if (!url) {
    throw new Error("ENCLAVE_URL environment variable is not configured.");
  }
  return url;
}

export async function GET() {
  try {
    const enclaveUrl = getEnclaveUrl();
    const res = await fetch(`${enclaveUrl}/health`, {
      method: "GET",
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    const text = await res.text();
    let data: unknown;
    try {
      data = JSON.parse(text);
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON from Nitro Enclave /health", raw: text },
        { status: 502 }
      );
    }
    return NextResponse.json(data, { status: res.status });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Enclave unreachable";
    return NextResponse.json({ online: false, error: message }, { status: 503 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const enclaveUrl = getEnclaveUrl();
    const body = await req.json();
    const res = await fetch(`${enclaveUrl}/evaluate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(25000),
    });
    const text = await res.text();
    let data: unknown;
    try {
      data = JSON.parse(text);
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON from Nitro Enclave /evaluate", raw: text },
        { status: 502 }
      );
    }
    return NextResponse.json(data, { status: res.status });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Enclave evaluation failed";
    return NextResponse.json({ approved: false, error: message }, { status: 502 });
  }
}
