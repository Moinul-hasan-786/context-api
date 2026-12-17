import React, { useContext } from 'react'
import { AppContext } from '../Context/AppContext'
import  Spinner  from './Spinner.jsx'
const Blogs = () => {
    //Consume
    const {posts , loading} = useContext(AppContext)
    return (
    <div className='w-11/12 max-w-[650px] py-8 flex flex-col gap-y-7 mt-[50px] mb-[80px]'>
      {
        loading ? <Spinner/> : (
            posts.length === 0 ?(
            <div><p>No post found</p></div>
            ) : (posts.map((post) => (
                <div key = {post.id}>
                    <p className='font-bold text-lg'>{post.title}</p>
                    <p className='text-[14px]'>By <span className='italic'>{post.author}</span> on <span className='underline font-bold'>{post.category}</span></p>
                    <p className='text-sm mt-[4px]'>Posted on {post.date}</p>
                    <p className='text-[16px] mt-[16px]'>{post.content}</p>
                    <div>
                      {
                        post.tags.map((tag , index) => {
                            return <span key = {index} className='text-blue-500 underline font-bold text-[13px] ml-2 mt-[4px]'>{`#${tag}`}</span>
                        })
                      }
                    </div>
                </div>
            )))
         )
      }
    </div>
  )
}

export default Blogs
