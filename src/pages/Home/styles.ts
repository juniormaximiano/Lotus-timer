import styled from 'styled-components'

export const HomeContainer = styled.main`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  form {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5.5rem;
  }
`

export const BaseCountDownButton = styled.button`
  width: 50%;
  border: 0;
  padding: 1rem;
  border-radius: 10px;

  display: flex;
  align-items: center;
  justify-content: center;

  gap: 0.5rem;
  font-weight: bold;

  cursor: pointer;

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`

export const StartCountDownButton = styled(BaseCountDownButton)`
  background: ${(props) => props.theme['indigo-500']};
  color: ${(props) => props.theme['gray-100']};

  &:not(:disabled)hover {
    background: ${(props) => props.theme['indigo-700']};
  }
`

export const StopCountDownButton = styled(BaseCountDownButton)`
  background: ${(props) => props.theme['red-500']};
  color: ${(props) => props.theme['gray-100']};

  &:not(:disabled)hover {
    background: ${(props) => props.theme['red-700']};
  }
`
