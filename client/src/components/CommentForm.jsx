import { useState } from 'react'
import toast from 'react-hot-toast'
import api from '../api.js'
import { useAuth } from '../context/AuthContext.jsx'
export default function CommentForm({ postId, onAdded }) { const { user } = useAuth(); const [content,setContent]=useState(''); const submit=async(e)=>{e.preventDefault(); if(!content.trim())return; try { const {data}=await api.post(`/comments/post/${postId}`,{content}); onAdded(data.comment); setContent('') } catch(error) { toast.error(error.response?.data?.message || 'Could not add comment') }}; if(!user)return <p className="article-meta">Sign in to leave a note.</p>; return <form className="comment-form" onSubmit={submit}><textarea value={content} onChange={e=>setContent(e.target.value)} placeholder="Leave a thoughtful note..." /><button className="button rust">Post note</button></form> }
