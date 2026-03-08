import SideHeader from '../SideHeader'
import TopHeader from '../TopHeader'
import TrendingContentContainer from '../TrendingContentContainer'
import DarkmodeContent from '../../context/DarkmodeContext'

import {TrendingBgContainer, TrendingContainer} from './styledComponents'

const Trending = () => (
  <DarkmodeContent.Consumer>
    {value => {
      const {isDarkmodeEnabled} = value
      return (
        <TrendingBgContainer
          isDarkmodeEnabled={isDarkmodeEnabled}
          data-testid="trending"
        >
          <TopHeader />
          <TrendingContainer>
            <SideHeader />
            <TrendingContentContainer />
          </TrendingContainer>
        </TrendingBgContainer>
      )
    }}
  </DarkmodeContent.Consumer>
)

export default Trending
