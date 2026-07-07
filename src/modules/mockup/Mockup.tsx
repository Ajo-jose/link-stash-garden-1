import { MockupView } from './MockupView'
import { sceneFrames } from './frames'

export default function Mockup() {
  return (
    <MockupView
      title="Mockup Generator"
      description="Drop your design into a business card, poster, billboard, packaging or signage scene."
      frames={sceneFrames}
    />
  )
}
