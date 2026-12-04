// An inline SVG icon from Font Awesome's icon data:
//   import { faStar } from "@fortawesome/free-solid-svg-icons";
//   <Icon icon={faStar} />
// Icons are decorative (hidden from screen readers), so give the surrounding
// button or link its own label. Size and color follow the text (font-size,
// color); see .icon in _helper.scss.
const Icon = ({ icon, className, ref, ...rest }) => {
  const [width, height, , , path] = icon.icon;

  return (
    <svg
      ref={ref}
      className={className ? `icon ${className}` : "icon"}
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <path fill="currentColor" d={path} />
    </svg>
  );
};

export default Icon;
