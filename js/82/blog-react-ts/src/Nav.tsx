import { Link, Outlet } from "react-router";


export default function Nav() {
  return (
    <div>
      <nav className="site-nav">
        <Link className="home-link" to={'/'}>Home</Link>
      </nav>
      <Outlet/>
     
    </div>
  )
}
