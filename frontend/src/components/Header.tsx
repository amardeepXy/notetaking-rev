import { Link } from "react-router-dom";

export default function () {
  return (
    <nav className="nav border-b pb-4 border-b-slate-800">
      {/* Left side bar */}
      <h1 className="text-2xl font-bold">Cpuizer</h1>

      <ul className="nav-links">
        <li>
          <Link to={"/notes"}>Notes</Link>{" "}
        </li>
      </ul>
    </nav>
  );
}
