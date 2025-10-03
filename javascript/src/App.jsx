import { useEffect, useMemo, useRef, useState } from "react";
import TransactionForm from "./components/transactionForm";
import TransactionList from "./components/transactionList";
import Summary from "./components/summary"

function App(){
  const [transaction, setTransaction] = useState(() => {
    const saved = localStorage.getItem("transactions")
    return saved ? JSON.parse(saved) :[]
  })
  const listRef = useRef(null)

  useEffect(() => {
    localStorage.setItem("transaction", JSON.stringify(transaction))
    if (listRef.current) {
      listRef.current.scrollIntoView({behavior: "smooth"})
    }
  }, [transaction])
  const {total, income, expense } = useMemo(()=>{
    const income = transaction
      .filter(t=> t.type === "entrada")
      .reduce((acc,t) => acc + t.amount,0)

    const expense = transaction 
    .filter(t=> t.type === "saida")
    .reduce((acc,t) => acc + t.amount, 0)

    return {total: income - expense, income, expense}
  }, [transaction])
  return(
    <div className="container">
      <h1>Dashboard</h1>
      <Summary total={total} income={income} expense={expense} />
      <TransactionForm setTransaction={setTransaction} />
      <TransactionList transaction={transaction} listRef={listRef} />
    </div>
  )
} export default App