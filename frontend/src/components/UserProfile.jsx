import React from 'react'
import CreateTask from './CreateTask'
import TasksList from './TaskList'
function UserProfile() {
  return (
    <div>
      <div className="row">
        <div className="col-sm-6">
           <CreateTask/>
        </div>
        <div className="col-sm-6">
          <TasksList/>
        </div>
      </div>
    </div>
  )
}

export default UserProfile
