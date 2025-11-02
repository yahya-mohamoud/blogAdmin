import {NavLink} from 'react-router-dom'

function Error() {
  return (
    <div>
        <h1>OOPS Wrong Path</h1>
        <p>Go back to<NavLink to="/">Home</NavLink></p>
    </div>
  )
}

export default Error