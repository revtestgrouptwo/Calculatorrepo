import Link from "next/link";

import { BookmarkIcon, CheckIcon, HeartIcon } from "./icons";

export type ProfileCardData = {
  id: number;
  name: string;
  age: number;
  city: string;
  denomination: string;
  profession: string;
  marriageTimeline: string;
  about: string;
  imageUrl: string;
  verified: boolean;
};

export function ProfileCard({
  profile,
  saved = false,
  onSave,
  onInterest,
  pending,
}: {
  profile: ProfileCardData;
  saved?: boolean;
  onSave?: () => void;
  onInterest?: () => void;
  pending?: boolean;
}) {
  return (
    <article className="profile-card">
      <div
        className="portrait"
        style={{ backgroundImage: `url(${profile.imageUrl})` }}
        role="img"
        aria-label={`Portrait of ${profile.name}`}
      >
        <div className="portrait-topline">
          <span>
            {profile.verified && (
              <>
                <CheckIcon width={13} height={13} /> Verified
              </>
            )}
          </span>
          <button
            className={`icon-button ${saved ? "is-saved" : ""}`}
            onClick={onSave}
            aria-label={
              saved
                ? `Remove ${profile.name} from saved profiles`
                : `Save ${profile.name}`
            }
          >
            <BookmarkIcon width={18} height={18} />
          </button>
        </div>
        <div className="portrait-shade" />
        <div className="portrait-caption">
          <h3>
            {profile.name}, {profile.age}
          </h3>
          <p>{profile.city}</p>
        </div>
      </div>
      <div className="profile-card-body">
        <div className="profile-meta">
          <span>{profile.denomination}</span>
          <span>{profile.profession}</span>
        </div>
        <p>{profile.about}</p>
        <div className="card-footer">
          <span className="timeline">{profile.marriageTimeline}</span>
          <button
            className="interest-button"
            onClick={onInterest}
            disabled={pending}
          >
            {pending ? (
              "Sending…"
            ) : (
              <>
                <HeartIcon width={16} height={16} /> Express interest
              </>
            )}
          </button>
        </div>
      </div>
      <Link href={`/discover?profile=${profile.id}`} className="sr-only">
        View {profile.name}&apos;s profile
      </Link>
    </article>
  );
}
