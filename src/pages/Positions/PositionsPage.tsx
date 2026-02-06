import { useReducer, useState } from 'react';
import { getPositionInitialState, positionReduce,} from './action/positionsReduce';
import { PositionForm } from './ui/PositionForm';
import { PositionsTable } from './ui/PositionsTable';



export const PositionsPage = () => {

    const [rowEdit, setRowEdit] = useState();
    
    const [state, dispatch ] = useReducer(positionReduce, getPositionInitialState() )
     
    return (
        <div className="mt-10 flex justify-center">
            <div className="w-full max-w-[90vw] grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-30">
                <PositionsTable position={state.tablePosition} dispatch={dispatch} setRowEdit={setRowEdit}/>
                <PositionForm  dispatch={dispatch} rowEdit={rowEdit} setRowEdit={setRowEdit} />
            </div>
        </div>
    )
}
