import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import dirtmouth from '../assets/backgrounds/dirtmouth.jpg'
import spriteSheet from '../assets/sprites/knight.png'
import entrarImg from '../assets/npcs/entrar.png'
import escucharImg from '../assets/npcs/escuchar.png'
import cuadroImg from '../assets/npcs/cuadro_de_texto.png'

const FLOOR_PERCENT = 85
const GRAVITY = 0.8
const JUMP_FORCE = -10
const SPEED = 0.8

const PUERTAS = [
  { bg: -414, ruta: '/casa-sly' },
  { bg: -1713, ruta: '/casa-iselda' },
]

const ELDERBUG_BG = -671
const BANCO_BG = -904

const ANIMATIONS = {
  idle: { row: 0, frames: [0], fps: 4 },
  walk: { row: 0, frames: [1,2,3,4,5,6,7,8], fps: 10 },
  jump: { row: 0, frames: [0], fps: 4 },
}

function Game() {
  const navigate = useNavigate()
  const [knightX, setKnightX] = useState(50)
  const [knightY, setKnightY] = useState(FLOOR_PERCENT)
  const [facing, setFacing] = useState('right')
  const [bgOffset, setBgOffset] = useState(-904)
  const [frameIndex, setFrameIndex] = useState(0)
  const [animName, setAnimName] = useState('idle')
  const [puertaCercana, setPuertaCercana] = useState(null)
  const [elderbugCercano, setElderbugCercano] = useState(false)
  const [dialogoAbierto, setDialogoAbierto] = useState(false)
  const [bancoCercano, setBancoCercano] = useState(false)

  const keysRef = useRef({})
  const knightXRef = useRef(30)
  const knightYRef = useRef(FLOOR_PERCENT)
  const velocityYRef = useRef(0)
  const isJumpingRef = useRef(false)
  const bgOffsetRef = useRef(-904)
  const facingRef = useRef('right')
  const animFrameRef = useRef(null)
  const frameIndexRef = useRef(0)
  const animNameRef = useRef('idle')
  const lastFrameTimeRef = useRef(0)
  const puertaCercanaRef = useRef(null)
  const elderbugCercanoRef = useRef(false)
  const dialogoAbiertoRef = useRef(false)
  const bancoCercanoRef = useRef(false)

  useEffect(() => {
    const handleKeyDown = (e) => {
      keysRef.current[e.key] = true

      if (e.key === 'Escape') {
        if (bancoCercanoRef.current) {
          navigate('/save-select')
        }
        return
      }

      if (e.key === ' ') {
        if (dialogoAbiertoRef.current) {
          dialogoAbiertoRef.current = false
          setDialogoAbierto(false)
          return
        }
        if (puertaCercanaRef.current && !isJumpingRef.current) {
          navigate(puertaCercanaRef.current.ruta)
          return
        }
        if (elderbugCercanoRef.current && !isJumpingRef.current) {
          dialogoAbiertoRef.current = true
          setDialogoAbierto(true)
          return
        }
      }
    }
    const handleKeyUp = (e) => { keysRef.current[e.key] = false }
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    const loop = (timestamp) => {
      if (dialogoAbiertoRef.current) {
        animFrameRef.current = requestAnimationFrame(loop)
        return
      }

      const keys = keysRef.current
      let x = knightXRef.current
      let y = knightYRef.current
      let vy = velocityYRef.current
      let jumping = isJumpingRef.current
      let bg = bgOffsetRef.current
      let newAnim = 'idle'

      if (keys['ArrowLeft'] || keys['a'] || keys['A']) {
        bg = Math.min(0, bg + SPEED * 3)
        facingRef.current = 'left'
        newAnim = 'walk'
      }
      if (keys['ArrowRight'] || keys['d'] || keys['D']) {
        bg = Math.max(-1808, bg - SPEED * 3)
        facingRef.current = 'right'
        newAnim = 'walk'
      }

      if ((keys['ArrowUp'] || keys['w'] || keys['W'] || (keys[' '] && !puertaCercanaRef.current && !elderbugCercanoRef.current)) && !jumping) {
        vy = JUMP_FORCE
        jumping = true
      }

      if (jumping) newAnim = 'jump'

      vy += GRAVITY
      y += vy * 0.3
      if (y >= FLOOR_PERCENT) {
        y = FLOOR_PERCENT
        vy = 0
        jumping = false
      }

      const cercana = PUERTAS.find(p => Math.abs(bg - p.bg) < 80)
      puertaCercanaRef.current = cercana || null
      setPuertaCercana(cercana || null)

      const elderCercano = Math.abs(bg - ELDERBUG_BG) < 60
      elderbugCercanoRef.current = elderCercano
      setElderbugCercano(elderCercano)

      const bancoCerca = Math.abs(bg - BANCO_BG) < 80
      bancoCercanoRef.current = bancoCerca
      setBancoCercano(bancoCerca)

      const anim = ANIMATIONS[newAnim]
      const frameDuration = 1000 / anim.fps
      if (timestamp - lastFrameTimeRef.current > frameDuration) {
        const nextFrame = (frameIndexRef.current + 1) % anim.frames.length
        frameIndexRef.current = nextFrame
        lastFrameTimeRef.current = timestamp
        setFrameIndex(nextFrame)
      }
      if (animNameRef.current !== newAnim) {
        animNameRef.current = newAnim
        frameIndexRef.current = 0
        setAnimName(newAnim)
      }

      knightXRef.current = x
      knightYRef.current = y
      velocityYRef.current = vy
      isJumpingRef.current = jumping
      bgOffsetRef.current = bg

      setKnightX(x)
      setKnightY(y)
      setBgOffset(bg)
      setFacing(facingRef.current)

      animFrameRef.current = requestAnimationFrame(loop)
    }

    animFrameRef.current = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      cancelAnimationFrame(animFrameRef.current)
    }
  }, [])

  const anim = ANIMATIONS[animName]
  const currentFrame = anim.frames[frameIndex] ?? 0
  const scale = 1400 / 894
  const spriteX = -(currentFrame * 72 * scale) - 8
  const spriteY = 0

  return (
    <div className="w-full h-screen overflow-hidden relative bg-black">

      {/* Fondo */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${dirtmouth})`,
          backgroundSize: 'auto 100vh',
          backgroundPosition: `calc(${bgOffset}px + 675px) center`,
          backgroundRepeat: 'no-repeat'
        }}
      />

      {/* Cartel ESCUCHAR sobre el Elderbug */}
      {elderbugCercano && !dialogoAbierto && (
        <img
          src={escucharImg}
          className="absolute"
          style={{
            left: `calc(50% + ${bgOffset - ELDERBUG_BG + 10}px)`,
            top: '55%',
            transform: 'translateX(-50%)',
            width: '120px',
            zIndex: 10
          }}
        />
      )}

      {/* Cartel ENTRAR sobre las puertas */}
      {puertaCercana && (
        <img
          src={entrarImg}
          className="absolute"
          style={{
            left: `calc(50% + ${bgOffset - puertaCercana.bg}px)`,
            top: '45%',
            transform: 'translateX(-50%)',
            width: '120px',
            zIndex: 10
          }}
        />
      )}

      {/* Cuadro de diálogo del Elderbug */}
      {dialogoAbierto && (
        <div
          className="absolute"
          style={{
            bottom: '55%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '38%',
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
                flexDirection: 'column',
                justifyContent: 'center',
                gap: '8px',
                color: 'white',
                fontFamily: '"Cinzel Decorative", cursive',
              }}
            >
              <p style={{ fontSize: '1.1rem', fontWeight: 'bold', textShadow: '0 0 10px rgba(150,200,255,0.8)' }}>
                Hola, soy alan, un analista de sistemas
              </p>
              <p style={{ fontSize: '0.85rem', opacity: 0.85 }}>
                algunas de las tecnologias que se utilizar son React, node.js y express
              </p>
              <p style={{ fontSize: '0.75rem', opacity: 0.75, lineHeight: '1.6' }}>
                me encanta aprender cosas nuevas para poder pulir mis habilidades
                y estoy dispuesto a resolver cualquier cosa que se me proponga
              </p>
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
          left: '50%',
          top: `${knightY}%`,
          width: '70px',
          height: '85px',
          backgroundImage: `url(${spriteSheet})`,
          backgroundPosition: `${spriteX}px ${spriteY}px`,
          backgroundSize: '1400px 1400px',
          backgroundRepeat: 'no-repeat',
          transform: `translateX(-50%) translateY(-130%) scaleX(${facing === 'left' ? -1 : 1})`,
          imageRendering: 'auto',
          overflow: 'hidden',
        }}
      />

      {/* Instrucciones */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-blue-300 text-sm opacity-60">
        {dialogoAbierto
          ? 'Presioná ESPACIO para cerrar'
          : puertaCercana
          ? 'Presioná ESPACIO para entrar'
          : elderbugCercano
          ? 'Presioná ESPACIO para escuchar'
          : bancoCercano
          ? 'Presioná ESCAPE para descansar'
          : '← → para moverse | ↑ o Espacio para saltar'}
      </div>

    </div>
  )
}

export default Game