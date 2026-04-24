import { sampleData } from "./sampleData";


// this funciton is called by FileMaker.
window.loadWidget = function (json) {
  const obj = JSON.parse(json);
  const data = obj.data;
  const container = document.getElementById("table");

  const table = document.createElement("table");
  const thead = document.createElement("thead");
  const headerRow = document.createElement("tr");

  ["Company", "Street Address", "City", "State", "Zip"].forEach(col => {
    const th = document.createElement("th");
    th.textContent = col;
    headerRow.appendChild(th);
  });

  thead.appendChild(headerRow);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");

  data.forEach(record => {
    const { CompanyName, StreetAddress, City, State, Zip } = record.fieldData;
    const tr = document.createElement("tr");
    [CompanyName, StreetAddress, City, State, Zip].forEach(val => {
      const td = document.createElement("td");
      td.textContent = val;
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });

  table.appendChild(tbody);
  container.appendChild(table);

  console.log("FileMaker called this function");
};
