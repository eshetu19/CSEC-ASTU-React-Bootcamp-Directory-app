
// import React from 'react'
// import Header from './components/Header.jsx'
// function App() {
//   return (
//     <Header
//     label="Name"
//     type="text"
//     placeholder="your name"
//     required
//     disabled={false}
//     />
//   )
// }

// export default App









// import React from 'react'
// import { Plus } from 'lucide-react'
// import Header from './components/Header.jsx'
// function App() {
//   return (
    
//       <header title='hello' icon={Plus}/>
    
//   )
// }

// export default App


// import React from 'react'
// import Header from "./components/Header.jsx"
// function App() {
//   return (

//     <div>
//       <Header>
//         <ul className='flex flex-inline gap-6'>
//           <li><a href="">Home</a></li>
//           <li><a href="">Students</a></li>
//           <li><a href="">About</a></li>
//         </ul>
//       </Header>
//     </div>
//   )
// }

// export default App


// import React from 'react'

// function Header({label,...inputProps}) {
//   return (
//     <label>
//      {label}
//      <input {...inputProps} />
//     </label>
//   )
// }

// export default Header





// function Header ({title,Icon}){
//     return  (
//         <div>
//             <h1>{title}</h1>
//             <Icon size={18}/>
//         </div>
//     )
// }
// export default Header;


// function Header({children}){
//     return (
//         <div className="header">
//             {children}
//         </div>
//     )
// }

// export default Header;


// import React from 'react'
// import TransactionList from './components/TransactionList.jsx'
// import TotalAmount from './components/TotalAmount.jsx'
// function App() {
//   const transactions=[
//     {
//       id:1,
//       title:"transportation",
//       amount: 32,
//       type:"Expense"
//     },
//     {
//       id:2,
//       title:"school fee",
//       amount: 3200,
//       type:"Expense"
//     },
//     {
//       id:3,
//       title:"Salary",
//       amount: 320000,
//       type:"Income"
//     }
//   ]
//   const totalAmount=transactions.reduce((sum,t)=>sum + t.amount,0)
//   return (
//     <>
//     <TransactionList transactions={transactions} />
      
    
//     <TotalAmount totalAmount={totalAmount} />
//     </>
//   )
// }

// export default App







// import React from 'react'
// import StudentCard from './components/StudentCard.jsx'
// function App() {

//   return (
//     <div>
//       <StudentCard
//         name = "Eshetu"
//         department="Software"
//         year = {3}
//         isActive={true}
//       />
//       <StudentCard
//         name = "Abebe"
//         department="CSE"
//         year = {2}
//         isActive={true}
//       />
//       <StudentCard
//         name = "Abel"
//         department="Software"
//         year = {3}
//         isActive={false}
//       />
//     </div>
    
//   )
// }

// export default App

<!-- 
function TransactionList(props) {
    
  return (
    <div>
      {props.transactions.map((transaction)=>(
        <li key={transaction.id}>
            {transaction.title}:{transaction.amount} $
            type:{transaction.type}
        </li>
      ))}
    </div>
  )
}

export default TransactionList 
