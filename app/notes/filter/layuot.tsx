import css from './layout.module.css';

export default function FilterLayout({
    sidebar,
    content,
    }: {
    sidebar: React.ReactNode;
    content: React.ReactNode;
    }) {
    return (
        <div className={css.container}>
        <aside className={css.sidebar}>{sidebar}</aside>
        <main className={css.content}>{content}</main>
        </div>
    );
}