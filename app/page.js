const nomes = ["Gisele", "Jeniffer", "Scott", "Amora"];

export default function Page() {
  return (
    <ul>
      {nomes.map((nome) => (
        <li key={nome}>{nome}</li>
      ))}
    </ul>
  );
}
