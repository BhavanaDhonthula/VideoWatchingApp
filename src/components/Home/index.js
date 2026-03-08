import {HomeBgContainer, HomeContainer} from './styledComponents'
import TopHeader from '../TopHeader'
import SideHeader from '../SideHeader'
import HomeContentContainer from '../HomeContentContainer'
import DarkmodeContext from '../../context/DarkmodeContext'

const Home = () => (
  <DarkmodeContext.Consumer>
    {value => {
      const {isDarkmodeEnabled} = value

      return (
        <HomeBgContainer
          data-testid="home"
          isDarkmodeEnabled={isDarkmodeEnabled}
        >
          <TopHeader />
          <HomeContainer>
            <SideHeader />
            <HomeContentContainer />
          </HomeContainer>
        </HomeBgContainer>
      )
    }}
  </DarkmodeContext.Consumer>
)

export default Home
