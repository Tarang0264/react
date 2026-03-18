import React from 'react'
import Dev from './dev/Dev'

const Child = ({ b }) => {
    return (
        <div>
            {/* <h1>helllll</h1> */}
            <Dev c={b} />
        </div>
    )
}

export default Child
