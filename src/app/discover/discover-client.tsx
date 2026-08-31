"use client";

import { useState } from "react";

import { ProfileCard, type ProfileCardData } from "@/components/profile-card";

export function DiscoverClient({
  initialProfiles,
}: {
  initialProfiles: ProfileCardData[];
}) {
  const [profiles, setProfiles] = useState(initialProfiles);
  const [saved, setSaved] = useState<number[]>([]);
  const [pending, setPending] = useState<number | null>(null);
  const [notice, setNotice] = useState("");

  async function toggleSave(profileId: number) {
    setNotice("");
    const response = await fetch("/api/saved-profiles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ profileId }),
    });
    if (!response.ok) {
      setNotice("We could not update your saved profiles. Please try again.");
      return;
    }
    const isSaved = (await response.json()).data.saved;
    setSaved((current) =>
      isSaved
        ? [...current, profileId]
        : current.filter((id) => id !== profileId),
    );
  }

  async function sendInterest(profileId: number) {
    setPending(profileId);
    setNotice("");
    const response = await fetch("/api/interests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ profileId }),
    });
    setPending(null);
    setNotice(
      response.ok
        ? "Your interest was sent thoughtfully."
        : ((await response.json()).error ?? "We could not send that interest."),
    );
  }

  function filterByCity(event: React.ChangeEvent<HTMLSelectElement>) {
    const city = event.target.value;
    if (!city) {
      setProfiles(initialProfiles);
      return;
    }
    setProfiles(initialProfiles.filter((profile) => profile.city === city));
  }

  return (
    <>
      <div className="filter-bar">
        <span className="filter-label">Refine by</span>
        <select onChange={filterByCity} aria-label="Filter by city">
          <option value="">All cities</option>
          {[...new Set(initialProfiles.map((profile) => profile.city))].map(
            (city) => (
              <option key={city}>{city}</option>
            ),
          )}
        </select>
        <select
          onChange={(event) =>
            setProfiles(
              event.target.value
                ? initialProfiles.filter(
                    (profile) => profile.denomination === event.target.value,
                  )
                : initialProfiles,
            )
          }
          aria-label="Filter by denomination"
        >
          <option value="">All traditions</option>
          {[
            ...new Set(initialProfiles.map((profile) => profile.denomination)),
          ].map((denomination) => (
            <option key={denomination}>{denomination}</option>
          ))}
        </select>
        <span
          style={{ marginLeft: "auto", color: "var(--ink-soft)", fontSize: 11 }}
        >
          {profiles.length} introductions
        </span>
      </div>
      {notice && (
        <div className="alert" role="status">
          {notice}
        </div>
      )}
      {profiles.length ? (
        <div className="profile-grid">
          {profiles.map((profile) => (
            <ProfileCard
              key={profile.id}
              profile={profile}
              saved={saved.includes(profile.id)}
              onSave={() => toggleSave(profile.id)}
              onInterest={() => sendInterest(profile.id)}
              pending={pending === profile.id}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>A quieter search</h2>
          <p>
            There are no introductions with those filters yet. Try widening your
            search.
          </p>
        </div>
      )}
    </>
  );
}
