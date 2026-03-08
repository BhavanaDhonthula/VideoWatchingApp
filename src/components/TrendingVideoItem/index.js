import {
  TrendingVideoBgContainer,
  Image,
  Para,
  ContentContainer,
} from './styledComponents'

const TrendingVideoItem = props => {
  const {videoDetails} = props

  const {id, title, thumbnailUrl, viewCount, channel, publishedAt} =
    videoDetails

  const {name} = channel
  return (
    <li>
      <TrendingVideoBgContainer to={`/videos/${id}`}>
        <Image alt="video thumbnail" src={thumbnailUrl} width="30%" />
        <ContentContainer>
          <Para bold>{title}</Para>
          <Para>{name}</Para>
          <Para>{viewCount} views</Para>
          <Para>{publishedAt}</Para>
        </ContentContainer>
      </TrendingVideoBgContainer>
    </li>
  )
}

export default TrendingVideoItem
