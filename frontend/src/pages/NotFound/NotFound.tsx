import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="w-full h-full min-h-screen flex justify-center items-center">
      <div className="flex flex-col gap-2 items-center">
        <h1>Route note found</h1>
        <Link to={"/"} className="py-2 px-3 border rounded-md">
          Go to home ➡
        </Link>
      </div>
    </div>
  );
}
