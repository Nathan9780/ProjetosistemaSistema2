import { useEffect, useState } from "react";
import { api } from "../../Services/api";
import { toast } from "sonner";
import Swal from "sweetalert2";
import "sweetalert2/themes/bulma.css";
import { FormCliente } from "./FormCliente"; // Importação do novo formulário

export function Clientes() {
  const [clientes, setClientes] = useState([]);
  const [vendas, setVendas] = useState([]);

  function carregarDados() {
    api.get("/clientes").then((res) => setClientes(res.data));
    api.get("/vendas").then((res) => setVendas(res.data));
  }

  useEffect(() => {
    carregarDados();
  }, []);

  async function excluirCliente(id, nomeFazenda) {
    const temCompras = vendas.some((v) => v.clienteNome === nomeFazenda);

    if (temCompras) {
      toast.error(
        "Proibido excluir: Este cliente já possui histórico de compras!",
      );
      return;
    }

    if (window.confirm(`Excluir a fazenda ${nomeFazenda} do sistema?`)) {
      try {
        await api.delete(`/clientes/${id}`);
        Swal.fire({
          position: "center",
          icon: "success",
          title: "Fazenda excluída com sucesso!",
          theme: "bulma-light",
          showConfirmButton: false,
          timer: 1500,
        });
        carregarDados();
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Erro ao excluir a fazenda!",
          theme: "light",
        });
      }
    }
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-black text-green-800 mb-8 tracking-tighter">
        Painel de Clientes
      </h1>

      {/* Reintegrando o formulário para Jadean e Joancélio */}
      <FormCliente onClienteCadastrado={carregarDados} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {clientes.map((cliente) => (
          <div
            key={cliente.id}
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-start hover:shadow-md transition-shadow"
          >
            <div>
              <h2 className="text-xl font-bold text-gray-800">
                {cliente.nomeFazenda}
              </h2>
              <p className="text-gray-500 text-sm">
                Proprietário: {cliente.proprietario}
              </p>
              <p className="text-gray-500 text-sm">Cidade: {cliente.cidade}</p>
              <p className="text-gray-500 text-sm">Email: {cliente.email}</p>
              <p className="text-gray-500 text-sm">
                WhatsApp: {cliente.whatsapp}
              </p>
            </div>

            <button
              onClick={() => excluirCliente(cliente.id, cliente.nomeFazenda)}
              className="bg-red-50 text-red-600 px-3 py-1 rounded-md text-xs font-bold hover:bg-red-600 hover:text-white transition-all"
            >
              Excluir
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
