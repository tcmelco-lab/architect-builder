import { useState, useRef, useCallback } from 'react'
import HauntedHouse from './HauntedHouse'
import ArcadeScene from './ArcadeScene'
import FerrisWheelScene from './FerrisWheelScene'
import PoolScene from './PoolScene'
import SlideScene from './SlideScene'
import LazyRiverScene from './LazyRiverScene'
import FountainScene from './FountainScene'
import WavePoolScene from './WavePoolScene'
import SplashPadScene from './SplashPadScene'
import DivingBoardScene from './DivingBoardScene'
import CabanaScene from './CabanaScene'
import SnackBarScene from './SnackBarScene'
import TreeScene from './TreeScene'
import BedroomScene from './BedroomScene'
import BathroomScene from './BathroomScene'
import KitchenScene from './KitchenScene'
import LivingRoomScene from './LivingRoomScene'
import GarageScene from './GarageScene'
import GardenScene from './GardenScene'
import DoorScene from './DoorScene'
import WindowScene from './WindowScene'
import RoofScene from './RoofScene'
import ChimneyScene from './ChimneyScene'
import RollerCoasterScene from './RollerCoasterScene'
import CarouselScene from './CarouselScene'
import BumperCarsScene from './BumperCarsScene'
import CottonCandyScene from './CottonCandyScene'
import TicketBoothScene from './TicketBoothScene'
import BalloonScene from './BalloonScene'
import StageScene from './StageScene'
import './App.css'
import './scenes.css'

const SCENE_MAP = {
  'pool': PoolScene,
  'slide': SlideScene,
  'lazy-river': LazyRiverScene,
  'fountain': FountainScene,
  'wave-pool': WavePoolScene,
  'splash-pad': SplashPadScene,
  'diving-board': DivingBoardScene,
  'cabana': CabanaScene,
  'snack-bar': SnackBarScene,
  'tree': TreeScene,
  'bedroom': BedroomScene,
  'bathroom': BathroomScene,
  'kitchen': KitchenScene,
  'living-room': LivingRoomScene,
  'garage': GarageScene,
  'garden': GardenScene,
  'door': DoorScene,
  'window': WindowScene,
  'roof': RoofScene,
  'chimney': ChimneyScene,
  'roller-coaster': RollerCoasterScene,
  'carousel': CarouselScene,
  'bumper-cars': BumperCarsScene,
  'cotton-candy': CottonCandyScene,
  'ticket-booth': TicketBoothScene,
  'balloon': BalloonScene,
  'stage': StageScene,
  'haunted-house': HauntedHouse,
  'arcade': ArcadeScene,
  'ferris-wheel': FerrisWheelScene,
}

const PROJECT_TYPES = {
  waterpark: {
    name: 'Waterpark',
    icon: '🌊',
    color: '#00B4D8',
    bgColor: '#CAF0F8',
    elements: [
      { id: 'pool', name: 'Swimming Pool', icon: '🏊', width: 120, height: 80 },
      { id: 'slide', name: 'Water Slide', icon: '🎢', width: 60, height: 100 },
      { id: 'lazy-river', name: 'Lazy River', icon: '🛟', width: 140, height: 40 },
      { id: 'fountain', name: 'Fountain', icon: '⛲', width: 60, height: 60 },
      { id: 'wave-pool', name: 'Wave Pool', icon: '🌊', width: 130, height: 90 },
      { id: 'splash-pad', name: 'Splash Pad', icon: '💦', width: 80, height: 80 },
      { id: 'diving-board', name: 'Diving Board', icon: '🤿', width: 40, height: 80 },
      { id: 'cabana', name: 'Cabana', icon: '🏖️', width: 70, height: 50 },
      { id: 'snack-bar', name: 'Snack Bar', icon: '🍦', width: 80, height: 50 },
      { id: 'tree', name: 'Palm Tree', icon: '🌴', width: 40, height: 60 },
    ],
  },
  house: {
    name: 'House',
    icon: '🏠',
    color: '#E76F51',
    bgColor: '#FEFAE0',
    elements: [
      { id: 'bedroom', name: 'Bedroom', icon: '🛏️', width: 100, height: 80 },
      { id: 'bathroom', name: 'Bathroom', icon: '🚿', width: 70, height: 60 },
      { id: 'kitchen', name: 'Kitchen', icon: '🍳', width: 90, height: 70 },
      { id: 'living-room', name: 'Living Room', icon: '🛋️', width: 120, height: 90 },
      { id: 'garage', name: 'Garage', icon: '🚗', width: 100, height: 80 },
      { id: 'garden', name: 'Garden', icon: '🌻', width: 80, height: 80 },
      { id: 'door', name: 'Front Door', icon: '🚪', width: 40, height: 60 },
      { id: 'window', name: 'Window', icon: '🪟', width: 40, height: 40 },
      { id: 'roof', name: 'Roof', icon: '🏠', width: 140, height: 50 },
      { id: 'chimney', name: 'Chimney', icon: '🧱', width: 30, height: 50 },
    ],
  },
  amusement: {
    name: 'Amusement Park',
    icon: '🎡',
    color: '#9B5DE5',
    bgColor: '#F0E6FF',
    elements: [
      { id: 'roller-coaster', name: 'Roller Coaster', icon: '🎢', width: 140, height: 80 },
      { id: 'ferris-wheel', name: 'Ferris Wheel', icon: '🎡', width: 90, height: 90 },
      { id: 'carousel', name: 'Carousel', icon: '🎠', width: 80, height: 80 },
      { id: 'bumper-cars', name: 'Bumper Cars', icon: '🚗', width: 100, height: 70 },
      { id: 'haunted-house', name: 'Haunted House', icon: '👻', width: 90, height: 80 },
      { id: 'cotton-candy', name: 'Cotton Candy', icon: '🍭', width: 50, height: 50 },
      { id: 'ticket-booth', name: 'Ticket Booth', icon: '🎟️', width: 60, height: 50 },
      { id: 'balloon', name: 'Balloons', icon: '🎈', width: 40, height: 50 },
      { id: 'arcade', name: 'Arcade', icon: '🕹️', width: 90, height: 70 },
      { id: 'stage', name: 'Stage', icon: '🎪', width: 110, height: 60 },
    ],
  },
}

