import React from 'react'
import { IGetArticles } from '../app/blogs/page'

const Article = ({id,title,description} : IGetArticles) => {
  return (
        <div className='shadow p-4'>
          <h2 className='font-bold text-2xl'>{title}</h2>
          <p>{description}</p>
        </div>
  )
}

export default Article
