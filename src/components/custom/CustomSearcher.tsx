import { Search } from 'lucide-react';
import { Input } from '../ui/input';
import type { EmployeeAction } from '@/pages/employees/action/employeeReducer';
import type { PositionAction } from '@/pages/Positions/action/positionsReduce';
import type { EmpPositionAction } from '@/pages/employeesPosition/actions/employeePositionReduce';
import { useState } from 'react';

interface Props{
    dispatch: React.Dispatch< EmployeeAction> | React.Dispatch< PositionAction> | React.Dispatch< EmpPositionAction>;
  
}

export const CustomSearcher = ({dispatch}:Props) => {
  const [inputValue, setInputValue] = useState('');

  const handlerFilter =(value:string) =>{
    dispatch({type:'FILTER', payload: value})
    setInputValue(value)
  }


  return (
    <div className="relative flex-1 mb-5">
      <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
      <Input 
        placeholder="Search employee, position, birthday..." 
        className="pl-12 h-12 text-lg bg-white" 
        value={inputValue}
        onChange={(e)=> handlerFilter(e.target.value)}
      />
    </div>
  )
}
