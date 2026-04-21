import { useNavigate } from 'react-router-dom'
import menuVideo from '../assets/backgrounds/menu.mp4'
import fotoPerfil from '../assets/profile/foto.png'

function MainMenu() {
  const navigate = useNavigate()

  return (
    <div className="relative w-full h-screen overflow-hidden">

      {/* Video de fondo */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={menuVideo}
        autoPlay
        loop
        muted
      />

      {/* Overlay oscuro */}
      <div className="absolute inset-0 bg-black bg-opacity-20" />

      {/* Tu nombre */}
      <div
        className="absolute left-1/2 -translate-x-1/2 text-center"
        style={{ top: '18%' }}
      >
        <h1
          style={{
            fontFamily: '"Cinzel Decorative", cursive',
            fontSize: '3rem',
            color: 'white',
            textShadow:
              '0 0 20px rgba(255,255,255,0.8), 0 0 40px rgba(150,200,255,0.5)',
            letterSpacing: '0.1em',
            whiteSpace: 'nowrap'
          }}
        >
          Alan Martin Pautazzo
        </h1>
      </div>

      {/* Círculo para foto */}
      <div
        className="absolute"
        style={{ top: '3%', left: '2%' }}
      >
        <div
          style={{
            width: '180px',
            height: '180px',
            borderRadius: '50%',
            border: '2px solid rgba(255,255,255,0.6)',
            backgroundColor: 'rgba(255,255,255,0.1)',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <img
            src={fotoPerfil}
            alt="Foto perfil"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />
        </div>
      </div>

      {/* Botones invisibles */}
      <button
        onClick={() => navigate('/save-select')}
        className="absolute left-1/2 -translate-x-1/2 w-48 h-8 opacity-0 cursor-pointer"
        style={{ top: '58%' }}
      />

      <button
        className="absolute left-1/2 -translate-x-1/2 w-48 h-8 opacity-0 cursor-pointer"
        style={{ top: '85%' }}
      />

    </div>
  )
}

export default MainMenu