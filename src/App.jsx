// import React from 'react'
// import './App.css'
// import Navbar from './assets/Navbar'
// // import Sing from './assets/Sing'
// // import Login from './assets/Login'

// import UseEffect from "./assets/Useeffect"

// const App = () => {
//     return (
//         <div>
//             <Navbar />
//             {/* <Sing />
//             < Login /> */}


//         </div>
//     )
// }

// export default App






import React from "react"
import UseEffect from "./assets/Useeffect"
import Navbar from "./assets/Navbar"
import Clock from "./assets/Useeffect"
import My from "./propsdrilli/My"
const App = () => {
    const message = "this is my code"
    return (
        <div>App
            {/* <Navbar /> */}
            <Clock />
            <My a={message} />
        </div>
    )
}
export default App