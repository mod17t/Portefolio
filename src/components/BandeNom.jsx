import { motifsDuNom } from '../lib/bogolan'
import Motif from './Motif'

/** Écrit un nom en motifs : une lettre, un motif. */
export default function BandeNom({ nom }) {
  return (
    <div className="bande-nom" aria-hidden="true">
      {motifsDuNom(nom).map((m, i) =>
        m.espace ? (
          <span key={i} className="espace" />
        ) : (
          <span key={`${i}-${m.graine}`} className={m.inverse ? 'case inverse' : 'case'}>
            <Motif index={m.index} graine={m.graine} />
          </span>
        ),
      )}
    </div>
  )
}
