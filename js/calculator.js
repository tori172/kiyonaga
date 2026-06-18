function combination(n,r){
  if(r>n) return 0;
  let result=1;
  for(let i=1;i<=r;i++){
    result=result*(n-i+1)/i;
  }
  return result;
}

function canAssignDistinct(cards){
  const a=cards[0];
  const b=cards[1];
  const c=cards[2];

  for(const x of a){
    for(const y of b){
      if(y===x) continue;

      for(const z of c){
        if(z===x || z===y) continue;
        return true;
      }
    }
  }

  return false;
}

function calculate(){
  const rows=[...document.querySelectorAll(".card-row")];

  const deck=[];
  let totalCards=0;

  rows.forEach(r=>{
    const n1=parseInt(r.querySelector(".number1").value);
    const n2=parseInt(r.querySelector(".number2").value);
    const count=parseInt(r.querySelector(".count").value);

    if(isNaN(count) || count<=0 || isNaN(n1)) return;

    const options=[n1];

    if(!isNaN(n2)){
      options.push(n2);
    }

    for(let i=0;i<count;i++){
      deck.push(options);
    }

    totalCards+=count;
  });

  document.getElementById("totalCards").textContent=totalCards;

  if(totalCards>MAX_CARDS){
    document.getElementById("probability").textContent="計算不可";
    document.getElementById("detail").textContent=
        `カード総数は${MAX_CARDS}枚以下にしてください`;
    alert(`カード総数は${MAX_CARDS}枚以下にしてください`);
    return false;
  }

  if(totalCards<MIN_CARDS){
    document.getElementById("probability").textContent="計算不可";
    document.getElementById("detail").textContent="";
    return false;
  }

  const totalWays=combination(totalCards,3);

  let successWays=0;

  for(let i=0;i<deck.length;i++){
    for(let j=i+1;j<deck.length;j++){
      for(let k=j+1;k<deck.length;k++){

        if(canAssignDistinct([deck[i],deck[j],deck[k]])){
          successWays++;
        }

      }
    }
  }

  const p=successWays/totalWays;

  document.getElementById("probability").textContent=(p*100).toFixed(4)+"%";
  document.getElementById("detail").textContent=
    `成功パターン ${successWays} / 全パターン ${Math.round(totalWays)}`;

  return true;
}

function runCalculation(){
  const success = calculate();
  if(success){
    saveData();
    updateUrl();
  }
}