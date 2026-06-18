function loadData(){

  const params = new URLSearchParams(window.location.search);
  const cards = params.get("cards");

  if(cards){
    cards.split(",").forEach(item=>{

      const [numbers,count]=item.split(":");

      if(!numbers || !count) return;

      if(numbers.includes("-")){

        const [n1,n2]=numbers.split("-");

        addRow(
          n1,
          count,
          n2
        );

      }else{

        addRow(
          numbers,
          count,
          ""
        );

      }

    });

    document.getElementById("probability").textContent="-";
    document.getElementById("detail").textContent="";
    saveData();
    calculate();
    return;
  }

  const saved = localStorage.getItem(STORAGE_KEY);

  if(saved){

    JSON.parse(saved).forEach(item=>
      addRow(
        item.number1,
        item.count,
        item.number2
      )
    );

    calculate();
    return;
  }

  addSampleRows();
}

function saveData(){
  const rows=[...document.querySelectorAll(".card-row")];
  const data=rows.map(r=>({
    number1:r.querySelector(".number1").value,
    number2:r.querySelector(".number2").value,
    count:r.querySelector(".count").value
  }));
  localStorage.setItem(STORAGE_KEY,JSON.stringify(data));
}

function updateUrl(){
  const rows=[...document.querySelectorAll(".card-row")];
  const data=[];

  rows.forEach(r=>{
    const n1=r.querySelector(".number1").value;
    const n2=r.querySelector(".number2").value;
    const count=r.querySelector(".count").value;

    if(n1==="" || count==="") return;

    const card =
      n2!==""
        ? `${n1}-${n2}:${count}`
        : `${n1}:${count}`;

    data.push(card);
  });

  const url=data.length
    ? `${window.location.pathname}?cards=${encodeURIComponent(data.join(","))}`
    : window.location.pathname;

  history.replaceState(null,"",url);
}

function resetData(){

  if(!confirm("入力内容をすべて削除しますか？")){
    return;
  }

  localStorage.removeItem(STORAGE_KEY);

  document.getElementById("rows").innerHTML="";

  document.getElementById("totalCards").textContent="0";
  document.getElementById("probability").textContent="-";
  document.getElementById("detail").textContent="";

  addSampleRows();

  history.replaceState(
    null,
    "",
    window.location.pathname
  );
}