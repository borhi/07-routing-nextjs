import Link from "next/link";
import css from "./Header.module.css";

export default function Header() {
  return (
    <header className={css.header}>
      <Link
        href="/"
        aria-label="Home"
        className={css.headerLink}
        prefetch={false}
      >
        NoteHub
      </Link>
      <nav aria-label="Main Navigation">
        <ul className={css.navigation}>
          <li className={css.navigationItem}>
            <Link href="/" className={css.navigationLink} prefetch={false}>
              Home
            </Link>
          </li>
          <li className={css.navigationItem}>
            <Link
              href="/notes/filter/all"
              className={css.navigationLink}
              prefetch={false}
            >
              Notes
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