function App() {
  const [projectType, setProjectType] = useState(null)
  const [placedElements, setPlacedElements] = useState([])
  const [dragging, setDragging] = useState(null)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [selectedElement, setSelectedElement] = useState(null)
  const [projectName, setProjectName] = useState('')
  const [showWelcome, setShowWelcome] = useState(true)
  const [touchDragElement, setTouchDragElement] = useState(null)
  const [touchDragPos, setTouchDragPos] = useState(null)
  const canvasRef = useRef(null)

  const handleStartProject = (type) => {
    setProjectType(type)
    setPlacedElements([])
    setSelectedElement(null)
    setProjectName('')
    setShowWelcome(false)
  }

  const handleBackToMenu = () => {
    setShowWelcome(true)
    setProjectType(null)
    setPlacedElements([])
    setSelectedElement(null)
  }

  const handleToolbarDragStart = (e, element) => {
    e.dataTransfer.setData('element', JSON.stringify(element))
    e.dataTransfer.effectAllowed = 'copy'
  }

  const handleCanvasDrop = (e) => {
    e.preventDefault()
    const data = e.dataTransfer.getData('element')
    if (!data) return

    const element = JSON.parse(data)
    const rect = canvasRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - element.width / 2
    const y = e.clientY - rect.top - element.height / 2

    const instanceId = Date.now() + Math.random()
    const newElement = {
      ...element,
      instanceId,
      x: Math.max(0, Math.min(x, rect.width - element.width)),
      y: Math.max(0, Math.min(y, rect.height - element.height)),
      rotation: 0,
      scale: 1,
      dropping: true,
    }
    setPlacedElements((prev) => [...prev, newElement])
    setTimeout(() => {
      setPlacedElements((prev) =>
        prev.map((el) => el.instanceId === instanceId ? { ...el, dropping: false } : el)
      )
    }, 800)
  }

  const handleCanvasDragOver = (e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'copy'
  }

  const handleElementMouseDown = useCallback((e, element) => {
    e.stopPropagation()
    setSelectedElement(element.instanceId)
    setDragging(element.instanceId)
    const rect = canvasRef.current.getBoundingClientRect()
    setDragOffset({
      x: e.clientX - rect.left - element.x,
      y: e.clientY - rect.top - element.y,
    })
  }, [])

  const handleMouseMove = useCallback((e) => {
    if (!dragging) return
    const rect = canvasRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - dragOffset.x
    const y = e.clientY - rect.top - dragOffset.y

    setPlacedElements((prev) =>
      prev.map((el) =>
        el.instanceId === dragging
          ? {
              ...el,
              x: Math.max(0, Math.min(x, rect.width - el.width)),
              y: Math.max(0, Math.min(y, rect.height - el.height)),
            }
          : el
      )
    )
  }, [dragging, dragOffset])

  const handleMouseUp = useCallback(() => {
    setDragging(null)
  }, [])

  const handleToolbarTouchStart = useCallback((e, element) => {
    e.preventDefault()
    const touch = e.touches[0]
    setTouchDragElement(element)
    setTouchDragPos({ x: touch.clientX, y: touch.clientY })
  }, [])

  const handleTouchMove = useCallback((e) => {
    const touch = e.touches[0]
    if (touchDragElement) {
      setTouchDragPos({ x: touch.clientX, y: touch.clientY })
      return
    }
    if (dragging) {
      const rect = canvasRef.current.getBoundingClientRect()
      const x = touch.clientX - rect.left - dragOffset.x
      const y = touch.clientY - rect.top - dragOffset.y
      setPlacedElements((prev) =>
        prev.map((el) =>
          el.instanceId === dragging
            ? { ...el, x: Math.max(0, Math.min(x, rect.width - el.width)), y: Math.max(0, Math.min(y, rect.height - el.height)) }
            : el
        )
      )
    }
  }, [touchDragElement, dragging, dragOffset])

  const handleTouchEnd = useCallback((e) => {
    if (touchDragElement) {
      const pos = touchDragPos
      if (pos && canvasRef.current) {
        const rect = canvasRef.current.getBoundingClientRect()
        if (pos.x >= rect.left && pos.x <= rect.right && pos.y >= rect.top && pos.y <= rect.bottom) {
          const x = pos.x - rect.left - touchDragElement.width / 2
          const y = pos.y - rect.top - touchDragElement.height / 2
          const instanceId = Date.now() + Math.random()
          const newElement = {
            ...touchDragElement,
            instanceId,
            x: Math.max(0, Math.min(x, rect.width - touchDragElement.width)),
            y: Math.max(0, Math.min(y, rect.height - touchDragElement.height)),
            rotation: 0,
            scale: 1,
            dropping: true,
          }
          setPlacedElements((prev) => [...prev, newElement])
          setTimeout(() => {
            setPlacedElements((prev) =>
              prev.map((el) => el.instanceId === instanceId ? { ...el, dropping: false } : el)
            )
          }, 800)
        }
      }
      setTouchDragElement(null)
      setTouchDragPos(null)
      return
    }
    setDragging(null)
  }, [touchDragElement, touchDragPos])

  const handleElementTouchStart = useCallback((e, element) => {
    e.stopPropagation()
    setSelectedElement(element.instanceId)
    setDragging(element.instanceId)
    const touch = e.touches[0]
    const rect = canvasRef.current.getBoundingClientRect()
    setDragOffset({
      x: touch.clientX - rect.left - element.x,
      y: touch.clientY - rect.top - element.y,
    })
  }, [])

  const handleDeleteSelected = () => {
    if (selectedElement) {
      setPlacedElements((prev) => prev.filter((el) => el.instanceId !== selectedElement))
      setSelectedElement(null)
    }
  }

  const handleRotateSelected = () => {
    if (selectedElement) {
      setPlacedElements((prev) =>
        prev.map((el) =>
          el.instanceId === selectedElement
            ? { ...el, rotation: (el.rotation + 45) % 360 }
            : el
        )
      )
    }
  }

  const handleScaleSelected = (direction) => {
    if (selectedElement) {
      setPlacedElements((prev) =>
        prev.map((el) =>
          el.instanceId === selectedElement
            ? { ...el, scale: Math.max(0.5, Math.min(2.5, el.scale + direction * 0.2)) }
            : el
        )
      )
    }
  }

  const handleClearCanvas = () => {
    setPlacedElements([])
    setSelectedElement(null)
  }

  const handleCanvasClick = () => {
    setSelectedElement(null)
  }

  if (showWelcome) {
    return (
      <div className="welcome-screen">
        <div className="welcome-content">
          <h1 className="welcome-title">
            <span className="title-icon">🏗️</span>
            Architect Builder
          </h1>
          <p className="welcome-subtitle">Design your dream creation!</p>
          <p className="welcome-desc">Choose a project to start building:</p>
          <div className="project-cards">
            {Object.entries(PROJECT_TYPES).map(([key, project]) => (
              <button
                key={key}
                className="project-card"
                style={{ '--card-color': project.color, '--card-bg': project.bgColor }}
                onClick={() => handleStartProject(key)}
              >
                <span className="card-icon">{project.icon}</span>
                <span className="card-name">{project.name}</span>
                <span className="card-desc">
                  {key === 'waterpark' && 'Slides, pools & splashes!'}
                  {key === 'house' && 'Rooms, gardens & more!'}
                  {key === 'amusement' && 'Rides, games & fun!'}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const currentProject = PROJECT_TYPES[projectType]

  return (
    <div
      className="builder-screen"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <header className="builder-header" style={{ '--theme-color': currentProject.color }}>
        <button className="back-btn" onClick={handleBackToMenu}>
          ← Back
        </button>
        <div className="header-center">
          <span className="header-icon">{currentProject.icon}</span>
          <input
            className="project-name-input"
            placeholder={`My ${currentProject.name}`}
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
          />
        </div>
        <div className="header-actions">
          <button
            className="action-btn rotate-btn"
            onClick={handleRotateSelected}
            disabled={!selectedElement}
            title="Rotate"
          >
            🔄
          </button>
          <button
            className="action-btn scale-btn"
            onClick={() => handleScaleSelected(1)}
            disabled={!selectedElement}
            title="Make Bigger"
          >
            ➕
          </button>
          <button
            className="action-btn scale-btn"
            onClick={() => handleScaleSelected(-1)}
            disabled={!selectedElement}
            title="Make Smaller"
          >
            ➖
          </button>
          <button
            className="action-btn delete-btn"
            onClick={handleDeleteSelected}
            disabled={!selectedElement}
            title="Delete"
          >
            🗑️
          </button>
          <button className="action-btn clear-btn" onClick={handleClearCanvas} title="Clear All">
            🧹
          </button>
        </div>
      </header>

      <div className="builder-body">
        <aside className="toolbar">
          <h3 className="toolbar-title">Elements</h3>
          <div className="toolbar-elements">
            {currentProject.elements.map((element) => (
              <div
                key={element.id}
                className="toolbar-item"
                draggable
                onDragStart={(e) => handleToolbarDragStart(e, element)}
                onTouchStart={(e) => handleToolbarTouchStart(e, element)}
              >
                <span className="toolbar-item-icon">{element.icon}</span>
                <span className="toolbar-item-name">{element.name}</span>
              </div>
            ))}
          </div>
        </aside>

        <main
          className="canvas"
          ref={canvasRef}
          style={{ backgroundColor: currentProject.bgColor }}
          onDrop={handleCanvasDrop}
          onDragOver={handleCanvasDragOver}
          onClick={handleCanvasClick}
        >
          {placedElements.length === 0 && (
            <div className="canvas-placeholder">
              <span className="placeholder-icon">👆</span>
              <p>Drag elements from the left panel onto this canvas!</p>
            </div>
          )}
          {placedElements.map((element) => (
            <div
              key={element.instanceId}
              className={`placed-element ${selectedElement === element.instanceId ? 'selected' : ''} ${element.dropping ? 'dropping' : ''} ${SCENE_MAP[element.id] && !element.dropping ? 'no-bg' : ''}`}
              style={{
                left: element.x,
                top: element.y,
                width: element.width * element.scale,
                height: element.height * element.scale,
                transform: element.dropping ? undefined : `rotate(${element.rotation}deg)`,
              }}
              onMouseDown={(e) => handleElementMouseDown(e, element)}
              onTouchStart={(e) => handleElementTouchStart(e, element)}
              onClick={(e) => { e.stopPropagation(); setSelectedElement(element.instanceId); }}
            >
              {SCENE_MAP[element.id] && !element.dropping ? (
                (() => { const Scene = SCENE_MAP[element.id]; return <Scene />; })()
              ) : (
                <span
                  className={`placed-icon ${!element.dropping ? `anim-${element.id}` : ''}`}
                  style={{ fontSize: `${24 * element.scale}px` }}
                >
                  {element.icon}
                </span>
              )}
              <span className="placed-label" style={{ fontSize: `${10 * element.scale}px` }}>
                {element.name}
              </span>
            </div>
          ))}
        </main>
      </div>

      <footer className="builder-footer">
        <span>Elements placed: {placedElements.length}</span>
        <span className="footer-tip">
          Drag items to the canvas | Tap to select | Use toolbar to edit
        </span>
      </footer>

      {touchDragElement && touchDragPos && (
        <div className="touch-drag-ghost" style={{ left: touchDragPos.x - 25, top: touchDragPos.y - 25 }}>
          <span style={{ fontSize: '28px' }}>{touchDragElement.icon}</span>
        </div>
      )}
    </div>
  )
}

export default App
