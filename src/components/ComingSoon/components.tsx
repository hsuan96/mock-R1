import styled from 'styled-components'

export const ComingSoonContainer = styled.div<{ $padding: string }>`
  padding: ${({ $padding }) => $padding};
  text-align: center;
  color: rgba(0, 0, 0, 0.45);
`
