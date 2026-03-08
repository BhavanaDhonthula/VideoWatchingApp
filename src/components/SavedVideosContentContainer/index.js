import DarkmodeContext from '../../context/DarkmodeContext'

import SavedVideosContext from '../../context/SavedVideosContext'
import SavedVideoItem from '../SavedVideoItem'
import {
  SavedVideosContentBgContainer,
  NoVideos,
  Heading,
} from './styledComponents'

const SavedVideosContentContainer = () => (
  <DarkmodeContext.Consumer>
    {value => {
      const {isDarkmodeEnabled} = value
      const renderNoVideosView = () => (
        <NoVideos isDarkmodeEnabled={isDarkmodeEnabled}>
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
            alt="no saved videos"
            width="25%"
          />
          <h1>No Saved Videos Found</h1>
          <p>You can save your videos while watching them.</p>
        </NoVideos>
      )

      return (
        <SavedVideosContentBgContainer isDarkmodeEnabled={isDarkmodeEnabled}>
          <SavedVideosContext.Consumer>
            {savedContent => {
              const {savedVideosList} = savedContent

              return (
                <>
                  {savedVideosList.length === 0 ? (
                    renderNoVideosView()
                  ) : (
                    <ul type="none">
                      <Heading isDarkmodeEnabled={isDarkmodeEnabled}>
                        Saved Videos
                      </Heading>
                      {savedVideosList.map(eachVideo => (
                        <>
                          <SavedVideoItem videoDetails={eachVideo} />
                        </>
                      ))}
                    </ul>
                  )}
                </>
              )
            }}
          </SavedVideosContext.Consumer>
        </SavedVideosContentBgContainer>
      )
    }}
  </DarkmodeContext.Consumer>
)

export default SavedVideosContentContainer
