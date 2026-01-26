import Hero from "./Hero";

const AboutView = () => {
  return (
    <>
      <Hero text="About us" />
      <div className="container">
        <div className="row">
          <div className="col-lg-8 offset-lg-2 my-5">
            <p className="lead">
              This is a movie browsing application built with React. It
              demonstrates routing, data fetching, and component-based UI design.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
export default AboutView;
