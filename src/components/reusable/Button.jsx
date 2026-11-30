import { Link } from "react-router";

export default function Button({ type }) {
  return (
    <Link to="/book">
      <button className={`btn ${type}`}>book a table</button>
    </Link>
  );
}
