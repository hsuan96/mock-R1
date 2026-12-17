import { ComingSoonContainer } from './components'

interface ComingSoonProps {
  padding?: string
}

export function ComingSoon({ padding = '32px 0' }: ComingSoonProps) {
  return <ComingSoonContainer $padding={padding}>Coming Soon...</ComingSoonContainer>
}

export default ComingSoon
