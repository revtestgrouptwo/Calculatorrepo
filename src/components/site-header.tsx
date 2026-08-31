import Link from "next/link";

import { CrossMark } from "./icons";

export function SiteHeader({ dashboard = false }: { dashboard?: boolean }) {
  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="Vachan home">
        <span className="brand-mark">
          <CrossMark width={24} height={24} />
        </span>
        <span>
          <strong>Vachan</strong>
          <small>Christian matrimony</small>
        </span>
      </Link>
      <nav className="header-nav" aria-label="Primary navigation">
        {dashboard ? (
          <>
            <Link href="/discover">Discover</Link>
            <Link href="/connections">Connections</Link>
            <Link href="/messages">Messages</Link>
          </>
        ) : (
          <>
            <a href="#story">Our story</a>
            <a href="#safety">Safety</a>
          </>
        )}
      </nav>
      {dashboard ? (
        <span className="profile-chip">
          <span className="online-dot" /> Your profile
        </span>
      ) : (
        <Link href="/join" className="text-link">
          Sign in <span aria-hidden="true">↗</span>
        </Link>
      )}
    </header>
  );
}
