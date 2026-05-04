import { useEffect, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { Col, Row } from 'react-bootstrap'
import { ContactCard } from 'src/components/ContactCard'
import { FilterForm } from 'src/components/FilterForm'
import type { FilterFormValues } from 'src/components/FilterForm'
import { Loader } from 'src/components/Loader'
import { contactsStore } from 'src/store/mobx/ContactsStore'
import { groupsStore } from 'src/store/mobx/GroupsStore'
import type { ContactDto } from 'src/types/dto/ContactDto'

export const ContactListPage = observer(() => {

  const [filtered, setFiltered] = useState<ContactDto[] | null>(null)

  useEffect(() => {
    if (contactsStore.data.length === 0) {
      contactsStore.fetchContacts()
    }
    if (groupsStore.data.length === 0) {
      groupsStore.fetchGroups()
    }
  }, [])

  const contacts = filtered ?? contactsStore.data

  const onSubmit = (fv: Partial<FilterFormValues>) => {
    let findContacts: ContactDto[] = contactsStore.data

    if (fv.name) {
      const fvName = fv.name.toLowerCase()
      findContacts = findContacts.filter(({ name }) =>
        name.toLowerCase().indexOf(fvName) > -1
      )
    }

    if (fv.groupId) {
      const groupContacts = groupsStore.data.find(({ id }) => id === fv.groupId)
      if (groupContacts) {
        findContacts = findContacts.filter(({ id }) =>
          groupContacts.contactIds.includes(id)
        )
      }
    }

    setFiltered(findContacts)
  }

  if (contactsStore.loading || groupsStore.loading) return <Loader />

  return (
    <Row xxl={1}>
      <Col className="mb-3">
        <FilterForm
          groupContactsList={groupsStore.data}
          initialValues={{}}
          onSubmit={onSubmit}
        />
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
    </Row>
  )
})