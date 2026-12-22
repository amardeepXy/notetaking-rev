import { PlusIcon } from "lucide-react";
import NoteCard from "../../../components/NoteCard";
import { useGetAllNote } from "../../../lib/api/notes/noteQuery";

export default function NotesContainer() {
  const { error, data, isError, isLoading } = useGetAllNote();

  if (isLoading) {
    return (
      <div className="full-center">
        <h1 className="animate-pulse text-xl">Loading Notes...</h1>
        {/* <button onClick={() => refetch()} className="btn-primary"> */}
        {/*   Refetch */}
        {/* </button> */}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="full-center">
        <p>Oops... Failed to load notes!</p>
        {data?.message}
        {error.name}
        {error.message}
      </div>
    );
  }

  return (
    <div className="notes-container">
      {/* ================= Note First show case card==================================     */}
      <div className="note-showcase-card gap-y-2">
        <p>Happy Noting</p>
        <button className="border-2 dark:border-white border-black rounded-full p-2">
          <PlusIcon size={30} />
        </button>
      </div>

      {data &&
        data.data?.map((note) => <NoteCard key={note._id} note={note} />)}
    </div>
  );
}
