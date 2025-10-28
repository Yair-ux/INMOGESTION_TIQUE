import { useState } from "react";
import emailjs from "emailjs-com";

export default function Registro() {
  // 👉 Paso 1: Estados individuales
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [nombreUsuario, setNombreUsuario] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [rolSeleccionado, setRolSeleccionado] = useState("3"); // por defecto cliente

  // 👉 Paso 3: Función para enviar los datos
  const handleSubmit = async (e) => {
    e.preventDefault();

    const datos = {
      nombre,
      apellido,
      correo,
      telefono,
      nombre_usuario: nombreUsuario,
      contrasena,
      id_rol: rolSeleccionado,
      estado: "Activo",
    };

    try {
      const res = await fetch("http://localhost:3000/api/usuarios", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(datos)
      });

      const text = await res.text();
      const data = text ? JSON.parse(text) : {};

      if (res.ok) {
        alert("✅ Registro exitoso");

        // 🔹 Enviar correo con EmailJS (si está configurado)
        emailjs
          .send(
            "service_xxx",
            "template_xxx",
            {
              nombre,
              correo,
              usuario: nombreUsuario,
            },
            "publicKey_xxx"
          )
          .then(() => console.log("📧 Correo enviado correctamente"))
          .catch((err) => console.error("❌ Error enviando correo:", err));

        // 🔹 Limpiar campos
        setNombre("");
        setApellido("");
        setCorreo("");
        setTelefono("");
        setNombreUsuario("");
        setContrasena("");
        setRolSeleccionado("3");
      } else {
        alert("❌ Error: " + (data.message || "No se pudo registrar"));
      }
    } catch (err) {
      alert("❌ Error de conexión con el servidor: " + err.message);
    }
  };

  // 👉 Paso 4: Formulario
  return (
    <section className="p-6 max-w-md mx-auto">
      <h2 className="text-3xl font-bold text-blue-900 text-center">
        Registro de Usuario
      </h2>

      <form
        onSubmit={handleSubmit}
        className="mt-6 bg-white shadow-lg rounded-xl p-6 space-y-4"
      >
        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="w-full p-2 border rounded-lg"
          required
        />
        <input
          type="text"
          placeholder="Apellido"
          value={apellido}
          onChange={(e) => setApellido(e.target.value)}
          className="w-full p-2 border rounded-lg"
          required
        />
        <input
          type="email"
          placeholder="Correo electrónico"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          className="w-full p-2 border rounded-lg"
          required
        />
        <input
          type="text"
          placeholder="Teléfono"
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
          className="w-full p-2 border rounded-lg"
          required
        />
        <input
          type="text"
          placeholder="Nombre de usuario"
          value={nombreUsuario}
          onChange={(e) => setNombreUsuario(e.target.value)}
          className="w-full p-2 border rounded-lg"
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={contrasena}
          onChange={(e) => setContrasena(e.target.value)}
          className="w-full p-2 border rounded-lg"
          required
        />

        <select
          value={rolSeleccionado}
          onChange={(e) => setRolSeleccionado(e.target.value)}
          className="w-full p-2 border rounded-lg"
        >
          <option value="1">Administrador</option>
          <option value="2">Agente</option>
          <option value="3">Cliente</option>
        </select>

        <button
          type="submit"
          className="w-full bg-blue-800 hover:bg-blue-700 text-white font-bold py-2 rounded-lg"
        >
          Registrarse
        </button>
      </form>
    </section>
  );
}
