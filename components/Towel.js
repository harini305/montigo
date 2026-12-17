// A photo that arrives under a rolling pool towel (moved by Motion.js). dir: r = rolls to the right, l = left, u = up, d = down.
export default function Towel({ dir = 'r', className = '', children }) {
  return <div className={`towel ${className}`} data-dir={dir}><div className="tw-a"><div className="tw-b">{children}</div></div><i className="roll" aria-hidden="true"><b /></i></div>;
}
