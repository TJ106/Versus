import type { Metadata } from 'next'
import { Game501 } from './Game501'

export const metadata: Metadata = {
  title: '501',
}

export default function Game501Page() {
  return <Game501 />
}
