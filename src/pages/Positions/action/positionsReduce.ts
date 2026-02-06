export interface Position{
    idPosition:number;
    namePosition:string;
}

interface PositionState{
    tablePosition: Position[];
}

const positionKey = 'positionData';

export type PositionAction =
  | { type: 'ADD_POSITION',  payload: Position }
  | { type: 'UPDATE_BUTTON', payload: Position }
  | { type: 'DELETE_BUTTON', payload: number }
  | { type: 'FILTER',        payload:string };

export const getPositionInitialState = (): PositionState=> {
  const localStorageState = localStorage.getItem(positionKey);

  if (!localStorageState) {
    return {
      tablePosition: [],
    }

  }

  const result = JSON.parse(localStorageState) as Position[];

  return {
    tablePosition: result,
  }

}

export const positionReduce = (state: PositionState, action: PositionAction ) => {
  switch (action.type) {
    case 'ADD_POSITION': {
      const newLength = state.tablePosition.length ? Math.max(...state.tablePosition.map( (pos) => pos.idPosition)) + 1 : 1;
      const newState = {
        tablePosition: [...state.tablePosition, {idPosition: newLength, namePosition: action.payload.namePosition}],
        totalPosition: newLength,
      };
      localStorage.setItem(positionKey, JSON.stringify(newState.tablePosition));
      return newState;
    }

    case 'DELETE_BUTTON':{
      const updateRow = state.tablePosition.filter((row)=> row.idPosition != action.payload);
      localStorage.setItem(positionKey, JSON.stringify(updateRow));

      return {
        ...state,
        tablePosition: updateRow,
      };
    }

    case 'UPDATE_BUTTON':{
      const updateRow = state.tablePosition.map( (row)=>{
        if(row.idPosition === action.payload.idPosition){ return{ ...row, namePosition: action.payload.namePosition  } }
        return row;
      });

      localStorage.setItem(positionKey, JSON.stringify(updateRow));
      return {
        ...state,
        tablePosition: updateRow
      };
    }

    case 'FILTER':{

      if(action.payload.length != 0){

        const result =  state.tablePosition.filter(employee =>
        JSON.stringify(Object.values(employee))
          .toLowerCase()
          .includes(action.payload.toLowerCase())

        ); 
        return {
          ...state,
          tablePosition: result
        }
      }
      return getPositionInitialState();
    }

    default :
      return state;
  }
} 


