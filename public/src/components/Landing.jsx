import React from "react";
import UndrawBooks from '../assets/Undraw_Books.svg'

const Landing = () => {
  return (
    <section id="landing">
      <div className="header__container">
        <h1>America's most awarded online library platfrom</h1>
        <h2>
          Find your dream book with <span className="purple">Library</span>
        </h2>
        <a href="#features">
            <button className="btn">Browse Books</button>
        </a>
        <figure className="header__img--wrapper">
        <img src={UndrawBooks} alt="" />
      </figure>
      </div>
    </section>
  );
};

export default Landing;
