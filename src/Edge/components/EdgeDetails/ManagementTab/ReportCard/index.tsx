import {
  ReportCardCaption,
  ReportCardTitle,
  ReportCardValue,
  StyledReportCard,
} from './components'

interface ReportCardProps {
  title: string
  value: string | number
  caption?: string
}

export function ReportCard({ title, value, caption }: ReportCardProps) {
  return (
    <StyledReportCard bordered={false}>
      <div>
        <ReportCardTitle>{title}</ReportCardTitle>
        <ReportCardValue>{value}</ReportCardValue>
      </div>
      {caption && <ReportCardCaption>{caption}</ReportCardCaption>}
    </StyledReportCard>
  )
}

export default ReportCard
