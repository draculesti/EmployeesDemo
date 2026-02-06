import { MoreHorizontalIcon } from 'lucide-react'
import { Button } from '../ui/button'
import type { EmployeeAction } from '@/pages/employees/action/employeeReducer'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,DropdownMenuSeparator } from '../ui/dropdown-menu';
import type { PositionAction } from '@/pages/Positions/action/positionsReduce';
import type { EmpPositionAction } from '@/pages/employeesPosition/actions/employeePositionReduce';




interface Props {
  dispatch: React.Dispatch< EmployeeAction> | React.Dispatch< PositionAction> | React.Dispatch< EmpPositionAction>;
  currentRow:number ;
  setRowEdit:any;
  data?: {};
}




export const CustomDropdownMenu = ({dispatch, currentRow, setRowEdit, data}:Props) => {
   const deleteRow = () =>{
    dispatch({type:'DELETE_BUTTON', payload: currentRow})
    // dispatch(deleteAction(currentRow))
   }
   const getDataRow = () =>{
      setRowEdit(data);
   } 

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="size-8">
            <MoreHorizontalIcon />
            <span className="sr-only">Open menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" >
          <DropdownMenuItem onClick={getDataRow}>Edit</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onClick={deleteRow} >
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  )
}
