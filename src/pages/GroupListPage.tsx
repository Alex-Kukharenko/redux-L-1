import { GroupContactsCard } from 'src/components/GroupContactsCard'
import { Col, Row } from 'react-bootstrap'
import { Loader } from 'src/components/Loader'
import { observer } from 'mobx-react-lite'
import { useEffect } from 'react'
import { groupsStore } from 'src/store/mobx/GroupsStore'

export const GroupListPage = observer(() => {
  useEffect(() => {
    groupsStore.fetchGroups()
  }, [])

  if (groupsStore.loading) return <Loader />
  return (
    <Row xxl={4}>
      {groupsStore.data.map((groupContacts) => (
        <Col key={groupContacts.id}>
          <GroupContactsCard groupContacts={groupContacts} withLink />
        </Col>
      ))}
    </Row>
  )
})
