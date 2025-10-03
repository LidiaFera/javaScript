import {PieChart, Pie, Cell, Tooltip, Legend} from "recharts"

function Summary({total, income, expense}) {
    const data = [
        {name: "Entradas", value: income},
        {name: "Saida", value:expense},
    ]

    const COLORS = ["#00C49F", "#FF8042"]
    return(
        <div className="summary"> 
        <h2>Resumo</h2>
        <p>Saldo R$ {total.toFixed(2)}</p>
        <PieChart width={250} height={250}>
            <Pie 
                data = {data}
                dataKey="value"
                outerRadius={100}
                label
            >
                {data.map((_,i) =>(
                <Cell key={i} fill= {COLORS[i%COLORS.length]}/>
            ))}
            </Pie>
            <Tooltip/>
            <Legend />
        </PieChart>

        </div>
    )
}
export default Summary