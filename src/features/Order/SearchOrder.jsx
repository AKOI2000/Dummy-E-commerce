import { useState } from "react"
import { useNavigate } from "react-router-dom";

function SearchOrder() {
    const [query, setQuery] = useState("");
    const navigate = useNavigate();

    function formSubmit(e) {
        e.preventDefault();
        if (!query) return;
        navigate(`/order/${query}`)
        setQuery("")
    }

    return (
        <form onSubmit={formSubmit}>
            <input type="text" name="Query" id="" placeholder="Search Query" value={query} onChange={e => setQuery(e.target.value)}/>
        </form>
    )
}

export default SearchOrder
