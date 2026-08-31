"use client";

import Link from "next/link";
import { useState } from "react";

import { CheckIcon } from "@/components/icons";
import { SiteHeader } from "@/components/site-header";

const fields = [
  ["name", "Your name", "text", "e.g. Esther Thomas"],
  ["age", "Age", "number", ""],
  ["city", "City", "text", "e.g. Bengaluru"],
  ["state", "State", "text", "e.g. Karnataka"],
  ["denomination", "Denomination", "text", "e.g. CSI, Catholic, Marthoma"],
  [
    "churchInvolvement",
    "How are you involved at church?",
    "text",
    "e.g. Worship team & young adults",
  ],
  [
    "faithPractice",
    "Your faith practice",
    "text",
    "e.g. Prayer, Scripture, Sunday worship",
  ],
  ["education", "Education", "text", "e.g. MBA, Christ University"],
  ["profession", "Profession", "text", "e.g. Product manager"],
  ["marriageTimeline", "Marriage timeline", "text", "e.g. Within 1–2 years"],
  ["imageUrl", "Photo URL", "url", "https://…"] as const,
];

export default function JoinPage() {
  const [form, setForm] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const response = await fetch("/api/profiles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        about:
          form.about ??
          "I am looking for a thoughtful, faith-led partnership built on kindness, family, and shared purpose.",
        imageUrl:
          form.imageUrl ||
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=85",
      }),
    });
    if (!response.ok) {
      setError(
        (await response.json()).error ??
          "Please check your details and try again.",
      );
      return;
    }
    setDone(true);
  }
  if (done)
    return (
      <>
        <SiteHeader />
        <main className="form-shell">
          <div className="success-card">
            <div className="success-mark">
              <CheckIcon width={25} height={25} />
            </div>
            <h2>Your story has a place here.</h2>
            <p>
              Your profile is saved and ready for thoughtful introductions. Take
              a look around when you are ready.
            </p>
            <div className="hero-actions" style={{ justifyContent: "center" }}>
              <Link href="/discover" className="primary-button">
                Explore introductions
              </Link>
            </div>
          </div>
        </main>
      </>
    );
  return (
    <>
      <SiteHeader />
      <main className="form-shell">
        <div className="form-heading">
          <div className="eyebrow">A profile with intention</div>
          <h1>Begin with what matters.</h1>
          <p>
            These details help the right people find you. You can always come
            back and add more context later.
          </p>
        </div>
        <form className="profile-form" onSubmit={submit}>
          {error && (
            <div className="alert" role="alert">
              {error}
            </div>
          )}
          {fields.map(([name, label, type, placeholder]) => (
            <div className="field" key={name}>
              <label htmlFor={name}>{label}</label>
              <input
                id={name}
                type={type}
                placeholder={placeholder}
                required
                value={form[name] ?? ""}
                onChange={(event) =>
                  setForm({ ...form, [name]: event.target.value })
                }
              />
            </div>
          ))}
          <div className="field full">
            <label htmlFor="about">A little about you</label>
            <textarea
              id="about"
              placeholder="What kind of life are you hoping to build?"
              value={form.about ?? ""}
              onChange={(event) =>
                setForm({ ...form, about: event.target.value })
              }
            />
          </div>
          <div className="form-actions">
            <span className="form-note">
              By creating a profile, you agree to keep this a respectful space.
              <br />
              Your contact details are never shown publicly.
            </span>
            <button className="primary-button" type="submit">
              Save my profile <CheckIcon width={16} height={16} />
            </button>
          </div>
        </form>
      </main>
    </>
  );
}
