import { useEffect, type FC } from 'react'
import { Col, Row } from 'react-bootstrap'
import { useParams } from 'react-router-dom'
import { ContactCard } from 'src/components/ContactCard'
import { Empty } from 'src/components/Empty'
import { Loader } from 'src/components/Loader'
import { observer } from 'mobx-react-lite'
import { contactsStore } from 'src/store/mobx/ContactsStore'


export const ContactPage: FC = observer (() => {

  const { contactId } = useParams<{ contactId: string }>()
  useEffect(() => {
    if(contactsStore.data.length === 0) {
      contactsStore.fetchContacts()
    }
  }, [])

  const contact = contactsStore.data.find(({ id }) => id === contactId)

  if (contactsStore.loading) return <Loader />
  return (
    <Row xxl={3}>
      <Col className={'mx-auto'}>{contact ? <ContactCard contact={contact} /> : <Empty />}</Col>
    </Row>
  )
})
