import { db } from "@/db";
import { profiles } from "@/db/schema";
import { SiteHeader } from "@/components/site-header";
import { DiscoverClient } from "./discover-client";

export default function DiscoverPage() {
  const people = db.select().from(profiles).limit(6).all();
  return (
    <>
      <SiteHeader dashboard />
      <main className="dashboard">
        <div className="dashboard-intro">
          <div>
            <div className="eyebrow">A considered place to begin</div>
            <h1>Introductions for you.</h1>
          </div>
          <p>
            Each profile is a person, not a number. Explore at your pace and
            save the ones you would like to know better.
          </p>
        </div>
        <DiscoverClient initialProfiles={people} />
      </main>
    </>
  );
}
