import Link from "next/link";

import { SiteHeader } from "@/components/site-header";

export default function ConnectionsPage() {
  return (
    <>
      <SiteHeader dashboard />
      <main className="dashboard">
        <div className="dashboard-intro">
          <div>
            <div className="eyebrow">Your journey</div>
            <h1>Connections.</h1>
          </div>
          <p>
            Interest is a gentle first step. When it is mutual, a conversation
            can begin.
          </p>
        </div>
        <div className="empty-state">
          <h2>Your next conversation starts here.</h2>
          <p>
            When you express interest in someone and they feel the same, your
            connection will appear here.
          </p>
          <div className="hero-actions" style={{ justifyContent: "center" }}>
            <Link href="/discover" className="primary-button">
              Find an introduction
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
