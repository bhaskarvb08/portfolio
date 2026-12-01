import "./Loader.css";

// Two bands + their 180° rotated copies, joined by the horizontals.
const BANDS = [
  "M46.949,6.476 C32.714,6.476 28.846,8.161 21.085,15.548 C13.552,22.963 0,36.476 0,36.476 L16.913,36.476 C20.753,32.739 27.877,25.819 31.152,22.729 C35.752,18.388 37.999,17.695 48.001,17.695 L110.618,16.935 C121.686,16.935 123.623,16.348 128.364,11.607 C132.798,7.173 139.999,0 139.999,0 L124.268,0 L120.514,3.753 C118.047,6.22 116.774,6.476 111.593,6.476 Z",
  "M49.382,19.541 C38.314,19.541 36.377,20.128 31.636,24.868 C27.202,29.302 20.001,36.476 20.001,36.476 L35.732,36.476 L39.486,32.723 C41.953,30.255 43.226,30 48.407,30 L113.051,30 C127.286,30 131.154,28.315 138.915,20.927 C146.448,13.513 160,0 160,0 L143.087,0 C139.247,3.737 132.123,10.657 128.848,13.747 C124.248,18.088 122.001,18.781 111.999,18.781 Z",
];

// Invisible guide lines through each band's centre. They only drive the reveal.
const GUIDES = [
  "M -8,52.9 L 22,22.9 Q 33,11.9 44,11.9 L 109,11.9 Q 120.2,11.9 131.2,0.9 L 152.1,-20",
  "M 8,56.35 L 28.75,35.6 Q 39.75,24.6 50.75,24.6 L 116,24.6 Q 127,24.6 138,13.6 L 171.55,-20",
];

export default function Preloader() {
  return (
    <div className="preloader" role="status" aria-label="Loading">
      <svg
        className="loader-shape"
        viewBox="0 0 160 36.476"
        preserveAspectRatio="xMidYMid meet"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {GUIDES.map((g, i) => (
            <mask
              key={i}
              id={`reveal-${i}`}
              maskUnits="userSpaceOnUse"
              x="-40"
              y="-40"
              width="260"
              height="140"
            >
              <path
                className="guide"
                d={g}
                pathLength="100"
                style={{ animationDelay: `${i * 0.12}s` }}
              />
            </mask>
          ))}
        </defs>

        {BANDS.map((d, i) => (
          <g key={i}>
            <path className="band-track" d={d} />
            <g mask={`url(#reveal-${i})`}>
              <path className="band-fill" d={d} />
            </g>
          </g>
        ))}
      </svg>

      <p className="preloader-text">Loading...</p>
    </div>
  );
}
