import { memo, useMemo } from 'react'
import { Col, Row } from 'react-bootstrap'
import { useParams } from 'react-router-dom'
import { ContactCard } from 'src/components/ContactCard'
import { Empty } from 'src/components/Empty'
import { GroupContactsCard } from 'src/components/GroupContactsCard'
import { Loader } from 'src/components/Loader'
import { useContacts } from 'src/query/useContacts'
import { useGroups } from 'src/query/useGroups'
import { useAppSelector } from 'src/store/hooks'

export const GroupPage = memo(() => {
  const { groupId } = useParams()

  const { data: allContacts = [], isLoading: contactsLoading } = useContacts()
  const { data: groups = [], isLoading: groupsLoading } = useGroups()

  const groupsContacts = groups.find(({ id }) => id === groupId)

  const contacts = useMemo(
    () =>
      groupsContacts ? allContacts.filter(({ id }) => groupsContacts.contactIds.includes(id)) : [],
    [allContacts, groupsContacts],
  )
  if (contactsLoading || groupsLoading) return <Loader />
  return (
    <Row className="g-4">
      {groupsContacts ? (
        <>
          <Col xxl={12}>
            <Row xxl={3}>
              <Col className="mx-auto">
                <GroupContactsCard groupContacts={groupsContacts} />
              </Col>
            </Row>
          </Col>
          <Col>
            <Row xxl={4} className="g-4">
              {contacts.map((contact) => (
                <Col key={contact.id}>
                  <ContactCard contact={contact} withLink />
                </Col>
              ))}
            </Row>
          </Col>
        </>
      ) : (
        <Empty />
      )}
    </Row>
  )
})
