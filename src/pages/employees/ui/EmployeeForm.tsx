import { useEffect, useState } from 'react';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import {  type Employee, type EmployeeAction} from '@/pages/employees/action/employeeReducer';

interface EmployeeFormProps {
  dispatch: React.Dispatch<EmployeeAction>;
  rowEdit?: Employee;
  setRowEdit: React.Dispatch<React.SetStateAction<undefined>>;
}

export const EmployeeForm = ({ dispatch, rowEdit,setRowEdit }: EmployeeFormProps) => {
  const [name, setName] = useState('');
  const [lastName, setLastname] = useState('');
  const [birthday, setBirthday] = useState('');
  const [idEmployee, setIdEmployee] = useState(0);

  const [updateName,  setUpdateName] = useState(rowEdit?.name ?? '');
  const [updateLastName, setUpdateLastname] = useState(rowEdit?.lastName ?? '');
  const [updateBirthday, setUpdateBirthday] = useState(rowEdit?.birthday ?? '');
  
  const updateActive = !!rowEdit; 

  useEffect(() => {
      setUpdateName(rowEdit?.name ?? '');
      setUpdateLastname(rowEdit?.lastName ?? '');
      setUpdateBirthday(rowEdit?.birthday ?? '');
    }, [rowEdit])

  const addEmployee = (e: React.FormEvent) => {
     e.preventDefault();
    const newId = idEmployee + 1;
    setIdEmployee(newId);
    const newEmployee: Employee = {
      idEmployee: newId,
      name,
      lastName,
      birthday
    }
    
    dispatch({ type: 'ADD_EMPLOYEE', payload: newEmployee})

    setName('')
    setLastname('')
    setBirthday('')
  }

  const updateEmployee = (e: React.FormEvent) =>{
      e.preventDefault();
      
        const updatedEmployee:Employee ={
          idEmployee: +rowEdit?.idEmployee!,
          name: updateName ??  '',
          lastName:rowEdit?.lastName ?? '',
          birthday:rowEdit?.birthday ?? '' 
        }
        dispatch({type:'UPDATE_BUTTON', payload: updatedEmployee })
      setUpdateName('');
      setUpdateLastname('');
      setUpdateBirthday('');
      setRowEdit(undefined);
    }

  return (
    <>
      <form onSubmit={updateActive? updateEmployee :addEmployee}>
        {
          updateActive ? <h1>Update register </h1>:
                         <h1>Add register </h1>
        }
        <Input className='mt-4 mb-4' 
          value={updateActive? updateName: name} 
          type='text' placeholder='Enter your Name' 
          onChange={updateActive? (e) => setUpdateName(e.target.value): (e) => setName(e.target.value)} 
          required
          pattern="[A-Za-z ]+" 
        />
        <Input className='mt-4 mb-4' 
          value={updateActive? updateLastName: lastName} 
          type='text' placeholder='Enter your Last name' 
          onChange={updateActive? (e)  => setUpdateLastname(e.target.value) :(e)  => setLastname(e.target.value)} 
          required
          pattern="[A-Za-z ]+"
        />
        
        <Input className='mt-4 mb-6' 
          value={updateActive? updateBirthday: birthday} 
          type='date' placeholder='Enter your Birthday' 
          onChange={updateActive? (e)  => setUpdateBirthday(e.target.value) :(e)  => setBirthday(e.target.value)} 
          required
          pattern="\d{2}/\d{2}/\d{4}"
        />

        <div className="flex justify-end">
          <Button type="submit">Submit</Button>
        </div>
      </form>
    </>
  )
}
