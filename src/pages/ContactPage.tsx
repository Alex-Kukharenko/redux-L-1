import type { FC } from 'react'

import { Col, Row } from 'react-bootstrap'
import { useParams } from 'react-router-dom'
import { ContactCard } from 'src/components/ContactCard'
import { Empty } from 'src/components/Empty'
import { Loader } from 'src/components/Loader'
import { useAppSelector } from 'src/store/hooks'

export const ContactPage: FC = () => {
  const { contactId } = useParams<{ contactId: string }>()
  const contact = useAppSelector((state) => state.contacts.data.find(({ id }) => id === contactId))
 const loading = useAppSelector(state => state.contacts.loading);
   if (loading) return <Loader />;
  return (
    <Row xxl={3}>
      <Col className={'mx-auto'}>{contact ? <ContactCard contact={contact} /> : <Empty />}</Col>
    </Row>
  )
}

