import Hero from "./Hero";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <>
      <Hero text="404 - Page Not Found" />
      <div className="container text-center my-5">
        <p className="lead">The page you are looking for does not exist.</p>
        <Link to="/" className="btn btn-primary">Go Home</Link>
      </div>
    </>
  );
};

export default NotFound;
