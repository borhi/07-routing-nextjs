import css from "./Footer.module.css";

export default async function Footer() {
  // Cache Components may not read the current time while prerendering,
  // so the footer (and its year) is cached and revalidated periodically.
  "use cache";

  return (
    <footer className={css.footer}>
      <div className={css.content}>
        <p>© {new Date().getFullYear()} NoteHub. All rights reserved.</p>
        <div className={css.wrap}>
          <p>Developer: Oleksii Mukhin</p>
          <p>
            Contact us:{" "}
            <a href="mailto:student@notehub.app">student@notehub.app</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
