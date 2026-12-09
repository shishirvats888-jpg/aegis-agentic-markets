import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AEGIS-Agentic-Markets | Zero-Trust Execution Firewall & SDK",
  description:
    "Autonomous Agentic Markets War Room, TypeScript SDK (@aegis-zk/agent-guard) & 50-Prompt Adversarial Benchmark built on AEGIS-ZK v5.3 on Base Sepolia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          backgroundColor: "#060913",
          color: "#e2e8f0",
          fontFamily:
            'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        {children}
      </body>
    </html>
  );
}
