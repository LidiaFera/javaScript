import { useState, useStates } from "react"

function TransactionForm({setTransaction}) {
    const [desc, setDesc] = useState("")
    const [amount, setAmount] = useState("")
    const [type, setType] = useState("entrada")

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!desc || !amount) return
        const newTransaction ={ 
            id: Date.now(),
            desc,
            amount: parseFloat(amount),
            type
        }
        setTransaction(prev => [...prev, newTransaction])
        setDesc("")
        setAmount("")
    }
    return(
        <form onSubmit={handleSubmit} className="form">
            <input 
                type="text"
                placeholder="Descriçao"
                value={desc}
                onChange={e => setDesc(e.target.value)}
            />
            <input 
                type="number"
                placeholder="Valor"
                value={amount}
                onChange={e => setAmount(e.target.value)}
            />

            <select value={type} onChange={e => setType(e.target.value)}>
                <option value="entrada">entrada</option>
                <option value="saida">saida</option>
            </select>
            <button type="subimit">Adicionar</button>
        </form>
    )
}
export default TransactionForm