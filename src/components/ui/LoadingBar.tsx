/** Indeterminate progress bar shown at the top of a form while submitting. */
const LoadingBar = () => (
  <div className="absolute top-0 left-0 w-full h-1 bg-gray-100 overflow-hidden rounded-t-lg">
    <div
      className="h-full bg-black"
      style={{ width: "50%", animation: "indeterminate 1.5s infinite linear" }}
    />
    <style>{`
      @keyframes indeterminate {
        0%   { transform: translateX(-100%); }
        100% { transform: translateX(200%); }
      }
    `}</style>
  </div>
);

export default LoadingBar;
