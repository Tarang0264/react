// import React, { useEffect, useState } from 'react'

// const UseEffect = () => {
//     const [value, setValue] = useState("")
//     const [image, setImage] = useState("")
//     const [loading, setLoading] = useState(true)

//     useEffect(() => {
//         fetch("https://fakestoreapi.com/products")
//             .then(res => res.json())
//             .then((data) => {
//                 setValue(data.title)
//                 setImage(data.image)
//                 setLoading(false)
//             })
//             .catch(() => {
//                 setValue("Error loading data")
//                 setLoading(false)
//             })
//     }, [])

//     return (
//         <div>
//             <h1>UseEffect Example</h1>

//             {loading ? (
//                 <p>Loading...</p>
//             ) : (
//                 <>
//                     <p>{value}</p>


//                     <img
//                         src={image}
//                         alt="product"
//                         width="200"
//                     />
//                 </>
//             )}

//             <button onClick={() => setValue(prev => prev + "!")}>
//                 Switch Me
//             </button>
//         </div>
//     )
// }

// export default UseEffect








////////////




// import { useState, useEffect } from 'react';

// export default function App() {
//     const [position, setPosition] = useState({ x: 0, y: 0 });

//     useEffect(() => {
//         function handleMove(e) {
//             setPosition({ x: e.clientX, y: e.clientY });
//         }
//         window.addEventListener('pointermove', handleMove);
//         return () => {
//             window.removeEventListener('pointermove', handleMove);
//         };
//     }, []);

//     return (
//         <div style={{
//             position: 'absolute',
//             backgroundColor: 'grey',
//             borderRadius: '50%',
//             opacity: 0.6,
//             transform: `translate(${position.x}px, ${position.y}px)`,
//             pointerEvents: 'none',
//             left: -20,
//             top: -20,
//             width: 90,
//             height: 90,
//         }} />
//     );
// }









// // import React, { useRef } from "react";

// // function App() {

// //     const inputRef = useRef(null);

// //     const focusInput = () => {
// //         inputRef.current.focus();
// //     };

// //     return (
// //         <div style={{ textAlign: "center", marginTop: "100px" }}>

// //             <h2>useRef Example</h2>

// //             <input
// //                 ref={inputRef}
// //                 type="text"
// //                 placeholder="Enter your name"
// //                 style={{ padding: "10px", fontSize: "16px" }}
// //             />

// //             <br /><br />

// //             <button
// //                 onClick={focusInput}
// //                 style={{ padding: "10px 20px" }}
// //             >
// //                 Focus Input
// //             </button>

// //         </div>
// //     );
// // }

// // export default App;



// import React, { useState, useRef } from "react";

// function App() {

//     const inputRef = useRef(null);
//     const [name, setName] = useState("");

//     const showName = () => {
//         setName(inputRef.current.value);
//     };

//     return (
//         <div style={{ textAlign: "center", marginTop: "100px" }}>

//             <h2 className="bg-red-200  ">useState + useRef Example</h2>

//             <input
//                 type="text"
//                 ref={inputRef}
//                 placeholder="Enter your name"
//                 style={{ padding: "10px" }}
//             />

//             <br /><br />

//             <button onClick={showName} style={{ padding: "10px 20px" }}>
//                 Show Name
//             </button>

//             <h3>{name}</h3>

//         </div>
//     );
// }

// export default App;







// import React, { useEffect, useState } from "react";

// const Tarang = () => {

//     const [products, setProducts] = useState([]);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         fetch("https://fakestoreapi.com/products")
//             .then((response) => response.json())
//             .then((result) => {
//                 setProducts(result);
//                 setLoading(false);
//             })
//             .catch((error) => {
//                 console.log(error);
//             });
//     }, []);

//     return (
//         <div>
//             <h1>All Products</h1>

//             {loading ? (
//                 <p>Loading...</p>
//             ) : (
//                 products.map((item) => (
//                     <div key={item.id}>
//                         <img src={item.image} alt={item.title} width="150" />
//                         <h3>{item.title}</h3>

//                         <p>Price: ${item.price}</p>

//                         <p>Rating: {item.rating.rate} </p>
//                         <p>Reviews: {item.rating.count}</p>

//                     </div>
//                 ))
//             )}
//         </div>
//     );
// };

// export default Tarang;

















import React, { useEffect, useState } from "react";

const Clock = () => {

    const [time, setTime] = useState(new Date());

    useEffect(() => {

        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(timer);

    }, []);

    return (
        <div className="flex items-center justify-center h-screen bg-gray-900">

            <div className="bg-gray-300 text-green-400 text-5xl font-bold p-10 rounded-2xl shadow-lg">
                {time.toLocaleTimeString()}
            </div>

        </div>
    );
};

export default Clock;

