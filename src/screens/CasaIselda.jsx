import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import casaIseldaImg from '../assets/backgrounds/casa_iselda.jpg'
import spriteSheet from '../assets/sprites/knight.png'
import escucharImg from '../assets/npcs/escuchar.png'
import cuadroImg from '../assets/npcs/cuadro_de_texto.png'
import gmailImg from '../assets/npcs/gmail.png'
import githubImg from '../assets/npcs/github.png'
import whatsappImg from '../assets/npcs/whatsapp.png'

const FLOOR_PERCENT = 82
const GRAVITY = 0.8
const JUMP_FORCE = -10
const SPEED = 0.5

const ISELDA_X = 57

const CONTACTOS = [
  {
    id: 1,
    nombre: 'Gmail',
    img: gmailImg,
    link: 'https://mail.google.com/mail/?view=cm&to=alanmartin77777@gmail.com'
  },
  {
    id: 2,
    nombre: 'GitHub',
    img: githubImg,
    link: 'https://github.com/Ralking-Ktr'
  },
  {
    id: 3,
    nombre: 'WhatsApp',
    img: whatsappImg,
    link: 'https://wa.me/3534263605'
  },
]

function CasaIselda() {
  const navigate = useNavigate()
  const [knightX, setKnightX] = useState(33)
  const [knightY, setKnightY] = useState(FLOOR_PERCENT)
  const [facing, setFacing] = useState('left')
  const [iseldaCercana, setIseldaCercana] = useState(false)
  const [dialogoAbierto, setDialogoAbierto] = useState(false)

  const keysRef = useRef({})
  const knightXRef = useRef(33)
  const knightYRef = useRef(FLOOR_PERCENT)
  const velocityYRef = useRef(0)
  const isJumpingRef = useRef(false)
  const animFrameRef = useRef(null)
  const iseldaCercanaRef = useRef(false)
  const dialogoAbiertoRef = useRef(false)

  useEffect(() => {
    const handleKeyDown = (e) => {
      keysRef.current[e.key] = true

      if (e.key === ' ') {
        if (dialogoAbiertoRef.current) {
          dialogoAbiertoRef.current = false
          setDialogoAbierto(false)
          return
        }
        if (iseldaCercanaRef.current && !isJumpingRef.current) {
          dialogoAbiertoRef.current = true
          setDialogoAbierto(true)
          return
        }
      }
    }
    const handleKeyUp = (e) => { keysRef.current[e.key] = false }
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    const loop = () => {
      if (dialogoAbiertoRef.current) {
        animFrameRef.current = requestAnimationFrame(loop)
        return
      }

      const keys = keysRef.current
      let x = knightXRef.current
      let y = knightYRef.current
      let vy = velocityYRef.current
      let jumping = isJumpingRef.current

      if (keys['ArrowLeft'] || keys['a'] || keys['A']) {
        x = x - SPEED
        setFacing('left')
        if (x < 5) {
          navigate('/game')
          return
        }
      }
      if (keys['ArrowRight'] || keys['d'] || keys['D']) {
        x = Math.min(90, x + SPEED)
        setFacing('right')
      }

      if ((keys['ArrowUp'] || keys['w'] || keys['W'] || (keys[' '] && !iseldaCercanaRef.current)) && !jumping) {
        vy = JUMP_FORCE
        jumping = true
      }

      vy += GRAVITY
      y += vy * 0.3
      if (y >= FLOOR_PERCENT) {
        y = FLOOR_PERCENT
        vy = 0
        jumping = false
      }

      const cercana = Math.abs(x - ISELDA_X) < 6
      iseldaCercanaRef.current = cercana
      setIseldaCercana(cercana)

      knightXRef.current = x
      knightYRef.current = y
      velocityYRef.current = vy
      isJumpingRef.current = jumping

      setKnightX(x)
      setKnightY(y)

      animFrameRef.current = requestAnimationFrame(loop)
    }

    animFrameRef.current = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      cancelAnimationFrame(animFrameRef.current)
    }
  }, [])

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      <img
        src={casaIseldaImg}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Cartel ESCUCHAR sobre Iselda */}
      {iseldaCercana && !dialogoAbierto && (
        <img
          src={escucharImg}
          className="absolute"
          style={{
            left: `${ISELDA_X}%`,
            top: '45%',
            transform: 'translateX(-70%)',
            width: '100px',
            zIndex: 10
          }}
        />
      )}

      {/* Cuadro de diálogo con contactos */}
      {dialogoAbierto && (
        <div
          className="absolute"
          style={{
            top: '3%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '32%',
            zIndex: 20,
          }}
        >
          <div style={{ position: 'relative' }}>
            <img
              src={cuadroImg}
              style={{ width: '100%', display: 'block' }}
            />
            <div
              style={{
                position: 'absolute',
                top: '15%',
                left: '-5%',
                right: '-5%',
                bottom: '10%',
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'space-around',
                alignItems: 'center',
              }}
            >
              {CONTACTOS.map((contacto) => (
                <div
                  key={contacto.id}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '8px',
                    cursor: 'pointer',
                  }}
                  onClick={() => window.open(contacto.link, '_blank')}
                >
                  <img
                    src={contacto.img}
                    style={{
                      width: '60px',
                      borderRadius: '12px',
                      filter: 'drop-shadow(0 0 6px rgba(150,200,255,0.6))',
                      transition: 'transform 0.2s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.15)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                  />
                  <p
                    style={{
                      color: 'white',
                      fontFamily: '"Cinzel Decorative", cursive',
                      fontSize: '0.6rem',
                      textAlign: 'center',
                      textShadow: '0 0 8px rgba(150,200,255,0.8)',
                    }}
                  >
                    {contacto.nombre}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <p
            style={{
              textAlign: 'center',
              color: 'rgba(150,200,255,0.6)',
              fontSize: '0.7rem',
              marginTop: '6px',
              fontFamily: '"Cinzel Decorative", cursive',
            }}
          >
            Presioná ESPACIO para cerrar
          </p>
        </div>
      )}

      {/* Knight */}
      <div
        style={{
          position: 'absolute',
          left: `${knightX}%`,
          top: `${knightY}%`,
          width: '70px',
          height: '85px',
          backgroundImage: `url(${spriteSheet})`,
          backgroundPosition: '-8px 0px',
          backgroundSize: '1400px 1400px',
          backgroundRepeat: 'no-repeat',
          transform: `translateX(-50%) translateY(-130%) scaleX(${facing === 'left' ? -1 : 1})`,
          imageRendering: 'auto',
          overflow: 'hidden',
          zIndex: 5
        }}
      />

      {/* Instrucciones */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm opacity-60">
        {dialogoAbierto
          ? 'Presioná ESPACIO para cerrar'
          : iseldaCercana
          ? 'Presioná ESPACIO para escuchar'
          : '← para salir | → para moverse'}
      </div>
    </div>
  )
}

export default CasaIselda