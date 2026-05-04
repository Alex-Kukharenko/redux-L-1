import React, { useEffect } from 'react'
import { observer } from 'mobx-react-lite'
import { reaction } from 'mobx'
import { ThemeProvider } from 'react-bootstrap'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from 'src/components/Layout'
import {
  ContactListPage,
  ContactPage,
  FavoriteListPage,
  GroupListPage,
  GroupPage
} from 'src/pages'
import { contactsStore } from 'src/store/mobx/ContactsStore'
import { favoritesStore } from 'src/store/mobx/FavoritesStore'
import './MainApp.scss'

export const MainApp = observer(() => {
  useEffect(() => {
  
    contactsStore.fetchContacts()

   
    const dispose = reaction(
      () => contactsStore.data.length,
      (length) => {
        if (length > 0) {
          favoritesStore.setAll([
            contactsStore.data[0].id,
            contactsStore.data[1].id,
            contactsStore.data[2].id,
            contactsStore.data[3].id,
          ])
        }
      }
    )

    return dispose
  }, [])

  return (
    <ThemeProvider
      breakpoints={['xxxl', 'xxl', 'xl', 'lg', 'md', 'sm', 'xs', 'xxs']}
      minBreakpoint="xxs"
    >
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<ContactListPage />} />
            <Route path="contact">
              <Route index element={<ContactListPage />} />
              <Route path=":contactId" element={<ContactPage />} />
            </Route>
            <Route path="groups">
              <Route index element={<GroupListPage />} />
              <Route path=":groupId" element={<GroupPage />} />
            </Route>
            <Route path="favorit" element={<FavoriteListPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
})