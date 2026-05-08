import Tervehdys from "./components/Tervehdys";
import Infolista from "./components/Infolista";
import Linkkilista from "./components/Linkkilista";
import Kayttajakortti from "./components/Kayttajakortti";

function App() {
  const tiedot = ["React", "JavaScript", "CSS"];

  const linkit = [
    { id: 1, nimi: "Google", url: "https://google.com" },
    { id: 2, nimi: "React", url: "https://react.dev" },
  ];

  return (
    <div>
      <h1>Tehtävä 1</h1>
      <Infolista taulukko={tiedot} />

      <h1>Tehtävä 2</h1>
      <Linkkilista lista={linkit} />

      <h1>Tehtävä 3</h1>
      <Kayttajakortti nimi="Ville" lista={["React", "JavaScript", "CSS"]} />
    </div>
  );
}

export default App;
