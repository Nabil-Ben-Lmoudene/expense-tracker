const form = document.querySelector(".add-is");
const titleInput = document.querySelector("#expense-title");
const amountInput = document.querySelector("#expense-amount");
const typeInput = document.querySelector("#transaction-type");
const transactionList= document.querySelector(".transaction-rows");
const balanceElement = document.querySelector(".balance-amount");
const allBtn = document.querySelector(".all");
const incomeBtn = document.querySelector(".incomes");
const spendsBtn = document.querySelector(".spends");
const errorMessage = document.querySelector(".error-message");
const totalIncomeElement = document.querySelector(".in-total-num");
const totalExpenseElement = document.querySelector(".out-total-num");
const formTitle = document.querySelector(".title-choose");
const tableWrap = document.querySelector(".table-wrap");
const emptyState = document.querySelector(".empty-state");
const transactionsTitleText = document.querySelector(".transactions-title-text");
const submitBtn = form.querySelector("button[type='submit']");

let transactions = [];
let currentFilter = "all";
let editingId= null;

////helper - keeps money looking like money instead of 12.5 or 12.567
function money(amount){
    return amount.toFixed(2);
}
 
   ///// calculations/UI totals 

function updateTotals(){

    ////Calculate  Incomes
      const totalIncome = transactions.reduce((sum, transaction) =>{
   if(transaction.type==="income"){
    return sum + transaction.amount;
   }
   return sum;
   },0);

   ///////Calculate  Spends
  const totalExpense = transactions.reduce((sum, transaction )=>{
   if(transaction.type==="spend"){
    return sum + transaction.amount;
   }
  return sum;
  },0);
   
  ////Calculate Balance Top
  const balance = totalIncome - totalExpense;
   
  ///UI Totals
  totalIncomeElement.textContent = `+$${money(totalIncome)}`;
  totalExpenseElement.textContent = `-$${money(totalExpense)}`;
  balanceElement.textContent = `$${money(balance)}`;
};

  ///// displaying transactions

  function renderTransactions(transactionsToShow){

      /// empty state toggle - show the "no expenses" card when there's nothing to list
      if(transactionsToShow.length === 0){
        tableWrap.querySelector(".transactions-table").style.display = "none";
        emptyState.style.display = "flex";
      }else{
        tableWrap.querySelector(".transactions-table").style.display = "table";
        emptyState.style.display = "none";
      }

      /// clear old rows
      transactionList.innerHTML = "";
       
      ///Each Row
     transactionsToShow.forEach(transaction => {

        //Create Row
         const row = document.createElement("tr");
             row.classList.add("lists");
             row.dataset.id = transaction.id;

              ///title cell
         const titleCell = document.createElement("td");
             titleCell.classList.add("transaction-title-cell");
             titleCell.textContent= transaction.title;

         ////Price cell
          const priceCell = document.createElement("td");
               priceCell.classList.add("price");

          ////Type cell
          const typeCell = document.createElement("td");
          const typeBadge = document.createElement("span");
              typeBadge.classList.add("type-badge", transaction.type);
              typeBadge.textContent = transaction.type === "income" ? "Income" : "Spend";
              typeCell.appendChild(typeBadge);

          ////Date cell
          const dateCell = document.createElement("td");
              dateCell.classList.add("date-cell");
              dateCell.textContent = transaction.date;

          ////Actions cell
          const actionsCell = document.createElement("td");
              actionsCell.classList.add("actions-cell");

        ////Edit Button 
          const editBtn= document.createElement("button");
          editBtn.classList.add("edit");
          editBtn.type = "button";
          editBtn.setAttribute("aria-label","Edit transaction");
          editBtn.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';

            ////Delete Button
         const deleteBtn= document.createElement("button");
              deleteBtn.classList.add("delete");
              deleteBtn.type = "button";
              deleteBtn.setAttribute("aria-label","Delete transaction");
              deleteBtn.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg>';

           actionsCell.appendChild(editBtn);
           actionsCell.appendChild(deleteBtn);

           row.appendChild(titleCell);
           row.appendChild(priceCell);
           row.appendChild(typeCell);
           row.appendChild(dateCell);
           row.appendChild(actionsCell);
           transactionList.appendChild(row);

            if(transaction.type==="income"){
          priceCell.classList.add("income-price");
          priceCell.textContent= `+$${money(transaction.amount)}`;
          }else{
          priceCell.classList.add("expense-price");
          priceCell.textContent= `-$${money(transaction.amount)}`;
          }
        });
    };

     ////Event interaction

    transactionList.addEventListener("click", function (event){

        //findButton
            const editBtn = event.target.closest(".edit");
            if(editBtn){
              
              const listItem = editBtn.closest(".lists");
                if(!listItem) return;
                const id = Number(listItem.dataset.id);

                 const transaction = transactions.find(transaction =>{
                    return transaction.id === id;
                });
                
                if(!transaction) return;

                editingId = transaction.id;

                titleInput.value = transaction.title;
                amountInput.value = transaction.amount;
                typeInput.value = transaction.type;

                setFormTitle("Edit Transaction");
                submitBtn.textContent = "Save Changes";
              return;
            }

            const deleteBtn = event.target.closest(".delete");
            if(!deleteBtn) return;
                
                const listItem = deleteBtn.closest(".lists");
                if(!listItem) return;
                const id = Number(listItem.dataset.id);

                transactions = transactions.filter(transaction =>{
                    return transaction.id !== id;
                });

                //if the row being deleted was mid-edit, back out of edit mode
                if(editingId === id){
                    editingId = null;
                    resetFormTitle();
                    form.reset();
                }

                localStorage.setItem(
                    "transactions", 
                    JSON.stringify(transactions)
                );

                renderCurrentFilter();
                updateTotals();
            
         });

    ////small helpers so the heading text stays in sync with edit mode / the active filter
    function setFormTitle(text){
        const icon = formTitle.querySelector("svg");
        formTitle.innerHTML = "";
        if(icon) formTitle.appendChild(icon);
        formTitle.appendChild(document.createTextNode(text));
    }

    function resetFormTitle(){
        setFormTitle("Add Incomes & Spends");
        submitBtn.textContent = "Add Entry";
    }

    const savedTransactions = localStorage.getItem("transactions");


    if (savedTransactions) {
     transactions = JSON.parse(savedTransactions);
     renderTransactions(transactions);
     updateTotals();
    }else{
     renderTransactions(transactions);
    }

     ////All Button Listener
    allBtn.addEventListener("click", function(){
            currentFilter = "all";
            setActiveFilterBtn(allBtn);
            transactionsTitleText.textContent = "All Transactions";
            renderCurrentFilter();
    });

     ////income Button Listener
    incomeBtn.addEventListener("click", function(){
        currentFilter = "income";
        setActiveFilterBtn(incomeBtn);
        transactionsTitleText.textContent = "Incomes";
        renderCurrentFilter();
    });
     
    ////Spends Button Listener
    spendsBtn.addEventListener("click", function(){
        currentFilter = "spend";
        setActiveFilterBtn(spendsBtn);
        transactionsTitleText.textContent = "Spends";
        renderCurrentFilter();
    });

    ////toggles which filter button looks "active"
    function setActiveFilterBtn(activeBtn){
        [allBtn, incomeBtn, spendsBtn].forEach(btn => btn.classList.remove("active"));
        activeBtn.classList.add("active");
    }
    
    ///Fitering All:Income/spends
    function renderCurrentFilter() {
     if (currentFilter === "all") {
        renderTransactions(transactions);
        return;
     }

     const filteredTransactions = transactions.filter(transaction => {
        return transaction.type === currentFilter;
     });

     renderTransactions(filteredTransactions);
    }

  /////// adding transactions

form.addEventListener("submit", function (event) {
  /// No Reload
 event.preventDefault();

  /// Take Values
 const title= titleInput.value;
 const amount= Number(amountInput.value);
 const type = typeInput.value;
   ///check Title Input
  if (title.trim() === ""){
    errorMessage.textContent = "Please enter a title";
    return;
  }

  /////check price Input
  if(amount <= 0){
    errorMessage.textContent= "Please enter an amount greater than 0";
    return;
  }

  ///Error Message
  errorMessage.textContent = "";
   
  //array Contains
  if(editingId === null){
    const transaction = {
    id:Date.now(),
    title,
    amount,
    type,
    date: new Date().toLocaleDateString()
    };

    transactions.push(transaction);
  }else{
    const transaction = transactions.find(transaction => {
      return transaction.id ===editingId;
    });
    if(!transaction)return;

    transaction.title= title;
    transaction.amount= amount;
    transaction.type= type;

    editingId = null;
    resetFormTitle();
    }
 
  //// Store
 localStorage.setItem("transactions",JSON.stringify(transactions));
 
 renderCurrentFilter();
 updateTotals();
 ////reset 
 form.reset();
 });