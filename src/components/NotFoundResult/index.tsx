import { Result } from 'antd'
import { PrimaryButton } from '../PrimaryButton'

interface NotFoundResultProps {
  title?: string
  backText?: string
  onBack: () => void
}

export function NotFoundResult({
  title = 'Not found',
  backText = 'Back',
  onBack,
}: NotFoundResultProps) {
  return (
    <Result
      status="404"
      title={title}
      extra={<PrimaryButton onClick={onBack}>{backText}</PrimaryButton>}
    />
  )
}

export default NotFoundResult
