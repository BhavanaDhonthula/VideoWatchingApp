import {
  List,
  StyledLink,
  ThumbnailImg,
  ProfileAndTitleContainer,
  Profile,
  TitleAndChannelName,
  ViewsAndPublishContainer,
} from './styledComponents'

const VideoItem = props => {
  const {videoDetails} = props
  const {title, thumbnailUrl, channel, viewCount, publishedAt, id} =
    videoDetails

  const updatedChannel = {
    name: channel.name,
    profileImageUrl: channel.profile_image_url,
  }

  return (
    <List>
      <StyledLink to={`/videos/${id}`}>
        <ThumbnailImg alt="video thumbnail" src={thumbnailUrl} />
        <ProfileAndTitleContainer>
          <Profile
            as="img"
            alt="channel logo"
            src={updatedChannel.profileImageUrl}
          />
          <TitleAndChannelName>{title}</TitleAndChannelName>
        </ProfileAndTitleContainer>
        <TitleAndChannelName>{updatedChannel.name}</TitleAndChannelName>

        <ViewsAndPublishContainer>
          <TitleAndChannelName>{viewCount}</TitleAndChannelName>
          <TitleAndChannelName>{publishedAt}</TitleAndChannelName>
        </ViewsAndPublishContainer>
      </StyledLink>
    </List>
  )
}

export default VideoItem
