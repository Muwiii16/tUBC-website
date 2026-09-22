import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./sections/Home";
import History from "./sections/History";
import Achievements from "./sections/Achievements";
import Members from "./sections/Members";
import Resources from "./sections/Resources";
import Alumni from "./sections/Alumni";
import Auditions from "./sections/Auditions";
import Gallery from "./sections/Gallery";
import Contact from "./sections/Contact";

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Home />
        <History />
        <Achievements />
        <Members />
        <Resources />
        <Alumni />
        <Auditions />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
