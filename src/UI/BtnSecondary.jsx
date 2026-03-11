import { Link } from "react-router-dom"

function BtnSecondary({children, onclick}) {
    return (
        <button className="btn-secondary" onClick={onclick}>
            {children}
        </button>
    )
}

export default BtnSecondary
