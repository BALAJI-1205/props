import React from 'react'

const Presentation = ({press,onAdd,onSub}) => {
  return (
    <div>
        {press}
        <button onClick={onAdd}>Increment</button>
        <button onClick={onSub}>Decrement</button>

    </div>
  )
}

export default Presentation