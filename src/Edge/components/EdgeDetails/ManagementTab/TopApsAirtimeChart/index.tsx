import { Column, type ColumnConfig } from '@ant-design/charts'
import { ChartCard, ChartContainer, ChartTitle } from './components'

export interface TopApAirtimeItem {
  apName: string
  utilization: number
}

interface TopApsAirtimeChartProps {
  data: TopApAirtimeItem[]
}

const TOP_APS_CHART_BASE_CONFIG: Omit<ColumnConfig, 'data'> = {
  xField: 'apName',
  yField: 'utilization',
  autoFit: true,
  color: '#5B9BD5',
  columnWidthRatio: 0.58,
  meta: {
    utilization: {
      min: 0,
      max: 70,
      tickInterval: 10,
    },
  },
  xAxis: {
    label: {
      autoHide: {
        type: 'equidistance',
        cfg: {
          minGap: 24,
        },
      },
      autoRotate: false,
      style: {
        fontSize: 11,
        fill: 'rgba(0, 0, 0, 0.45)',
      },
    },
    line: {
      style: {
        stroke: '#e8e8e8',
      },
    },
    tickLine: null,
  },
  yAxis: {
    min: 0,
    max: 70,
    tickInterval: 10,
    label: {
      formatter: (value: string) => `${Number(value).toFixed(2)}%`,
      style: {
        fontSize: 11,
        fill: 'rgba(0, 0, 0, 0.45)',
      },
    },
    grid: {
      line: {
        style: {
          stroke: '#efefef',
          lineWidth: 1,
        },
      },
    },
  },
  tooltip: {
    formatter: (datum) => ({
      name: 'Airtime Utilization',
      value: `${Number(datum.utilization).toFixed(2)}%`,
    }),
  },
}

export function TopApsAirtimeChart({ data }: TopApsAirtimeChartProps) {
  return (
    <ChartCard bordered={false}>
      <ChartTitle>Top APs by Airtime Utilization</ChartTitle>
      <ChartContainer>
        <Column {...TOP_APS_CHART_BASE_CONFIG} data={data} />
      </ChartContainer>
    </ChartCard>
  )
}

export default TopApsAirtimeChart
