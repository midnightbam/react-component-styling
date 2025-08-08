// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';

export function Button(props) {
    return (
        <div
            css={css`
                display: flex;
                flex-direction: row;
                justify-content: space-between;
                align-items: center;
	            width: 330px;
                height: 50px;
                margin-bottom: 50px;
	`}>
            <span
                css={css`
	            font-size: 20px;
	`}
            >{props.spanText}</span>
            <button
                css={css`
	            width: 170px;
                height: 50px;
                background-color:${props.color};
                padding: 0px 16px;
                font-size: 16px;
	`}>Large</button>
        </div>

    )
}