import React from "react";

function About() {
  return (
    <section className="page">
      <header className="page-header">
        <h1 className="page-title">About StreamList</h1>
        <p className="page-subtitle">
          A simple way to track movies you want to watch and discover new titles.
        </p>
      </header>
      <p>
        StreamList is an EZTechMovie concept that helps movie fans capture titles quickly,
        note where they are available, and browse popular movies from The Movie Database API.
        The cart feature lets users explore potential subscription-style options and keep
        track of items they have selected.
      </p>
    </section>
  );
}

export default About;
