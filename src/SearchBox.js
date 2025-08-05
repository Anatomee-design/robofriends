import React from "react";

const SearchBox = ({ searchfield, searchchange }) => {
  // Log to confirm the component renders and props are passed
  console.log("SearchBox rendered ->", { searchfield, hasHandler: !!searchchange });

  // Return only the basic input — no extra HTML/CSS added
  return (
    <div>
      <input
        type="search"
        placeholder="Search robots"
        value={searchfield}        // controlled input (keeps React in sync)
        onChange={searchchange}    // required when using value
      />
    </div>
  );
};

export default SearchBox;
