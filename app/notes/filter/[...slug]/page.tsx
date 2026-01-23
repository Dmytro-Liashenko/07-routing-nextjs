import { dehydrate ,HydrationBoundary, QueryClient } from "@tanstack/react-query";
import {fetchNotes} from "lib/api"

import { NoteTag } from "@/types/note";
import FilteredNotesClient from "./FilteredNotes.client";

type PageProps = {
    params: Promise<{ slug: string[] }>;
};

export default async function FilteredNotesPage( props : PageProps) {
    const queryClient = new QueryClient()
    const params = await props.params;

    const tag = params.slug[0] === "all" ? undefined : (params.slug[0] as NoteTag)
    
    await queryClient.prefetchQuery({
    queryKey: ['notes', 1, '', tag],
    queryFn: () =>
        fetchNotes({
        page: 1,
        perPage: 10,
        tag,
        }),
    });


    return  (
        <HydrationBoundary state={dehydrate(queryClient)}>
            <FilteredNotesClient tag={tag}/>
        </HydrationBoundary>
    )
}