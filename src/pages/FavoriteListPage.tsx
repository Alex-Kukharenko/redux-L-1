import { memo } from 'react'
import { Col, Row } from 'react-bootstrap'
import { ContactCard } from 'src/components/ContactCard'
import { useAppSelector } from 'src/store/hooks'

export const FavoriteListPage = memo(() => {
  const contacts = useAppSelector((state) =>
    state.contacts.data.filter(({ id }) => state.favorites.data.includes(id)),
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

