import type { Employee, EmployeeAction } from '@/pages/employees/action/employeeReducer';
import { Table, TableBody,  TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { CustomDropdownMenu } from '@/components/custom/CustomDropdownMenu';
import { CustomSearcher } from '@/components/custom/CustomSearcher';

interface Props {
  employees: Employee[];
  dispatch: React.Dispatch<EmployeeAction>;
  setRowEdit: any;
}

export const EmployeesTable = ({ employees, dispatch,setRowEdit }: Props) => {

  
  
  return (
    <div>
      <CustomSearcher dispatch={dispatch} />
      <Table>
        
        <TableHeader >
          <TableRow className="text-center">
            <TableHead className=" text-right">Id</TableHead>
            <TableHead className="text-center">Name</TableHead>
            <TableHead className="text-center">Last name</TableHead>
            <TableHead className="text-center">Birthday</TableHead>
            <TableHead className="text-right"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {employees.map((employee) => (
            <TableRow key={`${employee.idEmployee}_${Date.now()}`}>
              <TableCell className="font-medium text-right">{employee.idEmployee}</TableCell>
              <TableCell>{employee.name}</TableCell>
              <TableCell>{employee.lastName}</TableCell>
              <TableCell>{employee.birthday}</TableCell>
              <TableCell className="text-right">
                <CustomDropdownMenu dispatch={dispatch} currentRow={employee.idEmployee} setRowEdit={setRowEdit} data={employee} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={4} >Total</TableCell>
            <TableCell className="text-right">{employees.length}</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  )
}








