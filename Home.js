const validPin = "1610";
const transactionData =[];

document
  .getElementById("add-money-btn")
  .addEventListener("click", function (e) {
    e.preventDefault();

    const bankName = document.getElementById("bank-name").value;
    const bankAccNo = document.getElementById("bank-acc-no").value;
    const amountToAdd = parseInt(
      document.getElementById("amount-to-add").value
    );
    const pinNumber = document.getElementById("pin-number").value;

    let availableBalance = parseInt(
      document.getElementById("available_balance").innerText
    );

    if (bankAccNo.length < 11) {
      alert("Please Provide Valid Account Number");
      return;
    }
    if (validPin !== pinNumber) {
      alert("In correct pin");
      return;
    }
    //console.log(bankName,bankAccNo,amountToAdd,pinNumber,availableBalance);

    availableBalance += amountToAdd;
    console.log(availableBalance);
    document.getElementById("available_balance").innerText = availableBalance;

    const data = {
      name:"Add Money",
      date:new Date().toLocaleTimeString(),
    }
    transactionData.push(data);
    
});

//Handle Button toggles

function handleButtonToggle(id){
    const formBtnS = document.getElementsByClassName("form-btn");
    for (const btn of formBtnS) {
        btn.classList.remove("border-[#0874f2]", "bg-[#0874f20d]");
        btn.classList.add("border-gray-300");
    }
    document.getElementById(id).classList.remove("border-gray-300");
    document.getElementById(id).classList.add("border-[#0874f2]", "bg-[#0874f20d]");
}


//function to toggle
function handleToggle(id) {
  const forms = document.getElementsByClassName("form");

  for (const form of forms) {
    form.style.display = "none";
  }
  document.getElementById(id).style.display = "block";
}
//toggle features

document.getElementById("add-btn").addEventListener("click", function () {
  // document.getElementById("cash_out-parent").style.display = "none";
  // document.getElementById("add-money-parent").style.display = "block";
  // document.getElementById("transfer-money-parent").style.display = "none";

  // const forms = document.getElementsByClassName("form");

  // for(const form of forms){
  //     form.style.display = "none";
  // }
  // document.getElementById("add-money-parent").style.display = "block";

  handleToggle("add-money-parent");

//   const formBtnS = document.getElementsByClassName("form-btn");
//   for (const btn of formBtnS) {
//     btn.classList.remove("border-[#0874f2]", "bg-[#0874f20d]");
//     btn.classList.add("border-gray-300");
//   }
//   document.getElementById("add-btn").classList.remove("border-gray-300");
//   document
//     .getElementById("add-btn")
//     .classList.add("border-[#0874f2]", "bg-[#0874f20d]");

    handleButtonToggle("add-btn")
});

document.getElementById("cash-out-btn").addEventListener("click", function () {
  // document.getElementById("add-money-parent").style.display = "none";
  // document.getElementById("cash_out-parent").style.display = "block";
  // document.getElementById("transfer-money-parent").style.display = "none";

  // const forms = document.getElementsByClassName("form");

  // for(const form of forms){
  //     form.style.display = "none";
  // }
  // document.getElementById("cash_out-parent").style.display = "block";

  handleToggle("cash_out-parent");

  

    //   const formBtnS = document.getElementsByClassName("form-btn");
    //   for (const btn of formBtnS) {
    //     btn.classList.remove("border-[#0874f2]", "bg-[#0874f20d]");
    //     btn.classList.add("border-gray-300");
    //   }
    //   document.getElementById("cash-out-btn").classList.remove("border-gray-300");
    //   document.getElementById("cash-out-btn").classList.add("border-[#0874f2]", "bg-[#0874f20d]");

  handleButtonToggle("cash-out-btn");

    
});


document
  .getElementById("transfer-money")
  .addEventListener("click", function () {
    // document.getElementById("add-money-parent").style.display = "none";
    // document.getElementById("cash_out-parent").style.display = "none";
    // document.getElementById("transfer-money-parent").style.display = "block";

    // const forms = document.getElementsByClassName("form");

    // for(const form of forms){
    //     form.style.display = "none";
    // }
    // document.getElementById("transfer-money-parent").style.display = "block";

        handleToggle("transfer-money-parent");

        // document.getElementById("transfer-money").classList.remove("border-gray-300");

        // const formBtnS = document.getElementsByClassName("form-btn");
        // for (const btn of formBtnS) {
        // btn.classList.remove("border-[#0874f2]", "bg-[#0874f20d]");
        // btn.classList.add("border-gray-300");
        // }
        
        // document.getElementById("transfer-money").classList.remove("border-gray-300");
        // document.getElementById("transfer-money").classList.add("border-[#0874f2]", "bg-[#0874f20d]");

        handleButtonToggle("transfer-money")
});


