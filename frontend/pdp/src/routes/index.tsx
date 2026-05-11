import { createFileRoute } from '@tanstack/react-router'
import { PdpPage } from '../features/pdp/PdpPage'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return <PdpPage />
}
