import styled from 'styled-components'

export const HomeBgContainer = styled.div`
    background-color: ${props =>
      props.isDarkmodeEnabled ? '#181818' : '#f9f9f9'}
`

export const HomeContainer = styled.div`
    display: flex;
`
