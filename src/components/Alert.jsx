// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';

export function Alert(props) {
    return (
        <div
            css={css`
                display: flex;
                flex-direction: row;
                align-items: center;
                width: 650px;
                height: 76px;
                background:${props.color};
                margin-top: 50px
    `}
        >
            <div
                css={css`
                    width: 24px;
                    height: 24px;
                    margin: 0 20px
                    ` }
            >
                <img src={props.svg} />
            </div>
            <span
                css={css`
                    color: #444444;
                    font-size: 20px;
                    ` }
            >{props.text}</span>
        </div>
    )
}


/* check-circle */

// position: absolute;
// width: 24px;
// height: 24px;
// left: 138px;
// top: 598px;

/* Rectangle 24 */

// position: absolute;
// width: 650px;
// height: 76px;
// left: 118px;
// top: 572px;

// background: #CEF7CD;
// border - radius: 10px;

/* check-circle */

// position: absolute;
// width: 24px;
// height: 24px;
// left: 138px;
// top: 598px;

/* check-circle */

// position: absolute;
// width: 24px;
// height: 24px;
// left: 138px;
// top: 598px;

