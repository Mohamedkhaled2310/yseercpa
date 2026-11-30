export default function Loading() {
  return (
    <div
      className="yseer-page-loader"
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      <div className="yseer-loader-mark-wrap">
        <span className="yseer-loader-ring" aria-hidden="true" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/yseer-mark.png"
          alt="Yseer"
          width={64}
          height={46}
          className="yseer-loader-mark"
        />
      </div>
    </div>
  )
}
