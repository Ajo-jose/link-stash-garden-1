import { MockupView } from '@/modules/mockup/MockupView'
import { deviceFrames } from '@/modules/mockup/frames'

export default function DeviceMockup() {
  return (
    <MockupView
      title="Device Mockup Generator"
      description="Place a screenshot inside a MacBook, iPhone, Android, tablet or monitor frame."
      frames={deviceFrames}
    />
  )
}
