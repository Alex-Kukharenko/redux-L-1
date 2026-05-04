import { observer } from 'mobx-react-lite'
import { useEffect, useMemo } from 'react'
import { Col, Row } from 'react-bootstrap'
import { ContactCard } from 'src/components/ContactCard'
import { Loader } from 'src/components/Loader'
import { contactsStore } from 'src/store/mobx/ContactsStore'
import { favoritesStore } from 'src/store/mobx/FavoritesStore'

export const FavoriteListPage = observer(() => {
 
  useEffect(()=>{
    if (contactsStore.data.length === 0) {
      contactsStore.fetchContacts()
    }
  }, [])
 

  const contacts = useMemo(
    () => contactsStore.data.filter(({ id }) => favoritesStore.data.includes(id)),
    [contactsStore.data, favoritesStore.data],
  )

  if (contactsStore.loading) return <Loader />
  return (
    <Row xxl={4} className="g-4">
      {contacts.map((contact) => (
        <Col key={contact.id}>
          <ContactCard contact={contact} withLink />
        </Col>
      ))}
    </Row>
  )
})
