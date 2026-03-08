import styled from 'styled-components'

export const GamingBgContainer = styled.div`
    background-color: ${props =>
      props.isDarkmodeEnabled ? '#0f0f0f' : '#f9f9f9'}
`

export const GamingContainer = styled.div`
    display: flex;
`