document.getElementById("get-bonus_btn").addEventListener("click", function () {

    handleToggle("Get-Bonus");

    // const formBtnS = document.getElementsByClassName("form-btn");


    // for (const btn of formBtnS) {
    //     btn.classList.remove("border-[#0874f2]", "bg-[#0874f20d]");
    //     btn.classList.add("border-gray-300");
    // }
    // document.getElementById("get-bonus_btn").classList.remove("border-gray-300");
    // document.getElementById("get-bonus_btn").classList.add("border-[#0874f2]", "bg-[#0874f20d]");

    handleButtonToggle("get-bonus_btn")
});
document.getElementById("Pay-Bill-btn").addEventListener("click", function () {

    handleToggle("Pay-Bill");

    // const formBtnS = document.getElementsByClassName("form-btn");


    // for (const btn of formBtnS) {
    //     btn.classList.remove("border-[#0874f2]", "bg-[#0874f20d]");
    //     btn.classList.add("border-gray-300");
    // }

    // document.getElementById("Pay-Bill-btn").classList.remove("border-gray-300");
    // document.getElementById("Pay-Bill-btn").classList.add("border-[#0874f2]", "bg-[#0874f20d]");

    handleButtonToggle("Pay-Bill-btn")
});

document
  .getElementById("transaction-btn")
  .addEventListener("click", function () {

    handleToggle("Transactions");

    

    // const formBtnS = document.getElementsByClassName("form-btn");
    // for (const btn of formBtnS) {
    //   btn.classList.remove("border-[#0874f2]", "bg-[#0874f20d]");
    //   btn.classList.add("border-gray-300");
    // }

    // document.getElementById("transaction-btn").classList.remove("border-gray-300");
    // document.getElementById("transaction-btn").classList.add("border-[#0874f2]", "bg-[#0874f20d]");

    handleButtonToggle("transaction-btn")
  });

//Cash Out Section
document.getElementById("withdraw-money-btn").addEventListener("click", function (e) 
{ 
    e.preventDefault();

    const agentNumber = document.getElementById("agent-number").value;
    const amountToWithdraw = parseInt(document.getElementById("amount-to-withdraw").value);
    const pinNumber = document.getElementById("pin-number-withdraw").value;

    let availableBalance = parseInt(document.getElementById("available_balance").innerText);

    if (agentNumber.length < 11) {
      alert("Please Provide Valid Account Number");
      return;
    }
    if (validPin !== pinNumber) {
      alert("In correct pin");
      return;
    }
    //console.log(bankName,bankAccNo,amountToAdd,pinNumber,availableBalance);

    availableBalance -= amountToWithdraw;
    //console.log(availableBalance);
    document.getElementById("available_balance").innerText = availableBalance;


    const data = {
      name:"Cash Out",
      date:new Date().toLocaleTimeString(),
    }
    transactionData.push(data);
    console.log(transactionData);
});


document.getElementById("send-now-btn").addEventListener("click", function(e){

    e.preventDefault();

    const userNumber = document.getElementById("user-number").value;
    const amount = parseInt(document.getElementById("amount-to-transfer").value);
    const PinNumber = document.getElementById("transfer-pin-number").value;
    let availableBalance = parseInt(document.getElementById("available_balance").innerText);

    if(amount <= 0 || amount > availableBalance){
        alert("InSufficient Balance");
        return;
    }
    if(PinNumber != validPin){
        alert("Invalid Pin");
        return;
    }
    availableBalance -= amount;
    console.log(availableBalance);
    document.getElementById("available_balance").innerText = availableBalance;
   
});




document.getElementById("transaction-btn").addEventListener("click", function () {
  const transactionContainer = document.getElementById("transaction-container");
  transactionContainer.innerText = ""

  for (const data of transactionData) {
      const div = document.createElement("div");
      div.innerHTML = `
          <div class="flex justify-between items-center bg-white rounded-xl p-3 mb-2">
              <div class="flex items-center">
                  <div class="p-3 rounded-full bg-[#0808080d]">
                      <img src="./assets/wallet1.png" alt="" class="mx-auto">
                  </div>
                  <div class="ml-3">
                      <h1>${data.name}</h1>
                      <p>${data.date}</p>
                  </div>
              </div>
              <i class="fa-solid fa-ellipsis-vertical"></i>
          </div>
      `;

      transactionContainer.appendChild(div);
  }
});
