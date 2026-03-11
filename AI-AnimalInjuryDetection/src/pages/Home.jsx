import Header from "../components/Header";
import Section from "../components/Section";
import Grid from '../components/Grid.jsx'
import HowItWorks from "../components/HowItWorks.JSX";
import WhyThisMatters from "../components/WhyThisMatters.jsx";
import RevealOnScroll from "../components/RevealOnScroll.jsx";

const Home = () => {
  return (
    <div className="min-h-screen bg-slate-50 bg-[radial-gradient(circle_at_top_right,_rgba(16,185,129,0.10),_transparent_40%),radial-gradient(circle_at_bottom_left,_rgba(16,185,129,0.08),_transparent_35%)]">

      <Header />
      <div className="px-10">
        <RevealOnScroll direction="left">
          <Section />
        </RevealOnScroll>
        <RevealOnScroll direction="right" delay={80}>
          <Grid />
        </RevealOnScroll>
        <RevealOnScroll direction="left" delay={120}>
          <HowItWorks />
        </RevealOnScroll>
        <RevealOnScroll direction="right" delay={160}>
          <WhyThisMatters />
        </RevealOnScroll>
      </div>



    </div>
  )
}

export default Home;


