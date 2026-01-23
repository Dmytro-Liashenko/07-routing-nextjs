import Link from "next/link";
import type { NoteTag } from "@/types/note";
import css from "./SidebarNotes.module.css";

const TAGS: NoteTag[] = ["Todo", "Meeting", "Personal", "Shopping", "Work"];



export default async function SidebarNotes() {
    
    return (
        <ul className={css.menuList}>
        <li className={css.menuItem}>
            <Link href="/notes/filter/all" className={css.menuLink}>
            All notes
            </Link>
        </li>
        {TAGS.map((tag) => (
            <li key={tag} className={css.menuItem}>
            <Link href={`/notes/filter/${tag}`} className={css.menuLink}>
            {tag}
            </Link>
            </li>
        ))}
        </ul>
    );
}