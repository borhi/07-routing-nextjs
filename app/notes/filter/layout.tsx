import css from "./LayoutNotes.module.css";

export default function NotesFilterLayout({
  children,
  sidebar,
}: LayoutProps<"/notes/filter">) {
  return (
    <div className={css.container}>
      <aside className={css.sidebar}>{sidebar}</aside>
      <div className={css.notesWrapper}>{children}</div>
    </div>
  );
}
