import React from "react";
const Search =({searchterm, setsearchterm})=>{
    return (
        <div className="search">
            <div>
                <img src="search.svg" alt="search" />
                <input type="text" 
                placeholder="Search through the movies you like"
                value={searchterm}
                onChange={(event)=>setsearchterm(event.target.value)}/>
            </div>
        </div>
    )
}
export default Search
 