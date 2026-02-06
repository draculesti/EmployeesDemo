import { useReducer, useState } from 'react';
import { EmployeeForm } from './ui/EmployeeForm';
import { EmployeesTable } from './ui/EmployeesTable';
import { employeReduce, getEmployeeInitialState } from './action/employeeReducer';

export const EmployeesPage = () => {
  const [rowEdit, setRowEdit] = useState();
  const [state, dispatch ] = useReducer(employeReduce, getEmployeeInitialState() )


  return (
    <div className="mt-10 flex justify-center">
      <div className=" w-full max-w-[90vw] grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-30">
        <EmployeesTable employees={state.tableEmployees} dispatch={dispatch} setRowEdit={setRowEdit} />
        <EmployeeForm  dispatch={dispatch} rowEdit={rowEdit} setRowEdit={setRowEdit}/>
      </div>
    </div>
  )
}
