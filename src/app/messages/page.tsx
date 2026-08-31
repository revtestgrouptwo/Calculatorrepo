import Link from "next/link";

import { SiteHeader } from "@/components/site-header";

export default function MessagesPage() {
  return (
    <>
      <SiteHeader dashboard />
      <main className="dashboard">
        <div className="dashboard-intro">
          <div>
            <div className="eyebrow">A private beginning</div>
            <h1>Messages.</h1>
          </div>
          <p>
            Conversations open only after mutual interest — giving both people
            room to choose.
          </p>
        </div>
        <div className="empty-state">
          <h2>No conversations yet.</h2>
          <p>We will keep this space quiet until a connection feels mutual.</p>
          <div className="hero-actions" style={{ justifyContent: "center" }}>
            <Link href="/connections" className="secondary-button">
              View connections
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
