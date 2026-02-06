import type { Employee } from "@/pages/employees/action/employeeReducer";
import type { Position } from "@/pages/Positions/action/positionsReduce";

export interface EmpPosition{
    idEmpPosition:number;
    employee: Employee;
    position: Position;
}

interface EmpPositionState {
    emPositionTable: EmpPosition[];
}

const emPositionKey ='employeePositionsData';

export type EmpPositionAction =
  | { type: 'ADD_EMPPOSITION', payload: EmpPosition }
  | { type: 'UPDATE_BUTTON', payload: EmpPosition }
  | { type: 'DELETE_BUTTON', payload: number }
  | { type: 'FILTER',        payload:string };


export const getEmployeePositionInitialState = (): EmpPositionState =>{
    const localStorageState = localStorage.getItem(emPositionKey);
    if(!localStorageState){
        return{
            emPositionTable: []
        }
    }

    const result = JSON.parse(localStorageState) as EmpPosition[];

    return {
        emPositionTable: result
    }
}

export const empPositionReduce = (state:EmpPositionState, action:EmpPositionAction ) =>{
    switch (action.type) {
    case 'ADD_EMPPOSITION': {
       const newLength = state.emPositionTable.length ? Math.max(...state.emPositionTable.map( (emP) => emP.idEmpPosition)) + 1 : 1;
      const newState = {
        emPositionTable: [
          ...state.emPositionTable, 
          {idEmpPosition: newLength,
          employee:action.payload.employee,
          position:action.payload.position,
        }]
      };
      localStorage.setItem(emPositionKey, JSON.stringify(newState.emPositionTable));
      return newState;
    }

    case 'DELETE_BUTTON':{
       const updateRow = state.emPositionTable.filter((row)=> row.idEmpPosition != action.payload);
      localStorage.setItem(emPositionKey, JSON.stringify(updateRow));

      return {
        ...state,
        emPositionTable: updateRow,
      };
    }

    case 'UPDATE_BUTTON':{
      const updateRow = state.emPositionTable.map( (row)=>{
        if(row.idEmpPosition  === action.payload.idEmpPosition ){ 
          return{ ...row, 
            idEmpPosition: action.payload.idEmpPosition,
            employee :action.payload.employee,
            position :action.payload.position,  
          } 
        }
        return row;
      });

      localStorage.setItem(emPositionKey, JSON.stringify(updateRow));
      return {
        ...state,
        emPositionTable: updateRow
      };
    }
    case 'FILTER':{
     
      if(action.payload.length != 0){
        const result =  state.emPositionTable.filter(employee =>
        JSON.stringify(Object.values(employee))
          .toLowerCase()
          .includes(action.payload.toLowerCase())
        ); 
        return {
          ...state,
          emPositionTable: result
        }
      }

      return getEmployeePositionInitialState()
    }

    default :
      return state;
  }
}