import { Fragment } from "react";

// Renders copy lines separated by <br />.
const Lines = ({ lines }) =>
  lines.map((line, position) => (
    <Fragment key={line}>
      {position > 0 && <br />}
      {line}
    </Fragment>
  ));

export default Lines;
