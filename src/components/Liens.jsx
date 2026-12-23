export default function Liens({ liens }) {
  return (
    <p className="liens">
      {liens.map((l) => (
        <a key={l.url} href={l.url} target="_blank" rel="noreferrer">
          {l.nom}
        </a>
      ))}
    </p>
  )
}
