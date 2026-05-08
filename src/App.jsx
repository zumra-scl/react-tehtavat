import Tervehdys from "./components/Tervehdys";
import Infolista from "./components/Infolista";
import Linkkilista from "./components/Linkkilista";

function App() {
  const tiedot = ["React", "JavaScript", "CSS"];

  const linkit = [
    { id: 1, nimi: "Google", url: "https://google.com" },
    { id: 2, nimi: "React", url: "https://react.dev" },
  ];

  return (
    <div>
      <Tervehdys nimi="Ville" />
      <Infolista taulukko={tiedot} />

      <h2>Linkit</h2>
      <Linkkilista lista={linkit} />
    </div>
  );
}

export default App;
