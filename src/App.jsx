
import './App.css'

function App() {

}


import React, { useState } from "react";

function Orcamento() {

  const [descricao, setDescricao] = useState("");
  const [quantidade, setQuantidade] = useState(1);
  const [valorUnitario, setValorUnitario] = useState(0);

  
  const [listaOrcamento, setListaOrcamento] = useState([]);

  
  function adicionarItem() {
    if (!descricao.trim() || quantidade <= 0 || valorUnitario <= 0) {
      alert("Por favor, preencha os dados corretamente.");
      return;
    }

    const novoItem = {
      descricao,
      quantidade,
      valorUnitario,
      total: quantidade * valorUnitario,
    };

    setListaOrcamento([...listaOrcamento, novoItem]);

    setDescricao("");
    setQuantidade(1);
    setValorUnitario(0);
  }

 
  const totalGeral = listaOrcamento.reduce(
    (acc, item) => acc + item.total,
    0
  );

  return (
    <div style={{ maxWidth: 600, margin: "20px auto", padding: 20, borderRadius: 8, boxShadow: "0 0 10px rgba(0,0,0,0.1)" }}>
      <h2 style={{ textAlign: "center" }}>Orçamento</h2>

      <div style={{ display: "flex", gap: 10, marginBottom: 15 }}>
        <input
          type="text"
          placeholder="Descrição"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          style={{ flex: 2, padding: 8 }}
        />
        <input
          type="number"
          placeholder="Qtd"
          value={quantidade}
          min={1}
          onChange={(e) => setQuantidade(Number(e.target.value))}
          style={{ flex: 1, padding: 8 }}
        />
        <input
          type="number"
          placeholder="Valor Unitário"
          value={valorUnitario}
          min={0}
          step="0.01"
          onChange={(e) => setValorUnitario(Number(e.target.value))}
          style={{ flex: 1, padding: 8 }}
        />
        <button
          onClick={adicionarItem}
          style={{ backgroundColor: "green", color: "white", border: "none", padding: "0 15px", cursor: "pointer" }}
        >
          +
        </button>
      </div>

      <table width="100%" border="1" cellPadding="8" style={{ borderCollapse: "collapse" }}>
        <thead style={{ backgroundColor: "#ddd" }}>
          <tr>
            <th>Descrição</th>
            <th>Qtd</th>
            <th>Unitário</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {listaOrcamento.map((item, index) => (
            <tr key={index}>
              <td>{item.descricao}</td>
              <td>{item.quantidade}</td>
              <td>R$ {item.valorUnitario.toFixed(2)}</td>
              <td><b>R$ {item.total.toFixed(2)}</b></td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: 10, backgroundColor: "#d6f5d6", padding: 10, fontWeight: "bold", textAlign: "right" }}>
        Total Geral: R$ {totalGeral.toFixed(2)}
      </div>
    </div>
  );
}

export default Orcamento;
