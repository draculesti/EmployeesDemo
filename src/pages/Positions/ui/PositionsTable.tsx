import { CustomDropdownMenu } from '@/components/custom/CustomDropdownMenu'

import {Table, TableHeader, TableRow, TableHead, TableBody, TableCell, TableFooter } from '@/components/ui/table'
import { CustomSearcher } from '@/components/custom/CustomSearcher';
import type { Position, PositionAction } from '../action/positionsReduce';



interface Props {
  position:Position[];
  dispatch: React.Dispatch<PositionAction>;
  setRowEdit: any;
}




export const PositionsTable = ({position, dispatch, setRowEdit}: Props) => {
  
  
  return (
    <div>
      <CustomSearcher dispatch={dispatch}/>
      <Table>
        <TableHeader >
          <TableRow className="text-center">
            <TableHead className=" text-right">Id</TableHead>
            <TableHead className="text-center">Position</TableHead>
            <TableHead className="text-right"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {position.map((position) => (
            <TableRow key={`${position.idPosition}_${Date.now()}`}>
              <TableCell className="font-medium text-right">{position.idPosition}</TableCell>
              <TableCell>{position.namePosition}</TableCell>
              <TableCell className="text-right">
                <CustomDropdownMenu dispatch={dispatch} currentRow={position.idPosition} setRowEdit={setRowEdit} data={position}/>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={2}>Total</TableCell>
            <TableCell className="text-right">{position.length}</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  )
}
