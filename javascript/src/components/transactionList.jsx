function TransactionList({ transaction, listRef}){
    return(
        <div className="list">
            <h2>Transaçoes</h2>
            <ul>
                {transaction.map((t,index) => (
                    <li 
                        key={t.id}
                        ref={index === transaction.length -1 ? listRef : null}
                        className = {t. type}
                    >
                        {t.desc} - R$ {t.amount.toFixed(2)} ({t.type})

                    </li>
                ))}
            </ul>
        </div>
    )
}
export default TransactionList