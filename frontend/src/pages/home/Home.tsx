import { Plus } from "lucide-react";
import NotesContainer from "./_components/NotesContainer";

export default function Home() {
  return (
    <div className="mt-8 px-20 w-full h-full">
      {/** Top element with Add button  **/}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Notes</h1>
        <button className="btn-primary flex items-center gap-1">
          Add <Plus size={20} />
        </button>
      </div>
      <NotesContainer />
      <div></div>
    </div>
  );
}
