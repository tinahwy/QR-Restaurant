import React from "react";
import Searcher from "./searcher";

function Header({searchTerm, setSearchTerm}) {
  //const [searchTerm, setSearchTerm] = React.useState("");
  const params = new URLSearchParams(window.location.search);
  const tableNumber = params.get("table");

  return (
    <div className="header">
      <div className="restaurant-name">
        <h1>QR-Menu</h1>
      </div>
      <Searcher onSearch={setSearchTerm} />
      <div className="table-number">
        <h5>The table number is {tableNumber}</h5>
      </div>
      
    </div>
  );
}

export default Header;
