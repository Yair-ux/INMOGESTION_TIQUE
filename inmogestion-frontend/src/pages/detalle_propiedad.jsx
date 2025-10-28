import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { inmuebles } from "../assets/inmuebles";

export default function DetallePropiedad() {
  const { tipo, id } = useParams();
  const navigate = useNavigate();
  const propiedad = inmuebles[tipo]?.find((item) => item.id === parseInt(id));

  const [comprando, setComprando] = useState(false);
  const [metodo, setMetodo] = useState("");

  if (!propiedad) {
    return <div className="p-6 text-center text-red-600">Propiedad no encontrada 😢</div>;
  }

  return (
    <div className="p-8 flex flex-col items-center">
      <button className="mb-4 text-blue-600 underline" onClick={() => navigate(-1)}>
        ← Volver
      </button>

      <div className="max-w-2xl bg-white shadow-lg rounded-2xl overflow-hidden">
        <img src={propiedad.imagen} alt={propiedad.titulo} className="w-full h-64 object-cover" />
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-2">{propiedad.titulo}</h1>
          <p className="text-gray-600 mb-3">{propiedad.descripcion}</p>
          <p className="text-gray-500 mb-2">📍 {propiedad.ubicacion}</p>
          <p className="text-yellow-600 font-bold text-xl">{propiedad.precio}</p>

          <button
            className="mt-5 bg-green-600 text-white px-5 py-2 rounded-lg"
            onClick={() => setComprando(true)}
          >
            Comprar
          </button>
        </div>
      </div>

      {/* Modal de compra */}
      {comprando && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-2xl shadow-xl w-[400px]">
            <h2 className="text-2xl font-bold mb-3">Finalizar Compra</h2>
            <p className="text-gray-600 mb-4">
              Agente asignado: <b>María Gómez</b><br />
              📧 maria@inmogestion.com<br />
              ☎️ 310 555 7890
            </p>

            <label className="block mb-2 font-medium">Método de pago:</label>
            <select
              className="border rounded-lg w-full p-2"
              value={metodo}
              onChange={(e) => setMetodo(e.target.value)}
            >
              <option value="">Selecciona un método</option>
              <option>Tarjeta de crédito</option>
              <option>Transferencia bancaria</option>
              <option>Pago en efectivo</option>
            </select>

            <button
              className="mt-4 bg-green-600 text-white px-4 py-2 rounded-lg w-full"
              onClick={() => {
                if (!metodo) {
                  alert("Por favor selecciona un método de pago");
                  return;
                }
                alert("✅ Compra realizada con éxito 🎉");
                setComprando(false);
              }}
            >
              Confirmar Compra
            </button>

            <button
              className="mt-2 w-full text-gray-600 underline"
              onClick={() => setComprando(false)}
            >
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
