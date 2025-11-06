import React from 'react'
import UserAuthentication from '../pages/userAuthentication/userAuthentication'
const userAuthentcate = () => {
  return [
    {
        path: '/user-authentication',
        element: <UserAuthentication />
    },
    {
        path: '*',
        element: <UserAuthentication />
    },
  ]
}

export default userAuthentcate;