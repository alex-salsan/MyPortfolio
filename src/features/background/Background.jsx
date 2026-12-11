import { Suspense, useState } from 'react'
import BackgroundPicker from './BackgroundPicker'
import { getAvailableBackgrounds, readStoredBackgroundId, storeBackgroundId } from './backgrounds'
import './Background.css'

const Background = () => {
  // Without hardware acceleration the 3D grid is left out of the options
  const [available] = useState(getAvailableBackgrounds)
  const [selectedId, setSelectedId] = useState(() => readStoredBackgroundId(available))
  const { Component: SelectedBackground } = available.find(({ id }) => id === selectedId)

  const handleSelect = (id) => {
    setSelectedId(id)
    storeBackgroundId(id)
  }

  return (
    <>
      <Suspense fallback={null}>
        <SelectedBackground key={selectedId} />
      </Suspense>
      <BackgroundPicker options={available} selectedId={selectedId} onSelect={handleSelect} />
    </>
  )
}

export default Background
