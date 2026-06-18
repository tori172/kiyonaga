function addRow(number1="",count="",number2=""){
  const currentRows =
    document.querySelectorAll(".card-row").length;

  if(currentRows>=MAX_CARDS){
    alert(`行数は最大${MAX_CARDS}件までです`);
    return;
  }

  const row=document.createElement("div");
  row.className="card-row";

  row.innerHTML = `
    <input class="number1 number" type="number" value="${number1}">
    <input class="number2 number" type="number" value="${number2}">
    <input class="count" type="number" min="0" value="${count}">
    <button class="delete">X</button>
  `;

  row.querySelector(".delete").onclick=()=>{
    row.remove();
    saveData();
  };

  row.querySelectorAll("input").forEach(i=>{
    i.addEventListener("input",refresh);
  });

  document.getElementById("rows").appendChild(row);
}

function refresh(){
}

function addSampleRows(){
  addRow(1,4,"");
  addRow(2,3,3);
  addRow(3,2,"");
}