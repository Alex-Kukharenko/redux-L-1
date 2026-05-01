import React, { memo } from 'react'
import { GroupContactsCard } from 'src/components/GroupContactsCard'
import { Col, Row } from 'react-bootstrap'
import { Loader } from 'src/components/Loader'
import { useGroups } from 'src/query/useGroups'

export const GroupListPage = memo(() => {
  const { data: groups = [], isLoading } = useGroups()

  if (isLoading) return <Loader />
  return (
    <Row xxl={4}>
      {groups.map((groupContacts) => (
        <Col key={groupContacts.id}>
          <GroupContactsCard groupContacts={groupContacts} withLink />
        </Col>
      ))}
    </Row>
  )
})
