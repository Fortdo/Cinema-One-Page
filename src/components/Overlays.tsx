/** Fixed decorative chrome: film grain, scanlines, side rails, progress bar. */
export function Backdrop() {
  return (
    <>
      <div className="grain" aria-hidden="true" />
      <div className="scanlines" aria-hidden="true" />
      <div className="rail left" aria-hidden="true" />
      <div className="rail right" aria-hidden="true" />
      <div className="progress" id="progress" />
    </>
  )
}

/** Back-to-top button (visibility + click handled by useCinematicEffects). */
export function BackToTop() {
  return (
    <button className="toTop" id="toTop" aria-label="Back to top">
      ▲
    </button>
  )
}
