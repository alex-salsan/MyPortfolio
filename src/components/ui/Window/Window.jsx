import './Window.css'

/**
 * Desktop-style window frame (three dots and a title bar), the same look as
 * the browser frame of the projects. `ref` is forwarded to the outer element.
 */
const Window = ({ title, className = '', bodyClassName = '', children, ref }) => {
  return (
    <div ref={ref} className={`window ${className}`}>
      <div className="windowBar" aria-hidden="true">
        <span className="windowDots">
          <span />
          <span />
          <span />
        </span>
        <span className="windowTitle">{title}</span>
      </div>

      <div className={`windowBody ${bodyClassName}`}>{children}</div>
    </div>
  )
}

export default Window
