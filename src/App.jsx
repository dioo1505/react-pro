import Banner from './components/banner/Banner';
import Header from './components/header/Header';
import vibe_img from "./assets/vibe.avif"

const nav_links = ['Home', 'About', 'Services', 'Contact US'];

const App = () => {
  return (
    <div>
      <Header ism={'Diyora'} nav={nav_links} btn={'Sign In'} />
      <Banner banner_img={vibe_img} />

    </div>
  );
};

export default App;
