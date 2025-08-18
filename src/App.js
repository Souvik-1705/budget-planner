
import { useEffect, useState } from 'react';
import './App.css';
import { useDispatch, useSelector } from 'react-redux';
import { addExpenses, removeExpenses, setExpenses } from './store/ExpenseSlice';
import { toggleTheme } from './store/ThemeSlice';


function App() {
  const[title,setTitle]=useState("");
  const[amount,setAmount]=useState("");
  const[category,setCategory]=useState("Food");
  const expenses=useSelector(state=>state.expense.expenses);
  const isDark=useSelector(state=>state.theme.darkMode);
  const totalAmount=expenses.reduce((acc,item)=>acc+Number(item.amount),0);
  const dispatch=useDispatch();

  useEffect(()=>{
    async function fetchExpenses(){
      const response=await fetch("https://travelo-9507a-default-rtdb.firebaseio.com/expenses.json");
      const data=await response.json();

      const loadedExpenses=[];
      for(const key in data){
        loadedExpenses.push({id:key,...data[key]});
      }
      dispatch(setExpenses(loadedExpenses));
    }
    fetchExpenses();
  },[dispatch]);

  async function handleAdd(e){
    e.preventDefault();
    const newExpense={
      title,
      amount,
      category
    }
    const response=await fetch("https://travelo-9507a-default-rtdb.firebaseio.com/expenses.json",{
      method:"POST",
      body:JSON.stringify(newExpense),
      headers:{"Content-type":"application/json"},
    });
    const data=await response.json();
    dispatch(addExpenses({id:data.name,...newExpense}));
    setTitle("");
    setAmount("");
    setCategory("Food");
  }

  async function handleDelete(id){
    await fetch(`https://travelo-9507a-default-rtdb.firebaseio.com/expenses/${id}.json`,{
      method:"DELETE",
    });
    dispatch(removeExpenses(id));
  }

   const handlePremium=()=>{
    dispatch(toggleTheme());
   } 
  return (
    <div className={`App ${isDark ? "dark" : ""}`}>
      <h1>💰 Expense Tracker</h1>
      <form>
        <input type='text'placeholder='Title'value={title}onChange={(e)=>setTitle(e.target.value)}/>
        <input type='number'placeholder='Amount'value={amount}onChange={(e)=>setAmount(e.target.value)}/>
        <select value={category} onChange={(e)=>setCategory(e.target.value)}>
          <option value="food">Food</option>
          <option value="transport">Transport</option>
          <option value="shopping">Shopping</option>
          <option value="others">Others</option>
        </select>
      </form>
      <button onClick={handleAdd} className='add-btn'>Add Expense</button>

      <ul>
        {expenses.map((expense)=>(
          <li key={expense.id}>
            {expense.title}-₹{expense.amount}-{expense.category}
            <button onClick={()=>handleDelete(expense.id)}>Delete</button>
          </li>
        ))}
      </ul>
      <h2>Total: ₹{totalAmount}</h2>
      {totalAmount>10000 &&(
        <>
        <button className='premium-btn' onClick={handlePremium}>{isDark ?"Deactivate Premium" : "Activate Premium"}</button>
        </>
      )}
    </div>
  );
}

export default App;
