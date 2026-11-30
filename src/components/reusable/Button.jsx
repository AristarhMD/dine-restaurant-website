import { Link } from "react-router";

export default function Button({ type }) {
  return (
    <Link to="/book" className={`btn ${type}`}>
      book a table
    </Link>
  );
}
