import { useReducer, useState } from 'react';
import { EmployeesPositionTable } from './ui/EmployeesPositionTable';
import { EmployeePositionForm } from './ui/EmployeePositionForm';
import { empPositionReduce, getEmployeePositionInitialState } from './actions/employeePositionReduce';


export const EmployeesPositionPage = () => {


  const [rowEdit, setRowEdit] = useState();
  const [state, dispatch] = useReducer(empPositionReduce, getEmployeePositionInitialState())
  

  
  return (
    <div className="mt-10 flex justify-center">
      <div className="w-full max-w-[90vw] grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-30">
        <EmployeesPositionTable empPosition={state.emPositionTable} dispatch={dispatch} setRowEdit={setRowEdit} />
        <EmployeePositionForm dispatch={dispatch} rowEdit={rowEdit} setRowEdit={setRowEdit}/>
      </div>
    </div>
  )
}
