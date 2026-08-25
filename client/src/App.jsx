import { Link, NavLink, Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import { BookOpen, LogOut, PenLine, UserRound } from 'lucide-react'
import { useAuth } from './context/AuthContext.jsx'
import Home from './pages/Home.jsx'
import PostDetail from './pages/PostDetail.jsx'
import Auth from './pages/Auth.jsx'
import Editor from './pages/Editor.jsx'
import Profile from './pages/Profile.jsx'

function Layout({ children }) {
  const { user, signOut } = useAuth(); const navigate = useNavigate()
  return <div className="app-shell"><header className="topbar"><Link to="/" className="brand"><span className="brand-mark"><BookOpen size={17} /></span> inkwell</Link><nav><NavLink to="/" end>Explore</NavLink>{user ? <><NavLink to="/profile"><UserRound size={15} /> {user.username}</NavLink><button className="nav-action" onClick={() => { signOut(); navigate('/') }}><LogOut size={15} /> Sign out</button></> : <Link className="nav-action" to="/login">Sign in</Link>}</nav></header><main>{children}</main><footer><span>inkwell / 2026</span><span>Stories worth keeping.</span></footer></div>
}
function Protected({ children }) { const { user, loading } = useAuth(); if (loading) return <div className="loading">Loading your desk...</div>; return user ? children : <Navigate to="/login" replace /> }
export default function App() { return <Layout><Routes><Route path="/" element={<Home />} /><Route path="/post/:id" element={<PostDetail />} /><Route path="/login" element={<Auth />} /><Route path="/register" element={<Auth register />} /><Route path="/write" element={<Protected><Editor /></Protected>} /><Route path="/edit/:id" element={<Protected><Editor /></Protected>} /><Route path="/profile" element={<Protected><Profile /></Protected>} /><Route path="*" element={<div className="empty-page"><h1>That page wandered off.</h1><Link className="button" to="/">Back to the journal</Link></div>} /></Routes></Layout> }
