import { styled } from 'styled-components'

export const CountdownContainer = styled.div`
  font-family: 'Roboto mono' sans-serif;
  font-size: 8rem;
  line-height: 12rem;
  color: ${(props) => props.theme['gray-100']};

  display: flex;
  gap: 1rem;

  span {
    background: ${(props) => props.theme['gray-700']};
    padding: 2rem 1rem;
    border-radius: 1rem;
  }
`

export const Separador = styled.div`
  padding: 2rem 0;
  color: ${(props) => props.theme['indigo-500']};

  width: 5rem;
  overflow: hidden;
  display: flex;
  justify-content: center;
`
