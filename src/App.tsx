import { useEffect, useState } from 'react'
import Gato from './assets/gato.gif'
import './App.css'

function App() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  useEffect(() => {
    console.log("rtjierjei");
  }, [isOpen]);

  return (
    <div className="app-wrapper">
      <div className="card-container">
        <div className="upper-container">
          <div className="image-container">
            <img src={Gato} alt="Un gatito tierno" />
          </div>
        </div>

        <div className="lower-container">
          <div className="header-text">
            <h3>Ola, wenas noches xd</h3>
            <h4>Como tas Maylin</h4>
          </div>

          <div className="message-box">
            <p>
              Oye, sé que estos días han sido pesados. No tienes que hablar
              de nada si no quieres, pero aquí estoy por si necesitas
              distraerte, desahogarte o simplemente no estar sola un rato.
            </p>
            <p className="highlight">
              Sin juicios, sin prisa. Solo quería que supieras que no estás sola en esto.
            </p>
          </div>

          <div className="actions">
            <button
              className="btn"
              onClick={() => setIsOpen((prev) => !prev)}
            >
              {isOpen ? 'Cerrar' : 'Leer cuando quieras'}
            </button>

            {isOpen && (
              <p className="extra-note">
                Si prefieres no hablar, también está bien. Solo respira. 🌿
              </p>
            )}
            <br />
            <br />
            <button
              className="btn"
              onClick={() => window.open('https://www.youtube.com/watch?v=IQ9kDtbwoaw&list=RDIQ9kDtbwoaw&start_radio=1', '_blank', 'noopener,noreferrer')}
            >
              Entra para ver un video feliz xd
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App