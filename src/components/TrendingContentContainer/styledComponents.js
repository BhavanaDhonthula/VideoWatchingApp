import styled from 'styled-components'

export const TrendingContentBgContainer = styled.div`
height: 90vh;
padding: 10px;
overflow: auto;
    background-color: ${props =>
      props.isDarkmodeEnabled ? '#0f0f0f' : '#f9f9f9'};
      width: 100%;
`
