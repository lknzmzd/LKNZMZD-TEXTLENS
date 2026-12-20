import { useMemo } from 'react'
import { compare } from './core/review'

export function Review({ before, after }: { before: string; after: string }) {
  const { spans, coarse } = useMemo(() => compare(before, after), [before, after])
  return (
    <>
      <div className="review-key">
        <del>Removed</del>
        <ins>Added</ins>
        {coarse && <span>Grouped for long text</span>}
      </div>
      <div className="result-body" aria-label="Changes" tabIndex={0} dir="auto">
        {spans.map(({ kind, text }, i) =>
          kind === 'equal' ? (
            text
          ) : kind === 'add' ? (
            <ins key={i}>{text}</ins>
          ) : (
            <del key={i}>{text}</del>
          ),
        )}
      </div>
    </>
  )
}
