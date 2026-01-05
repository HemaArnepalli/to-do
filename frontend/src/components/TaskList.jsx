
import React, { useContext ,useState} from 'react';
import { loginContextObj } from '../../contexts/LoginContext';
import axios from 'axios'
import {Modal} from 'react-bootstrap'
import {useForm} from 'react-hook-form'
import { MdModeEdit } from "react-icons/md";
function TaskList() {
  const { currentUser,setCurrentUser } = useContext(loginContextObj);
  const {register,handleSubmit,setValue}=useForm();
  //modal state
  const [modalState,setModalState]=useState(false)

  const[taskBeingEdited,setTaskBeingEdited]=useState(null)
  const openModal = (taskObj) => {
  setTaskBeingEdited(taskObj);  // set first
  setModalState(true);

  // then use taskObj instead of taskBeingEdited
  setValue("taskName", taskObj.taskName);
  setValue("description", taskObj.description);
};

  const closeModal=()=>{
   setModalState(false)
  }
 const saveModifiedTask = async (modifiedTaskObj) => {
    let res = await axios.put(
      `http://localhost:8000/user-api/edit-todo/userid/${currentUser._id}/taskid/${taskBeingEdited._id}`,
      modifiedTaskObj,
      {
        withCredentials: true,
      }
    );

    console.log("res is ", res);

    if (res.status === 200) {
      setCurrentUser(res.data.payload);
      //close modal
      closeModal();
    }
  };

  
 const setTaskCompleted = async (taskid) => {
  try {
    // Corrected the template literal syntax and axios parameters
    let res = await axios.put(
      `http://localhost:8000/user-api/edit-status/userid/${currentUser._id}/taskid/${taskid}`,
      null, // No body is sent
      { withCredentials: true }
    );

    console.log(res);

    if (res.status === 200) {
      // Update the current user state with the payload from response
      setCurrentUser(res.data.payload);
    }
  } catch (err) {
    console.error("Error updating task status:", err.response?.data || err.message);
  }
};


const deleteTask= async (taskid)=>{
  let res = await axios.put(
      `http://localhost:8000/user-api/delete-todo/userid/${currentUser._id}/taskid/${taskid}`,
      null, // No body is sent
      { withCredentials: true }
    );
    if(res.status===200){
      setCurrentUser(res.data.payload)
    }
}
  // Show a message if user is not logged in yet
  if (!currentUser) {
    return <p className="text-center mt-4">No user logged in or loading tasks...</p>;
  }

  // Show a message if there are no tasks
  if (!currentUser.todos || currentUser.todos.length === 0) {
    return <p className="text-center mt-4">No tasks available.</p>;
  }

  return (
    <div className="mt-4">
  <h1>List of tasks</h1>
  {currentUser.todos.map((todoObj) => (
    <div key={todoObj._id} className="mb-3 p-2 border rounded">
      <div className='text-start'>
      <button className="btn btn-primary" onClick={()=>openModal(todoObj)}><MdModeEdit /></button>
      </div>
      <div className='text-end mb-2'>
       <button className="btn-close" onClick={()=>deleteTask(todoObj._id)}></button>
       </div>
      <div className="text-end">
        <p className="bg-warning border-0 rounded d-inline px-2">{todoObj.status}</p>
      </div>
      <h2>{todoObj.taskName}</h2>
      <small>{todoObj.description}</small>
      {(todoObj.status=='pending')?
      ( <div className="text-center mt-2">
        <button className="btn btn-success" onClick={()=>setTaskCompleted(todoObj._id)}>Mark as Completed</button>
      </div>):
      (null)
     }
    </div>
  ))}

   <Modal show={modalState} onHide={closeModal}>
        <Modal.Header closeButton>
          <Modal.Title>Edit task</Modal.Title>
        </Modal.Header>
        <Modal.Body>
           <form onSubmit={handleSubmit(saveModifiedTask)}>
            <input type="text" {...register("taskName")}  className="form-control mb-3" />
            <input type="text" {...register("description")}  className="form-control mb-3"  />
            <button className="btn btn-success" type='submit'>save</button>
            
           </form>
        </Modal.Body>
      </Modal>
</div>

  );
}

export default TaskList;


// {currentUser.todos.map((todoObj) => (
//   <div 
//     key={todoObj._id} 
//     className="mb-3 p-2 border rounded"
//     style={{ backgroundColor: todoObj.status === "completed" ? "#d4edda" : "white" }}
//   >
//     <div className='text-end mb-2'>
//       <button className="btn-close" onClick={() => deleteTask(todoObj._id)}></button>
//     </div>

//     <div className="text-end">
//       <p className={`border-0 rounded d-inline px-2 ${todoObj.status === 'completed' ? 'bg-success text-white' : 'bg-warning'}`}>
//         {todoObj.status}
//       </p>
//     </div>

//     <h2>{todoObj.taskName}</h2>
//     <small>{todoObj.description}</small>

//     {todoObj.status === 'pending' && (
//       <div className="text-center mt-2">
//         <button className="btn btn-success" onClick={() => setTaskCompleted(todoObj._id)}>
//           Mark as Completed
//         </button>
//       </div>
//     )}
//   </div>
// ))}
