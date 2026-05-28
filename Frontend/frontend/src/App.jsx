import { useState } from 'react'
import './App.css'

function App() {
  const [nombre, setNombre] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  
  // 1. Nuevo estado para guardar quién inició sesión. 
  // Empieza en null (nadie ha entrado).
  const [usuarioLogueado, setUsuarioLogueado] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    try {
      const response = await fetch('https://proyecto-flask-p.onrender.com/api/data', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username: nombre, password: password }),
      })

      const data = await response.json()

      if (data.success === true) {
        // 2. ¡Éxito! En lugar de un mensaje verde, guardamos el nombre del usuario
        // Esto hará que React cambie la pantalla automáticamente
        setUsuarioLogueado(data.name)
      } else {
        setError(data.message)
      }
    } catch (err) {
      setError('Error al conectar con el servidor.')
      console.error(err)
    }
  }

  // Función extra para poder salir de la cuenta
  const cerrarSesion = () => {
    setUsuarioLogueado(null)
    setNombre('')
    setPassword('')
  }

  // 3. LA "OTRA PÁGINA": Si hay un usuario logueado, React dibuja solo esto
  if (usuarioLogueado) {
    return (
      <div className="welcome-container">
        <h1>¡Bienvenido, {usuarioLogueado}!</h1>
        <p>Has iniciado sesión correctamente desde tu backend con Flask.</p>
        <button onClick={cerrarSesion} style={{ marginTop: '20px' }}>
          Cerrar Sesión
        </button>
      </div>
    )
  }

  // Si usuarioLogueado es null, React dibuja el formulario normal
  return (
    <div className="login-container">
      <h2>Iniciar Sesión</h2>
      
      <form onSubmit={handleSubmit} className="login-form">
        <div>
          <label>Nombre de usuario:</label>
          <br/>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
            placeholder="Ej: Fabrizio"
          />
        </div>
        
        <br/>
        
        <div>
          <label>Contraseña:</label>
          <br/>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="1234"
          />
        </div>
        
        <br/>
        
        <button type="submit">Entrar</button>
      </form>

      {/* Solo dejamos el mensaje de error, quitamos el de éxito porque ahora cambiamos de pantalla */}
      {error && <p style={{ color: 'red', fontWeight: 'bold' }}>{error}</p>}
    </div>
  )
}

export default App