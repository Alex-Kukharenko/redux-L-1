import type { FC } from 'react'
import { Col, Row } from 'react-bootstrap'
import { useParams } from 'react-router-dom'
import { ContactCard } from 'src/components/ContactCard'
import { Empty } from 'src/components/Empty'
import { Loader } from 'src/components/Loader'
import { useContacts } from 'src/query/useContacts'

export const ContactPage: FC = () => {
  const { contactId } = useParams<{ contactId: string }>()
  const { data: allContacts = [], isLoading } = useContacts()
  const contact = allContacts.find(({ id }) => id === contactId)

  if (isLoading) return <Loader />
  return (
    <Row xxl={3}>
      <Col className={'mx-auto'}>{contact ? <ContactCard contact={contact} /> : <Empty />}</Col>
    </Row>
  )
}
