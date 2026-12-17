import { Suspense } from "react";
import prisma from "@/lib/prisma";
import { getSessionUserId } from "@/lib/requireSession";
import { WordVoicePreloader } from "@/components/WordVoicePreloader";

// Every practice page of a list says its words: start downloading them all when the list
// opens. In Suspense, so the page never waits for it.
export default async function ListLayout({ children, params }: { children: React.ReactNode; params: Promise<{ listId: string }> }) {
  const { listId } = await params;
  return (
    <>
      {children}
      <Suspense fallback={null}>
        <ListWords listId={Number(listId)} />
      </Suspense>
    </>
  );
}

async function ListWords({ listId }: { listId: number }) {
  const userId = await getSessionUserId();
  if (!userId || !Number.isInteger(listId)) return null;
  // Only the owner's list: someone else's list id gives nothing
  const words = await prisma.word.findMany({
    where: { listId, type: "original", spellingList: { userId } },
    select: { word: true },
    orderBy: { id: "asc" },
  });
  return <WordVoicePreloader words={words.map((w) => w.word)} />;
}
