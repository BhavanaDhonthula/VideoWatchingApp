import SideHeader from '../SideHeader'
import TopHeader from '../TopHeader'
import SavedVideosContentContainer from '../SavedVideosContentContainer'

import {SavedVideosBgContainer, SavedVideosContainer} from './styledComponents'

const SavedVideos = () => (
  <SavedVideosBgContainer data-testid="trending">
    <TopHeader />
    <SavedVideosContainer>
      <SideHeader />
      <SavedVideosContentContainer />
    </SavedVideosContainer>
  </SavedVideosBgContainer>
)

export default SavedVideos
