export interface Employee {
  idEmployee: number;
  name: string;
  lastName: string;
  birthday: string;
}

interface EmployeesState {
  tableEmployees: Employee[];
}

const positionKey = 'EmployeeData';

export type EmployeeAction =
    { type: 'ADD_EMPLOYEE',  payload: Employee }
  | { type: 'UPDATE_BUTTON', payload: Employee }
  | { type: 'DELETE_BUTTON', payload: number }
  | { type: 'FILTER',        payload:string };




export const getEmployeeInitialState = (): EmployeesState => {
  const localStorageState = localStorage.getItem(positionKey);

  if (!localStorageState) {
    return {
      tableEmployees: [],
    }

  }

  const result = JSON.parse(localStorageState) as Employee[];

  return {
    tableEmployees: result,
  }

}


export const employeReduce = (state: EmployeesState, action: EmployeeAction) => {
  switch (action.type) {
    case 'ADD_EMPLOYEE': {
      const newLength = state.tableEmployees.length ? Math.max(...state.tableEmployees.map( (emp) => emp.idEmployee)) + 1 : 1;
      const newState = {
        tableEmployees: [...state.tableEmployees, 
        { idEmployee:newLength,
          name:action.payload.name,
          lastName:action.payload.lastName,
          birthday:action.payload.birthday,
      }],
  
      };
      localStorage.setItem(positionKey, JSON.stringify(newState.tableEmployees));
      return newState;
    }

    case 'DELETE_BUTTON':{
      const updateRow = state.tableEmployees.filter((row)=> row.idEmployee != action.payload);
      localStorage.setItem(positionKey, JSON.stringify(updateRow));

      return {
        ...state,
        tableEmployees: updateRow,
      }
    }

    case 'UPDATE_BUTTON':{

      const updateRow = state.tableEmployees.map( (row)=>{
        if(row.idEmployee === action.payload.idEmployee){ 
          return{ ...row, 
          name: action.payload.name,
          lastName:action.payload.lastName,
          birthday:action.payload.birthday,
        } }
        return row;
      });

      localStorage.setItem(positionKey, JSON.stringify(updateRow));
      return {
        ...state,
        tableEmployees: updateRow
      };
    }

    case 'FILTER':{
    
      if(action.payload.length != 0){
        const result =  state.tableEmployees.filter(employee =>
        JSON.stringify(Object.values(employee))
          .toLowerCase()
          .includes(action.payload.toLowerCase())
        ); 
        return {
          ...state,
          tableEmployees: result
        }
      }
      return getEmployeeInitialState()
    }



    default :
      return state;
  }
} 