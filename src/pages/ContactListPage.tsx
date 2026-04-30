import { memo, useState, useEffect } from 'react'
import { Col, Row } from 'react-bootstrap'
import { ContactCard } from 'src/components/ContactCard'
import { FilterForm, FilterFormValues } from 'src/components/FilterForm'
import { ContactDto } from 'src/types/dto/ContactDto'
import { useAppSelector } from 'src/store/hooks'
import { Loader } from 'src/components/Loader'

export const ContactListPage = memo(() => {
  const allContacts = useAppSelector((state) => state.contacts.data)
  const groups = useAppSelector((state) => state.groups.data)
  const loading = useAppSelector(state => 
    state.contacts.loading || state.groups.loading
  );

  const [contacts, setContacts] = useState<ContactDto[]>(allContacts)
  // когда данные загрузились — обновляем локальный стейт
  useEffect(() => {
    setContacts(allContacts);
  }, [allContacts]);


  const onSubmit = (fv: Partial<FilterFormValues>) => {
    let findContacts: ContactDto[] = allContacts

    if (fv.name) {
      const fvName = fv.name.toLowerCase()
      findContacts = findContacts.filter(({ name }) => name.toLowerCase().indexOf(fvName) > -1)
    }

    if (fv.groupId) {
      const groupContacts = groups.find(({ id }) => id === fv.groupId)

      if (groupContacts) {
        findContacts = findContacts.filter(({ id }) => groupContacts.contactIds.includes(id))
      }
    }

    setContacts(findContacts)
  }
 if (loading) return <Loader />;
  return (
    <Row xxl={1}>
      <Col className="mb-3">
        <FilterForm groupContactsList={groups} initialValues={{}} onSubmit={onSubmit} />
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

