import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CustomJumbotron } from './components/custom/CustomJumbotron';
import { EmployeesPage } from './pages/employees/EmployeesPage';
import { PositionsPage } from './pages/Positions/PositionsPage';
import { EmployeesPositionPage } from './pages/employeesPosition/EmployeesPositionPage';




export const EmployeeApp = () => {
  
  const [activeTab, setActiveTab] = useState<'employee'|'positions'|'empPosition'>('employee')


  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <CustomJumbotron
        title="Employees CRUD"
        description="Create, read, update and delete the list of employees"
      />
      <div className=" grid gap-6">
        <Tabs value={activeTab} className="mb-8 " >
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger  value="employee" onClick={() =>setActiveTab('employee')}>
              Employees 
            </TabsTrigger>
            <TabsTrigger  value="positions" className="text-center "onClick={() =>setActiveTab('positions')} >
              Position 
            </TabsTrigger>
            <TabsTrigger value="empPosition" onClick={() =>setActiveTab('empPosition')} >
              Employees position
            </TabsTrigger>
          </TabsList>
          <TabsContent value='employee'>
            <EmployeesPage/>
          </TabsContent>
          <TabsContent value='positions'>
            <PositionsPage/>
          </TabsContent>
          <TabsContent value='empPosition'>
            <EmployeesPositionPage/>
          </TabsContent>
        </Tabs>
      </div >

    </div>
  )
}
