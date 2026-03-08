import {formatDistanceToNow} from 'date-fns'
import DarkmodeContext from '../../context/DarkmodeContext'

import {
  SavedVideoBgContainer,
  Image,
  Para,
  ContentContainer,
} from './styledComponents'

const SavedVideoItem = props => {
  const {videoDetails} = props

  const {id, title, thumbnailUrl, viewCount, channel, publishedAt} =
    videoDetails

  // const {name} = channel
  return (
    <DarkmodeContext.Consumer>
      {value => {
        const {isDarkmodeEnabled} = value

        return (
          <li>
            <SavedVideoBgContainer to={`/videos/${id}`}>
              <Image alt="video thumbnail" src={thumbnailUrl} width="30%" />
              <ContentContainer>
                <Para isDarkmodeEnabled={isDarkmodeEnabled}>{title}</Para>
                <Para>{channel.name}</Para>
                <Para>{viewCount} views</Para>
                <Para>{formatDistanceToNow(new Date(publishedAt))}ago</Para>
              </ContentContainer>
            </SavedVideoBgContainer>
          </li>
        )
      }}
    </DarkmodeContext.Consumer>
  )
}

export default SavedVideoItem
