import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useEffect, useState } from "react"
import type { Position, PositionAction } from "../action/positionsReduce";

interface Props{
  dispatch: React.Dispatch<PositionAction>;
  rowEdit?: Position;
  setRowEdit: React.Dispatch<React.SetStateAction<undefined>>
}

export const PositionForm = ({dispatch, rowEdit, setRowEdit}: Props) => {
  const [namePosition, setNamePosition] = useState('');
  const [idPosition, setIdPosition] = useState(0);
  const [updateName,  setUpdateName] = useState(rowEdit?.namePosition ?? '');
  
  let updateActive = !!rowEdit; 

  useEffect(() => {
    setUpdateName(rowEdit?.namePosition ?? '')
  }, [rowEdit])
  

  const addPosition = (e: React.FormEvent) =>{
    e.preventDefault();
    const newId = idPosition + 1;
    setIdPosition(newId);
    const newPosition: Position = {
      idPosition: newId,
      namePosition
    }
    dispatch({type:'ADD_POSITION', payload:newPosition});
    setNamePosition('');
  }

  const updatePosition = (e: React.FormEvent) =>{
    e.preventDefault();
    
      const updatedPosition:Position ={
        idPosition: +rowEdit?.idPosition!,
        namePosition: updateName ??  '' 
      }
    dispatch({type:'UPDATE_BUTTON', payload: updatedPosition })
    setUpdateName('')
    setRowEdit(undefined);
  }

  

  return (
    <>
    <form onSubmit={ updateActive? updatePosition: addPosition} >
        {
          updateActive ? <h1>Update register </h1>:
                         <h1>Add register </h1>
        }
        <Input className='mt-4 mb-4 ' type='text' 
         value={updateActive? updateName : namePosition} 
          placeholder='Enter Position' 
          onChange={updateActive? (e) => setUpdateName(e.target.value) : (e) => setNamePosition(e.target.value)} 
          required
          pattern="[A-Za-z ]+"
        />
        <div className="flex justify-end">
          <Button type="submit">Submit</Button>
        </div>
    </form>
    </>
  )
}
