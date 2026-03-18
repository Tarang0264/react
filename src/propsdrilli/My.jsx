import React from 'react'
import Child from './child/Child'

const My = ({ a }) => {
    return (
        <div>
            {/* this is my code of child data */}
            <Child b={a} />
        </div>
    )
}

export default My
