import Header from "../components/Header";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import about from "../assets/tech.jpg";

const Home = () => {
  const Navigate = useNavigate();
  return (
    <>
      <Header />
      <div className="home">
        <div className="home-text">
          <h1>App Store Built For Passionate People</h1>
          <p>
            A series of Apple devices, including a MacBook, iPhone, and Apple
            Watch, displaying app interfaces. The page also has a section
            showing that the application is available on the App Store, Google
            Play, Windows Store, and Amazon, along with a download count of
            "133K". Our mission is to connect developers with users, fostering a
            community of creativity and productivity.
          </p>
          <div className="home-btn-div">
            <button className="home-btn" onClick={() => Navigate("/login")}>
              Explore
            </button>
          </div>
        </div>
        <div className="home-image">
          <img src={about} alt="" />
        </div>
      </div>
      <div className="home-footer">
        <Footer />
      </div>
    </>
  );
};

export default Home;
