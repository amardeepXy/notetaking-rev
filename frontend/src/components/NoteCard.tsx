import type { INote } from "../lib/api/notes/noteQuery";

type cardProp = {
  note: INote;
};

export default function ({ note }: cardProp): React.ReactElement {
  return (
    <div className="note-card">
      <h2 className="note-card-heading font-semibold">{note.title}</h2>
      <p className="note-card-content">{note.content}</p>
    </div>
  );
}
