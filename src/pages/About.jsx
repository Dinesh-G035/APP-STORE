// import React from 'react'
import Header from "../components/Header";
import Footer from "../components/Footer";
import about from "../assets/tech.jpg";
const About = () => {
  return (
    <>
      <Header />
      <div className="about-container">
        <div className="about-content">
          <div className="about-text">
            <h1>About Our App Store</h1>
            <div>
              <p>
                Welcome to our App Store, a platform built for passionate people
                who love technology and innovation. We provide a curated
                collection of apps across various categories, ensuring quality
                and user satisfaction. Our mission is to connect developers with
                users, fostering a community of creativity and productivity.
              </p>
              <p>
                Founded with the vision to make app discovery seamless and
                enjoyable, we strive to offer the best user experience on all
                devices. Whether you're looking for productivity tools,
                entertainment apps, or educational resources, our store has
                something for everyone.
              </p>
            </div>
          </div>
          <div className="about-img">
            <img src={about} alt="Technology" />
          </div>
        </div>

        <div className="about-section">
          <div className="card">
            <h2>Our Mission</h2>
            <p>
              To make great apps accessible to everyone and help users find
              trustworthy, high-quality apps easily. We aim to empower
              developers by giving them a platform to showcase their creations
              to a global audience.
            </p>
          </div>

          <div className="card">
            <h2>Our Vision</h2>
            <p>
              To build a safe, simple, and smart app ecosystem that connects
              creators and users worldwide — helping everyone experience
              technology that improves their lives.
            </p>
          </div>
        </div>

        <div className="about-features">
          <h2>Why Choose AppNest?</h2>
          <ul>
            <li>🔍 Discover trending apps across multiple categories</li>
            <li>⭐ Read honest reviews and ratings from real users</li>
            <li>⬇ Download or update your favorite apps easily</li>
            <li>👨‍💻 Developers can upload and manage their apps seamlessly</li>
          </ul>
        </div>

        <div className="about-footer">
          <p>
            Thank you for being part of our journey. Let’s build the future of
            digital experiences, one app at a time.
          </p>
        </div>
      </div>
      <div className="footer">
        <Footer />
      </div>
    </>
  );
};

export default About;
