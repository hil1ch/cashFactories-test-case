import { sourceLinks } from '../data/sourceLinks'

export function SourceList() {
  return (
    <div className="source-list">
      {Object.entries(sourceLinks).map(([id, source], index) => (
        <a className="source-row" key={id} href={source.url} target="_blank" rel="noreferrer">
          <span className={`source-number source-${index}`}>0{index + 1}</span>
          <span className="source-name"><b>{source.name}</b><small>{source.kind}</small></span>
          <span className="source-verified">↗ Проверить</span><span className="source-arrow">↗</span>
        </a>
      ))}
    </div>
  )
}
