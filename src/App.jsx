import Tervehdys from "./components/Tervehdys";
import Infolista from "./components/Infolista";

function App() {
  const tiedot = ["React", "JavaScript", "CSS"];

  return (
    <div>
      <Tervehdys nimi="Ville" />
      <Infolista taulukko={tiedot} />
    </div>
  );
}

export default App;
