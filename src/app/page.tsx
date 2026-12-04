import { Header } from '../components/header';
import { Footer } from '../components/footer';
import { HomeEffects } from '../components/home-effects';
import { Hero } from '../components/home/hero';
import { Services } from '../components/home/services';
import { Projects } from '../components/home/projects';
import { Process } from '../components/home/process';

export default function Home() {
  return (
    <HomeEffects>
      <a className="skip" href="#top">
        Pular para o conteúdo
      </a>
      <div className="pblur pblur--top" aria-hidden="true">
        {Array.from({ length: 8 }, (_, index) => (
          <i key={index} />
        ))}
      </div>
      <div className="pblur pblur--bottom" aria-hidden="true">
        {Array.from({ length: 8 }, (_, index) => (
          <i key={index} />
        ))}
      </div>
      <Header />
      <main id="top" data-menu-background="">
        <Hero />
        <Services />
        <Projects />
        <Process />
      </main>
      <Footer />
    </HomeEffects>
  );
}
