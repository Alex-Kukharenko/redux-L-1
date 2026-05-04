import { observer } from 'mobx-react-lite'
import { memo, useEffect, useMemo } from 'react'
import { Col, Row } from 'react-bootstrap'
import { useParams } from 'react-router-dom'
import { ContactCard } from 'src/components/ContactCard'
import { Empty } from 'src/components/Empty'
import { GroupContactsCard } from 'src/components/GroupContactsCard'
import { Loader } from 'src/components/Loader'
import { contactsStore } from 'src/store/mobx/ContactsStore'
import { groupsStore } from 'src/store/mobx/GroupsStore'


export const GroupPage = observer(() => {
  const { groupId } = useParams()

    useEffect(() => {
       if (contactsStore.data.length === 0) {
      contactsStore.fetchContacts()
    }
    if (groupsStore.data.length === 0) {
      groupsStore.fetchGroups()
    }
  }, [])

  const groupsContacts = groupsStore.data.find(({ id }) => id === groupId)

  const contacts = useMemo(
    () =>
      groupsContacts ? contactsStore.data.filter(({ id }) => groupsContacts.contactIds.includes(id)) : [],
    [contactsStore.data, groupsContacts],
  )
   if (contactsStore.loading || groupsStore.loading) return <Loader />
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
