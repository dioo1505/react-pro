
const Header = ({ism, nav, btn}) => {
  return (
    <div>
      <h1 className='title'>{ism}</h1>
      <nav className='nav'>
        <ul>
          {nav.map((item,index)=>{
            return(
              <li key={index}>
                <a href="/">{item}</a>
              </li>
            )
          })}
        </ul>
      </nav>
      <button>{btn}</button>
    </div>
  )
}

export default Header
