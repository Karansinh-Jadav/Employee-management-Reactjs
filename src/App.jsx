import React, { useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { getLocalStorage, setLocalStorage } from './utils/localStorage'
import { useContext } from 'react'
import {AuthContext} from './context/AuthProvider'

const App = () => {

  const [user, setUser] = useState(null);
  const {userData,setuserData} = useContext(AuthContext);
  const [loggedInUSerData, setLoggedInUSerData] = useState(null);
  
  useEffect(()=>{
      const loggedInUser = localStorage.getItem('loggedInUser'); 

      if(loggedInUser) {
        const userData = JSON.parse(loggedInUser);
        setUser(userData.role);
        setLoggedInUSerData(userData.data);
      }
    
  },[])



  const handleLogin =(email,password)=>{
    if (
    userData &&
    userData.admin[0].email === email &&
    userData.admin[0].password === password
  ) {
    setUser('admin');
    setLoggedInUSerData(userData.admin[0]);
    localStorage.setItem(
      'loggedInUser',
      JSON.stringify({
        role: 'admin',
        data: userData.admin[0]
      })
    );
  }  else if(userData) {
      const employee = userData.employees.find((emp) => emp.email == email && emp.password == password);
      if(employee) {
        setUser('employee');
        setLoggedInUSerData(employee);
        localStorage.setItem('loggedInUser', JSON.stringify({role: 'employee', data: employee}));
      }
    } else {
      alert('Invalid credentials');
    }
  }

  

  return (
   <>
   {!user ? <Login handleLogin={handleLogin}/>: ''}
   {user=='admin' ? <AdminDashboard changeUser={setUser} data={loggedInUSerData}/>: (user == 'employee' ? <EmployeeDashboard changeUser={setUser} data={loggedInUSerData}/>: null)}
   
   </>
  )
}

export default App
