import SideHeader from '../SideHeader'
import TopHeader from '../TopHeader'
import GamingContentContainer from '../GamingContentContainer'
import DarkmodeContext from '../../context/DarkmodeContext'

import {GamingBgContainer, GamingContainer} from './styledComponents'

const Gaming = () => (
  <DarkmodeContext.Consumer>
    {value => {
      const {isDarkmodeEnabled} = value

      return (
        <GamingBgContainer
          isDarkmodeEnabled={isDarkmodeEnabled}
          data-testid="gaming"
        >
          <TopHeader />
          <GamingContainer>
            <SideHeader />
            <GamingContentContainer />
          </GamingContainer>
        </GamingBgContainer>
      )
    }}
  </DarkmodeContext.Consumer>
)

export default Gaming
