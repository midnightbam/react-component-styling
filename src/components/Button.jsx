// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

function Button(props) {
  const { bgColor } = props;

  return (
    <div>
      <button
        css={css`
          padding-right: 16px;
          padding-left: 16px;
          background-color: ${bgColor};
          font-size: 20px;
          border-radius: 4px;
          color: white;
          width: 171px;
          height: 50px;
          margin-bottom: 16px;
        `}
      >
        Large
      </button>
    </div>
  );
}

export default Button;
