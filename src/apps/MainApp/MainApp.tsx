import { ThemeProvider } from 'react-bootstrap'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { DATA_CONTACT } from 'src/__data__'
import { Layout } from 'src/components/Layout'
import { ContactListPage, ContactPage, FavoriteListPage, GroupListPage, GroupPage } from 'src/pages'
import { useAppDispatch } from 'src/store/hooks'
import './MainApp.scss'
import { useEffect } from 'react'
import { favoritesSetAll } from 'src/store/favorites/favoritesSlice'
import { useGetContactsQuery } from 'src/store/api/apiSlice'

export const MainApp = () => {
  const dispatch = useAppDispatch()

  const { data: contacts = [] } = useGetContactsQuery()

  useEffect(() => {
    if (contacts.length > 0) {
      dispatch(
        favoritesSetAll([
          DATA_CONTACT[0].id,
          DATA_CONTACT[1].id,
          DATA_CONTACT[2].id,
          DATA_CONTACT[3].id,
        ]),
      )
    }
  }, [contacts, dispatch])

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
}
