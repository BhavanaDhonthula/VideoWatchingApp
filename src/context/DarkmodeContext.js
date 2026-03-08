import React from 'react'

const DarkmodeContext = React.createContext({
  isDarkmodeEnabled: false,
  toggleDarkmode: () => {},
})

export default DarkmodeContext
