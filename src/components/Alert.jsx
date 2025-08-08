// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

function Alert(props) {
    const {color, text, image, title} = props;
    return (
        <div
        css={css`
            width: 650px;
            height: 76px;
            background-color: ${color};
            color: #444444;
            font-size: 20px;
            font-weight: 700;
            border-radius: 4px;
            display: flex;
            align-items: center;
            padding-left: 16px;
            margin-bottom: 16px;
        `}
        >
            <img 
                src={image} 
                alt={title} 
                css={css`
                    margin-right: 12px;
                `}
            />
            {text}
        </div>
    )
}

export default Alert;