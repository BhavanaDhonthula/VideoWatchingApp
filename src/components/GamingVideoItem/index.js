import {GamingVideoBgContainer, Image, Para} from './styledComponents'

const GamingVideoItem = props => {
  const {videoDetails} = props

  const {id, title, thumbnailUrl, viewCount} = videoDetails

  return (
    <GamingVideoBgContainer to={`/videos/${id}`}>
      <Image alt="video thumbnail" src={thumbnailUrl} />
      <Para bold>{title}</Para>
      <Para>{viewCount} Watching Worldwide</Para>
    </GamingVideoBgContainer>
  )
}

export default GamingVideoItem
