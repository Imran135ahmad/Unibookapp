import React from 'react'
import Cards from './Cards'
import list from '../../public/list.json'
import { Link } from 'react-router-dom'
function Course() {
    return (
        <div className='max-w-screen-2xl container mx-auto md:px-15 px-5 '>
            <div className='mt-28 items-center justify-center text-center'>
                <h1 className='text-2xl font-semibold md:text-4xl '><span className='text-blue-500'>Unibook</span> Courses – Learn Anytime, Anywhere</h1>
                <p className='text-semibold mt-4 text-xl'>
                    Welcome to Unibook’s Learning Hub, where <span className='text-yellow-500'>knowledge</span> meets convenience.<br />
                    We offer a wide range of expert-curated courses designed to help students, professionals, and lifelong learners achieve their goals.
                </p>
                <Link to="/">
                    <button className='bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-700 duration-300 mt-6'>
                        Back</button>
                </Link>
            </div>
            <div className='mt-4 grid grid-cols-1 md:grid-cols-4'>
                {
                    list.map((item) => (
                        <Cards key={item.id} item={item} />
                    ))
                }
            </div>
        </div>
    )
}

export default Course
