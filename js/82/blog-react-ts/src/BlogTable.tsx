import { NavLink } from 'react-router'
import type {user} from './types.ts'


interface BlogTableProps {users: user[]}
export default function BlogTable({users}: BlogTableProps) {
  return (
    <table>
      <thead>
        <tr>
          <th>name</th>
          <th>company</th>
          <th>website</th>
        </tr>
      </thead><tbody>
      {users.map(user => (
        
     <tr className='user-row' key = {user.id}><th>{user.name}</th>
    <td><NavLink className="user-link" to={`/users/${user.username}`}><h3>{user.company?.name}</h3>
    <div>{user.company?.catchPhrase}</div>
    <div>{user.company?.bs}</div></NavLink></td>
    <td><a className="website-link" href={`https://${user.website}`}>{user.website}</a></td></tr> ))}</tbody>
    </table>
  )
}
