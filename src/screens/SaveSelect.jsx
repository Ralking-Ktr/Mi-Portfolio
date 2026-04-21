import { useNavigate } from 'react-router-dom'
import saveBg from '../assets/backgrounds/saveselect_bg.png'

function SaveSelect() {
  const navigate = useNavigate()

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">

      {/* Fondo con todo incluido */}
      <img
      src={saveBg}
      className="absolute inset-0 w-full h-full object-contain"
      />

      {/* Nombre en círculo izquierdo */}
      <div
      className="absolute text-white text-center"
      style={{
      top: '30%',
      left: '37%',
      transform: 'translate(-50%, -50%)',
      fontFamily: '"Cinzel Decorative", cursive',
      fontSize: '0.85rem',
      textShadow: '0 0 10px rgba(255,255,255,0.8)',
      whiteSpace: 'nowrap'
      }}
      >
      Alan Martin Pautazzo
      </div>

      {/* Carrera en círculo derecho */}
      <div
      className="absolute text-white text-center"
      style={{
      top: '30%',
      left: '66%',
      transform: 'translate(-50%, -50%)',
      fontFamily: '"Cinzel Decorative", cursive',
      fontSize: '0.85rem',
      textShadow: '0 0 10px rgba(255,255,255,0.8)',
      whiteSpace: 'nowrap'
      }}
      >
      Analista de Sistemas
      </div>

      {/* Botón invisible sobre el slot 1 */}
      <button
        onClick={() => navigate('/game')}
        className="absolute opacity-0 cursor-pointer"
        style={{ top: '20%', left: '10%', width: '80%', height: '18%' }}
      />

      {/* Botón Back */}
      <button
        onClick={() => navigate('/')}
        className="absolute opacity-0 cursor-pointer"
        style={{ bottom: '10%', left: '50%', transform: 'translateX(-50%)', width: '10%', height: '6%' }}
      />

    </div>
  )
}

export default SaveSelect