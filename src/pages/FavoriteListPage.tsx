import { memo, useMemo } from 'react'
import { Col, Row } from 'react-bootstrap'
import { ContactCard } from 'src/components/ContactCard'
import { useAppSelector } from 'src/store/hooks'

export const FavoriteListPage = memo(() => {
  const allContacts = useAppSelector((state) => state.contacts.data)
  const favoriteIds = useAppSelector((state) => state.favorites.data)

  const contacts = useMemo(
    () => allContacts.filter(({ id }) => favoriteIds.includes(id)),
    [allContacts, favoriteIds],
  )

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

