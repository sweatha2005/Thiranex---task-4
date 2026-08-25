import { Link } from 'react-router-dom'
import { PenLine } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'
export default function Profile(){const {user}=useAuth();return <section className="profile-page"><div className="eyebrow">Your corner of the archive</div><h1>{user.username}</h1><p>{user.bio||'A new voice in the Inkwell community.'}</p><div className="profile-rule"><Link className="button rust" to="/write"><PenLine size={16}/> Write a story</Link></div></section>}
