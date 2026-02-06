import { CustomDropdownMenu } from "@/components/custom/CustomDropdownMenu"
import { CustomSearcher } from "@/components/custom/CustomSearcher"
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell, TableFooter } from "@/components/ui/table"
import type { EmpPosition, EmpPositionAction } from "../actions/employeePositionReduce"

interface Props {
  empPosition: EmpPosition[];
  dispatch: React.Dispatch<EmpPositionAction>;
  setRowEdit: any;
}

export const EmployeesPositionTable = ({ empPosition, dispatch, setRowEdit}: Props) => {
  return (

    <div>
      <CustomSearcher dispatch={dispatch}/>
      <Table>
       
        <TableHeader >
          <TableRow className="text-center">
            <TableHead className=" text-right">Id</TableHead>
            <TableHead className="text-center">Position</TableHead>
            <TableHead className="text-center">Employee Information</TableHead>
            <TableHead className="text-right"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {empPosition.map((employee) => (
            <TableRow key={`${employee.idEmpPosition}_${Date.now()}`}>
              <TableCell className="font-medium text-right">{employee.idEmpPosition}</TableCell>
              <TableCell>{JSON.stringify(employee.employee)}</TableCell>
              <TableCell>{JSON.stringify(employee.position)}</TableCell>
              <TableCell className="text-right">
                <CustomDropdownMenu dispatch={dispatch} currentRow={employee.idEmpPosition} setRowEdit={setRowEdit} data={employee}/>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={3}>Total</TableCell>
            <TableCell className="text-right">{empPosition.length}</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>

  )
}
