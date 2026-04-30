import React, { memo } from 'react'
import { useAppSelector } from 'src/store/hooks'
import { GroupContactsCard } from 'src/components/GroupContactsCard'
import { Col, Row } from 'react-bootstrap'
import { Loader } from 'src/components/Loader'

export const GroupListPage = memo(() => {
  const groups = useAppSelector((state) => state.groups.data)
 const loading = useAppSelector(state => state.groups.loading);

  if (loading) return <Loader />;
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

