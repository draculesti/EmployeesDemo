export interface Employee{
    idEmployee: number;
    name: string;
    lastName: string;
    birthday: string;
    position?: string;
}

export interface Position{
  id: number;
  namePosition:string;
}

export const employeesInformation = [
     {
      idEmployee:1, 
      name: 'Andrea',
      lastName: 'Abreu',
      birthday: '01/08/1999',
      position: 'Abogado'
    },
    {
      idEmployee:2, 
      name: 'Liliana',
      lastName: 'Zurita',
      birthday: '13/05/1999',
      position:'Econosmista'
    }
]