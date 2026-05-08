function Linkkilista({ lista }) {
  return (
    <ul>
      {lista.map((item) => (
        <li key={item.id}>
          <a href={item.url} target="_blank">
            {item.nimi}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default Linkkilista;
