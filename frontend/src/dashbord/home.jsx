import { Outlet } from "react-router-dom";
import Header from "./Header2";
import Footer from "./Footer2";

function Home({ darkMode, setDarkMode }) {
  return (
    <>
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      <Outlet />
      <Footer />
    </>
  );
}

export default Home;
