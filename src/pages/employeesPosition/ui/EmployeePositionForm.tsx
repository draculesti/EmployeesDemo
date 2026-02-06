import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useEffect, useState } from 'react';
import type { EmpPositionAction } from '../actions/employeePositionReduce';

interface Props {
  dispatch: React.Dispatch<EmpPositionAction>,
  rowEdit?: any;
  setRowEdit: React.Dispatch<React.SetStateAction<undefined>>
}


export const EmployeePositionForm = ({ dispatch, rowEdit, setRowEdit }: Props) => {
  const updateActive = !!rowEdit;

  const [employee, setEmployee] = useState<string | undefined>('');
  const [position, setPosition] = useState<string | undefined>('');
  const [idEmpPosition, setIdEmpPosition] = useState(0);


  const [updateemployee, setUpdateemployee] = useState(rowEdit?.employee.idEmployee ?? '');
  const [updateposition, setUpdatePosition] = useState(rowEdit?.position.idPosition ?? '');



  useEffect(() => {
    setUpdateemployee(rowEdit?.employee.idEmployee ?? '');
    setUpdatePosition(rowEdit?.position.idPosition ?? '');

  }, [rowEdit])

  let employees = [],
    positions = [];

  const getEmployeesData = localStorage.getItem('EmployeeData');
  const getPositionData = localStorage.getItem('positionData');

  if (getEmployeesData) {
    employees = JSON.parse(getEmployeesData);
  }
  if (getPositionData) {
    positions = JSON.parse(getPositionData);
  }

  
  
  
  const addEmployeePosition = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedEmployee = employees.find((emp: any) => String(emp.idEmployee) === employee);
    const selectedPosition = positions.find((pos: any) => String(pos.idPosition) === position);
    const newId = idEmpPosition + 1;
    setIdEmpPosition(newId);
    const newEmpPosition = {
      idEmpPosition: newId,
      employee: selectedEmployee,
      position: selectedPosition
    }


    dispatch({ type: 'ADD_EMPPOSITION', payload: newEmpPosition })
    setEmployee('');
    setPosition('');

  }

  const updateEmPosition = (e: React.FormEvent) => {
    e.preventDefault();

    const selectedEmployee = employees.find((emp: any) => String(emp.idEmployee) === updateemployee);
    const selectedPosition = positions.find((pos: any) => String(pos.idPosition) === updateposition);

    const updatedPosition = {
      idEmpPosition: +rowEdit?.idEmpPosition!,
      employee: selectedEmployee,
      position: selectedPosition
    }
    dispatch({ type: 'UPDATE_BUTTON', payload: updatedPosition })
    setUpdateemployee('');
    setUpdatePosition('');
    setRowEdit(undefined);
  }

  console.log({ employee, position, updateemployee, updateposition })


  return (
    <>
      <form onSubmit={updateActive ? updateEmPosition : addEmployeePosition}>
        {
          updateActive ? <h1>Update register </h1> :
            <h1>Add register </h1>
        }
        <Field className='mt-4 mb-4 '>
          <Select value={updateActive ? updateemployee : employee} onValueChange={updateActive ? setUpdateemployee : setEmployee} >
            <SelectTrigger>
              <SelectValue placeholder="Choose an employee" />
            </SelectTrigger>
            <SelectContent>
              {employees?.length > 0 ? employees.map((e: any) => (
                <SelectItem key={`${e.idEmployee}`} value={String(e.idEmployee)}>
                  {e.name}
                </SelectItem>
              ))
                : <SelectItem value="1"> </SelectItem>
              }
            </SelectContent>
          </Select>
        </Field>

        <Field className='mt-4 mb-6 '>
          <Select value={updateActive ? updateposition : position} onValueChange={updateActive ? setUpdatePosition : setPosition}>
            <SelectTrigger >
              <SelectValue placeholder="Choose Position" />
            </SelectTrigger>
            <SelectContent>
              {positions?.length > 0 ?
                positions.map((p: any,) => (
                  <SelectItem key={`${p.idPosition}`} value={String(p.idPosition)}>
                    {p.namePosition}
                  </SelectItem>
                )) :
                <SelectItem value="1">  </SelectItem>
              }
            </SelectContent>
          </Select>
        </Field>

        <div className="flex justify-end">
          <Button type="submit" disabled={updateActive ? (!updateposition || !updateemployee) : (!employee || !position)}>Submit</Button>
        </div>

      </form>
    </>
  )
}


