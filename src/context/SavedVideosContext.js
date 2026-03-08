import React from 'react'

const SavedVideosContext = React.createContext({
  savedVideosList: [],
  updateSavedVidoesList: () => {},
})

export default SavedVideosContext
