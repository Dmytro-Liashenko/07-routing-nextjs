import css from './layoutNotes.module.css';

export default function FilterLayout({
    sidebar,
    children,
    }: {
    sidebar: React.ReactNode;
    children: React.ReactNode;
    }) {
    return (
        <div className={css.container}>
        <aside className={css.sidebar}>{sidebar}</aside>
        <main className={css.content}>{children}</main>
        </div>
    );
}