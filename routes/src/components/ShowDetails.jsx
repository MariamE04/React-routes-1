import { useParams, useSearchParams } from "react-router";

const showDetails = () => {
    let {dynamicID} = useParams();
    let[sortorder] = useSearchParams();
    return(
       <div>
        <h2>Show details</h2>
        <p>Details for show ID: {dynamicID}</p>
        <p>Sort order: {sortorder.get("sort")}</p>
      </div>
    )
}

export default showDetails;