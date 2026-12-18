import { Suspense } from "react";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { fetchNoteById } from "@/lib/api";
import NotePreviewClient from "./NotePreview.client";

async function NotePreviewData({
  params,
}: Pick<PageProps<"/notes/[id]">, "params">) {
  const { id } = await params;
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotePreviewClient />
    </HydrationBoundary>
  );
}

export default function NotePreviewPage({ params }: PageProps<"/notes/[id]">) {
  // The list underneath stays on screen; the modal appears once the note loads.
  return (
    <Suspense fallback={null}>
      <NotePreviewData params={params} />
    </Suspense>
  );
}
