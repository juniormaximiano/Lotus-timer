import styled from 'styled-components'

export const HeaderContainer = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: ${(props) => props.theme['gray-700']};
  border-radius: 1rem;
  padding: 0 2rem;

  .lotus-logo {
    width: 7rem;
    height: 7rem;
  }

  nav {
    display: flex;
    gap: 0.5rem;
  }

  a {
    width: 3rem;
    height: 3rem;
    display: flex;
    justify-content: center;
    align-items: center;

    color: ${(props) => props.theme['gray-100']};

    border-top: 3px solid transparent;
    border-bottom: 3px solid transparent;

    &:hover {
      border-bottom: 3px solid ${(props) => props.theme['indigo-500']};
    }

    &.active {
      color: ${(props) => props.theme['indigo-500']};
    }
  }
`
