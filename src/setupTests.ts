import '@testing-library/jest-dom'
import { createElement } from 'react'

jest.mock('@ant-design/charts', () => ({
  Column: ({
    data,
    xField,
    yField,
  }: {
    data?: unknown[]
    xField?: string
    yField?: string
  }) =>
    createElement('div', {
      'data-testid': 'mock-column-chart',
      'data-x-field': xField,
      'data-y-field': yField,
      'data-count': data?.length ?? 0,
      'data-items': JSON.stringify(data ?? []),
    }),
}))

if (!window.matchMedia) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    }),
  })
}
